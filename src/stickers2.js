/* edition: 'compact' (core app, no StickerLab design studio) or 'expanded' (everything) */
const MS_COMPACT = true; // StickerLab is now a separate app: MolSketch keeps the simple sticker tool
if (MS_COMPACT) { document.documentElement.classList.add('ms-compact'); }
/* ===== Stickers 2: two-step browser (sticker → language), molecule stickers, StickerLab studio bridge ===== */

/* ---- molecule objects (from the canvas) as sticker art ---- */
const _stkMolSVG2 = stkMolSVG;
stkMolSVG = function (smi, box) {
  if (typeof smi === 'string') return _stkMolSVG2(smi, box);
  const m = smi; if (!m || !m.atoms || !m.atoms.length) return '';
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; m.atoms.forEach(a => { x0 = Math.min(x0, a.x); x1 = Math.max(x1, a.x); y0 = Math.min(y0, a.y); y1 = Math.max(y1, a.y); });
  const pad = BL * 0.7, w = x1 - x0 + 2 * pad, h = y1 - y0 + 2 * pad, k = Math.min(box.w / w, box.h / h);
  const prev = { c: S.style.colorAtoms, f: S.style.font, w: S.style.bondW }; S.style.colorAtoms = true; S.style.bondW = Math.min(9, 2.6 / Math.max(k, 0.2)); S.style.font = Math.min(40, Math.max(9, 15 / Math.max(k, 0.3)));
  let body; try { body = renderMolRaw({ atoms: m.atoms.map(a => ({ ...a, hl: undefined })), bonds: m.bonds.map(b => ({ ...b, hl: undefined })), items: [] }, { noHalo: true }); } finally { S.style.colorAtoms = prev.c; S.style.font = prev.f; S.style.bondW = prev.w; }
  return `<g transform="translate(${f1(box.x + (box.w - w * k) / 2)} ${f1(box.y + (box.h - h * k) / 2)}) scale(${f1(k * 100) / 100}) translate(${f1(-x0 + pad)} ${f1(-y0 + pad)})">${body}</g>`;
};
const MOL_DESIGNS = [['molecule', 'Rounded'], ['molbadge', 'Badge'], ['molcard', 'Card'], ['molbubble', 'Mascot says'], ['molheart', 'Heart'], ['molhex', 'Hexagon'], ['molflask', 'In a flask'], ['molstamp', 'Stamp']];
const _stickerBody2 = stickerBody;
stickerBody = function (sp) {
  const molSrc = sp.mol || sp.smi;
  if (!/^mol(bubble|heart|hex|flask|stamp)$/.test(sp.design || '')) return sp.mol ? _stickerBody2(Object.assign({}, sp, { smi: sp.mol })) : _stickerBody2(sp);
  const P = STK_PAL[sp.pal || 0], [liq, acc, ink, paper] = P, L = sp.lang || 'en', T = sp.text || '';
  switch (sp.design) {
    case 'molbubble': return `<path d="M50 8h138q8 0 8 8v108q0 8-8 8H112l-26 22 4-22H50q-8 0-8-8V16q0-8 8-8z" fill="${paper}" stroke="${OUT}" stroke-width="4"/>${stkMolSVG(molSrc, { x: 52, y: 14, w: 134, h: 84 })}${stkText(T, L, 119, 114, 130, 22, liq, { maxLines: 1 })}<g transform="translate(-4 104) scale(.5)">${stkArt('flask', P, sp.face)}</g>`;
    case 'molheart': return `<path d="M100 186C30 136 6 104 6 64 6 30 32 10 58 10c18 0 32 10 42 26 10-16 24-26 42-26 26 0 52 20 52 54 0 40-24 72-94 122z" fill="${paper}" stroke="${liq}" stroke-width="8"/>${stkMolSVG(molSrc, { x: 40, y: 30, w: 120, h: 86 })}${stkText(T, L, 100, 134, 104, 28, liq, { maxLines: 2 })}`;
    case 'molhex': return `<path d="M100 6l86 48v92l-86 48-86-48V54z" fill="${liq}" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/><path d="M100 22l70 39v78l-70 39-70-39V61z" fill="#fff"/>${stkMolSVG(molSrc, { x: 42, y: 40, w: 116, h: 88 })}${stkText(T, L, 100, 148, 100, 24, ink, { maxLines: 1 })}`;
    case 'molflask': return `<path d="M74 8h52v14h-6v44l58 96q8 18-12 26H34q-20-8-12-26l58-96V22h-6z" fill="#e0f2fe" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/><path d="M52 108h96l26 50q6 14-10 20H36q-16-6-10-20z" fill="${acc}" opacity=".55"/>${stkMolSVG(molSrc, { x: 40, y: 98, w: 120, h: 70 })}${stkText(T, L, 100, 46, 90, 30, ink, { stroke: '#fff', maxLines: 2 })}`;
    case 'molstamp': return `<circle cx="100" cy="100" r="92" fill="${liq}" stroke="${OUT}" stroke-width="5"/><circle cx="100" cy="100" r="70" fill="#fff" stroke="${OUT}" stroke-width="3" stroke-dasharray="5 4"/>${stkMolSVG(molSrc, { x: 46, y: 50, w: 108, h: 80 })}${stkText(T, L, 100, 145, 92, 20, ink, { maxLines: 1 })}<text x="100" y="186" text-anchor="middle" font-size="11" font-family="Arial" font-weight="bold" fill="#fff">★ MOLECULE ★</text>`;
  }
};


