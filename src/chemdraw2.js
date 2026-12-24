/* ================= ChemDraw-style highlighting · ring fills · MS simulation · database links ================= */
const CD_HL = ['#00ff00', '#00ffff', '#ffff00', '#f4a460', '#ff4d4d', '#b5e61d', '#7fe6ff', '#e6c830', '#aab4ff', '#b06cff', '#3fd83f', '#7fffd4', '#ffcc8a', '#ff99ff', '#c0c0c0', '#ffc800', '#e8879a', '#ff8c5a', '#c8b88a', '#ffe0d6'];
const RING_RAINBOW = ['#ff4d4d', '#ff9f43', '#ffd93d', '#6bcb77', '#4d96ff', '#9b5de5', '#f15bb5', '#00bbf9', '#a3e635', '#fb7185'];

// ring fills are stored as items (so they undo, save and copy) and painted underneath the bonds
const _renderItemCF = renderItem;
renderItem = function (it) { if (it.type === 'ringfill') return ''; return _renderItemCF(it); };
const _itemBoxCF = itemBox;
itemBox = function (it) { if (it.type === 'ringfill') { const a = atomById(it.atoms[0]); return { x: a ? a.x : 0, y: a ? a.y : 0, w: 0, h: 0 }; } return _itemBoxCF(it); };
function ringFillSVG(d) {
  const fills = d.items.filter(i => i.type === 'ringfill'); if (!fills.length) return '';
  const am = new Map(d.atoms.map(a => [a.id, a]));
  return fills.map(f => { const P = f.atoms.map(id => am.get(id)); if (P.some(p => !p)) return ''; return `<polygon points="${P.map(p => f1(p.x) + ',' + f1(p.y)).join(' ')}" fill="${f.color}" fill-opacity="${f.op != null ? f.op : 0.85}" stroke="none"/>`; }).join('');
}
const _renderMolCF = renderMol;
renderMol = function (d, opts = {}) { const o = _renderMolCF(d, opts); return d.items && d.items.some(i => i.type === 'ringfill') ? ringFillSVG(d) + o : o; };
const _changedCF = changed;
changed = function (o) { const d = D(); if (d && d.items.some(i => i.type === 'ringfill')) { const ids = new Set(d.atoms.map(a => a.id)); d.items = d.items.filter(i => i.type !== 'ringfill' || i.atoms.every(id => ids.has(id))); } _changedCF(o); };

