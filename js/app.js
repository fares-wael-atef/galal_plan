// ============================================================
// GALAL PLAN — App Logic
// ============================================================
'use strict';

// ── State ────────────────────────────────
let lang     = localStorage.getItem('gp_lang') || 'en';
let mode     = 'carb';
let matchBy  = 'cal';   // 'cal' | 'pro'
let selFood  = null;
let selAmt   = '';

// ── Helpers ──────────────────────────────
const s     = (key) => (STRINGS[lang] || STRINGS.en)[key] || key;
const fname = (item) => lang === 'ar' ? item.ar : item.en;

function fmt(n) {
  if (!n || n <= 0) return '0';
  const r = Math.round(n * 10) / 10;
  return r % 1 === 0 ? String(Math.round(r)) : r.toFixed(1);
}
function fmtMacro(n) { return String(Math.round(n)); }

function setText(id, text) { const e = document.getElementById(id); if (e) e.textContent = text; }
function setHTML(id, html) { const e = document.getElementById(id); if (e) e.innerHTML = html; }
function show(id, d='flex') { const e = document.getElementById(id); if (e) e.style.display = d; }
function hide(id)           { const e = document.getElementById(id); if (e) e.style.display = 'none'; }

// ═══════════════════════════════════════════
//  LANGUAGE
// ═══════════════════════════════════════════
function applyLang(newLang) {
  lang = newLang;
  localStorage.setItem('gp_lang', lang);
  document.documentElement.lang = lang;
  document.body.classList.toggle('rtl', lang === 'ar');
  rebuildAll();
}

// ═══════════════════════════════════════════
//  FULL PAGE REBUILD
// ═══════════════════════════════════════════
function rebuildAll() {
  setHTML('logo-text', lang === 'ar' ? 'خطة <span>جلال</span>' : 'Galal <span>Plan</span>');
  setText('lang-btn-text', s('lang_switch'));
  setText('hero-tag',  s('hero_tag'));
  setText('hero-t1',   s('hero_title_1'));
  setText('hero-t2',   s('hero_title_2'));
  setText('hero-sub',  s('hero_sub'));
  setText('step1-lbl', s('step1_label'));
  setText('step2-lbl', s('step2_label'));
  setText('cat-carb-main', s('cat_carb_main'));
  setText('cat-carb-sub',  s('cat_carb_sub'));
  setText('cat-prot-main', s('cat_prot_main'));
  setText('cat-prot-sub',  s('cat_prot_sub'));
  setText('lbl-food',      s('lbl_food'));
  setText('lbl-amount',    s('lbl_amount'));
  setText('lbl-unit',      s('lbl_unit'));
  setText('calc-btn',      s('calc_btn'));
  setText('footer-txt',    s('footer'));
  // Match-by toggle labels
  setText('lbl-match-by',  s('lbl_match_by'));
  setText('lbl-match-cal', s('lbl_match_cal'));
  setText('lbl-match-pro', s('lbl_match_pro'));
  updateMatchToggleUI();

  const amtEl = document.getElementById('amount-input');
  if (amtEl) amtEl.placeholder = lang === 'ar' ? 'مثلاً 90' : 'e.g. 90';

  buildFoodSelect();
  updateUnitDisplay();

  if (selFood && parseFloat(selAmt) > 0) {
    renderResults();
  } else {
    renderPlaceholder();
  }
}

// ═══════════════════════════════════════════
//  FOOD SELECT
// ═══════════════════════════════════════════
function buildFoodSelect() {
  const sel  = document.getElementById('food-select');
  if (!sel) return;
  const list = mode === 'carb' ? CARB_ALTS : PROT_ALTS;
  const cats = mode === 'carb' ? CARB_CATS  : PROT_CATS;
  const prev = selFood;
  sel.innerHTML = '';

  const ph = document.createElement('option');
  ph.value = ''; ph.disabled = true; ph.selected = !prev;
  ph.textContent = s('select_placeholder');
  sel.appendChild(ph);

  cats.forEach(cat => {
    const items = list.filter(i => i.cat === cat);
    if (!items.length) return;
    const grp = document.createElement('optgroup');
    grp.label = groupLabel(cat, lang);
    items.forEach(item => {
      const opt = document.createElement('option');
      opt.value = item.id;
      opt.textContent = fname(item);
      if (item.id === prev) opt.selected = true;
      grp.appendChild(opt);
    });
    sel.appendChild(grp);
  });

  if (prev && list.find(i => i.id === prev)) {
    selFood = prev;
  } else {
    selFood = null;
    sel.value = '';
  }
}