/* new stickers go into free space beside the drawing, in a tidy grid, instead of on top of it */
let STK_SPOT = { n: 0, doc: null, cnt: -1 };
function stkFreeSpot(w, h) {
  let bb = null; try { bb = contentBBox(); } catch (_) { }
  const c = viewCenter(); if (!bb) { STK_SPOT.n = 0; return { x: c.x, y: c.y }; }
  // start a new block beside the drawing when the document changed, items were removed, or the block is full
  if (STK_SPOT.doc !== D() || D().items.length < STK_SPOT.cnt || STK_SPOT.n >= 20 || STK_SPOT.n === 0) { STK_SPOT.doc = D(); STK_SPOT.n = 0; STK_SPOT.bx = bb.x + bb.w + 50; STK_SPOT.by = bb.y; }
  const i = STK_SPOT.n++, col = i % 4, row = Math.floor(i / 4); STK_SPOT.cnt = D().items.length + 1;
  return { x: STK_SPOT.bx + col * 160 + w / 2, y: STK_SPOT.by + row * 160 + h / 2 };
}
const _placeStickerFS = placeSticker;
placeSticker = function (sp) {
  _placeStickerFS(sp);
  const it = D().items[D().items.length - 1]; if (!it || it.type !== 'sticker') return;
  D().items.pop(); const p = stkFreeSpot(it.size, it.size); D().items.push(it); it.x = p.x; it.y = p.y; changed();
};