function ringAt(p) {
  const I = idx(), rings = I.rings || findRings(D(), I); let best = null, ba = 1e18;
  rings.forEach(r => { const P = r.map(id => I.amap.get(id)); if (P.some(x => !x)) return; if (!pip(p, P)) return; let a = 0; P.forEach((q, i) => { const n = P[(i + 1) % P.length]; a += q.x * n.y - n.x * q.y; }); a = Math.abs(a); if (a < ba) { ba = a; best = r; } });
  return best;
}
function toggleRingFill(r, color) {
  const d = D(), key = r.slice().sort((a, b) => a - b).join(','), ex = d.items.find(i => i.type === 'ringfill' && i.atoms.slice().sort((a, b) => a - b).join(',') === key);
  snap(); if (ex && (ex.color === color || color === 'none')) d.items = d.items.filter(i => i !== ex); else if (ex) ex.color = color; else if (color !== 'none') d.items.unshift({ id: d.nid++, type: 'ringfill', atoms: r.slice(), color });
  changed();
}
function fillAllRings(rainbow) {
  const I = idx(), rings = I.rings || findRings(D(), I); if (!rings.length) return toast('No rings in the drawing');
  snap(); const d = D(); d.items = d.items.filter(i => i.type !== 'ringfill');
  rings.forEach((r, k) => d.items.unshift({ id: d.nid++, type: 'ringfill', atoms: r.slice(), color: rainbow ? RING_RAINBOW[k % RING_RAINBOW.length] : (S.hlColor || '#ffff00') }));
  changed(); toast(`${rings.length} rings filled`);
}
function clearHighlights() { snap(); const d = D(); d.items = d.items.filter(i => i.type !== 'ringfill'); d.atoms.forEach(a => delete a.hl); d.bonds.forEach(b => delete b.hl); changed(); toast('Highlights removed'); }
function openHighlightPalette(anchor) {
  const cur = S.hlColor || '#ffff00';
  const m = openMenu(anchor, `<div class="mh">Highlight colours</div><div class="hlgrid">${CD_HL.map(c => `<button data-c="${c}" style="background:${c}" class="${cur === c && S.tool === 'hilite' ? 'on' : ''}" title="${c}"></button>`).join('')}</div>
    <div style="display:flex;gap:6px;padding:4px 8px 6px"><label class="hlcustom">Custom… <input type="color" id="hlPick" value="${cur}"></label><button data-c="none" class="hlrm">Remove</button></div>
    <p class="small" style="padding:0 10px;margin:0 0 6px;max-width:250px">Then click an atom, a bond, or inside a ring. Selected atoms/bonds are coloured at once.</p>
    <hr><button data-a="rainbow">🌈 Fill every ring (rainbow)</button><button data-a="all">Fill every ring with this colour</button><button data-a="clear">${ic('trash')}Clear all highlights</button>`, 'hlmenu');
  const r = anchor.getBoundingClientRect(); m.style.top = r.bottom + 4 + 'px'; m.style.left = Math.max(8, Math.min(innerWidth - m.offsetWidth - 8, r.left)) + 'px';
  const pick = c => {
    S.hlColor = c; closeMenus();
    if (S.sel.atoms.size || S.sel.bonds.size) { snap(); S.sel.atoms.forEach(id => { const a = atomById(id); if (a) { if (c === 'none') delete a.hl; else a.hl = c; } }); S.sel.bonds.forEach(id => { const b = bondById(id); if (b) { if (c === 'none') delete b.hl; else b.hl = c; } }); changed(); }
    setTool('hilite'); hint(c === 'none' ? 'Click highlighted atoms, bonds or rings to remove the colour' : 'Click atoms, bonds or inside rings to highlight · Esc to finish');
  };
  m.onclick = ev => { const b = ev.target.closest('button'); if (!b) return; if (b.dataset.c) return pick(b.dataset.c); closeMenus(); if (b.dataset.a === 'rainbow') fillAllRings(true); if (b.dataset.a === 'all') fillAllRings(false); if (b.dataset.a === 'clear') clearHighlights(); };
  m.querySelector('#hlPick').onchange = e => pick(e.target.value);
}
const _clickToolCF = clickTool;
clickTool = function (hit, p, e) {
  if (S.tool !== 'hilite') return _clickToolCF(hit, p, e);
  const c = S.hlColor || '#ffff00';
  if (hit && hit.type === 'atom') { const a = atomById(hit.id); snap(); if (c === 'none' || a.hl === c) delete a.hl; else a.hl = c; changed(); return; }
  if (hit && hit.type === 'bond') { const b = bondById(hit.id); snap(); if (c === 'none' || b.hl === c) delete b.hl; else b.hl = c; changed(); return; }
  const r = ringAt(p); if (r) return toggleRingFill(r, c);
};