// ── Unit pill ────────────────────────────
function updateUnitDisplay() {
  const pill = document.getElementById('unit-pill');
  if (!pill) return;
  if (!selFood) { pill.textContent = '—'; return; }
  const list = mode === 'carb' ? CARB_ALTS : PROT_ALTS;
  const food = list.find(i => i.id === selFood);
  pill.textContent = food ? getUnitLabel(food.unit, lang) : '—';
}

// ═══════════════════════════════════════════
//  MATCH-BY TOGGLE
// ═══════════════════════════════════════════
function setMatchBy(val) {
  matchBy = val;
  updateMatchToggleUI();
  // If results are already showing, re-render with new match mode
  if (selFood && parseFloat(selAmt) > 0) renderResults();
}

function updateMatchToggleUI() {
  document.getElementById('match-cal')?.classList.toggle('active', matchBy === 'cal');
  document.getElementById('match-pro')?.classList.toggle('active', matchBy === 'pro');
}

// ═══════════════════════════════════════════
//  CATEGORY SWITCH
// ═══════════════════════════════════════════
function setMode(newMode) {
  mode = newMode; selFood = null; selAmt = '';
  const amtEl = document.getElementById('amount-input');
  const selEl = document.getElementById('food-select');
  if (amtEl) amtEl.value = '';
  if (selEl) selEl.value = '';
  document.getElementById('cat-carb').classList.toggle('active', mode === 'carb');
  document.getElementById('cat-prot').classList.toggle('active', mode === 'prot');
  buildFoodSelect();
  updateUnitDisplay();
  renderPlaceholder();
}

// ═══════════════════════════════════════════
//  PLACEHOLDER
// ═══════════════════════════════════════════
function renderPlaceholder() {
  hide('results-header');
  hide('note-strip');
  const area = document.getElementById('results-area');
  if (!area) return;
  area.innerHTML = `
    <div class="placeholder-card">
      <div class="placeholder-icon">?</div>
      <strong>${s('placeholder_title')}</strong>
      <p>${s('placeholder_sub')}</p>
    </div>`;
}

// ═══════════════════════════════════════════
//  MACRO CALCULATION
// ═══════════════════════════════════════════
/**
 * Given a user's input (amount in display units) for a food,
 * return the total grams, kcal, and protein.
 */
function getSourceMacros(food, displayAmount) {
  const grams  = toGrams(displayAmount, food);        // convert to grams
  const kcal   = (grams / 100) * food.cal;
  const protein= (grams / 100) * food.pro;
  return { grams, kcal, protein };
}

/**
 * For an alternative food, compute the display amount that matches
 * either the target kcal or target protein — based on matchBy state.
 */
function getAltAmount(alt, targetKcal, targetPro) {
  if (matchBy === 'cal') {
    // Match calories
    const altGrams   = (targetKcal / alt.cal) * 100;
    const altDisplay = fromGrams(altGrams, alt);
    const altPro     = (altGrams / 100) * alt.pro;
    return { display: altDisplay, kcal: targetKcal, protein: altPro };
  } else {
    // Match protein
    const altGrams   = (targetPro / alt.pro) * 100;
    const altDisplay = fromGrams(altGrams, alt);
    const altKcal    = (altGrams / 100) * alt.cal;
    return { display: altDisplay, kcal: altKcal, protein: targetPro };
  }
}

// ═══════════════════════════════════════════
//  RENDER RESULTS
// ═══════════════════════════════════════════
function renderResults() {
  const list   = mode === 'carb' ? CARB_ALTS : PROT_ALTS;
  const cats   = mode === 'carb' ? CARB_CATS  : PROT_CATS;
  const food   = list.find(i => i.id === selFood);
  const amount = parseFloat(selAmt);

  if (!food || !amount || amount <= 0) { renderPlaceholder(); return; }

  // Source macros
  const src = getSourceMacros(food, amount);

  // Results header
  show('results-header', 'flex');
  setText('results-title', s('results_title'));
  setText('results-count', `${list.length} ${s('count_label')}`);
  setText('source-lbl',   s('source_label'));
  setText('source-food',  `${fmt(amount)} ${getUnitLabel(food.unit, lang)} ${fname(food)}`);

  // Source macro strip
  const srcMacroEl = document.getElementById('source-macros');
  if (srcMacroEl) {
    srcMacroEl.innerHTML =
      `<span class="src-macro-cal">${fmtMacro(src.kcal)} ${s('cal_label')}</span>` +
      `<span class="src-macro-sep">·</span>` +
      `<span class="src-macro-pro">${fmtMacro(src.protein)}${s('pro_label')}</span>`;
  }

  // Note strip
  show('note-strip', 'flex');
  setText('note-strip-text', matchBy === 'cal' ? s('note_match_cal') : s('note_match_pro'));

  // Cards
  const area = document.getElementById('results-area');
  if (!area) return;
  area.innerHTML = '';

  cats.forEach(cat => {
    const items = list.filter(i => i.cat === cat);
    if (!items.length) return;

    const groupDiv = document.createElement('div');
    groupDiv.className = 'results-group';

    const groupHdr = document.createElement('div');
    groupHdr.className = 'group-header';
    groupHdr.innerHTML = `
      <span class="group-label-text">${groupLabel(cat, lang)}</span>
      <span class="group-line"></span>`;
    groupDiv.appendChild(groupHdr);

    const grid = document.createElement('div');
    grid.className = 'cards-grid';
    items.forEach(item => {
      const alt    = getAltAmount(item, src.kcal, src.protein);
      const isSame = item.id === selFood;
      grid.appendChild(buildCard(item, alt, isSame));
    });

    groupDiv.appendChild(grid);
    area.appendChild(groupDiv);
  });
}