/* ---- molecule → sticker maker ---- */
function canvasMolecule() {
  let all; try { all = selectionMol(); } catch (_) { all = null; }
  if (!all || !all.atoms.length) return null;
  const frs = fragmentsOf(all).sort((a, b) => b.atoms.length - a.atoms.length);
  const f = frs[0]; let formula = '', smi = '';
  try { formula = molProps(f).formula; } catch (_) { }
  try { smi = writeSMILES(f); } catch (_) { }
  const known = STK_MOLS.find(m => { try { const t = parseSMILES(m[1]); return writeSMILES(t) === smi; } catch (_) { return false; } });
  return { mol: { atoms: f.atoms.map(a => ({ ...a })), bonds: f.bonds.map(b => ({ ...b })) }, formula, smi, name: known ? known[0] : '' };
}
function openMolSticker(pre) {
  loadFonts();
  const cm = pre || canvasMolecule();
  if (!cm) { toast('Draw a molecule first (or select one) — then make it a sticker'); return; }
  const sp = { custom: true, kind: 'mol', mol: cm.mol, smiles: cm.smi, design: 'molbadge', pal: 3, face: 'happy', lang: 'en', text: cm.name || cm.formula, en: cm.smi };
  openModal('🧬 Make your molecule a sticker', `<div class="stkmake"><div>
    <label class="small">Caption (name, formula or any text — any language)</label><input class="field" id="mkT" value="${esc(sp.text)}">
    <div class="stkchips" style="margin-top:4px"><button id="mkF">Use formula ${esc(cm.formula)}</button><button id="mkN">No caption</button></div>
    <label class="small">Design</label><div class="stkchips" id="mkD">${MOL_DESIGNS.map(([d, n]) => `<button data-d="${d}">${n}</button>`).join('')}</div>
    <label class="small">Mascot face (“Mascot says” design)</label><div class="stkchips" id="mkFa">${STK_FACES.map(f => `<button data-f="${f}">${f}</button>`).join('')}</div>
    <label class="small">Colours</label><div class="stkchips" id="mkP">${STK_PAL.map((p, i) => `<button data-p="${i}" style="padding:0 6px"><span class="chip" style="background:${p[0]}"></span><span class="chip" style="background:${p[1]}"></span></button>`).join('')}</div>
    <p class="small mono" style="word-break:break-all">${esc(cm.smi)}</p></div>
    <div><div class="smprev" id="mkPrev"></div><div class="stkall" id="mkAll"></div></div></div>`, { cls: 'wide', foot: '<button class="btn" id="mkSL">🎨 Style it in StickerLab…</button><button class="btn" onclick="closeModal()">Cancel</button><button class="btn" id="mkAllB">Add all 8 designs</button><button class="btn pri" id="mkOk">Add sticker</button>' });
  const lang = t => /[\u0600-\u06FF]/.test(t) ? 'ar' : /[\u3040-\u30ff]/.test(t) ? 'ja' : /[\u4e00-\u9fff]/.test(t) ? 'zh' : /[\uac00-\ud7af]/.test(t) ? 'ko' : /[\u0900-\u097F]/.test(t) ? 'hi' : /[\u0400-\u04FF]/.test(t) ? 'ru' : 'en';
  const prev = () => {
    sp.lang = lang(sp.text); $('#mkPrev').innerHTML = stickerThumb(sp, 250);
    $('#mkAll').innerHTML = MOL_DESIGNS.map(([d]) => `<button class="stk" data-d="${d}" title="${d}">${stickerThumb(Object.assign({}, sp, { design: d }), 62)}</button>`).join('');
    document.querySelectorAll('#mkD [data-d]').forEach(b => b.classList.toggle('on', b.dataset.d === sp.design));
    document.querySelectorAll('#mkFa [data-f]').forEach(b => b.classList.toggle('on', b.dataset.f === sp.face));
    document.querySelectorAll('#mkP [data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === sp.pal));
  };
  $('#mkT').oninput = e => { sp.text = e.target.value; prev(); };
  $('#mkF').onclick = () => { sp.text = cm.formula; $('#mkT').value = sp.text; prev(); };
  $('#mkN').onclick = () => { sp.text = ''; $('#mkT').value = ''; prev(); };
  $('#mkD').onclick = e => { const b = e.target.closest('[data-d]'); if (b) { sp.design = b.dataset.d; prev(); } };
  $('#mkAll').onclick = e => { const b = e.target.closest('[data-d]'); if (b) { sp.design = b.dataset.d; prev(); } };
  $('#mkFa').onclick = e => { const b = e.target.closest('[data-f]'); if (b) { sp.face = b.dataset.f; prev(); } };
  $('#mkP').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { sp.pal = +b.dataset.p; prev(); } };
  $('#mkOk').onclick = () => { closeModal(); placeSticker(JSON.parse(JSON.stringify(sp))); };
  $('#mkAllB').onclick = () => { closeModal(); MOL_DESIGNS.forEach(([d], i) => { placeSticker(JSON.parse(JSON.stringify(Object.assign({}, sp, { design: d, pal: (sp.pal + i) % STK_PAL.length })))); }); };
  $('#mkSL').onclick = () => { closeModal(); openStudio({ type: 'ms-mol', smiles: cm.smi, name: sp.text }); };
  prev();
}