/* ---------- mass spectrum: isotope pattern & adducts ---------- */
const ISO = {
  H: [[1.007825, .999885], [2.014102, .000115]], C: [[12, .9893], [13.003355, .0107]], N: [[14.003074, .99636], [15.000109, .00364]], O: [[15.994915, .99757], [16.999132, .00038], [17.99916, .00205]],
  F: [[18.998403, 1]], Na: [[22.98977, 1]], Mg: [[23.985042, .7899], [24.985837, .1], [25.982593, .1101]], Si: [[27.976927, .92223], [28.976495, .04685], [29.97377, .03092]], P: [[30.973762, 1]],
  S: [[31.972071, .9499], [32.971459, .0075], [33.967867, .0425], [35.967081, .0001]], Cl: [[34.968853, .7576], [36.965903, .2424]], K: [[38.963707, .932581], [40.961826, .067302]], Br: [[78.918338, .5069], [80.916291, .4931]], I: [[126.904473, 1]],
  B: [[10.012937, .199], [11.009305, .801]], Li: [[6.015123, .0759], [7.016003, .9241]], Se: [[73.922476, .0089], [75.919214, .0937], [76.919914, .0763], [77.917309, .2377], [79.916521, .4961], [81.916699, .0873]], Fe: [[53.939611, .05845], [55.934937, .91754], [56.935394, .02119], [57.933276, .00282]], Cu: [[62.929598, .6915], [64.927790, .3085]], Zn: [[63.929142, .4917], [65.926033, .2773], [66.927127, .0404], [67.924844, .1845], [69.925319, .0061]], Sn: [[119.902195, .3258], [117.901603, .2422], [115.901741, .1454], [118.903308, .0859], [116.902952, .0768], [123.905274, .0579], [121.903439, .0463]], Pt: [[194.964791, .3378], [193.962680, .3286], [195.964951, .2521], [197.967893, .0736]], Pd: [[105.903486, .2733], [107.903892, .2646], [104.905085, .2233], [109.905153, .1172], [103.904036, .1114]], Ni: [[57.935343, .68077], [59.930786, .26223], [61.928345, .03634], [60.931056, .01140]], Co: [[58.933195, 1]], Mn: [[54.938045, 1]], Cr: [[51.940507, .83789], [52.940649, .09501], [49.946044, .04345]], Ag: [[106.905097, .51839], [108.904752, .48161]], Au: [[196.966569, 1]], Hg: [[201.970643, .2986], [199.968326, .2310], [198.968280, .1687], [200.970302, .1318], [197.966769, .0997]], Ca: [[39.962591, .96941], [43.955482, .02086]], Al: [[26.981539, 1]], Ti: [[47.947946, .7372], [45.952632, .0825], [46.951763, .0744]],
};
const E_MASS = 0.000548580;
function isotopePattern(formula, charge = 0) {
  const counts = elemCounts(formula); let dist = [[0, 1]];
  for (const [el, n] of Object.entries(counts)) {
    const iso = ISO[el]; if (!iso) throw new Error('No isotope data for ' + el);
    for (let k = 0; k < n; k++) {
      const next = new Map(); dist.forEach(([m, p]) => iso.forEach(([mi, pi]) => { const mm = m + mi, key = Math.round(mm * 200); const e = next.get(key); if (e) { e[0] = (e[0] * e[1] + mm * p * pi) / (e[1] + p * pi); e[1] += p * pi; } else next.set(key, [mm, p * pi]); }));
      dist = [...next.values()].filter(x => x[1] > 1e-7);
    }
  }
  // merge to unit-resolution clusters
  const by = new Map(); dist.forEach(([m, p]) => { const k = Math.round(m); const e = by.get(k); if (e) { e[0] = (e[0] * e[1] + m * p) / (e[1] + p); e[1] += p; } else by.set(k, [m, p]); });
  const out = [...by.values()].sort((a, b) => a[0] - b[0]); const mx = Math.max(...out.map(x => x[1]));
  return out.map(([m, p]) => ({ mz: m, rel: p / mx * 100 })).filter(x => x.rel > 0.05);
}
function monoMass(formula) { let m = 0; Object.entries(elemCounts(formula)).forEach(([el, n]) => { const iso = ISO[el]; if (!iso) throw new Error('No isotope data for ' + el); m += n * iso.reduce((b, x) => x[1] > b[1] ? x : b)[0]; }); return m; }
const ADDUCTS = [['[M+H]⁺', f => monoMass(f) + 1.007276, 'H', 1], ['[M+Na]⁺', f => monoMass(f) + 22.989218, 'Na', 1], ['[M+K]⁺', f => monoMass(f) + 38.963158, 'K', 1], ['[M+NH₄]⁺', f => monoMass(f) + 18.033823, 'NH4', 1], ['[M]⁺•', f => monoMass(f) - E_MASS, '', 1], ['[M−H]⁻', f => monoMass(f) - 1.007276, '-H', -1], ['[M+Cl]⁻', f => monoMass(f) + 34.969402, 'Cl', -1], ['[M+2H]²⁺', f => (monoMass(f) + 2 * 1.007276) / 2, 'H2', 2]];
function adductFormula(f, add) { const c = elemCounts(f); if (add === '-H') c.H = (c.H || 0) - 1; else if (add) Object.entries(elemCounts(add)).forEach(([e, n]) => c[e] = (c[e] || 0) + n); return Object.entries(c).filter(([, n]) => n > 0).map(([e, n]) => e + (n > 1 ? n : '')).join(''); }
function msSVG(peaks, W = 560, H = 230, label = '') {
  const lo = Math.floor(peaks[0].mz) - 2, hi = Math.ceil(peaks[peaks.length - 1].mz) + 2, X = mz => 50 + (mz - lo) / (hi - lo) * (W - 70), Y = r => H - 34 - r / 100 * (H - 64);
  let o = `<rect width="${W}" height="${H}" fill="#fff"/><line x1="50" y1="${H - 34}" x2="${W - 16}" y2="${H - 34}" stroke="#111" /><line x1="50" y1="20" x2="50" y2="${H - 34}" stroke="#111"/>`;
  [0, 25, 50, 75, 100].forEach(v => o += `<text x="44" y="${Y(v) + 4}" font-size="10" text-anchor="end" font-family="${FONT}">${v}</text><line x1="47" x2="50" y1="${Y(v)}" y2="${Y(v)}" stroke="#111"/>`);
  const step = Math.max(1, Math.ceil((hi - lo) / 10)); for (let m = Math.ceil(lo / step) * step; m <= hi; m += step) o += `<text x="${X(m)}" y="${H - 20}" font-size="10" text-anchor="middle" font-family="${FONT}">${m}</text>`;
  peaks.forEach(p => { o += `<line x1="${f1(X(p.mz))}" x2="${f1(X(p.mz))}" y1="${Y(0)}" y2="${f1(Y(p.rel))}" stroke="#2563eb" stroke-width="2.4"/>`; if (p.rel > 3) o += `<text x="${f1(X(p.mz))}" y="${f1(Y(p.rel) - 4)}" font-size="9.5" text-anchor="middle" font-family="${FONT}" fill="#1e3a8a">${p.mz.toFixed(4)}</text>`; });
  o += `<text x="${W / 2}" y="${H - 4}" font-size="11" text-anchor="middle" font-family="${FONT}">m/z</text><text x="14" y="${H / 2}" font-size="11" text-anchor="middle" font-family="${FONT}" transform="rotate(-90 14 ${H / 2})">Relative intensity (%)</text>`;
  if (label) o += `<text x="${W - 16}" y="16" font-size="12" text-anchor="end" font-weight="bold" font-family="${FONT}">${esc(label)}</text>`;
  return { svg: o, W, H };
}
function openMassSpec() {
  const frag = fragAround(); if (!frag || !frag.atoms.length) return toast('Draw or select a structure first');
  const f0 = molProps({ atoms: frag.atoms, bonds: frag.bonds }).formula.replace(/[⁺⁻+\-\d]*$/, m => m.replace(/[⁺⁻+\-]/g, ''));
  const formula = f0.replace(/[^A-Za-z0-9]/g, '');
  let add = 0;
  const draw = () => {
    try {
      const A = ADDUCTS[add], fa = adductFormula(formula, A[2]), pk = isotopePattern(fa).map(p => ({ mz: (p.mz - A[3] * E_MASS) / Math.abs(A[3]), rel: p.rel })), r = msSVG(pk, 560, 230, `${A[0]}  ${fa}`);
      $('#msBody').innerHTML = `<div class="mstab">${ADDUCTS.map(([n, fn], k) => `<button data-k="${k}" class="${k === add ? 'on' : ''}">${n}<span>${fn(formula).toFixed(4)}</span></button>`).join('')}</div><svg viewBox="0 0 ${r.W} ${r.H}" width="100%">${r.svg}</svg>
        <table class="sttbl" style="max-width:420px"><tr><th>m/z</th><th>Rel. %</th></tr>${pk.slice(0, 10).map(p => `<tr><td>${p.mz.toFixed(4)}</td><td>${p.rel.toFixed(1)}</td></tr>`).join('')}</table>`;
      $('#msBody').querySelectorAll('[data-k]').forEach(b => b.onclick = () => { add = +b.dataset.k; draw(); });
      $('#msIns').onclick = () => { const s = r.svg; const img = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r.W} ${r.H}" width="${r.W}" height="${r.H}">${s}</svg>`); const c = viewCenter(); snap(); D().items.push({ id: D().nid++, type: 'img', x: c.x - r.W / 2 * 0.6, y: c.y - r.H / 2 * 0.6, w: r.W * 0.6, h: r.H * 0.6, src: img }); closeModal(); changed(); };
    } catch (e) { $('#msBody').innerHTML = `<p>${esc(e.message)}</p>`; }
  };
  openModal(`${ic('stoich')} Mass spectrum simulation`, `<p class="small">Formula <b>${esc(formula)}</b> · monoisotopic mass <b>${(() => { try { return monoMass(formula).toFixed(4); } catch (_) { return '?'; } })()}</b> · average MW ${molProps({ atoms: frag.atoms, bonds: frag.bonds }).mw.toFixed(2)}. Isotope pattern from natural abundances (unit resolution, centroid m/z). Choose the ion:</p><div id="msBody"></div>`, { cls: 'wide', foot: '<button class="btn" onclick="closeModal()">Close</button><button class="btn pri" id="msIns">Insert spectrum on canvas</button>' });
  draw();
}

