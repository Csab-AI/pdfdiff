/* pdfdiff — Hungarian / English interface.
   English stays the source text in the code. When Hungarian is selected, this
   file translates interface strings at the output boundaries: page text,
   tooltips, dialogs, PDF reports and CSV headers. Drawing content (labels,
   values, file names, notes) is never translated. */
(function () {
  "use strict";
  const KEY = "pdfdiff_lang";
  let lang = null;
  try {
    lang = localStorage.getItem(KEY);
  } catch (e) {}
  if (lang !== "hu" && lang !== "en")
    lang = (navigator.language || "").toLowerCase().startsWith("hu")
      ? "hu"
      : "en";
  window.pdfdiffLang = lang;

  const D = {
    // Toolbar and viewer
    Overlay: "Rárakás",
    "Side by side": "Egymás mellett",
    Swipe: "Csúszka",
    Opacity: "Átlátszóság",
    Blink: "Villogtatás",
    "⊞ Align": "⊞ Illesztés",
    "Text diff": "Szövegeltérés",
    Measure: "Mérés",
    Export: "Exportálás",
    "Drag B · Arrows: 1px · Shift+arrow: 10px":
      "B húzása · Nyilak: 1 px · Shift+nyíl: 10 px",
    "⌖ Point align": "⌖ Pontillesztés",
    "⌖⌖ 2-Point": "⌖⌖ Kétpontos",
    "Rotate:": "Forgatás:",
    "All pages": "Minden oldal",
    Reset: "Visszaállítás",
    "✓ Done": "✓ Kész",
    "Rendering...": "Megjelenítés…",
    "Text changes": "Szöveges változások",
    Tolerance: "Tűrés",
    "Hide uncertain matches (score ≤55/100)":
      "Bizonytalan párosítások elrejtése (pontszám ≤55/100)",
    "Step through changes": "Változások léptetése",
    "A — OLD": "A — RÉGI",
    "B — NEW": "B — ÚJ",
    "Drop PDF here": "Húzd ide a PDF-et",
    "Scroll: zoom · Drag: pan · Arrows: pages":
      "Görgetés: nagyítás · Húzás: mozgatás · Nyilak: oldalak",
    "Created by": "Készítette:",
    "Csaba Darabos": "Darabos Csaba",
    "Created by Csaba Darabos": "Készítette: Darabos Csaba",
    "Got it, let's go!": "Értem, kezdjük!",
    "pdfdiff — How to use": "pdfdiff — Használati útmutató",
    Report: "Jelentés",
    Changed: "Módosult",
    Added: "Új",
    Removed: "Törölt",
    // Tooltips
    "Blink B layer": "B réteg villogtatása",
    "Compare text labels (dimensions, annotations)":
      "Szöveges feliratok összevetése (méretek, megjegyzések)",
    Line: "Vonal",
    Rectangle: "Téglalap",
    Circle: "Kör",
    Arrow: "Nyíl",
    Text: "Szöveg",
    "Distance measurement — calibrate first (two points + real distance). Shift+click: reset calibration.":
      "Távolságmérés — előbb kalibrálj (két pont + valós távolság). Shift+kattintás: kalibráció törlése.",
    "How to use": "Használati útmutató",
    "Point-pair alignment: pick a point on A, then the same point on B":
      "Pontpáros illesztés: jelölj ki egy pontot az A-n, majd ugyanazt a B-n",
    "Two point pairs give translation AND rotation — for skewed scans":
      "Két pontpár eltolást ÉS forgatást is ad — ferde szkennekhez",
    "custom model name": "egyéni modellnév",
    // AI panel
    "AI provider": "AI-szolgáltató",
    "API key": "API-kulcs",
    "By default your key is kept only for this browser tab session and sent only to the selected AI provider's API. It never touches GitHub or any other server.":
      "A kulcsot alapból csak ennek a böngészőfülnek a munkamenete őrzi meg, és csak a kiválasztott AI-szolgáltató API-jának küldjük el. Sem a GitHubra, sem más szerverre nem kerül.",
    "Remember the key on this device (stored in this browser until you clear it)":
      "Kulcs megjegyzése ezen az eszközön (ebben a böngészőben marad, amíg nem törlöd)",
    "No API key, or looking for an AI solution — for this or anything else?":
      "Nincs API-kulcsod, vagy AI-megoldást keresel — erre vagy bármi másra?",
    "Reach out, happy to help.": "Keress meg, szívesen segítek.",
    Model: "Modell",
    "Pick from the list or type a custom model name. Stronger models give more detailed, accurate interpretation.":
      "Válassz a listából, vagy írj be egyéni modellnevet. Az erősebb modellek részletesebb, pontosabb értelmezést adnak.",
    "Excluded areas are configured in the batch workspace and applied to text and image inputs.":
      "A kizárt területeket a kötegelt munkaterületen lehet megadni; a szöveges és a képi bemenetre is érvényesek.",
    "Also send drawing images for visual inspection (geometry, lines, shapes)":
      "Tervképek küldése is vizuális vizsgálathoz (geometria, vonalak, alakzatok)",
    "Drawing images will be sent:": "Tervképek is elküldésre kerülnek:",
    "Both versions of the current page, with configured exclusion areas masked, go to your selected AI provider alongside the text differences. Consider this for confidential drawings. Visual analysis is not deterministic: it is supplementary; the text diff remains the authoritative source.":
      "Az aktuális oldal mindkét változata — a kizárt területek kitakarásával — a szöveges eltérésekkel együtt a kiválasztott AI-szolgáltatóhoz kerül. Bizalmas terveknél ezt mérlegeld. A képi elemzés nem determinisztikus, csak kiegészítő; a mérvadó forrás a szöveges összevetés marad.",
    "What gets sent (preview)": "Mi kerül elküldésre (előnézet)",
    "Send & interpret": "Küldés és értelmezés",
    "Custom (your own model name)…": "Egyéni (saját modellnév)…",
    "Claude Opus 4.8 — best quality": "Claude Opus 4.8 — legjobb minőség",
    "Claude Sonnet 4.6 — balanced": "Claude Sonnet 4.6 — kiegyensúlyozott",
    "Claude Haiku 4.5 — fast, cheap": "Claude Haiku 4.5 — gyors, olcsó",
    "GPT-5 — newest, strongest": "GPT-5 — legújabb, legerősebb",
    "GPT-5 mini — fast, cheaper": "GPT-5 mini — gyors, olcsóbb",
    "o3 — reasoning (thorough, slower)": "o3 — érvelő (alapos, lassabb)",
    "Key:": "Kulcs:",
    "(no differences to send with the current filters)":
      "(a jelenlegi szűrőkkel nincs elküldhető eltérés)",
    "Rendering drawings and interpreting…": "Tervek renderelése és értelmezés…",
    "Interpreting…": "Értelmezés…",
    "The comparison changed before sending. No AI request was made.":
      "Az összevetés elküldés előtt megváltozott. AI-kérés nem történt.",
    "The document, page or comparison settings changed. This response was discarded; rerun AI on the current comparison.":
      "A dokumentum, az oldal vagy a beállítások megváltoztak. A választ elvetettük; futtasd újra az AI-t az aktuális összevetésre.",
    "← Back to settings": "← Vissza a beállításokhoz",
    "← Back": "← Vissza",
    "Check: is the API key correct, the model name valid, and do you have credit/quota?":
      "Ellenőrizd: helyes-e az API-kulcs, érvényes-e a modellnév, és van-e kereted/kvótád?",
    // Viewer messages
    "Render error:": "Megjelenítési hiba:",
    "Page render error:": "Oldalmegjelenítési hiba:",
    "Text:": "Szöveg:",
    "2-POINT 2/4: click the SAME point on drawing B.":
      "KÉTPONTOS 2/4: kattints UGYANARRA a pontra a B tervlapon.",
    "2-POINT 3/4: click ANOTHER, far-away point on drawing A.":
      "KÉTPONTOS 3/4: kattints egy MÁSIK, távoli pontra az A tervlapon.",
    "2-POINT 4/4: click the SAME (second) point on drawing B.":
      "KÉTPONTOS 4/4: kattints UGYANARRA (a második) pontra a B tervlapon.",
    "The two points are too close together — pick points further apart.":
      "A két pont túl közel van egymáshoz — válassz távolabbi pontokat.",
    "POINT ALIGN 2/2: now click the SAME point on drawing B.":
      "PONTILLESZTÉS 2/2: most kattints UGYANARRA a pontra a B tervlapon.",
    "Point alignment done": "Pontillesztés kész",
    "The two calibration points are too close — start over.":
      "A két kalibrációs pont túl közel van — kezdd újra.",
    "Real length of the marked segment in meters (e.g. 5.0):":
      "A kijelölt szakasz valós hossza méterben (pl. 5,0):",
    "Calibration cancelled.": "Kalibráció megszakítva.",
    "Calibration cleared on this page.": "A kalibráció törölve ezen az oldalon.",
    "Run comparison for the current files and page.":
      "Futtasd az összevetést az aktuális fájlokra és oldalra.",
    "Extracting and matching text…": "Szöveg kinyerése és párosítása…",
    "At least one page has no readable text layer, or has no counterpart. Text comparison is incomplete. Use the batch workspace for page pairing, visual comparison and optional OCR.":
      "Legalább egy oldalon nincs olvasható szövegréteg, vagy nincs párja. A szöveges összevetés hiányos. Oldalpárosításhoz, képi összevetéshez és szövegfelismeréshez (OCR) használd a kötegelt munkaterületet.",
    "No text differences detected at the selected settings.":
      "A beállítások mellett nem található szöveges eltérés.",
    // Report (single comparison)
    "The comparison changed while the report was being prepared. Generate the report again.":
      "Az összevetés megváltozott a jelentés készítése közben. Készítsd el újra a jelentést.",
    "Version A (old)": "A változat (régi)",
    "Version B (new)": "B változat (új)",
    "Drawing Revision Comparison": "Tervrevízió-összevetés",
    "Old (A):": "Régi (A):",
    "New (B):": "Új (B):",
    "Page:": "Oldal:",
    "Generated:": "Készült:",
    "Source:": "Forrás:",
    "Old value": "Régi érték",
    "New value": "Új érték",
    "Nearby element": "Közeli elem",
    "Match score": "Egyezési pontszám",
    "Generated with pdfdiff (csab-ai.github.io/pdfdiff) — Created by Csaba Darabos · Deterministic text analysis":
      "Készült a pdfdiff-fel (csab-ai.github.io/pdfdiff) — Készítette: Darabos Csaba · Determinisztikus szövegelemzés",
    "Report error:": "Jelentéshiba:",
    "Processing error:": "Feldolgozási hiba:",
    // Geometry diff
    "Geometry diff": "Geometria-eltérés",
    "Compare the line work of the drawings (walls, dimensions lines, symbols)":
      "A tervek vonalainak összevetése (falak, méretvonalak, jelek)",
    "Geometry changes": "Geometriai változások",
    Scale: "Méretarány",
    "Measure calibration": "Mérési kalibráció",
    "Paper (1:1)": "Papír (1:1)",
    "Show changed lines on the drawing": "Változott vonalak megjelenítése a terven",
    "Load both PDFs first.": "Előbb töltsd be mindkét PDF-et.",
    "Reading the line work of both drawings…": "A két terv vonalainak beolvasása…",
    "At least one page has no vector line work (for example a scanned drawing). Use Overlay/Blink or the batch workspace's visual comparison.":
      "Legalább egy oldalon nincs vektoros vonalrajz (pl. szkennelt terv). Használd a Rárakás/Villogtatás funkciót vagy a kötegelt munkaterület képi összevetését.",
    Moved: "Elmozdult",
    Modified: "Módosult",
    Shift: "Elmozdulás",
    "New line work": "Új vonalak",
    "Removed line work": "Törölt vonalak",
    Area: "Terület",
    "No geometry differences at the selected tolerance. This is not a guarantee that the drawings are identical.":
      "A választott tűréssel nincs geometriai eltérés. Ez nem garantálja, hogy a tervek azonosak.",
    // Batch workspace
    "Batch workspace": "Kötegelt munkaterület",
    "PDFDIFF / REVISION REVIEW": "PDFDIFF / REVÍZIÓ-ÁTNÉZÉS",
    "Compare drawing packages": "Tervcsomagok összevetése",
    "Match files, check every page, review what changed.":
      "Fájlok párosítása, minden oldal ellenőrzése, a változások átnézése.",
    "Add the old and new packages. Clear filename matches are paired automatically.":
      "Add hozzá a régi és az új csomagot. Az egyértelmű fájlnév-egyezéseket automatikusan párosítjuk.",
    "Visual sensitivity": "Képi érzékenység",
    "Low · larger changes": "Alacsony · nagyobb változások",
    Medium: "Közepes",
    "High · finer changes": "Magas · finomabb változások",
    "OCR scanned pages": "Szkennelt oldalak szövegfelismerése (OCR)",
    "OCR language": "OCR nyelve",
    English: "Angol",
    "English + Hungarian": "Angol + magyar",
    "Excluded areas": "Kizárt területek",
    "Local processing, one document pair at a time. OCR downloads language models on first use. A saved project keeps results and notes; reattach the same PDFs to reopen drawings or rerun.":
      "Helyi feldolgozás, egyszerre egy dokumentumpár. Az OCR első használatkor letölti a nyelvi modellt. A mentett projekt megőrzi az eredményeket és megjegyzéseket; a tervek újranyitásához vagy újrafuttatáshoz csatold újra ugyanazokat a PDF-eket.",
    Ready: "Kész",
    "Files & results": "Fájlok és eredmények",
    Filter: "Szűrő",
    "All files": "Minden fájl",
    Changes: "Változások",
    "Needs attention": "Figyelmet igényel",
    Processed: "Feldolgozva",
    "Changes found": "Változás található",
    "No detected differences": "Nem található eltérés",
    "Needs review": "Átnézendő",
    "No text layer · OCR needed": "Nincs szövegréteg · OCR szükséges",
    "Processing error": "Feldolgozási hiba",
    "New page": "Új oldal",
    "Removed page": "Törölt oldal",
    "Review page pairing": "Oldalpárosítás ellenőrzése",
    "Not reviewed": "Nincs átnézve",
    "Real change": "Valós változás",
    "False positive": "Téves találat",
    "Needs discussion": "Egyeztetendő",
    Pending: "Függőben",
    "Unpaired old file": "Pár nélküli régi fájl",
    "Unpaired new file": "Pár nélküli új fájl",
    "Pause processing or wait for the current import before changing sources or settings.":
      "A források vagy beállítások módosítása előtt állítsd le a feldolgozást, vagy várd meg az aktuális importálást.",
    "Open project": "Projekt megnyitása",
    "Save project": "Projekt mentése",
    "PDF report": "PDF-jelentés",
    "Back to drawing": "Vissza a tervhez",
    "Compare all pairs": "Minden pár összevetése",
    "Pause after page": "Szünet az oldal után",
    "Pausing after the current page finishes. Completed results are kept.":
      "Az aktuális oldal után szünetel. A kész eredmények megmaradnak.",
    "OLD / A": "RÉGI / A",
    "NEW / B": "ÚJ / B",
    "Previous issue": "Korábbi kiadás",
    "New issue": "Új kiadás",
    "Drop PDFs or ZIP archives here": "Húzd ide a PDF-eket vagy ZIP-fájlokat",
    "Choose folder": "Mappa kiválasztása",
    Clear: "Törlés",
    "PDFs / ZIP": "PDF-ek / ZIP",
    "Remove this source package and its comparison results?":
      "Eltávolítod ezt a forráscsomagot és az összevetési eredményeit?",
    "Comparison settings changed. Run the package again to update results.":
      "Az összevetési beállítások megváltoztak. Futtasd újra a csomagot az eredmények frissítéséhez.",
    "Each source file must be under 250 MB. Split larger packages before importing.":
      "Minden forrásfájl legyen 250 MB alatt. A nagyobb csomagokat importálás előtt bontsd szét.",
    "Expanded package exceeds the 500 MB import limit. Import smaller groups.":
      "A kibontott csomag meghaladja az 500 MB-os importkorlátot. Importálj kisebb csoportokat.",
    "Expanded package is too large.": "A kibontott csomag túl nagy.",
    "Import up to 500 PDFs at a time.": "Egyszerre legfeljebb 500 PDF importálható.",
    "Import up to 500 PDFs / 500 MB at a time.":
      "Egyszerre legfeljebb 500 PDF / 500 MB importálható.",
    "Ambiguous filename": "Nem egyértelmű fájlnév",
    "No matching new file": "Nincs megfelelő új fájl",
    "Add the old and new packages to create your comparison list.":
      "Add hozzá a régi és az új csomagot az összevetési lista elkészítéséhez.",
    "— Select new file / unpaired —": "— Új fájl kiválasztása / pár nélkül —",
    "Page pairing": "Oldalpárosítás",
    "Review results": "Eredmények átnézése",
    "Exclude areas": "Területek kizárása",
    "These may be new drawings or unresolved matches. They are listed in exports and are not reported as unchanged.":
      "Ezek új tervlapok vagy feloldatlan párosítások lehetnek. Az exportokban szerepelnek, és nem jelennek meg változatlanként.",
    "Reading pages for pairing…": "Oldalak beolvasása a párosításhoz…",
    "Check page pairing": "Oldalpárosítás ellenőrzése",
    "Text and PDF page labels can match reordered pages. “Order” means the same page number was used. Correct inserted, removed or ambiguous pages here.":
      "A szöveg és a PDF-oldalcímkék az átrendezett oldalakat is párosíthatják. A „Sorrend” azt jelenti, hogy az oldalszám alapján párosítottunk. A beszúrt, törölt vagy kétes oldalakat itt javíthatod.",
    "Removed page / no new counterpart": "Törölt oldal / nincs új párja",
    "Save page pairing": "Oldalpárosítás mentése",
    "A new page can only be assigned once.": "Egy új oldal csak egyszer rendelhető hozzá.",
    "Page pairing saved. Run comparison to update results.":
      "Oldalpárosítás mentve. Futtasd az összevetést az eredmények frissítéséhez.",
    "Loading OCR model. The first download can take a while…":
      "OCR-modell betöltése. Az első letöltés eltarthat egy ideig…",
    "Drawing geometry": "Tervgeometria",
    "Visual change — verify": "Képi változás — ellenőrizendő",
    "Preparing files…": "Fájlok előkészítése…",
    "Some page pairs are ambiguous. Use “Page pairing” to confirm them; other files will continue.":
      "Néhány oldalpár nem egyértelmű. Az „Oldalpárosítás” alatt erősítsd meg őket; a többi fájl feldolgozása folytatódik.",
    "Paused · completed results retained": "Szünetel · a kész eredmények megmaradtak",
    "Paused. “Compare all pairs” resumes unfinished pages.":
      "Szünetel. A „Minden pár összevetése” folytatja a befejezetlen oldalakat.",
    "Pair two PDFs first so an example page can be displayed.":
      "Előbb párosíts két PDF-et, hogy megjeleníthető legyen egy mintaoldal.",
    "Exclude areas for this file pair": "Kizárt területek ehhez a fájlpárhoz",
    "Exclude areas across the whole package": "Kizárt területek a teljes csomagra",
    "Drag rectangles over title blocks, stamps or other areas to ignore. Positions are relative to page size and apply to both versions on every page. Excluded areas are omitted from text and visual detection and AI inputs.":
      "Húzz téglalapot a szövegmezőre, bélyegzőre vagy más figyelmen kívül hagyandó területre. A pozíciók az oldalmérethez viszonyítottak, és mindkét változat minden oldalára érvényesek. A kizárt területek kimaradnak a szöveges és képi vizsgálatból és az AI-bemenetből.",
    "Drag to mark an excluded rectangle": "Húzással jelöld ki a kizárt téglalapot",
    "Save exclusions": "Kizárások mentése",
    "Exclusions saved. Run comparison again to update findings.":
      "Kizárások mentve. Futtasd újra az összevetést a találatok frissítéséhez.",
    "Review status": "Átnézési állapot",
    "Filter findings": "Találatok szűrése",
    "All findings": "Minden találat",
    "Uncertain matches": "Bizonytalan párosítások",
    "Visual changes": "Képi változások",
    "Export these results": "Ezen eredmények exportálása",
    "At least one page has no readable text. Text changes could not be verified. Enable OCR and rerun.":
      "Legalább egy oldalon nincs olvasható szöveg. A szöveges változások nem ellenőrizhetők. Kapcsold be az OCR-t, és futtasd újra.",
    "OCR was used. Recognized text and its changes need manual verification.":
      "OCR-t használtunk. A felismert szöveget és változásait kézzel ellenőrizni kell.",
    "Alignment is uncertain. Open the drawing, use Align and rerun before accepting visual findings.":
      "Az illesztés bizonytalan. A képi találatok elfogadása előtt nyisd meg a tervet, illeszd, és futtasd újra.",
    "Page sizes differ. Check scale and alignment.":
      "Az oldalméretek eltérnek. Ellenőrizd a méretarányt és az illesztést.",
    "Page review note": "Oldal-megjegyzés",
    "Open drawing / align": "Terv megnyitása / illesztés",
    "Dimension / numeric change": "Méret- / számváltozás",
    "Visual change": "Képi változás",
    "Comment for the review meeting": "Megjegyzés az egyeztetéshez",
    "Finding note": "Találat megjegyzése",
    "Locate on drawing": "Megmutatás a terven",
    "No differences detected with the current settings. This is not a guarantee that the drawings are identical.":
      "A jelenlegi beállításokkal nem található eltérés. Ez nem garantálja, hogy a tervek azonosak.",
    "No individual findings; check the page status above.":
      "Nincs egyedi találat; nézd meg fent az oldal állapotát.",
    "Project saved with results, pairing, exclusions and notes. Original PDFs and API keys are not included.":
      "A projekt elmentve az eredményekkel, párosítással, kizárásokkal és megjegyzésekkel. Az eredeti PDF-ek és az API-kulcsok nincsenek benne.",
    "Unsupported or invalid pdfdiff project.": "Nem támogatott vagy érvénytelen pdfdiff-projekt.",
    "Project file exceeds 100 MB.": "A projektfájl meghaladja a 100 MB-ot.",
    "Open this project and replace the current workspace? Save your current project first if needed.":
      "Megnyitod ezt a projektet, és lecseréled vele a mostani munkaterületet? Ha kell, előbb mentsd a jelenlegit.",
    "Project restored. Results and notes are available. Reattach the original PDFs to reopen drawings or rerun.":
      "A projekt visszaállítva, az eredmények és megjegyzések elérhetők. A tervek újranyitásához vagy újrafuttatáshoz csatold újra az eredeti PDF-eket.",
    // CSV and package report
    "Old file": "Régi fájl",
    "New file": "Új fájl",
    "Old page": "Régi oldal",
    "Page status": "Oldal állapota",
    Type: "Típus",
    "Match score /100": "Egyezési pontszám /100",
    Note: "Megjegyzés",
    Error: "Hiba",
    "Report font could not load. Please retry.":
      "A jelentés betűtípusa nem töltődött be. Próbáld újra.",
    "PDF report library did not load.": "A PDF-jelentés könyvtára nem töltődött be.",
    "Drawing package revision review": "Tervcsomag revízió-átnézése",
    "Scores are heuristics, not measured accuracy. Pending, unreadable and failed pages require review.":
      "A pontszámok becslések, nem mért pontosság. A függő, olvashatatlan és hibás oldalakat át kell nézni.",
    "OLD:": "RÉGI:",
    "NEW:": "ÚJ:",
    "Text could not be verified: at least one page has no readable text layer.":
      "A szöveg nem ellenőrizhető: legalább egy oldalon nincs olvasható szövegréteg.",
    "Alignment needs verification.": "Az illesztést ellenőrizni kell.",
    "OCR-derived text: verify recognition against the drawing.":
      "OCR-rel felismert szöveg: ellenőrizd a felismerést a terven.",
    "No differences detected at the selected sensitivity.":
      "A választott érzékenységgel nem található eltérés.",
    "See page status; absence of findings does not mean the page is unchanged.":
      "Lásd az oldal állapotát; a találat hiánya nem jelenti, hogy az oldal változatlan.",
    "Unpaired new file:": "Pár nélküli új fájl:",
    "OLD                                                        NEW":
      "RÉGI                                                       ÚJ",
    Show: "Mutasd",
  };

  const P = [
    [/^Automatically aligned from text labels: ΔX (-?\d+) ΔY (-?\d+)\. Use ⊞ Align if this is wrong\.$/,
      "Automatikus illesztés a szöveges feliratok alapján: ΔX $1 ΔY $2. Ha hibás, használd a ⊞ Illesztést."],
    [/^(No measure calibration on this page, 1:100 is assumed\. )?(\d+) \/ (\d+) line segments compared in (\d+) ms\.( Very large page: only part of the line work was read\.)?$/,
      (m, cal, a, b, ms, big) => (cal ? "Ezen az oldalon nincs mérési kalibráció, 1:100-as méretarányt feltételezünk. " : "") +
        a + " / " + b + " vonalszakasz összevetve " + ms + " ms alatt." + (big ? " Nagyon nagy oldal: a vonalrajznak csak egy része lett beolvasva." : "")],
    [/^⚠ Only (\d+) common anchors — too few for reliable matching\. Results may be uncertain\. Try ⊞ Align to roughly position the two drawings first\.$/,
      "⚠ Csak $1 közös horgonypont — ez kevés a megbízható párosításhoz. Az eredmény bizonytalan lehet. Előbb a ⊞ Illesztéssel igazítsd nagyjából egymáshoz a két tervet."],
    [/^(\d+) labels match\.$/, "$1 felirat egyezik."],
    [/^(\d+) uncertain matches hidden\.?$/, "$1 bizonytalan párosítás elrejtve"],
    [/^2-POINT 1\/4$/, "KÉTPONTOS 1/4"],
    [/^POINT ALIGN 1\/2$/, "PONTILLESZTÉS 1/2"],
    [/^: click a distinctive point on drawing A \(corner, intersection\)\. Tip: zoom in close!$/,
      ": kattints egy jellegzetes pontra az A tervlapon (sarok, metszéspont). Tipp: nagyíts rá!"],
    [/^✓ Snapped to corner\.\s*(.*)$/, "✓ Sarokra illesztve. $1"],
    [/^2-point alignment done: ∠(.+)°\.(.*)$/, (m, a, rest) =>
      "Kétpontos illesztés kész: ∠" + a + "°." + T(rest)],
    [/^⚠ Scale mismatch ~(.+)% — the two drawings are not at the same scale!$/,
      "⚠ Méretarány-eltérés ~$1% — a két terv nem azonos méretarányú!"],
    [/^Point alignment done(.*)$/, (m, rest) =>
      "Pontillesztés kész" + rest.replace("(snapped to corner)", "(sarokra illesztve)")],
    [/^MEASURE: click the (.*)$/, "MÉRÉS: kattints a(z) $1"],
    [/^endpoint of the segment to measure\. \(Esc: exit, Shift\+Measure button: recalibrate\)$/,
      "mérendő szakasz végpontjára. (Esc: kilépés, Shift+Mérés gomb: újrakalibrálás)"],
    [/^MEASURE — calibration (.*)$/, (m, rest) => "MÉRÉS — kalibráció " + T(rest)],
    [/^2\/2: click the OTHER end of the reference segment$/,
      "2/2: kattints a referenciaszakasz MÁSIK végére"],
    [/^1\/2: click one end of a segment with a known length \(e\.g\. a dimension line\)$/,
      "1/2: kattints egy ismert hosszúságú szakasz (pl. méretvonal) egyik végére"],
    [/^Calibrated: 1 drawing unit = (.+) mm\. You can measure now!$/,
      "Kalibrálva: 1 rajzi egység = $1 mm. Most már mérhetsz!"],
    [/^(\d+) uncertain matches hidden$/, "$1 bizonytalan párosítás elrejtve"],
    [/^⚠ This is an AI interpretation of automatic detection( \(with visual inspection\))? — informational only; it does not replace the designer's judgement or visual review of the drawing\. Model: (.+)\.$/,
      (m, v, model) => "⚠ Ez az automatikus észlelés AI-értelmezése" + (v ? " (vizuális vizsgálattal)" : "") +
        " — csak tájékoztató jellegű; nem helyettesíti a tervező szakmai megítélését és a terv vizuális átnézését. Modell: " + model + "."],
    [/^Error: (.*)$/, "Hiba: $1"],
    [/^Anthropic API error \((.*)$/, "Anthropic API-hiba ($1"],
    [/^OpenAI API error \((.*)$/, "OpenAI API-hiba ($1"],
    [/^Source: (.*)$/, "Forrás: $1"],
    [/^(.*) — informational AI interpretation\.$/, "$1 — tájékoztató jellegű AI-értelmezés."],
    [/^Report error: (.*)$/, "Jelentéshiba: $1"],
    [/^Processing error: (.*)$/, "Feldolgozási hiba: $1"],
    [/^Reading (.+)…$/, "Beolvasás: $1…"],
    [/^(.+) has different contents from the saved source\. Clear that source package before replacing it\.$/,
      "A(z) $1 tartalma eltér a mentett forrástól. Cseréje előtt töröld azt a forráscsomagot."],
    [/^(\d+) PDFs? attached to the (old|new) package\. Uncertain filename matches need your selection\.$/,
      (m, n, s) => n + " PDF csatolva a(z) " + (s === "old" ? "régi" : "új") +
        " csomaghoz. A bizonytalan fájlnév-egyezéseknél válassz kézzel."],
    [/^(\d+)\/(\d+) pages · (\d+) findings( · needs attention)?$/,
      (m, a, b, f, att) => a + "/" + b + " oldal · " + f + " találat" + (att ? " · figyelmet igényel" : "")],
    [/^(\d+) PDFs · (\d+) attached$/, "$1 PDF · $2 csatolva"],
    [/^New file for (.*)$/, "Új fájl ehhez: $1"],
    [/^(\d+) unpaired new files$/, "$1 pár nélküli új fájl"],
    [/^(\d+) pairs$/, "$1 pár"],
    [/^Reattach the original PDF: (.*)$/, "Csatold újra az eredeti PDF-et: $1"],
    [/^Text extraction failed on page (\d+): (.*)$/, "A szöveg kinyerése sikertelen a(z) $1. oldalon: $2"],
    [/^Old page (\S+) → $/, "Régi $1. oldal → "],
    [/^Old page (\S+) → new page (\S+)$/, "Régi $1. oldal → új $2. oldal"],
    [/^New page (\S+)$/, "Új $1. oldal"],
    [/^OCR (\d+)%$/, "OCR $1%"],
    [/^Preparing (.+)…$/, "Előkészítés: $1…"],
    [/^Pair (\d+)\/(\d+) · page (\d+)\/(\d+)$/, "$1/$2. pár · $3/$4. oldal"],
    [/^Comparing (.+) · A (\S+) \/ B (\S+)$/, "Összevetés: $1 · A $2 / B $3"],
    [/^Processing finished(.*)\. Review findings before exporting\.$/, (m, f) =>
      "A feldolgozás befejeződött" + f.replace(/ with (\d+) failed pages?/, " ($1 sikertelen oldal)") +
        ". Exportálás előtt nézd át a találatokat."],
    [/^Remove area (\d+)$/, "$1. terület törlése"],
    [/^Show (.*)$/, (m, x) => "Mutasd: " + T(x)],
    [/^(\d+) additional visual regions are not itemized\. Inspect the complete page\.$/,
      "További $1 képi terület nincs tételesen felsorolva. Nézd át a teljes oldalt."],
    [/^(\d+) additional visual regions are not itemized\.$/,
      "További $1 képi terület nincs tételesen felsorolva."],
    [/^(\d+) formatting-only text differences were normalized\.$/,
      "$1 csak formázási szövegeltérés kiszűrve."],
    [/^(\d+) formatting-only differences normalized\.$/, "$1 csak formázási eltérés kiszűrve."],
    [/^(Detection|Match) score (\d+)\/100 · heuristic, not accuracy$/, (m, k, s) =>
      (k === "Detection" ? "Észlelési" : "Egyezési") + " pontszám " + s + "/100 · becslés, nem pontosság"],
    [/^Package · A (\S+) \/ B (\S+)$/, "Csomag · A $1 / B $2"],
    [/^Settings: visual sensitivity (\d+); OCR (enabled \((.+)\)|off); (\d+) package exclusion areas\.$/,
      (m, s, o, l, n) => "Beállítások: képi érzékenység " + s + "; OCR " +
        (l ? "bekapcsolva (" + l + ")" : "kikapcsolva") + "; " + n + " csomagszintű kizárt terület."],
    [/^Page A (\S+) \/ B (\S+) — (.*)$/, (m, a, b, s) => "A " + a + ". / B " + b + ". oldal — " + T(s)],
    [/^Page A (\S+) \/ B (\S+): not processed$/, "A $1. / B $2. oldal: nincs feldolgozva"],
    [/^Review: ([^·]+)(?: · (.*))?$/, (m, r, n) => "Átnézés: " + T(r.trim()) + (n ? " · " + n : "")],
    [/^AI interpretation — (.*)$/, "AI-értelmezés — $1"],
    [/^(TEXT|VISUAL|NUMERIC|OCR) · score (\d+)\/100 · (.*)$/, (m, t, s, r) =>
      ({ TEXT: "SZÖVEG", VISUAL: "KÉPI", NUMERIC: "SZÁM", OCR: "OCR" })[t] + " · pontszám " + s + "/100 · " + T(r)],
    [/^Unpaired new file: (.*)$/, "Pár nélküli új fájl: $1"],
    [/^pdfdiff · (\d+) \/ (\d+)$/, "pdfdiff · $1 / $2"],
  ];

  function T(s) {
    if (lang !== "hu" || typeof s !== "string" || !s) return s;
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const core = m[2].replace(/\s+/g, " ");
    if (!core) return s;
    let r = Object.prototype.hasOwnProperty.call(D, core) ? D[core] : undefined;
    if (r === undefined)
      for (const [re, f] of P) {
        if (!f) continue;
        const x = core.match(re);
        if (x) {
          r = typeof f === "function" ? f(...x) : core.replace(re, f);
          break;
        }
      }
    return r === undefined ? s : m[1] + r + m[3];
  }
  window.pdfdiffT = T;

  // Interface parts whose text comes from the drawings or the user: never translate.
  const SKIP =
    "script,style,textarea,input,.ti-txt,.ti-old,.ti-new,.finding-values,.ai-result > div:not(.ai-warn),pre,code,[data-noi18n]";
  function skip(el) {
    return !el || (el.closest && el.closest(SKIP));
  }
  const ATTRS = ["title", "placeholder", "aria-label"];
  function translateNode(n) {
    if (n.nodeType === 3) {
      if (skip(n.parentElement)) return;
      const t = T(n.nodeValue);
      if (t !== n.nodeValue) n.nodeValue = t;
      return;
    }
    if (n.nodeType !== 1 || skip(n)) return;
    for (const a of ATTRS)
      if (n.hasAttribute(a)) {
        const v = n.getAttribute(a),
          t = T(v);
        if (t !== v) n.setAttribute(a, t);
      }
    const w = document.createTreeWalker(n, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let c = w.nextNode();
    while (c) {
      if (c.nodeType === 3) {
        if (!skip(c.parentElement)) {
          const t = T(c.nodeValue);
          if (t !== c.nodeValue) c.nodeValue = t;
        }
      } else if (!skip(c))
        for (const a of ATTRS)
          if (c.hasAttribute(a)) {
            const v = c.getAttribute(a),
              t = T(v);
            if (t !== v) c.setAttribute(a, t);
          }
      c = w.nextNode();
    }
  }

  const HELP_HU = `
<div class="step"><div class="sn">1</div><div class="sc"><h3>Töltsd be a két PDF-et</h3><p>Húzd be a fájlokat, vagy kattints a feltöltőmezőkre. <strong>A = régi változat</strong>, <strong>B = új változat</strong>. Bármilyen PDF jó: tervlap, szöveges dokumentum, vegyes tartalom. A többoldalas PDF-eknél a <span class="kbd">◀</span> <span class="kbd">▶</span> gombokkal vagy a <span class="kbd">←</span> <span class="kbd">→</span> billentyűkkel lapozhatsz.</p></div></div>
<div class="step"><div class="sn">2</div><div class="sc"><h3>Navigálás — nagyítás és mozgatás</h3><p><strong>Egérgörgő</strong> = nagyítás (a kurzor körül). <strong>Húzás</strong> (bal gomb) = mozgatás. Mobilon: <strong>csippentés</strong> = nagyítás, <strong>egyujjas húzás</strong> = mozgatás. A PDF-ek <strong>vektoros minőségben</strong> jelennek meg — bármennyire nagyíthatsz, a szöveg és a vonalak élesek maradnak. Az éles újrarajzolás közben „Megjelenítés…” jelzés látszik.</p></div></div>
<div class="step"><div class="sn">3</div><div class="sc"><h3>Összevetés — 3 mód</h3><div class="modes-g">
<div class="mc"><div class="mn">Rárakás</div><p>A két PDF egymásra rajzolva. Az <strong>átlátszóság-csúszka</strong> szabályozza, mennyire látszik a B. A <strong>Villogtatás</strong> gomb ki-be kapcsolja a B-t — így vehetők észre leggyorsabban az apró eltérések (szövegváltozás, méretmódosítás).</p></div>
<div class="mc"><div class="mn">Egymás mellett</div><p>Az A és a B egymás mellett, azonos nagyításban. Természetes vizuális összevetés.</p></div>
<div class="mc"><div class="mn">Csúszka</div><p>Húzható függőleges elválasztó: bal oldalon az A, jobb oldalon a B. Tervlapokhoz ideális — az eltérések a vonal mentén azonnal feltűnnek.</p></div>
</div></div></div>
<div class="step"><div class="sn">4</div><div class="sc"><h3>Kézi illesztés</h3><p>Ha a két PDF <strong>eltérő koordináta-rendszerben</strong> készült (más origó, papírméret vagy plotteltolás): a <strong>⊞ Illesztés</strong> gombbal húzd a B réteget az A-ra. A narancssárga, szaggatott B réteget <strong>egérrel</strong> mozgasd, finomhangolás: <span class="kbd">nyílbillentyűk</span> (1 px), <span class="kbd">Shift+nyíl</span> = 10 px. <strong>Pixelpontos illesztéshez</strong> használd a <strong>⌖ Pontillesztés</strong> funkciót: nagyíts rá, kattints egy jellegzetes pontra (sarok, metszéspont) az A-n, majd ugyanarra a B-n — az eszköz pontosan egymásra illeszti őket. <strong>Elforgatott vagy ferde szkenekhez</strong> a forgatógombok (⟲/⟳ 90° álló↔fekvő, ⟲/⟳ 1° finomhangolás, <span class="kbd">Shift</span>+kattintás = 0,1°) vagy a <strong>⌖⌖ Kétpontos</strong> illesztés való, amely két pontpárból forgatást ÉS eltolást számol. A „Minden oldal” az illesztést minden oldalra alkalmazza. Kilépés: <strong>Enter</strong> vagy <strong>✓ Kész</strong>.</p></div></div>
<div class="step"><div class="sn">5</div><div class="sc"><h3>Szövegeltérés — automatikus felirat-összevetés <span style="color: var(--cyn)">(fő funkció)</span></h3><p>A <strong>Szövegeltérés</strong> gomb mindkét terv <strong>összes szöveges feliratát</strong> beolvassa (méretek, szintek, megjegyzések, megnevezések), párosítja őket, és listázza, <strong>mi módosult, mi új és mi törlődött</strong> — pl. „25,0 × 5,0 m → 25,0 × 6,0 m”. A párosítás <strong>szöveges horgonypontokkal illeszt</strong>, így akkor is működik, ha a két terv <strong>eltolt koordináta-rendszerben</strong> van. Minden eltérés kap egy <strong>100-as skálájú becsült egyezési pontszámot</strong>, a bizonytalan párosítások elrejthetők, és egy tételre kattintva a terv odanagyít. Valódi szövegréteg kell a PDF-ben (a CAD-exportokban általában van).</p></div></div>
<div class="step"><div class="sn">6</div><div class="sc"><h3>AI-összefoglaló <span style="color: var(--ac2)">(fő funkció)</span></h3><p>A szövegeltérés-panelen az <strong>AI</strong> gomb a talált változásokból <strong>szakmai összefoglalót</strong> készít: megnevezi az érintett elemet (pl. „a csapadékvíz-tározó megnőtt”), kategorizálja a változásokat, értékeli a jelentőségüket, és jelzi, mit érdemes ellenőrizni. <strong>Claude (Anthropic)</strong> vagy <strong>ChatGPT (OpenAI)</strong> modellel működik, saját API-kulccsal. <strong>Adatvédelem:</strong> alapból csak a szöveges eltérések mennek el (maga a terv soha), és küldés előtt pontosan látod, mi kerül elküldésre. A változásokat a determinisztikus motor találja meg — az AI csak értelmezi őket.</p></div></div>
<div class="step"><div class="sn">7</div><div class="sc"><h3>Mérés, jelölés, exportálás</h3><p><strong>Mérés:</strong> egyszer kalibrálj egy ismert hosszra (pl. méretvonal), utána bármilyen valós távolságot mérhetsz a terven. A <strong>rajzeszközökkel</strong> (vonal, téglalap, kör, nyíl, szöveg) kézzel jelölheted az eltéréseket. <strong>↩</strong> = visszavonás, <strong>✕</strong> = törlés. Az <strong>Exportálás</strong> PNG-be menti az aktuális nézetet a jelölésekkel. A <strong>Jelentés</strong> (a szövegeltérés-panelen) letölthető PDF-et készít az összes változásról — az AI-összefoglalóval, ha futtattad.</p></div></div>
<div class="step"><div class="sn">8</div><div class="sc"><h3>Kötegelt munkaterület</h3><p>A <strong>Kötegelt munkaterületen</strong> két PDF-mappát vagy ZIP-fájlt importálhatsz, átnézheted az automatikus fájlnév- és oldalpárosítást, és minden oldalt összevethetsz. Megjegyzéseket fűzhetsz a találatokhoz, területeket zárhatsz ki, a szkennelt oldalakon szövegfelismerést (OCR) kapcsolhatsz be, majd csomagjelentést exportálhatsz vagy elmentheted a projektet.<br /><br />• A <strong>Szövegeltérés</strong> a méret- és feliratváltozások jelöltlistáját adja — eltolt koordináták mellett is.<br />• A <strong>Villogtatás</strong> a képi/geometriai eltérésekhez a legjobb — az emberi szem kiválóan észreveszi a villanást.<br />• Javasolt munkamenet: <strong>Szövegeltérés</strong> a feliratokhoz → <strong>Villogtatás</strong> a geometriához → <strong>AI</strong> az összefoglalóhoz → <strong>Jelentés</strong> az egyeztetéshez.<br />• A szövegeltérés-panel <strong>◀ ▶</strong> gombjaival ellenőrzőlistaként léptetheted végig a változásokat.<br />• Rajzeszköz használata közben a <span class="kbd">Szóköz</span> nyomva tartásával mozgathatod a tervet.</p></div></div>
<div class="priv"><span>•</span><span><strong>A PDF-összevetés és az OCR a böngésződben fut.</strong> Az opcionális AI a kiválasztott eltéréseket — és ha bekapcsolod, a tervképeket — a választott szolgáltatónak küldi. A kizárt területeket kitakarjuk.</span></div>`;

  function addToggle() {
    const help = document.getElementById("helpB");
    if (!help || document.getElementById("langB")) return;
    const b = document.createElement("button");
    b.className = "b";
    b.id = "langB";
    b.setAttribute("data-noi18n", "");
    b.textContent = lang === "hu" ? "EN" : "HU";
    b.title = lang === "hu" ? "Switch to English" : "Váltás magyarra";
    b.addEventListener("click", () => {
      try {
        localStorage.setItem(KEY, lang === "hu" ? "en" : "hu");
      } catch (e) {}
      location.reload();
    });
    help.insertAdjacentElement("afterend", b);
  }

  function patchLibraries() {
    const api = window.jspdf && window.jspdf.jsPDF && window.jspdf.jsPDF.API;
    if (api && !api.__pdfdiffI18n) {
      api.__pdfdiffI18n = true;
      const text = api.text;
      api.text = function (t, ...a) {
        return text.call(this, Array.isArray(t) ? t.map(T) : T(t), ...a);
      };
      const split = api.splitTextToSize;
      if (split)
        api.splitTextToSize = function (t, ...a) {
          return split.call(this, T(t), ...a);
        };
      const auto = api.autoTable;
      if (auto)
        api.autoTable = function (opts, ...a) {
          if (opts && Array.isArray(opts.head))
            opts = Object.assign({}, opts, {
              head: opts.head.map((r) =>
                Array.isArray(r) ? r.map((c) => (typeof c === "string" ? T(c) : c)) : r,
              ),
            });
          return auto.call(this, opts, ...a);
        };
    }
  }

  function start() {
    addToggle();
    if (lang !== "hu") return;
    document.documentElement.lang = "hu";
    const bd = document.querySelector("#howto .modal-bd");
    if (bd) bd.innerHTML = HELP_HU;
    const helpTitle = document.querySelector("#howto h2");
    helpTitle && (helpTitle.textContent = D["pdfdiff — How to use"]);
    translateNode(document.body);
    new MutationObserver((list) => {
      for (const m of list) {
        if (m.type === "characterData") translateNode(m.target);
        else if (m.type === "attributes") translateNode(m.target);
        else m.addedNodes.forEach(translateNode);
      }
    }).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
    patchLibraries();
  }

  if (lang === "hu") {
    for (const name of ["alert", "confirm", "prompt"]) {
      const orig = window[name].bind(window);
      window[name] = (msg, ...a) => orig(T(msg), ...a);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", start);
  else start();
})();
