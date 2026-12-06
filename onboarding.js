import { AESTHETICS } from './outfit-engine.js';

const aestheticGrid = document.getElementById('aesthetic-options');
const genderGrid = document.getElementById('gender-options');
const hairGrid = document.getElementById('hair-options');

function readPrefs() {
  try {
    return JSON.parse(localStorage.getItem('prefs') || '{}');
  } catch {
    return {};
  }
}

function updatePrefs(patch) {
  try {
    const cur = readPrefs();
    localStorage.setItem('prefs', JSON.stringify({ ...cur, ...patch }));
  } catch {}
}

const saved = readPrefs();
const initialGender = saved.gender || 'female';
const initialAes = AESTHETICS.includes(saved.aes) ? saved.aes : (AESTHETICS[0] || 'Clean Girl');
const initialHairTexture = (saved.hair && saved.hair.texture) || 'Wavy';

// 1. Highlight saved/default Gender
if (genderGrid) {
  genderGrid.querySelectorAll('.choice-card').forEach(card => {
    card.classList.toggle('is-selected', card.dataset.gender === initialGender);
  });

  genderGrid.addEventListener('click', e => {
    const card = e.target.closest('[data-gender]');
    if (!card) return;
    genderGrid.querySelectorAll('.choice-card').forEach(c => c.classList.toggle('is-selected', c === card));
    updatePrefs({ gender: card.dataset.gender });
  });
}

// 2. Populate & highlight Style / Aesthetic
if (aestheticGrid && Array.isArray(AESTHETICS)) {
  aestheticGrid.innerHTML = AESTHETICS.map((name, idx) => `
    <button
      type="button"
      class="aesthetic-card ${name === initialAes ? 'is-selected' : ''}"
      data-aes-pick="${name}"
    >
      <span class="aesthetic-number">${String(idx + 1).padStart(2, '0')}</span>
      <span>${name}</span>
      <span class="aesthetic-arrow" aria-hidden="true">✓</span>
    </button>
  `).join('');

  aestheticGrid.addEventListener('click', e => {
    const card = e.target.closest('[data-aes-pick]');
    if (!card) return;
    const chosen = card.dataset.aesPick;
    aestheticGrid.querySelectorAll('.aesthetic-card').forEach(c => c.classList.toggle('is-selected', c === card));
    updatePrefs({ aes: chosen });
    document.body.dataset.theme = chosen;
  });
}

// 3. Highlight saved/default Hair Type
if (hairGrid) {
  hairGrid.querySelectorAll('.aesthetic-card').forEach(card => {
    card.classList.toggle('is-selected', card.dataset.hairTexture === initialHairTexture);
  });

  hairGrid.addEventListener('click', e => {
    const card = e.target.closest('[data-hair-texture]');
    if (!card) return;
    hairGrid.querySelectorAll('.aesthetic-card').forEach(c => c.classList.toggle('is-selected', c === card));

    const cur = readPrefs();
    const hair = {
      texture: 'Wavy',
      length: 'Medium',
      density: 'Medium',
      frizz: 'Moderate',
      styling: 'Natural',
      ...(cur.hair || {}),
      texture: card.dataset.hairTexture
    };
    updatePrefs({ hair });
  });
}

// 4. Transition to main app once location is chosen in app.js
const obs = new MutationObserver(() => {
  if (!document.body.classList.contains('is-intro')) {
    const topbar = document.getElementById('topbar');
    const onboarding = document.getElementById('onboarding');
    if (topbar) topbar.hidden = false;
    if (onboarding) onboarding.hidden = true;
    obs.disconnect();
  }
});
obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