/* ---- two-step library: 1) pick the sticker  2) pick the language & design ---- */
const STK_GROUP_CATS = [['phrases', '⚗️ Chemistry phrases'], ['arabic', 'عامية · Arabic expressions'], ['molecules', '🧬 Molecules'], ['elements', '🔤 Elements'], ['words', '🧩 Element words'], ['safety', '◆ GHS safety']];
let STK_GROUPS = null;
function stkGroups() {
  if (STK_GROUPS) return STK_GROUPS;
  const G = new Map();
  stkInstances().forEach((inst, i) => {
    let g = G.get(inst.p); const cat = inst.kind === 'word' ? 'words' : inst.cat;
    if (!g) { g = { p: inst.p, cat, kind: inst.kind, insts: {}, search: '' }; G.set(inst.p, g); }
    g.insts[inst.lang] = i; g.search += ' ' + inst.text.toLowerCase() + ' ' + (inst.en || '').toLowerCase();
  });
  STK_GROUPS = [...G.values()]; return STK_GROUPS;
}
function stkDesignsFor(kind) { return kind === 'phrase' ? STK_DESIGNS : kind === 'mol' ? MOL_DESIGNS.map(d => d[0]) : kind === 'element' ? ['tile', 'tilecirc', 'tilefun'] : kind === 'word' ? ['tiles', 'tilesbanner'] : ['ghs', 'ghscard']; }
function stkGroupSpec(g, lang, design, pal) {
  const I = stkInstances(), i = g.insts[lang] != null ? g.insts[lang] : g.insts.en != null ? g.insts.en : Object.values(g.insts)[0], base = stkSpec(i);
  return Object.assign({}, base, { custom: true, design: design || base.design, pal: pal != null ? pal : base.pal });
}
const STK2 = { cat: 'phrases', pref: (() => { try { return localStorage.getItem('molsketch.stkLang') || 'en'; } catch (_) { return 'en'; } })(), q: '', group: null, pal: null, face: null };
/* ===== Sticker Studio: ONE window = sticker library (10,000+ MolSketch stickers + every StickerLab example) + StickerLab designer ===== */
const SL = { el: null, frame: null, ready: false, queue: [], cat: null, catalog: [], catReq: false, tab: 'library' };
function slPost(msg) { if (SL.ready && SL.frame) SL.frame.contentWindow.postMessage(msg, '*'); else SL.queue.push(msg); }
async function drawingPNG() { const s = exportSVG(false, 1); if (!s) return null; const c = await svgToCanvas(s, 3); return c.toDataURL('image/png'); }
function studioEnsure() {
  if (SL.el) return SL.el;
  const el = document.createElement('div'); el.id = 'slOverlay';
  el.innerHTML = `<div class="slbar"><b>🧪 Stickers</b>
      <div class="sltabs"><button data-t="library" class="on">📚 Library <span class="n" id="slCount"></span></button><button data-t="studio">🎨 Design studio</button></div>
      <span style="flex:1"></span>
      <button class="btn sm" id="slMol" title="Turn the molecule on your canvas into a sticker">🧬 My molecule → sticker</button><button class="btn sm" id="slArt" title="Import your whole drawing into the design studio">🖼 My drawing → studio</button><button class="btn sm pri" id="slClose">✓ Back to canvas</button></div>
    <div class="slpane" id="stkPane"></div>
    <div class="slpane slframe" id="slFramePane" hidden><div class="slload" id="slLoad">Loading the design studio…</div><iframe id="slFrame" title="StickerLab design studio" allow="clipboard-write"></iframe></div>`;
  document.body.appendChild(el); SL.el = el; SL.frame = el.querySelector('iframe');
  if (!MS_COMPACT) SL.frame.src = 'stickerlab.html'; // loads in the background so the library can show its examples
  el.querySelector('.sltabs').onclick = e => { const b = e.target.closest('[data-t]'); if (b) studioTab(b.dataset.t); };
  $('#slClose').onclick = () => el.classList.remove('on');
  $('#slMol').onclick = () => { const cm = canvasMolecule(); if (!cm) return toast('Draw or select a molecule on the canvas first'); el.classList.remove('on'); openMolSticker(cm); };
  $('#slArt').onclick = async () => { const png = await drawingPNG(); if (!png) return toast('The canvas is empty'); studioTab('studio'); slPost({ type: 'ms-art', png, name: 'MolSketch drawing' }); toast('Drawing imported into the design studio'); };
  return el;
}
function studioTab(t) {
  SL.tab = t; studioEnsure();
  SL.el.querySelectorAll('.sltabs [data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === t));
  $('#stkPane').hidden = t !== 'library'; $('#slFramePane').hidden = t !== 'studio';
}
function openStudio(msg) { if (MS_COMPACT) { openStickers(); toast('For finishes, shapes and motion, use the separate StickerLab app'); return; } studioEnsure(); SL.el.classList.add('on'); studioTab('studio'); if (msg) slPost(msg); }
function slCatalog() { if (MS_COMPACT) return; if (!SL.catReq) { SL.catReq = true; slPost({ type: 'ms-catalog' }); } }

openStickers = function (opt = {}) {
  loadFonts(); studioEnsure(); SL.el.classList.add('on'); studioTab('library'); slCatalog();
  if (opt.cat) { STK2.cat = opt.cat === 'all' ? 'phrases' : opt.cat; STK2.slcat = null; STK2.q = ''; } if (opt.lang) STK2.pref = opt.lang; STK2.group = null;
  const G = stkGroups(), count = c => G.filter(g => g.cat === c).length;
  const pane = $('#stkPane');
  pane.innerHTML = `<div class="stkwrap">
    <div class="stk2top"><div class="stksearch"><span>🔍</span><input id="stkQ" placeholder="Search stickers in any language — coffee, معلش, 化学, caffeine, gold…" value="${esc(STK2.q)}" autocomplete="off"><button id="stkQx" title="Clear">×</button></div>
      <label class="small stklang">Show in <select id="stkPref">${STK_LANGS.map(([k, n]) => `<option value="${k}" ${k === STK2.pref ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
    <div class="stkchips stkcats" id="stkCats"><span class="grp-l">Text & chemistry</span>${STK_GROUP_CATS.map(([k, n]) => `<button data-c="${k}">${n} <span class="n">${count(k)}</span></button>`).join('')}</div>
    <div class="stkchips stkcats" id="slCats"><span class="grp-l">Studio art</span><span class="small" id="slWait">loading examples…</span></div>
    <div class="stkchips"><button data-c="mine" class="hot" id="chMine">🧬 My molecule → sticker</button><button class="hot" id="chMake">✏️ Make your own text sticker</button><button class="hot" id="chStudio">🎨 Open the design studio</button><button id="chRand">🎲 Random</button></div>
    <div class="stkstep" id="stkStep"></div></div>`;
  const step = $('#stkStep');
  const nameIn = (g, L) => { const I = stkInstances(); const i = g.insts[L] != null ? g.insts[L] : g.insts.en != null ? g.insts.en : Object.values(g.insts)[0]; return I[i]; };
  const slTile = o => `<div class="stk sltile" data-id="${esc(o.id)}" title="${esc(o.name)} · ${esc(o.cat)} — click to add"><img src="${o.png}" alt="${esc(o.name)}" loading="lazy"><span class="cap">${esc(o.name)}</span><button class="sled" data-ed="${esc(o.id)}" title="Edit in the design studio (finishes, shapes, text, motion)">✎</button></div>`;
  const drawSLCats = () => {
    const box = $('#slCats'); if (!box) return; if (!SL.catalog.length) return;
    const cats = [...new Set(SL.catalog.map(o => o.cat))];
    box.innerHTML = `<span class="grp-l">Studio art</span>` + cats.map(c => `<button data-sc="${esc(c)}" class="${STK2.slcat === c && !STK2.q ? 'on' : ''}">${esc(c)} <span class="n">${SL.catalog.filter(o => o.cat === c).length}</span></button>`).join('');
    const n = $('#slCount'); if (n) n.textContent = (STK_TOTAL + SL.catalog.length).toLocaleString() + '+';
  };
  SL.redraw = () => { drawSLCats(); if (!STK2.group) showGrid(); };
  const showGrid = () => {
    STK2.group = null; const q = STK2.q.trim().toLowerCase();
    const list = q ? G.filter(g => g.search.includes(q)) : STK2.slcat ? [] : G.filter(g => g.cat === STK2.cat);
    const sl = q ? SL.catalog.filter(o => o.search.includes(q)) : STK2.slcat ? SL.catalog.filter(o => o.cat === STK2.slcat) : [];
    document.querySelectorAll('#stkCats [data-c]').forEach(b => b.classList.toggle('on', !q && !STK2.slcat && b.dataset.c === STK2.cat));
    drawSLCats();
    step.innerHTML = `<div class="small stkhint">${q ? `<b>${list.length + sl.length}</b> stickers match “${esc(STK2.q)}” (all languages and the studio art). ` : ''}${STK2.slcat && !q ? '<b>Click</b> to add a studio sticker to your canvas · <b>✎</b> opens it in the design studio for finishes, shapes, text and motion.' : '<b>Step 1</b> — pick a sticker. <b>Step 2</b> — choose its language and design.'}</div>
      ${list.length ? `<div class="stkgrid g1">${list.map(g => { const inst = nameIn(g, STK2.pref); return `<button class="stk stkgrp" data-p="${g.p}" title="${esc(inst.text)}${inst.en && inst.en !== inst.text ? ' — ' + esc(inst.en) : ''}">${stickerThumb(stkGroupSpec(g, STK2.pref), 96)}<span class="cap" dir="auto">${esc(inst.text)}</span><span class="nl">${Object.keys(g.insts).length > 1 ? Object.keys(g.insts).length + ' languages' : (STK_LANGS.find(l => l[0] === Object.keys(g.insts)[0]) || [, ''])[1]}</span></button>`; }).join('')}</div>` : ''}
      ${q && sl.length ? '<div class="small stkhint"><b>Studio art</b></div>' : ''}${sl.length ? `<div class="stkgrid g1 slgrid">${sl.map(slTile).join('')}</div>` : ''}
      ${!list.length && !sl.length ? `<p class="small">${STK2.slcat && !SL.catalog.length ? 'The studio examples are still loading…' : 'No stickers match. Try another word, or make your own.'}</p>` : ''}`;
  };
  const showGroup = g => {
    STK2.group = g; const langs = STK_LANGS.filter(([k]) => g.insts[k] != null); let L = g.insts[STK2.pref] != null ? STK2.pref : langs[0][0];
    const designs = stkDesignsFor(g.kind);
    const draw = () => {
      const inst = nameIn(g, L);
      step.innerHTML = `<div class="stk2head"><button class="btn sm" id="stkBack">← All stickers</button><div><b dir="auto" style="font-size:16px">${esc(inst.text)}</b>${inst.en && inst.en !== inst.text ? `<span class="small"> — ${esc(inst.en)}</span>` : ''}</div></div>
        <div class="small stkhint"><b>Step 2</b> — choose a language${langs.length > 1 ? '' : ' (this sticker has one)'}, then click a design to add it to the canvas.</div>
        <div class="stkchips stklangs" id="stkL">${langs.map(([k, n]) => `<button data-l="${k}" class="${k === L ? 'on' : ''}">${n}</button>`).join('')}</div>
        <div class="stkchips" id="stkP"><span class="small" style="align-self:center">Colours:</span><button data-p="-1" class="${STK2.pal == null ? 'on' : ''}">Mixed</button>${STK_PAL.map((p, i) => `<button data-p="${i}" class="${STK2.pal === i ? 'on' : ''}" style="padding:0 6px"><span class="chip" style="background:${p[0]}"></span><span class="chip" style="background:${p[1]}"></span></button>`).join('')}</div>
        <div class="stkgrid g2">${designs.map((d, j) => { const sp = stkGroupSpec(g, L, d, STK2.pal != null ? STK2.pal : (g.p + j * 5) % STK_PAL.length); return `<button class="stk" data-d="${d}" data-pal="${sp.pal}" title="${d}">${stickerThumb(sp, 118)}</button>`; }).join('')}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:10px 0">${langs.length > 1 ? `<button class="btn sm" id="stkAllL">Add this sticker in all ${langs.length} languages</button>` : ''}<button class="btn sm" id="stkAllD">Add all ${designs.length} designs</button></div>`;
      $('#stkBack').onclick = showGrid;
      $('#stkL').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; L = b.dataset.l; STK2.pref = L; try { localStorage.setItem('molsketch.stkLang', L); } catch (_) { } const sel = $('#stkPref'); if (sel) sel.value = L; draw(); };
      $('#stkP').onclick = e => { const b = e.target.closest('[data-p]'); if (!b) return; STK2.pal = +b.dataset.p < 0 ? null : +b.dataset.p; draw(); };
      step.querySelector('.g2').onclick = e => { const b = e.target.closest('[data-d]'); if (!b) return; placeSticker(stkGroupSpec(g, L, b.dataset.d, +b.dataset.pal)); };
      const allL = $('#stkAllL'); if (allL) allL.onclick = () => { langs.forEach(([k], i) => placeSticker(stkGroupSpec(g, k, designs[(g.p + i) % designs.length], (g.p + i * 3) % STK_PAL.length))); toast(`${langs.length} stickers added to the canvas`); };
      $('#stkAllD').onclick = () => { designs.forEach((d, j) => placeSticker(stkGroupSpec(g, L, d, STK2.pal != null ? STK2.pal : (g.p + j * 5) % STK_PAL.length))); toast(`${designs.length} stickers added to the canvas`); };
    };
    draw();
  };
  step.onclick = e => {
    const ed = e.target.closest('[data-ed]'); if (ed) { e.stopPropagation(); studioTab('studio'); slPost({ type: 'ms-edit', id: ed.dataset.ed }); return; }
    const t = e.target.closest('.sltile'); if (t) { slPost({ type: 'ms-place', id: t.dataset.id }); return; }
    const b = e.target.closest('.stkgrp'); if (!b) return; const g = G.find(x => x.p === +b.dataset.p); if (g) showGroup(g);
  };
  $('#stkCats').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; STK2.cat = b.dataset.c; STK2.slcat = null; STK2.q = ''; $('#stkQ').value = ''; showGrid(); };
  $('#slCats').onclick = e => { const b = e.target.closest('[data-sc]'); if (!b) return; STK2.slcat = b.dataset.sc; STK2.q = ''; $('#stkQ').value = ''; showGrid(); };
  $('#chMine').onclick = () => { SL.el.classList.remove('on'); openMolSticker(); };
  $('#chMake').onclick = () => { SL.el.classList.remove('on'); openStickerMaker(); };
  $('#chStudio').onclick = () => studioTab('studio');
  $('#chRand').onclick = () => { if (SL.catalog.length && Math.random() < 0.4) { slPost({ type: 'ms-place', id: SL.catalog[Math.floor(Math.random() * SL.catalog.length)].id }); return; } const g = G[Math.floor(Math.random() * G.length)], ds = stkDesignsFor(g.kind); placeSticker(stkGroupSpec(g, STK2.pref, ds[Math.floor(Math.random() * ds.length)], Math.floor(Math.random() * STK_PAL.length))); };
  let t; $('#stkQ').oninput = e => { clearTimeout(t); t = setTimeout(() => { STK2.q = e.target.value; showGrid(); }, 150); };
  $('#stkQx').onclick = () => { STK2.q = ''; $('#stkQ').value = ''; showGrid(); $('#stkQ').focus(); };
  $('#stkPref').onchange = e => { STK2.pref = e.target.value; try { localStorage.setItem('molsketch.stkLang', STK2.pref); } catch (_) { } STK2.group ? showGroup(STK2.group) : showGrid(); };
  showGrid(); setTimeout(() => { const q = $('#stkQ'); if (q) q.focus(); }, 50);
};

