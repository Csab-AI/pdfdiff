/* pdfdiff — geometry (vector) diff panel for the single comparison view.
   Uses the viewer state defined in app.js (pdfA, pdfB, cur, off, W, vp …). */
(function () {
  "use strict";
  const V = window.PdfDiffVector;
  if (!V) return;
  const $ = (id) => document.getElementById(id);
  let geoResult = null,
    geoKey = "",
    geoActive = -1;
  const opCache = new Map();

  function addUi() {
    const txtB = $("txtB");
    if (!txtB || $("geoB")) return;
    const b = document.createElement("button");
    b.className = "b";
    b.id = "geoB";
    b.title = "Compare the line work of the drawings (walls, dimensions lines, symbols)";
    b.style.cssText = "border-color: var(--grn); color: var(--grn)";
    b.textContent = "Geometry diff";
    txtB.insertAdjacentElement("afterend", b);

    const p = document.createElement("div");
    p.className = "tp";
    p.id = "geoPanel";
    p.innerHTML = `
      <div class="tp-hd"><h3>Geometry changes</h3><button class="tp-x" id="geoX">✕</button></div>
      <div class="tp-ctrl">Scale <select id="geoScale">
          <option value="cal">Measure calibration</option>
          <option value="1">Paper (1:1)</option>
          <option value="10">1:10</option><option value="20">1:20</option>
          <option value="25">1:25</option><option value="50">1:50</option>
          <option value="100" selected>1:100</option><option value="200">1:200</option>
          <option value="250">1:250</option><option value="500">1:500</option>
          <option value="1000">1:1000</option></select></div>
      <div class="tp-ctrl">Tolerance<input type="range" id="geoTol" min="4" max="40" value="12" />
        <span id="geoTolV" style="font-family:'JetBrains Mono',monospace;color:var(--tx);min-width:48px;"></span></div>
      <div class="tp-ctrl"><label style="display:flex;gap:6px;align-items:center;cursor:pointer;">
        <input type="checkbox" id="geoShow" checked /> Show changed lines on the drawing</label>
        <button class="b" id="geoRerun" style="margin-left:auto;padding:4px 10px;">↻</button></div>
      <div class="tp-sum" id="geoSum"></div>
      <div class="tp-body" id="geoBody"></div>`;
    $("txtPanel").insertAdjacentElement("afterend", p);

    b.addEventListener("click", () => {
      if (typeof alignOn !== "undefined" && alignOn) return;
      if (p.classList.contains("on")) return close();
      $("txtPanel").classList.remove("on");
      W.querySelectorAll(".tmk").forEach((e) => e.remove());
      p.classList.add("on");
      run();
    });
    $("txtB").addEventListener("click", () => {
      p.classList.remove("on");
      clearLayer();
    });
    $("geoX").addEventListener("click", close);
    $("geoRerun").addEventListener("click", run);
    $("geoTol").addEventListener("input", tolLabel);
    $("geoTol").addEventListener("change", run);
    $("geoScale").addEventListener("change", () => geoResult && render());
    $("geoShow").addEventListener("change", () => drawLayer());
    tolLabel();
  }
  function tolLabel() {
    $("geoTolV").textContent = (($("geoTol").value / 10) * V.PT_TO_MM).toFixed(2) + " mm";
  }
  function close() {
    $("geoPanel").classList.remove("on");
    clearLayer();
  }
  function clearLayer() {
    W.querySelectorAll(".geo-layer").forEach((e) => e.remove());
  }

  async function segments(doc, page) {
    if (!doc || page > doc.numPages || (doc.hasPage && !doc.hasPage(page))) return null;
    const key = doc;
    let perDoc = opCache.get(key);
    if (!perDoc) opCache.set(key, (perDoc = new Map()));
    if (perDoc.has(page)) return perDoc.get(page);
    const pg = await doc.getPage(page);
    const view = pg.getViewport({ scale: 1 });
    const ops = await pg.getOperatorList();
    const res = V.segmentsFromOperatorList(ops, pdfjsLib.OPS, view.transform);
    perDoc.set(page, res);
    return res;
  }

  async function transformToA() {
    const manual =
      Object.prototype.hasOwnProperty.call(pgOff, cur) || gOff.x || gOff.y || gOff.r;
    let t = off(cur);
    if (!manual) {
      try {
        const [a, b] = await Promise.all([extractText(pdfA, cur), extractText(pdfB, cur)]);
        if (a.length && b.length) {
          const tr = PdfDiffCore.alignment(a, b);
          if (tr.reliable) t = { x: tr.x, y: tr.y, r: 0, auto: true };
        }
      } catch (e) {}
    }
    const r = ((t.r || 0) * Math.PI) / 180,
      c = Math.cos(r),
      s = Math.sin(r),
      cx = (cB ? cB.w : baseW) / 2,
      cy = (cB ? cB.h : baseH) / 2;
    return {
      shift: t,
      fn: (x, y) => {
        const dx = x - cx,
          dy = y - cy;
        return { x: cx + dx * c - dy * s + t.x, y: cy + dx * s + dy * c + t.y };
      },
    };
  }

  async function run() {
    if (!pdfA || !pdfB) {
      $("geoBody").textContent = "Load both PDFs first.";
      return;
    }
    const docA = pdfA,
      docB = pdfB,
      page = cur;
    $("geoSum").replaceChildren();
    $("geoBody").textContent = "Reading the line work of both drawings…";
    clearLayer();
    try {
      const [a, b] = await Promise.all([segments(docA, page), segments(docB, page)]);
      if (docA !== pdfA || docB !== pdfB || page !== cur) return;
      if (!a || !b || !a.segments.length || !b.segments.length) {
        geoResult = null;
        $("geoBody").textContent =
          "At least one page has no vector line work (for example a scanned drawing). Use Overlay/Blink or the batch workspace's visual comparison.";
        return;
      }
      const tr = await transformToA();
      await new Promise((r) => setTimeout(r, 20));
      const t0 = performance.now();
      geoResult = V.compareGeometry(a.segments, b.segments, {
        tol: $("geoTol").value / 10,
        toA: tr.fn,
        regions: window.PdfDiffWorkspace?.regions() || [],
        width: baseW,
        height: baseH,
      });
      geoResult.ms = Math.round(performance.now() - t0);
      geoResult.truncated = a.truncated || b.truncated;
      geoResult.auto = tr.shift.auto ? tr.shift : null;
      geoActive = -1;
      render();
    } catch (error) {
      geoResult = null;
      $("geoBody").textContent = "Processing error: " + error.message;
    }
  }

  function scaleFactor() {
    const v = $("geoScale").value;
    if (v === "cal") return mCal[cur] ? null : 100;
    return +v;
  }
  function mm(pt) {
    const v = $("geoScale").value;
    if (v === "cal" && mCal[cur]) return pt * mCal[cur] * 1000;
    return V.toMillimetres(pt, scaleFactor());
  }
  function fmtLen(pt) {
    const x = mm(pt);
    return x >= 1000
      ? (x / 1000).toFixed(2).replace(".", window.pdfdiffLang === "hu" ? "," : ".") + " m"
      : Math.round(x) + " mm";
  }

  const KIND = {
    moved: ["chg", "Moved"],
    modified: ["chg", "Modified"],
    added: ["add", "Added"],
    removed: ["rem", "Removed"],
  };
  function render() {
    if (!geoResult) return;
    const R = geoResult.regions;
    const n = (k) => R.filter((r) => r.kind === k).length;
    $("geoSum").innerHTML =
      `<div class="tp-stat chg"><span class="n">${n("moved") + n("modified")}</span><span class="l">Changed</span></div>` +
      `<div class="tp-stat add"><span class="n">${n("added")}</span><span class="l">Added</span></div>` +
      `<div class="tp-stat rem"><span class="n">${n("removed")}</span><span class="l">Removed</span></div>`;
    const body = $("geoBody");
    body.replaceChildren();
    const note = document.createElement("div");
    note.style.cssText = "padding:6px 10px;font-size:9px;color:var(--tx3);line-height:1.4;";
    note.textContent =
      ($("geoScale").value === "cal" && !mCal[cur]
        ? "No measure calibration on this page, 1:100 is assumed. "
        : "") +
      `${geoResult.countA} / ${geoResult.countB} line segments compared in ${geoResult.ms} ms.` +
      (geoResult.truncated ? " Very large page: only part of the line work was read." : "");
    body.appendChild(note);
    if (geoResult.auto) {
      const a = document.createElement("div");
      a.style.cssText = note.style.cssText;
      a.textContent = `Automatically aligned from text labels: ΔX ${Math.round(geoResult.auto.x)} ΔY ${Math.round(geoResult.auto.y)}. Use ⊞ Align if this is wrong.`;
      body.appendChild(a);
    }
    if (!R.length) {
      const e = document.createElement("div");
      e.className = "tp-empty";
      e.textContent =
        "No geometry differences at the selected tolerance. This is not a guarantee that the drawings are identical.";
      body.appendChild(e);
      drawLayer();
      return;
    }
    R.forEach((r, i) => {
      const [cls, label] = KIND[r.kind];
      const d = document.createElement("div");
      d.className = "ti " + cls;
      const type = document.createElement("div");
      type.className = "ti-type";
      type.textContent = label;
      const txt = document.createElement("div");
      txt.className = "geo-txt";
      txt.style.cssText = "font-size:11px;line-height:1.45;color:var(--tx);";
      const parts = [];
      if (r.kind === "moved") parts.push(T("Shift") + ": " + fmtLen(r.shift));
      if (r.addedLength) parts.push(T("New line work") + ": " + fmtLen(r.addedLength));
      if (r.removedLength) parts.push(T("Removed line work") + ": " + fmtLen(r.removedLength));
      parts.push(
        T("Area") + ": " + fmtLen(Math.max(r.box.w, 1)) + " × " + fmtLen(Math.max(r.box.h, 1)),
      );
      txt.textContent = parts.join(" · ");
      d.append(type, txt);
      d.addEventListener("click", () => focus(i, d));
      body.appendChild(d);
    });
    drawLayer();
  }
  const T = (s) => (window.pdfdiffT ? window.pdfdiffT(s) : s);

  function focus(i, div) {
    geoActive = i;
    const r = geoResult.regions[i];
    document.querySelectorAll("#geoBody .ti").forEach((e) => (e.style.background = ""));
    div && (div.style.background = "var(--s3)");
    const rect = vpEl.getBoundingClientRect(),
      o = off(cur),
      ox = Math.max(0, -o.x),
      oy = Math.max(0, -o.y);
    const size = Math.max(r.box.w, r.box.h, 20);
    vp.z = Math.min(8, Math.max(0.5, Math.min(rect.width, rect.height) / (size * 3)));
    vp.x = rect.width / 2 - (r.box.x + r.box.w / 2 + ox) * vp.z;
    vp.y = rect.height / 2 - (r.box.y + r.box.h / 2 + oy) * vp.z;
    applyVP();
    drawLayer();
  }

  function drawLayer() {
    clearLayer();
    if (!geoResult || !$("geoPanel").classList.contains("on") || !$("geoShow").checked) return;
    if (!baseW || !baseH) return;
    const o = off(cur),
      ox = Math.max(0, -o.x),
      oy = Math.max(0, -o.y);
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "geo-layer");
    svg.setAttribute("width", baseW);
    svg.setAttribute("height", baseH);
    svg.setAttribute("viewBox", `0 0 ${baseW} ${baseH}`);
    svg.style.cssText = `position:absolute;left:${ox}px;top:${oy}px;pointer-events:none;z-index:6;overflow:visible;`;
    const path = (segs, color, w) => {
      if (!segs.length) return;
      const p = document.createElementNS(NS, "path");
      p.setAttribute(
        "d",
        segs.map((s) => `M${s[0].toFixed(2)} ${s[1].toFixed(2)}L${s[2].toFixed(2)} ${s[3].toFixed(2)}`).join(""),
      );
      p.setAttribute("stroke", color);
      p.setAttribute("stroke-width", w);
      p.setAttribute("stroke-linecap", "round");
      p.setAttribute("fill", "none");
      p.setAttribute("vector-effect", "non-scaling-stroke");
      svg.appendChild(p);
    };
    geoResult.regions.forEach((r, i) => {
      const box = document.createElementNS(NS, "rect");
      const pad = 4;
      box.setAttribute("x", r.box.x - pad);
      box.setAttribute("y", r.box.y - pad);
      box.setAttribute("width", r.box.w + 2 * pad);
      box.setAttribute("height", r.box.h + 2 * pad);
      box.setAttribute("fill", i === geoActive ? "rgba(255,200,0,.12)" : "none");
      box.setAttribute("stroke", i === geoActive ? "#f59e0b" : "rgba(245,158,11,.55)");
      box.setAttribute("stroke-width", i === geoActive ? 2 : 1);
      box.setAttribute("stroke-dasharray", "4 3");
      box.setAttribute("vector-effect", "non-scaling-stroke");
      svg.appendChild(box);
    });
    path(geoResult.removed, "#e11d48", 2.5);
    path(geoResult.added, "#16a34a", 2.5);
    W.appendChild(svg);
  }

  // Redraw after the viewer rebuilds, reset when page or files change.
  const prevBuild = buildScene;
  buildScene = function () {
    prevBuild();
    const k = [pdfA && pdfA.fingerprints, pdfB && pdfB.fingerprints, cur, JSON.stringify(off(cur))].join("|");
    if (geoResult && k !== geoKey && geoKey) {
      geoResult = null;
      if ($("geoPanel")?.classList.contains("on")) run();
    } else drawLayer();
    geoKey = k;
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addUi);
  else addUi();
})();