// ═══════════════════════════════════════════
//  SINGLE CARD
// ═══════════════════════════════════════════
function buildCard(item, alt, isSame) {
  const card = document.createElement('div');
  card.className = `alt-card${isSame ? ' is-same' : ''}`;
  card.style.setProperty('--card-color', getCatColor(item.cat));

  const unitLbl = getUnitLabel(item.unit, lang);
  const noteLbl = getNoteLabel(item.note, lang);
  const catLbl  = groupLabel(item.cat, lang);
  const secName = lang === 'ar' ? item.en : item.ar;

  card.innerHTML = `
    <div class="card-badge ${badgeClass(item.cat)}">${catLbl}</div>
    <div>
      <div class="card-name">${fname(item)}</div>
      <div class="card-name-sub">${secName}</div>
    </div>
    ${isSame ? `<div class="same-tag">${s('same_tag')}</div>` : ''}
    <div class="card-amount-block">
      <span class="card-amount-num">${fmt(alt.display)}</span>
      <span class="card-amount-unit">${unitLbl}</span>
      ${noteLbl ? `<span class="card-amount-note">${noteLbl}</span>` : ''}
    </div>
    <div class="card-macro-row">
      <span class="macro-cal-badge">${fmtMacro(alt.kcal)} ${s('cal_label')}</span>
      <span class="macro-pro-badge">${fmtMacro(alt.protein)} ${s('pro_label')}</span>
    </div>`;
  return card;
}

// ── Category accent colors ────────────────
function getCatColor(cat) {
  return {
    grain:'#4f8ef7', pasta:'#8b5cf6', bread:'#f59e0b',
    potato:'#10b981', snack:'#38bdf8', legume:'#f97316',
    poultry:'#fb923c', meat:'#ef4444', fish:'#22d3ee',
    eggs:'#eab308', dairy:'#38bdf8', plant:'#34d399'
  }[cat] || '#4f8ef7';
}

// ═══════════════════════════════════════════
//  CALCULATE
// ═══════════════════════════════════════════
function calculate() {
  if (!selFood) { showToast(s('no_food_sel')); return; }
  const amount = parseFloat(selAmt);
  if (!amount || amount <= 0 || isNaN(amount)) { showToast(s('no_amount')); return; }
  renderResults();
  setTimeout(() => {
    document.getElementById('results-section')
      ?.scrollIntoView({ behavior:'smooth', block:'start' });
  }, 60);
}

// ── Toast ─────────────────────────────────
let _tt;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(_tt);
  _tt = setTimeout(() => el.classList.remove('show'), 2600);
}

// ═══════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.toggle('rtl', lang === 'ar');
  document.documentElement.lang = lang;

  document.getElementById('cat-carb').addEventListener('click', () => setMode('carb'));
  document.getElementById('cat-prot').addEventListener('click', () => setMode('prot'));

  document.getElementById('match-cal').addEventListener('click', () => setMatchBy('cal'));
  document.getElementById('match-pro').addEventListener('click', () => setMatchBy('pro'));

  document.getElementById('food-select').addEventListener('change', function() {
    selFood = this.value || null;
    updateUnitDisplay();
  });

  document.getElementById('amount-input').addEventListener('input', function() {
    selAmt = this.value;
  });
  document.getElementById('amount-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') calculate();
  });

  document.getElementById('calc-btn').addEventListener('click', calculate);

  document.getElementById('lang-btn').addEventListener('click', () => {
    applyLang(lang === 'en' ? 'ar' : 'en');
  });

  rebuildAll();
});