window.addEventListener('message', e => {
  if (!SL.frame || e.source !== SL.frame.contentWindow) return; const m = e.data || {};
  if (m.type === 'sl-ready') { SL.ready = true; const l = $('#slLoad'); if (l) l.remove(); SL.queue.splice(0).forEach(x => SL.frame.contentWindow.postMessage(x, '*')); }
  if (m.type === 'sl-catalog' && Array.isArray(m.items)) {
    m.items.forEach(o => { o.search = (o.name + ' ' + o.cat + ' ' + (o.tags || '')).toLowerCase(); SL.catalog.push(o); });
    if (SL.redraw && (m.done || SL.catalog.length % 120 < m.items.length)) SL.redraw();
  }
  if (m.type === 'sl-stickers' && Array.isArray(m.items)) {
    const c = viewCenter(); snap();
    m.items.forEach(x => { const s = 150 / Math.max(x.w, x.h), w = x.w * s, h = x.h * s, p = stkFreeSpot(w, h); D().items.push({ id: D().nid++, type: 'img', src: x.png, x: p.x - w / 2, y: p.y - h / 2, w, h, name: x.name }); });
    changed();
    if (!m.keep) SL.el.classList.remove('on');
    toast(m.items.length > 1 ? `${m.items.length} stickers added to the canvas` : `“${m.items[0].name}” added to the canvas${m.keep ? ' — keep picking, or press ✓ Back to canvas' : ''}`);
  }
});

