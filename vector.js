/* pdfdiff — vector geometry comparison.
   Reads the line work of a PDF page (paths from the operator list), maps the
   new version onto the old one and reports which pieces of geometry were
   removed, added or moved. Pure functions, no DOM: usable in the browser and
   in Node tests. */
(function (root) {
  "use strict";

  const PT_TO_MM = 25.4 / 72;

  function mul(m, n) {
    return [
      m[0] * n[0] + m[2] * n[1],
      m[1] * n[0] + m[3] * n[1],
      m[0] * n[2] + m[2] * n[3],
      m[1] * n[2] + m[3] * n[3],
      m[0] * n[4] + m[2] * n[5] + m[4],
      m[1] * n[4] + m[3] * n[5] + m[5],
    ];
  }
  function apply(m, x, y) {
    return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  }
  function bezier(p0, p1, p2, p3, t) {
    const u = 1 - t;
    return [
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    ];
  }

  /* Convert a pdf.js operator list into line segments in viewport
     coordinates (points, y down). OPS is pdfjsLib.OPS, view is the
     viewport transform at scale 1. Clipping-only paths are ignored. */
  function segmentsFromOperatorList(opList, OPS, view, limit) {
    const max = limit || 400000;
    const segs = [];
    const stack = [];
    let ctm = [1, 0, 0, 1, 0, 0];
    let pending = [];
    let truncated = false;
    const paint = new Set(
      [
        OPS.stroke,
        OPS.closeStroke,
        OPS.fill,
        OPS.eoFill,
        OPS.fillStroke,
        OPS.eoFillStroke,
        OPS.closeFillStroke,
        OPS.closeEOFillStroke,
      ].filter((x) => x !== undefined),
    );
    const flush = (keep) => {
      if (keep)
        for (const s of pending) {
          if (segs.length >= max) {
            truncated = true;
            break;
          }
          segs.push(s);
        }
      pending = [];
    };
    const fn = opList.fnArray,
      args = opList.argsArray;
    for (let i = 0; i < fn.length; i++) {
      const op = fn[i],
        a = args[i];
      if (op === OPS.save) stack.push(ctm);
      else if (op === OPS.restore) ctm = stack.pop() || [1, 0, 0, 1, 0, 0];
      else if (op === OPS.transform) ctm = mul(ctm, a);
      else if (op === OPS.paintFormXObjectBegin) {
        stack.push(ctm);
        if (Array.isArray(a[0]) && a[0].length === 6) ctm = mul(ctm, a[0]);
      } else if (op === OPS.paintFormXObjectEnd) ctm = stack.pop() || ctm;
      else if (op === OPS.constructPath) {
        const m = mul(view, ctm);
        const sub = a[0],
          c = a[1];
        let k = 0,
          cur = null,
          start = null;
        const line = (p, q) => {
          if (Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) > 0.05)
            pending.push([p[0], p[1], q[0], q[1]]);
        };
        for (const s of sub) {
          if (s === OPS.moveTo) {
            cur = start = apply(m, c[k], c[k + 1]);
            k += 2;
          } else if (s === OPS.lineTo) {
            const p = apply(m, c[k], c[k + 1]);
            k += 2;
            if (cur) line(cur, p);
            cur = p;
          } else if (s === OPS.curveTo || s === OPS.curveTo2 || s === OPS.curveTo3) {
            let p1, p2, p3;
            if (s === OPS.curveTo) {
              p1 = apply(m, c[k], c[k + 1]);
              p2 = apply(m, c[k + 2], c[k + 3]);
              p3 = apply(m, c[k + 4], c[k + 5]);
              k += 6;
            } else if (s === OPS.curveTo2) {
              p1 = cur;
              p2 = apply(m, c[k], c[k + 1]);
              p3 = apply(m, c[k + 2], c[k + 3]);
              k += 4;
            } else {
              p1 = apply(m, c[k], c[k + 1]);
              p2 = p3 = apply(m, c[k + 2], c[k + 3]);
              k += 4;
            }
            if (cur) {
              let prev = cur;
              for (let t = 1; t <= 6; t++) {
                const p = bezier(cur, p1, p2, p3, t / 6);
                line(prev, p);
                prev = p;
              }
            }
            cur = p3;
          } else if (s === OPS.rectangle) {
            const x = c[k],
              y = c[k + 1],
              w = c[k + 2],
              h = c[k + 3];
            k += 4;
            const p = [
              apply(m, x, y),
              apply(m, x + w, y),
              apply(m, x + w, y + h),
              apply(m, x, y + h),
            ];
            for (let j = 0; j < 4; j++) line(p[j], p[(j + 1) % 4]);
            cur = start = p[0];
          } else if (s === OPS.closePath) {
            if (cur && start) line(cur, start);
            cur = start;
          }
        }
      } else if (paint.has(op)) flush(true);
      else if (op === OPS.endPath) flush(false);
    }
    return { segments: segs, truncated };
  }

  /* Spatial grid over segments for nearest-segment queries. */
  function buildGrid(segs, cell) {
    const g = new Map();
    segs.forEach((s, idx) => {
      const x0 = Math.floor(Math.min(s[0], s[2]) / cell),
        x1 = Math.floor(Math.max(s[0], s[2]) / cell),
        y0 = Math.floor(Math.min(s[1], s[3]) / cell),
        y1 = Math.floor(Math.max(s[1], s[3]) / cell);
      if ((x1 - x0 + 1) * (y1 - y0 + 1) > 4000) return;
      for (let x = x0; x <= x1; x++)
        for (let y = y0; y <= y1; y++) {
          const k = x + "," + y;
          let l = g.get(k);
          if (!l) g.set(k, (l = []));
          l.push(idx);
        }
    });
    return g;
  }
  function distToSeg(px, py, s) {
    const dx = s[2] - s[0],
      dy = s[3] - s[1];
    const L = dx * dx + dy * dy;
    let t = L ? ((px - s[0]) * dx + (py - s[1]) * dy) / L : 0;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (s[0] + t * dx), py - (s[1] + t * dy));
  }
  function covered(px, py, dir, other, grid, cell, tol) {
    const cx = Math.floor(px / cell),
      cy = Math.floor(py / cell);
    for (let x = cx - 1; x <= cx + 1; x++)
      for (let y = cy - 1; y <= cy + 1; y++) {
        const l = grid.get(x + "," + y);
        if (!l) continue;
        for (const i of l) {
          const s = other[i];
          if (distToSeg(px, py, s) > tol) continue;
          const dx = s[2] - s[0],
            dy = s[3] - s[1],
            len = Math.hypot(dx, dy);
          if (len < 0.5 || Math.abs((dir[0] * dx + dir[1] * dy) / len) > 0.94)
            return true;
        }
      }
    return false;
  }
  function inRegions(x, y, regions, w, h) {
    if (!regions || !regions.length || !w || !h) return false;
    const rx = x / w,
      ry = y / h;
    return regions.some((r) => rx >= r.x && rx <= r.x + r.w && ry >= r.y && ry <= r.y + r.h);
  }

  /* Pieces of `segs` that have no counterpart in `other` (within tol). */
  function uncoveredPieces(segs, other, tol, opts) {
    const cell = Math.max(4, tol * 4);
    const grid = buildGrid(other, cell);
    const step = Math.max(0.75, tol / 1.5);
    const out = [];
    for (const s of segs) {
      const dx = s[2] - s[0],
        dy = s[3] - s[1],
        len = Math.hypot(dx, dy);
      if (len < 0.2) continue;
      const dir = [dx / len, dy / len];
      const n = Math.max(1, Math.ceil(len / step));
      let runStart = -1;
      for (let i = 0; i <= n; i++) {
        const t = i / n,
          px = s[0] + dx * t,
          py = s[1] + dy * t;
        const ok =
          inRegions(px, py, opts.regions, opts.width, opts.height) ||
          covered(px, py, dir, other, grid, cell, tol);
        if (!ok && runStart < 0) runStart = i;
        if ((ok || i === n) && runStart >= 0) {
          const end = ok ? i - 1 : i;
          if (end >= runStart) {
            const t0 = Math.max(0, (runStart - 0.5) / n),
              t1 = Math.min(1, (end + 0.5) / n);
            if ((t1 - t0) * len >= opts.minLength)
              out.push([s[0] + dx * t0, s[1] + dy * t0, s[0] + dx * t1, s[1] + dy * t1]);
          }
          runStart = -1;
        }
      }
    }
    return out;
  }

  /* Group nearby change pieces into regions. */
  function cluster(removed, added, gap) {
    const all = removed.map((s) => ({ s, k: "rem" })).concat(added.map((s) => ({ s, k: "add" })));
    const parent = all.map((_, i) => i);
    const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
    const grid = new Map();
    all.forEach((it, i) => {
      const s = it.s;
      const x0 = Math.floor((Math.min(s[0], s[2]) - gap) / gap),
        x1 = Math.floor((Math.max(s[0], s[2]) + gap) / gap),
        y0 = Math.floor((Math.min(s[1], s[3]) - gap) / gap),
        y1 = Math.floor((Math.max(s[1], s[3]) + gap) / gap);
      for (let x = x0; x <= x1; x++)
        for (let y = y0; y <= y1; y++) {
          const key = x + "," + y;
          const l = grid.get(key);
          if (l) for (const j of l) parent[find(i)] = find(j);
          else grid.set(key, [i]);
          if (l) l.push(i);
        }
    });
    const groups = new Map();
    all.forEach((it, i) => {
      const r = find(i);
      if (!groups.has(r)) groups.set(r, { removed: [], added: [] });
      groups.get(r)[it.k === "rem" ? "removed" : "added"].push(it.s);
    });
    return [...groups.values()];
  }
  function bboxOf(segs) {
    let x0 = Infinity,
      y0 = Infinity,
      x1 = -Infinity,
      y1 = -Infinity;
    for (const s of segs) {
      x0 = Math.min(x0, s[0], s[2]);
      y0 = Math.min(y0, s[1], s[3]);
      x1 = Math.max(x1, s[0], s[2]);
      y1 = Math.max(y1, s[1], s[3]);
    }
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  const segLen = (s) => Math.hypot(s[2] - s[0], s[3] - s[1]);

  /* Estimate a uniform shift between removed and added pieces of one region:
     the median perpendicular offset of each removed piece to the nearest
     parallel added piece. Returns null when the region is not a move. */
  function estimateShift(removed, added) {
    if (!removed.length || !added.length) return null;
    const d = [];
    for (const r of removed) {
      const rl = segLen(r);
      if (rl < 0.5) continue;
      const dir = [(r[2] - r[0]) / rl, (r[3] - r[1]) / rl];
      const mx = (r[0] + r[2]) / 2,
        my = (r[1] + r[3]) / 2;
      let best = null;
      for (const a of added) {
        const al = segLen(a);
        if (al < 0.5) continue;
        if (Math.abs(dir[0] * (a[2] - a[0]) + dir[1] * (a[3] - a[1])) / al < 0.97) continue;
        const ax = (a[0] + a[2]) / 2,
          ay = (a[1] + a[3]) / 2;
        const dist = Math.abs(-dir[1] * (ax - mx) + dir[0] * (ay - my));
        if (!best || dist < best) best = dist;
      }
      if (best !== null) d.push(best);
    }
    if (d.length < Math.max(1, removed.length * 0.5)) return null;
    d.sort((a, b) => a - b);
    return d[Math.floor(d.length / 2)];
  }

  /* Compare two segment sets. `toA` maps a point of page B into page A
     coordinates (alignment). Returns change pieces and clustered regions. */
  function compareGeometry(segA, segB, opts) {
    const o = Object.assign(
      { tol: 1.2, minLength: 1.5, gap: 12, maxShift: 60, regions: [], width: 0, height: 0, toA: null },
      opts || {},
    );
    const mapB = o.toA
      ? segB.map((s) => {
          const p = o.toA(s[0], s[1]),
            q = o.toA(s[2], s[3]);
          return [p.x, p.y, q.x, q.y];
        })
      : segB;
    const pieceOpts = { regions: o.regions, width: o.width, height: o.height, minLength: o.minLength };
    const removed = uncoveredPieces(segA, mapB, o.tol, pieceOpts);
    const added = uncoveredPieces(mapB, segA, o.tol, pieceOpts);
    // Pair removed and added pieces that are the same line shifted sideways:
    // those form "moved" regions; the rest are pure additions or removals.
    const movedRem = new Set(),
      movedAdd = new Set();
    removed.forEach((r, i) => {
      const rl = segLen(r);
      if (rl < 1) return;
      const dir = [(r[2] - r[0]) / rl, (r[3] - r[1]) / rl];
      const pr = [r[0] * dir[0] + r[1] * dir[1], r[2] * dir[0] + r[3] * dir[1]].sort((a, b) => a - b);
      added.forEach((a, j) => {
        const al = segLen(a);
        if (al < 1) return;
        if (Math.abs(dir[0] * (a[2] - a[0]) + dir[1] * (a[3] - a[1])) / al < 0.985) return;
        const dist = Math.abs(-dir[1] * ((a[0] + a[2]) / 2 - r[0]) + dir[0] * ((a[1] + a[3]) / 2 - r[1]));
        if (dist < o.tol || dist > o.maxShift) return;
        const pa = [a[0] * dir[0] + a[1] * dir[1], a[2] * dir[0] + a[3] * dir[1]].sort((x, y) => x - y);
        const overlap = Math.min(pr[1], pa[1]) - Math.max(pr[0], pa[0]);
        if (overlap >= 0.6 * Math.min(rl, al)) {
          movedRem.add(i);
          movedAdd.add(j);
        }
      });
    });
    const pick = (arr, set, keep) => arr.filter((_, i) => set.has(i) === keep);
    const groups = cluster(pick(removed, movedRem, true), pick(added, movedAdd, true), o.gap)
      .map((g) => Object.assign(g, { move: true }))
      .concat(cluster(pick(removed, movedRem, false), [], o.gap))
      .concat(cluster([], pick(added, movedAdd, false), o.gap));
    const regions = groups
      .map((g) => {
        const all = g.removed.concat(g.added);
        const remLen = g.removed.reduce((a, s) => a + segLen(s), 0),
          addLen = g.added.reduce((a, s) => a + segLen(s), 0);
        const shift = g.move ? estimateShift(g.removed, g.added) : null;
        const kind = !g.added.length
          ? "removed"
          : !g.removed.length
            ? "added"
            : shift !== null
              ? "moved"
              : "modified";
        return {
          kind,
          box: bboxOf(all),
          removed: g.removed,
          added: g.added,
          removedLength: remLen,
          addedLength: addLen,
          shift,
        };
      })
      .filter((r) => r.removedLength + r.addedLength >= o.minLength * 2)
      .sort((a, b) => b.removedLength + b.addedLength - (a.removedLength + a.addedLength));
    return {
      regions,
      removed,
      added,
      countA: segA.length,
      countB: segB.length,
    };
  }

  /* Paper distance in points → millimetres, real size if a scale is given. */
  function toMillimetres(pt, scale) {
    return pt * PT_TO_MM * (scale || 1);
  }

  const api = { segmentsFromOperatorList, compareGeometry, toMillimetres, PT_TO_MM };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.PdfDiffVector = api;
})(typeof window !== "undefined" ? window : globalThis);