/* ---------- database & safety links ---------- */
function openDBLinks() {
  const frag = fragAround(); const smi = frag ? writeSMILES(frag) : ''; const q = encodeURIComponent(smi);
  const L = [['PubChem — structure search', `https://pubchem.ncbi.nlm.nih.gov/#query=${q}&input_type=smiles`, 'Free; compounds, properties, bioassays'], ['PubChem — GHS safety (LCSS)', `https://pubchem.ncbi.nlm.nih.gov/#query=${q}&input_type=smiles`, 'Open the compound, then “Safety and Hazards”'], ['ChemSpider', `https://www.chemspider.com/Search.aspx?q=${q}`, 'RSC structure database'], ['CAS SciFinder', 'https://scifinder-n.cas.org/', 'Subscription — paste the SMILES into structure search'], ['Reaxys', 'https://www.reaxys.com/', 'Subscription — reactions & properties'], ['Sigma-Aldrich (buy)', `https://www.sigmaaldrich.com/search/${q}?focus=products&page=1&perpage=30&sort=relevance&term=${q}&type=product`, 'Procurement'], ['ChEMBL', `https://www.ebi.ac.uk/chembl/g/#search_results/all/query=${q}`, 'Bioactivity'], ['Google Patents', `https://patents.google.com/?q=${q}`, 'Patent search (text)']];
  openModal(`${ic('book')} Search databases`, `<p class="small">SMILES: <span class="mono">${esc(smi || '—')}</span> <button class="btn sm" id="dbCp">Copy</button></p><div class="dblist">${L.map(([n, u, t]) => `<a class="dbl" href="${u}" target="_blank" rel="noopener"><b>${n} ↗</b><span class="small">${t}</span></a>`).join('')}</div><p class="small">Links open in a new tab (this page cannot query databases directly).</p>`, {});
  $('#dbCp').onclick = () => copyText(smi, 'SMILES copied');
}

