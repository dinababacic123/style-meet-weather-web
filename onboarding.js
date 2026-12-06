import { AESTHETICS } from './outfit-engine.js';

const STEPS = ['welcome-step', 'gender-step', 'aesthetic-step', 'location-step'];

function readPrefs() {
  try {
    return JSON.parse(localStorage.getItem('prefs') || '{}') || {};
  } catch {
    return {};
  }
}

function writePrefs(patch) {
  try {
    const current = readPrefs();
    localStorage.setItem('prefs', JSON.stringify({ ...current, ...patch }));
  } catch {}
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function showStep(stepId) {
  const idx = Math.max(0, STEPS.indexOf(stepId));

  STEPS.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.hidden = id !== stepId;
  });

  const fill = document.getElementById('progress-fill');
  if (fill) {
    fill.style.width = `${((idx + 1) / STEPS.length) * 100}%`;
  }
}

function syncSelections() {
  const prefs = readPrefs();

  document.querySelectorAll('#gender-options [data-gender]').forEach(btn => {
    const selected = btn.dataset.gender === prefs.gender;
    btn.classList.toggle('is-selected', selected);
    btn.setAttribute('aria-pressed', String(selected));
  });

  document.querySelectorAll('#aesthetic-options [data-aes]').forEach(btn => {
    const selected = btn.dataset.aes === prefs.aes;
    btn.classList.toggle('is-selected', selected);
    btn.setAttribute('aria-pressed', String(selected));
  });
}

function renderAestheticCards() {
  const container = document.getElementById('aesthetic-options');
  if (!container) return;

  container.innerHTML = AESTHETICS.map((name, i) => `
    <button type="button" class="aesthetic-card" data-aes="${escapeHtml(name)}">
      <span class="aesthetic-number">${String(i + 1).padStart(2, '0')}</span>
      <span>${escapeHtml(name)}</span>
      <span class="aesthetic-arrow" aria-hidden="true">→</span>
    </button>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderAestheticCards();
  syncSelections();
  showStep('welcome-step');

  document.getElementById('start-onboarding')?.addEventListener('click', () => {
    showStep('gender-step');
  });

  document.getElementById('gender-options')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-gender]');
    if (!btn) return;

    writePrefs({ gender: btn.dataset.gender });
    syncSelections();
    showStep('aesthetic-step');
  });

  document.getElementById('aesthetic-options')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-aes]');
    if (!btn) return;

    const aes = btn.dataset.aes;
    document.body.dataset.theme = aes;
    writePrefs({ aes });
    syncSelections();
    showStep('location-step');
  });

  document.querySelectorAll('[data-back]').forEach(btn => {
    btn.addEventListener('click', () => {
      showStep(btn.dataset.back);
    });
  });
});
