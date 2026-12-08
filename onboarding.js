import { AESTHETICS } from './outfit-engine.js';

/* ---------- storage helpers ---------- */
function readPrefs() {
  try { return JSON.parse(localStorage.getItem('prefs') || '{}'); }
  catch { return {}; }
}
function updatePrefs(patch) {
  try { localStorage.setItem('prefs', JSON.stringify({ ...readPrefs(), ...patch })); }
  catch {}
}

/* ---------- elements ---------- */
const steps = [...document.querySelectorAll('.wizard-step')];
const order = steps.map(s => s.dataset.step);            // welcome, gender, style, hair, location
const backBtn = document.getElementById('wizard-back');
const progress = document.getElementById('wizard-progress');
const genderGrid = document.getElementById('gender-options');
const aestheticGrid = document.getElementById('aesthetic-options');
const hairGrid = document.getElementById('hair-options');

let current = 0;

/* ---------- step navigation ---------- */
function show(i) {
  current = Math.max(0, Math.min(order.length - 1, i));
  steps.forEach((s, k) => s.classList.toggle('is-active', k === current));

  // progress dots cover the 4 question steps (indexes 1..4)
  const inQuestions = current > 0;
  progress.hidden = !inQuestions;
  backBtn.hidden = !inQuestions;
  [...progress.children].forEach((dot, k) => {
    dot.classList.toggle('is-done', k < current - 1);
    dot.classList.toggle('is-current', k === current - 1);
  });

  const heading = steps[current].querySelector('.wizard-q, .wizard-brand');
  if (heading) heading.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'instant' });
}

document.addEventListener('click', e => {
  if (e.target.closest('#onboarding [data-next]')) show(current + 1);
});
backBtn.addEventListener('click', () => show(current - 1));

/* Enable the Continue button of a step once something is selected */
function enableContinue(stepName) {
  const btn = document.querySelector(`[data-step="${stepName}"] [data-next]`);
  if (btn) btn.disabled = false;
}

const saved = readPrefs();

/* ---------- 1. gender ---------- */
genderGrid.addEventListener('click', e => {
  const card = e.target.closest('[data-gender]');
  if (!card) return;
  genderGrid.querySelectorAll('.choice-card').forEach(c => c.classList.toggle('is-selected', c === card));
  updatePrefs({ gender: card.dataset.gender });
  enableContinue('gender');
});

/* ---------- 2. style ---------- */
aestheticGrid.innerHTML = AESTHETICS.map(name => `
  <button type="button" class="aesthetic-card" data-aes-pick="${name}">
    <span>${name}</span>
    <span class="aesthetic-arrow" aria-hidden="true">✓</span>
  </button>
`).join('');

aestheticGrid.addEventListener('click', e => {
  const card = e.target.closest('[data-aes-pick]');
  if (!card) return;
  aestheticGrid.querySelectorAll('.aesthetic-card').forEach(c => c.classList.toggle('is-selected', c === card));
  updatePrefs({ aes: card.dataset.aesPick });
  // NOTE: the page theme (fonts/colours) is intentionally NOT applied here.
  // The question screens keep one clear font; the theme kicks in on the results page.
  enableContinue('style');
});

/* ---------- 3. hair (optional) ---------- */
hairGrid.addEventListener('click', e => {
  const card = e.target.closest('[data-hair-texture]');
  if (!card) return;
  hairGrid.querySelectorAll('.aesthetic-card').forEach(c => c.classList.toggle('is-selected', c === card));

  const cur = readPrefs();
  updatePrefs({
    hairSkipped: false,
    hair: {
      length: 'Medium', density: 'Medium', frizz: 'Moderate', styling: 'Natural',
      ...(cur.hair || {}),
      texture: card.dataset.hairTexture
    }
  });
  enableContinue('hair');
});

document.getElementById('hair-skip').addEventListener('click', () => {
  hairGrid.querySelectorAll('.aesthetic-card').forEach(c => c.classList.remove('is-selected'));
  updatePrefs({ hairSkipped: true });
  show(current + 1);
});

/* ---------- restore a previous visit's picks (if any) ---------- */
if (saved.gender) {
  genderGrid.querySelector(`[data-gender="${saved.gender}"]`)?.classList.add('is-selected');
  enableContinue('gender');
}
if (AESTHETICS.includes(saved.aes)) {
  aestheticGrid.querySelector(`[data-aes-pick="${saved.aes}"]`)?.classList.add('is-selected');
  enableContinue('style');
}
if (saved.hair?.texture && !saved.hairSkipped) {
  hairGrid.querySelector(`[data-hair-texture="${saved.hair.texture}"]`)?.classList.add('is-selected');
  enableContinue('hair');
}

/* ---------- hand over to the main app when location is chosen (app.js removes .is-intro) ---------- */
const obs = new MutationObserver(() => {
  if (!document.body.classList.contains('is-intro')) {
    document.getElementById('topbar')?.removeAttribute('hidden');
    document.getElementById('onboarding')?.setAttribute('hidden', '');
    obs.disconnect();
  }
});
obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });

show(0);