/* ---------- toolbar & Chem menu ---------- */
Object.assign(ICONS, { marker: P('M15 3l6 6-9 9H6v-6zM4 21h16') });
const _buildBar2CF = buildBar2;
buildBar2 = function () {
  _buildBar2CF();
  const at = $('#bOrb') || $('#bEq'); if (at) at.insertAdjacentHTML('afterend', `<button class="ib" id="bHL" title="ChemDraw highlight colours: atoms, bonds, ring fills">${ic('marker')}<span class="corner"></span></button>`);
  if ($('#bHL')) $('#bHL').onclick = e => openHighlightPalette(e.currentTarget);
};
const _openChemMenuCF = openChemMenu;
openChemMenu = function (anchor) {
  _openChemMenuCF(anchor);
  const m = [...document.querySelectorAll('.menu')].pop(); if (!m) return;
  const at = m.querySelector('[data-c="nmr"]'); if (!at) return;
  at.insertAdjacentHTML('afterend', `<button data-x2="ms">${ic('stoich')}Mass spectrum (isotope pattern)…</button><button data-x2="db">${ic('book')}Search PubChem, ChemSpider, SciFinder…</button><button data-x2="hl">${ic('marker')}Highlight colours & ring fills…</button><button data-x2="ghs"><span style="display:inline-flex;width:16px;justify-content:center">◆</span>GHS hazard pictograms…</button>`);
  m.querySelectorAll('[data-x2]').forEach(b => b.onclick = ev => { ev.stopPropagation(); closeMenus(); const k = b.dataset.x2; if (k === 'ms') openMassSpec(); if (k === 'db') openDBLinks(); if (k === 'hl') openHighlightPalette($('#bHL') || anchor); if (k === 'ghs') openStickers({ cat: 'safety' }); });
};