/* ---- menu entries: Tools ▾ and Chem ▾ ---- */
const _openMenuST2 = openMenu;
openMenu = function (anchor, html, cls) {
  if (anchor && anchor.id === 'mTools') html += `<hr><div class="mh">Stickers</div><button data-s2="lib">🧪 Sticker library (pick → language)</button><button data-s2="mol">🧬 Make my molecule a sticker</button><button data-s2="make">✏️ Make your own text sticker</button><button data-s2="studio">🎨 Sticker Studio — design studio</button>`;
  const m = _openMenuST2(anchor, html, cls);
  const mm = m || [...document.querySelectorAll('.menu')].pop();
  if (mm) mm.querySelectorAll('[data-s2]').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); closeMenus(); const k = b.dataset.s2; if (k === 'lib') openStickers(); if (k === 'mol') openMolSticker(); if (k === 'make') openStickerMaker(); if (k === 'studio') openStudio(); }));
  return m;
};
const _openChemMenuST2 = openChemMenu;
openChemMenu = function (anchor) {
  _openChemMenuST2(anchor);
  const m = [...document.querySelectorAll('.menu')].pop(); if (!m) return;
  const at = m.querySelector('[data-x2="ghs"]'); if (!at) return;
  at.insertAdjacentHTML('afterend', `<button data-x3="mol">🧬 Make this molecule a sticker…</button>`);
  m.querySelector('[data-x3]').onclick = ev => { ev.stopPropagation(); closeMenus(); openMolSticker(); };
};
const _buildBar2ST2 = buildBar2;
buildBar2 = function () {
  _buildBar2ST2();
  const b = $('#bStk'); if (b) { b.textContent = '🧪 Stickers'; b.title = '10,000 chemistry stickers in 13 languages, your own text stickers and molecule stickers'; }
};
