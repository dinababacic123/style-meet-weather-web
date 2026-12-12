import { advise, aqiInfo, AIR_TIPS } from './logic.js';
import { AESTHETICS, OCCASIONS, buildLooks } from './outfit-engine.js';

const $ = s => document.querySelector(s);

const esc = s => String(s).replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

const say = m => {
  const s = $('#status');
  if (s) {
    s.textContent = m;
    s.hidden = !m;
  }
};

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

function normalizeGender(gender) {
  const value = String(gender || 'female').toLowerCase().trim();
  if (['male', 'man', 'men'].includes(value)) return 'male';
  if (['neutral', 'gender-neutral', 'unisex'].includes(value)) return 'neutral';
  return 'female';
}

function genderSearchTerm(gender) {
  const g = normalizeGender(gender);
  if (g === 'male') return 'menswear';
  if (g === 'neutral') return 'unisex';
  return 'womenswear';
}

function genderLabel(gender) {
  const g = normalizeGender(gender);
  if (g === 'male') return 'Male';
  if (g === 'neutral') return 'Neutral';
  return 'Female';
}

function isNightHour(hour = new Date().getHours()) {
  return hour >= 20 || hour < 6;
}

function applyDayNightMode(cyclePref = 'auto') {
  const night =
    cyclePref === 'night'
      ? true
      : cyclePref === 'day'
        ? false
        : isNightHour();

  document.body.classList.toggle('night-mode', night);
  document.body.classList.toggle('day-mode', !night);

  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.cycle === cyclePref));
  });
}

function applyTheme(aes) {
  document.body.dataset.theme = aes;
}

function enterApp() {
  const latestPrefs = readStore('prefs', {});
  if (AESTHETICS.includes(latestPrefs.aes)) {
    S.aes = latestPrefs.aes;
  }
  if (latestPrefs.gender) {
    S.gender = normalizeGender(latestPrefs.gender);
  }
  S.hairSkipped = !!latestPrefs.hairSkipped;
  if (latestPrefs.hair) {
    S.hair = { ...DEFAULT_HAIR, ...latestPrefs.hair };
  }

  const searchEl = $('#search');
  const resultsEl = $('#results');
  const statusEl = $('#status');
  const barFinder = $('#bar-finder');
  const topbar = $('#topbar');
  const onboarding = $('#onboarding');

  if (document.body.classList.contains('is-intro')) {
    if (barFinder && searchEl) {
      barFinder.append(searchEl, resultsEl, statusEl);
    }

    document.body.classList.remove('is-intro');
    if (onboarding) onboarding.hidden = true;
    if (topbar) topbar.hidden = false;
    $('#app').hidden = false;

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  draw();
}

const TTL = 10 * 60 * 1000;

async function getJson(url) {
  const key = 'c:' + url;
  const hit = readStore(key, null);

  if (hit && Date.now() - hit.t < TTL) {
    return hit.d;
  }

  let res;
  try {
    res = await fetch(url);
  } catch {
    throw new Error('Could not reach the weather service. Check your connection and try again.');
  }
  if (!res.ok) {
    throw new Error(
      res.status === 429
        ? 'Too many requests. Try again shortly.'
        : 'Error loading data (' + res.status + ').'
    );
  }

  const d = await res.json();
  writeStore(key, { t: Date.now(), d });
  return d;
}

const cond = c =>
  c === 0 ? 'Clear' :
  c <= 3 ? 'Partly Cloudy' :
  c <= 48 ? 'Fog' :
  c <= 57 ? 'Drizzle' :
  c <= 67 ? 'Rain' :
  c <= 77 ? 'Snow' :
  c <= 82 ? 'Showers' :
  c <= 86 ? 'Snow Showers' :
  'Storm';

const ICONS = {
  tee: 'M16 8l-10 6 4 8 5-3v21h18V19l5 3 4-8-10-6c-1 3-4 5-8 5s-7-2-8-5z',
  coat: 'M17 6l-4 4-8 6 3 10 4-2v18h24V24l4 2 3-10-8-6-4-4-7 6zM24 12v30',
  trousers: 'M14 6h20l3 36h-9l-4-22-4 22h-9z',
  shorts: 'M13 10h22l4 24h-12l-3-12-3 12H9z',
  sock: 'M18 6h12v18l9 8c3 3 1 10-4 10H19c-4 0-5-4-5-8zM18 14h12',
  boot: 'M16 6h14v20l12 6v10H12zM12 38h30',
  sneaker: 'M6 32c0-4 4-4 8-6l6-8 6 6c4 2 12 2 16 6v6H6zM6 36h36',
  scarf: 'M12 12c4 6 20 6 24 0M18 18l-4 22h9l3-20M28 20l7 20h-8',
  beanie: 'M10 30c0-12 6-20 14-20s14 8 14 20zM8 30h32v6H8zM24 10V6',
  glove: 'M16 42V28l-6-8 4-3 4 5V8h4v14V6h4v16V8h4v16V12h4v20l-6 10z',
  sunglasses: 'M4 18h40M8 18c0 10 5 14 10 14s6-6 6-12c0 6 1 12 6 12s10-4 10-14',
  umbrella: 'M4 26C4 14 13 6 24 6s20 8 20 20zM24 26v12c0 3-4 3-4 0',
  bag: 'M10 18h28l3 24H7zM17 18c0-10 14-10 14 0'
};

const icon = k => `
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="${ICONS[k] || ICONS.tee}"/>
  </svg>
`;

const NAMES = {
  beanie: 'Headwear',
  scarf: 'Scarf / Wrap',
  glove: 'Gloves',
  sunglasses: 'Eyewear & SPF',
  umbrella: 'Umbrella'
};

const PHOTO_API = '';
const tracked = new Set();

/* Weather-matched fallback photos (warm / mild / cold) so hot climates never show winter coats */
const SEASONAL_FALLBACKS = {
  warm: {
    female: [
      {
        id: 'fb-wf1',
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
        alt: 'Breezy warm-weather street style outfit',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-wf2',
        url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=80',
        alt: 'Light summer dress and sunglasses look',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-wf3',
        url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
        alt: 'Airy tropical summer outfit',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      }
    ],
    male: [
      {
        id: 'fb-wm1',
        url: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80',
        alt: 'Lightweight summer menswear tee and relaxed trousers',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-wm2',
        url: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=80',
        alt: 'Warm-weather open shirt and casual menswear look',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-wm3',
        url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80',
        alt: 'Summer linen shirt menswear style',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      }
    ],
    neutral: [
      {
        id: 'fb-wn1',
        url: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80',
        alt: 'Lightweight summer unisex streetwear look',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-wn2',
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
        alt: 'Minimalist warm-weather outfit',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-wn3',
        url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
        alt: 'Breezy warm-weather look',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      }
    ]
  },
  mild: {
    female: [
      {
        id: 'fb-mf1',
        url: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
        alt: 'Transitional layered trench look',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-mf2',
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
        alt: 'Classic light layers and trousers',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-mf3',
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
        alt: 'Effortless mid-season outfit',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      }
    ],
    male: [
      {
        id: 'fb-mm1',
        url: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80',
        alt: 'Smart casual menswear knit and trousers',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-mm2',
        url: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=80',
        alt: 'Mid-season overshirt and denim',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-mm3',
        url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
        alt: 'Tailored transitional jacket look',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      }
    ],
    neutral: [
      {
        id: 'fb-mn1',
        url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
        alt: 'Minimalist mid-season layered look',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-mn2',
        url: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80',
        alt: 'Relaxed streetwear layers',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-mn3',
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
        alt: 'Clean everyday tailoring',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      }
    ]
  },
  cold: {
    female: [
      {
        id: 'fb-cf1',
        url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
        alt: 'Winter wool coat and boots look',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-cf2',
        url: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
        alt: 'Cold-weather tailored coat layers',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-cf3',
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
        alt: 'Cozy knit and long coat outfit',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      }
    ],
    male: [
      {
        id: 'fb-cm1',
        url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80',
        alt: 'Tailored winter menswear coat and trousers',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-cm2',
        url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
        alt: 'Layered cold-weather jacket look',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-cm3',
        url: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80',
        alt: 'Warm knit and tailored trousers',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      }
    ],
    neutral: [
      {
        id: 'fb-cn1',
        url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
        alt: 'Oversized winter coat outfit',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-cn2',
        url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80',
        alt: 'Cold-weather tailored layers',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      },
      {
        id: 'fb-cn3',
        url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
        alt: 'Winter street style layers',
        name: 'Unsplash Editorial',
        profile: 'https://unsplash.com/'
      }
    ]
  }
};

async function photosFor(q) {
  if (S.photos[q]) return S.photos[q];

  try {
    const r = await fetch(`${PHOTO_API}/search?q=${encodeURIComponent(q)}`);
    if (!r.ok) return null;
    const data = await r.json();
    if (Array.isArray(data.photos) && data.photos.length) {
      return (S.photos[q] = data.photos);
    }
    return null;
  } catch {
    return null;
  }
}

function trackPhotoDownload(photo) {
  if (photo && photo.id && photo.download && !tracked.has(photo.id)) {
    tracked.add(photo.id);
    fetch(`${PHOTO_API}/track?loc=${encodeURIComponent(photo.download)}`).catch(() => {});
  }
}

async function showPhoto(q, k, weatherBand = 'mild') {
  const ph = await photosFor(q);
  const bandGroup = SEASONAL_FALLBACKS[weatherBand] || SEASONAL_FALLBACKS.mild;
  const fallbackList = bandGroup[S.gender] || bandGroup.female;

  // Pick a distinct photo per look index so Look 1, 2, and 3 show different outfits
  const p = (ph && ph[k % ph.length]) || fallbackList[k % fallbackList.length];
  const el = $('#plate');

  if (!p || !el || el.dataset.key !== q + '|' + k) return;

  el.className = 'photo';
  el.removeAttribute('role');
  el.removeAttribute('tabindex');
  el.removeAttribute('title');

  el.innerHTML = `
    <img src="${esc(p.url)}" alt="${esc(p.alt)}">
    <p class="credit">
      Photo by
      <a href="${esc(p.profile)}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a>
      on
      <a href="https://unsplash.com/?utm_source=style_meet_weather&utm_medium=referral" target="_blank" rel="noopener noreferrer">Unsplash</a>
    </p>
  `;

  trackPhotoDownload(p);
}

/* ================= MULTI-DAY OUTFIT & PACKING PLANNER ================= */

let plannerDays = 3;
let plannerOccasions = new Set(['Coffee date', 'Casual walk', 'Evening out']);
let plannerController = null;
let plannerRunning = false;
let plannerHasActivePlan = false;

function renderPlannerDayControls() {
  const readout = $('#planner-days-readout');
  const pillsWrap = $('#planner-day-pills');
  const decBtn = $('#days-dec-btn');
  const incBtn = $('#days-inc-btn');

  if (readout) {
    readout.textContent = plannerDays === 1 ? '1 day' : `${plannerDays} days`;
  }
  if (decBtn) decBtn.disabled = plannerDays <= 1;
  if (incBtn) incBtn.disabled = plannerDays >= 10;

  if (pillsWrap) {
    pillsWrap.innerHTML = Array.from({ length: 10 }, (_, idx) => {
      const dayNum = idx + 1;
      return `
        <button
          type="button"
          class="day-pill-btn"
          data-plan-day="${dayNum}"
          aria-pressed="${dayNum === plannerDays}"
        >
          ${dayNum}
        </button>
      `;
    }).join('');
  }
}

function setPlannerDays(nextDays) {
  plannerDays = Math.min(10, Math.max(1, Number(nextDays) || 1));
  renderPlannerDayControls();
}

function renderPlannerOccasionChips() {
  const container = $('#planner-occasion-chips');
  if (!container) return;

  container.innerHTML = OCCASIONS.map(occ => `
    <button
      type="button"
      class="chip planner-occ-btn"
      data-planner-occ="${esc(occ)}"
      aria-pressed="${plannerOccasions.has(occ)}"
    >
      ${esc(occ)}
    </button>
  `).join('');
}

function setPlannerUiState({ running, hasPlan }) {
  plannerRunning = running;
  if (typeof hasPlan === 'boolean') plannerHasActivePlan = hasPlan;

  const runBtn = $('#run-planner-btn');
  const stopBtn = $('#stop-planner-btn');

  if (runBtn) {
    runBtn.disabled = running;
    runBtn.textContent = running ? 'Generating…' : hasPlan ? 'Regenerate Plan' : 'Generate Plan';
  }
  if (stopBtn) {
    stopBtn.disabled = !running && !plannerHasActivePlan;
    stopBtn.textContent = running ? 'Stop Generation' : 'Stop Plan';
  }
}

function stopPlanner() {
  if (plannerController) {
    plannerController.abort();
    plannerController = null;
  }

  const output = $('#planner-output');
  const status = $('#planner-status');

  if (plannerRunning) {
    plannerRunning = false;
    plannerHasActivePlan = false;
    setPlannerUiState({ running: false, hasPlan: false });
    if (status) status.textContent = 'Generation stopped.';
    if (output) output.innerHTML = '';
    return;
  }

  plannerHasActivePlan = false;
  setPlannerUiState({ running: false, hasPlan: false });
  if (output) output.innerHTML = '';
  if (status) status.textContent = 'Plan cleared. Pick 1–10 days and occasions to generate a new plan.';
}

function buildDayEntries(daysCount) {
  const d = S.w?.daily;
  const h = S.w?.hourly;
  const entries = [];
  const selectedOccList = plannerOccasions.size ? [...plannerOccasions] : [S.occ];
  const gTerm = genderSearchTerm(S.gender);

  for (let i = 0; i < daysCount; i++) {
    const isoDate = d?.time?.[i];
    const label = isoDate
      ? new Date(isoDate + 'T12:00').toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric'
        })
      : `Day ${i + 1}`;

    const maxT = d?.temperature_2m_max?.[i] ?? S.w?.current?.temperature_2m ?? 16;
    const minT = d?.temperature_2m_min?.[i] ?? S.w?.current?.apparent_temperature ?? 9;
    const feels = Math.round((Number(maxT) + Number(minT)) / 2);
    const rain = h?.precipitation_probability && h.precipitation_probability.length > i * 24
      ? Math.max(...h.precipitation_probability.slice(i * 24, i * 24 + 12))
      : 15;
    const wind = Number(S.w?.current?.wind_speed_10m ?? 10);
    const range = Math.max(0, Math.round(Number(maxT) - Number(minT)));

    const occ = selectedOccList[i % selectedOccList.length];
    const looks = buildLooks(
      { feels, rain, wind, range, gender: S.gender },
      S.aes,
      occ
    );
    const chosenLook = looks[i % looks.length];

    const seasonTag =
      feels >= 25 ? 'summer tropical warm weather' :
      feels >= 18 ? 'spring warm weather' :
      feels >= 9 ? 'autumn layered' :
      'winter cold weather';

    const dayPinQuery = [
      gTerm,
      S.aes,
      occ,
      seasonTag,
      'outfit',
      ...chosenLook.pieces.slice(0, 2).map(p => p.name)
    ].join(' ');

    const pinUrl = 'https://www.pinterest.com/search/pins/?q=' + encodeURIComponent(dayPinQuery);

    entries.push({
      dayNumber: i + 1,
      label,
      maxTemp: Math.round(Number(maxT)),
      minTemp: Math.round(Number(minT)),
      rain: Math.round(Number(rain)),
      occasion: occ,
      look: chosenLook,
      pinUrl
    });
  }

  return entries;
}

function buildPackingList(dayEntries, daysCount) {
  const tops = new Set();
  const bottoms = new Set();
  const outers = new Set();
  const shoes = new Set();
  const essentials = new Set([
    'Underwear & daily socks (pack +1 spare)',
    `Hair & skincare essentials (${S.hair.texture.toLowerCase()} hair routine + SPF)`
  ]);

  for (const item of dayEntries) {
    for (const p of item.look.pieces) {
      if (p.role === 'top') tops.add(p.name);
      if (p.role === 'bottom') bottoms.add(p.name);
      if (p.role === 'outer') outers.add(p.name);
      if (p.role === 'shoes') shoes.add(p.name);
    }
    if (item.rain >= 40) essentials.add('Compact travel umbrella or waterproof hood');
    if (item.minTemp <= 5) essentials.add('Thermal base layer & knit scarf');
    if (item.maxTemp >= 28) essentials.add('Sunglasses, sun hat & high-SPF sunscreen');
  }

  return {
    daysCount,
    tops: [...tops],
    bottoms: [...bottoms],
    outers: [...outers],
    shoes: [...shoes],
    essentials: [...essentials]
  };
}

function renderPackingBlock(packing) {
  return `
    <div class="packing-box">
      <h4>Smart Packing List (${packing.daysCount}-Day Edit)</h4>
      <div class="packing-cols">
        <div>
          <h5>Tops &amp; Layers</h5>
          <ul>${[...packing.tops, ...packing.outers].map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>
        <div>
          <h5>Bottoms &amp; Shoes</h5>
          <ul>${[...packing.bottoms, ...packing.shoes].map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>
        <div>
          <h5>Essentials</h5>
          <ul>${packing.essentials.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  `;
}

async function runPlanner() {
  if (plannerRunning) return;

  const output = $('#planner-output');
  const status = $('#planner-status');
  if (!output || !status) return;

  if (!plannerOccasions.size) {
    plannerOccasions.add(S.occ);
    renderPlannerOccasionChips();
  }

  plannerController = new AbortController();
  const signal = plannerController.signal;

  setPlannerUiState({ running: true, hasPlan: false });
  output.innerHTML = '';
  status.textContent = `Building your ${plannerDays}-day ${genderLabel(S.gender)} · ${S.aes} plan…`;

  const dayEntries = buildDayEntries(plannerDays);
  const packing = buildPackingList(dayEntries, plannerDays);

  const daysGrid = document.createElement('div');
  daysGrid.className = 'planner-days-grid';
  output.appendChild(daysGrid);

  try {
    for (const entry of dayEntries) {
      if (signal.aborted) throw new DOMException('Aborted', 'AbortError');

      await new Promise((resolve, reject) => {
        const timer = setTimeout(resolve, 140);
        signal.addEventListener('abort', () => {
          clearTimeout(timer);
          reject(new DOMException('Aborted', 'AbortError'));
        }, { once: true });
      });

      const card = document.createElement('article');
      card.className = 'planner-day-card';
      card.innerHTML = `
        <div class="planner-day-top">
          <b>Day ${entry.dayNumber} · ${esc(entry.label)}</b>
          <span>High ${entry.maxTemp}° · Low ${entry.minTemp}° · Rain ${entry.rain}%</span>
        </div>
        <div class="planner-day-occ">${esc(entry.occasion)} · ${esc(entry.look.title)}</div>
        <ul class="planner-piece-list">
          ${entry.look.pieces.map(p => `<li><strong>${esc(p.role)}:</strong> ${esc(p.name)}</li>`).join('')}
        </ul>
        <a
          class="planner-day-pin"
          href="${esc(entry.pinUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Find Day ${entry.dayNumber} Pinterest inspo ↗
        </a>
      `;
      daysGrid.appendChild(card);
    }

    if (signal.aborted) throw new DOMException('Aborted', 'AbortError');

    const packWrap = document.createElement('div');
    packWrap.innerHTML = renderPackingBlock(packing);
    output.appendChild(packWrap.firstElementChild);

    setPlannerUiState({ running: false, hasPlan: true });
    status.textContent = `${plannerDays}-day outfit & packing plan ready (${genderLabel(S.gender)} · ${S.aes}).`;
  } catch (err) {
    if (err.name === 'AbortError') {
      stopPlanner();
    } else {
      setPlannerUiState({ running: false, hasPlan: false });
      status.textContent = 'Could not complete plan: ' + err.message;
    }
  }
}

/* ================= STATE & HAIR LOGIC ================= */

const savedPrefs = readStore('prefs', {});

const DEFAULT_HAIR = {
  texture: 'Wavy',
  length: 'Medium',
  density: 'Medium',
  frizz: 'Moderate',
  styling: 'Natural'
};

const S = {
  photos: {},
  place: null,
  w: null,
  a: null,
  look: null,
  gender: normalizeGender(savedPrefs.gender),
  aes: AESTHETICS.includes(savedPrefs.aes) ? savedPrefs.aes : 'Clean Girl',
  hairSkipped: !!savedPrefs.hairSkipped,
  occ: OCCASIONS.includes(savedPrefs.occ) ? savedPrefs.occ : 'Coffee date',
  cycle: ['auto', 'day', 'night'].includes(savedPrefs.cycle) ? savedPrefs.cycle : 'auto',
  hair: {
    ...DEFAULT_HAIR,
    ...(savedPrefs.hair || {})
  }
};

const save = () => writeStore('prefs', {
  gender: S.gender,
  aes: S.aes,
  occ: S.occ,
  cycle: S.cycle,
  hairSkipped: S.hairSkipped,
  hair: S.hair
});

function getPersonalHairAdvice(hair, weather) {
  const { texture, length, density, frizz, styling } = hair;
  const { dew, wind, rain, feels } = weather;
  const advice = [];

  if (dew >= 18) {
    advice.push(
      texture === 'Curly' || texture === 'Coily'
        ? 'High humidity: use leave-in conditioner and curl cream to help maintain definition.'
        : 'High humidity: use an anti-frizz serum and avoid excessive brushing.'
    );
  } else if (dew <= 8) {
    advice.push('Low humidity: your hair may feel dry. Try a hydrating conditioner or lightweight hair oil.');
  } else {
    advice.push('Humidity is moderate: a lightweight leave-in product may be enough.');
  }

  if (frizz === 'High') {
    advice.push('Frizz control: consider a smoothing cream or anti-frizz serum.');
  } else if (frizz === 'Low') {
    advice.push('Your hair has a low-frizz profile: keep products lightweight.');
  }

  if (wind >= 25) {
    advice.push('Windy conditions: try a secured bun, braid or ponytail.');
  }

  if (rain >= 50) {
    advice.push('Rain is likely: consider a protective hairstyle and bring a hood or umbrella.');
  }

  if (feels <= 5) {
    advice.push('Cold weather: protect your hair from dry air and friction from scarves.');
  }

  const textureAdvice = {
    Straight: 'Straight hair: try a smoothing serum or a little root volume.',
    Wavy: 'Wavy hair: use a light curl-enhancing mousse to define your natural texture.',
    Curly: 'Curly hair: use curl cream and avoid brushing dry curls.',
    Coily: 'Coily hair: prioritise moisture and use a nourishing leave-in conditioner.'
  };

  const lengthAdvice = {
    Short: 'Short hair: experiment with texture, volume or a sleek finish.',
    Medium: 'Medium-length hair: loose waves, half-up styles and soft layers are versatile.',
    Long: 'Long hair: braids, loose waves and protective updos are practical options.'
  };

  const stylingAdvice = {
    Natural: 'Styling idea: embrace your natural texture with minimal heat.',
    Sleek: 'Styling idea: try a sleek ponytail or polished bun.',
    Voluminous: 'Styling idea: add root lift and use a volumising mousse.',
    'Low maintenance': 'Styling idea: choose an easy hairstyle that needs minimal restyling.'
  };

  advice.push(textureAdvice[texture] || textureAdvice.Wavy);
  advice.push(lengthAdvice[length] || lengthAdvice.Medium);

  if (density === 'Fine') {
    advice.push('Fine hair: avoid heavy oils and creams that can flatten your roots.');
  }
  if (density === 'Thick') {
    advice.push('Thick hair: section your hair when styling and use products that provide control.');
  }

  advice.push(stylingAdvice[styling] || stylingAdvice.Natural);

  return advice;
}

applyTheme(S.aes);
applyDayNightMode(S.cycle);
renderPlannerDayControls();
renderPlannerOccasionChips();

setInterval(() => {
  applyDayNightMode(S.cycle);
}, 60 * 1000);

async function load(place) {
  say('Loading forecast…');

  try {
    const { latitude: la, longitude: lo } = place;

    [S.w, S.a] = await Promise.all([
      getJson(
        `https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&current=temperature_2m,apparent_temperature,dew_point_2m,wind_speed_10m,weather_code&hourly=precipitation_probability,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,uv_index_max,weather_code&timezone=auto&forecast_days=10`
      ),
      getJson(
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${la}&longitude=${lo}&current=us_aqi,pm2_5,pm10,ozone,nitrogen_dioxide&timezone=auto`
      )
    ]);

    S.place = place;
    S.look = null;

    writeStore('place', place);
    writeStore('onboardedV2', true);
    say('');
    enterApp();
  } catch (e) {
    console.error(e);
    say(e.message || 'Something went wrong. Please try again.');
  }
}

function draw() {
  if (!S.w || !S.a || !S.place) return;

  applyTheme(S.aes);
  applyDayNightMode(S.cycle);

  const { w, a, place } = S;
  const c = w.current;
  const h = w.hourly;
  const d = w.daily;

  const i = Math.max(
    0,
    h.time.findIndex(t => t.slice(0, 13) === c.time.slice(0, 13))
  );

  const rain = Math.max(...h.precipitation_probability.slice(i, i + 12));
  const windMax = Math.max(...h.wind_speed_10m.slice(i, i + 12));
  const range = d.temperature_2m_max[0] - d.temperature_2m_min[0];

  const adv = advise({
    feels: c.apparent_temperature,
    dew: c.dew_point_2m,
    wind: c.wind_speed_10m,
    windMax,
    precip: rain,
    dailyMax: d.temperature_2m_max[0],
    dailyMin: d.temperature_2m_min[0],
    uv: d.uv_index_max[0],
    gender: S.gender
  });

  const looks = buildLooks(
    {
      feels: c.apparent_temperature,
      rain,
      wind: c.wind_speed_10m,
      range,
      gender: S.gender
    },
    S.aes,
    S.occ
  );

  if (S.look == null || S.look >= looks.length) {
    S.look = looks.reduce(
      (b, l, k) => (l.score > looks[b].score ? k : b),
      0
    );
  }

  const L = looks[S.look];

  const aq = Math.round(a.current.us_aqi ?? 0);
  const info = aqiInfo(aq);

  const uv = d.uv_index_max[0];
  const uvL =
    uv < 3 ? 'Low' :
    uv < 6 ? 'Moderate' :
    uv < 8 ? 'High' :
    'Very High';

  const date = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  const li = arr => arr.map(x => `<li>${esc(x)}</li>`).join('');

  const chips = (list, cur, attr) =>
    list
      .map(
        x => `
      <button
        type="button"
        class="chip"
        data-${attr}="${esc(x)}"
        aria-pressed="${x === cur}"
      >
        ${esc(x)}
      </button>
    `
      )
      .join('');

  const shoes =
    L.pieces.find(p => p.role === 'shoes') || {
      icon: adv.shoeIcon,
      name: adv.shoes
    };

  const extras = [
    { icon: shoes.icon, name: 'Footwear', text: shoes.name },
    { icon: 'sock', name: 'Socks & Hosiery', text: adv.socks },
    ...adv.acc.map(x => ({
      icon: x.icon,
      name: NAMES[x.icon] || 'Accessory',
      text: x.text
    })),
    {
      icon: 'bag',
      name: 'Bag',
      text: range >= 8 ? 'Roomy bag for spare layers' : 'Structured everyday bag'
    }
  ];

  const ft = Math.round(c.apparent_temperature);
  const season =
    ft < 9 ? 'winter' :
    ft < 18 ? 'autumn' :
    ft < 25 ? 'spring' :
    'summer';

  const weatherBand =
    ft < 9 ? 'cold' :
    ft < 22 ? 'mild' :
    'warm';

  const weatherPhotoHint =
    ft >= 28 ? 'summer hot weather tropical linen' :
    ft >= 22 ? 'summer warm weather breathable' :
    ft >= 14 ? 'spring transitional outfit' :
    ft >= 9 ? 'autumn jacket layered' :
    'winter coat cold weather';

  const gTerm = genderSearchTerm(S.gender);

  // Include look-specific pieces & weather hint so Look 1, 2, 3 get distinct, weather-accurate photos
  const lookPieceHint = L.pieces
    .filter(p => p.role === 'top' || p.role === 'bottom')
    .map(p => p.name.replace(/\(.*?\)/g, '').trim())
    .join(' ');

  const pq = `${gTerm} ${S.aes} ${weatherPhotoHint} ${lookPieceHint} outfit`;

  const pinQ = [
    gTerm,
    S.aes,
    S.occ,
    season,
    ft >= 28 ? 'hot weather' : '',
    rain >= 40 ? 'rainy' : '',
    'outfit',
    ...L.pieces.slice(0, 2).map(p => p.name.replace(/\(.*?\)/g, '').trim())
  ]
    .filter(Boolean)
    .join(' ');

  const pinUrl = 'https://www.pinterest.com/search/pins/?q=' + encodeURIComponent(pinQ);
  const fiveDay = d.time.slice(0, 5);

  $('#app').innerHTML = `
  <section class="section-card" id="today">

    <div class="home-top">
      <p class="date">${esc(date)}</p>
      <p class="conditions">
        <b>${Math.round(c.temperature_2m)}°C</b>, feels ${Math.round(c.apparent_temperature)}°
        <span aria-hidden="true">·</span> ${esc(place.name)}
        <span aria-hidden="true">·</span> ${cond(c.weather_code)}
      </p>
      <p class="conditions conditions-sub">
        Rain ${rain}% <span aria-hidden="true">·</span>
        Wind ${Math.round(c.wind_speed_10m)} km/h <span aria-hidden="true">·</span>
        UV ${uvL}
      </p>
    </div>

    <div class="occasion-bar">
      <span class="occasion-label">What&rsquo;s the occasion?</span>
      <div class="chips" role="group" aria-label="Occasion">
        ${chips(OCCASIONS, S.occ, 'occ')}
      </div>
    </div>

    <div class="hero">
      <div class="copy">
        <p class="eyebrow outfit-label">Today&rsquo;s outfit</p>

        <div class="hero-headline">
          <h2>${esc(L.title)}</h2>
          <span class="hero-script">${esc(S.aes)}</span>
        </div>

        <p class="blurb">${esc(L.blurb)}</p>

        <div class="layer-badge">${esc(adv.layers)}</div>

        <div class="pager">
          <button type="button" data-act="prev" aria-label="Previous look">‹</button>
          <span>0${S.look + 1} / 0${looks.length}</span>
          <button type="button" data-act="next" aria-label="Next look">›</button>
          <span class="match">${esc(S.occ)} · ${L.score}% match</span>
        </div>
      </div>

      <div class="plate-col">
        <div class="plate" id="plate" data-key="${esc(pq)}|${S.look}">
          ${L.pieces
            .map(
              p => `
            <figure>
              ${icon(p.icon)}
              <figcaption>${esc(p.name)}</figcaption>
            </figure>
          `
            )
            .join('')}
        </div>

        <a
          class="pin pin-featured"
          href="${esc(pinUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Click here to find Pinterest inspo ↗
        </a>
      </div>
    </div>

    <div class="home-gear">
      <div class="section-header">
        <h3>Gear</h3>
      </div>

      <div class="tiles">
        ${extras
          .map(
            x => `
          <article>
            ${icon(x.icon)}
            <h4>${esc(x.name)}</h4>
            ${x.text ? `<p>${esc(x.text)}</p>` : ''}
          </article>
        `
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section-card" id="style">
    <div class="section-header">
      <h3>Clothing Options</h3>
    </div>

    <div class="gender-tuner">
      <span class="occasion-label">Styling for</span>
      <div class="chips" role="group" aria-label="Gender">
        ${['female', 'male', 'neutral']
          .map(g => `
            <button
              type="button"
              class="chip"
              data-gender="${g}"
              aria-pressed="${S.gender === g}"
            >
              ${esc(genderLabel(g))}
            </button>
          `)
          .join('')}
      </div>
    </div>

    <div class="chips" role="group" aria-label="Aesthetics">
      ${chips(AESTHETICS, S.aes, 'aes')}
    </div>
  </section>

  <section class="section-card" id="beauty">
    <div class="section-header">
      <h3>Hair Profile</h3>
    </div>

    <div class="hair-profile">
      <div class="hair-profile-heading">
        <div>
          <h4>My Hair Profile</h4>
          <p>Personalise your hair recommendations.</p>
        </div>
      </div>

      <div class="hair-fields">
        <label>
          Hair texture
          <select data-hair="texture">
            ${['Straight', 'Wavy', 'Curly', 'Coily']
              .map(x => `<option value="${x}" ${S.hair.texture === x ? 'selected' : ''}>${x}</option>`)
              .join('')}
          </select>
        </label>

        <label>
          Hair length
          <select data-hair="length">
            ${['Short', 'Medium', 'Long']
              .map(x => `<option value="${x}" ${S.hair.length === x ? 'selected' : ''}>${x}</option>`)
              .join('')}
          </select>
        </label>

        <label>
          Hair density
          <select data-hair="density">
            ${['Fine', 'Medium', 'Thick']
              .map(x => `<option value="${x}" ${S.hair.density === x ? 'selected' : ''}>${x}</option>`)
              .join('')}
          </select>
        </label>

        <label>
          Frizz level
          <select data-hair="frizz">
            ${['Low', 'Moderate', 'High']
              .map(x => `<option value="${x}" ${S.hair.frizz === x ? 'selected' : ''}>${x}</option>`)
              .join('')}
          </select>
        </label>

        <label>
          Preferred styling
          <select data-hair="styling">
            ${['Natural', 'Sleek', 'Voluminous', 'Low maintenance']
              .map(x => `<option value="${x}" ${S.hair.styling === x ? 'selected' : ''}>${x}</option>`)
              .join('')}
          </select>
        </label>
      </div>
    </div>

    <div class="sub-panel">
      <h4>Hair Forecast &amp; Recommendations</h4>
      <ul class="hair-advice-list">
        ${li(
          S.hairSkipped
            ? adv.hair
            : getPersonalHairAdvice(S.hair, {
                dew: Number(c.dew_point_2m),
                wind: Number(c.wind_speed_10m),
                rain: Number(rain),
                feels: Number(c.apparent_temperature)
              })
        )}
      </ul>
    </div>
  </section>

  <section class="section-card" id="air">
    <div class="section-header">
      <h3>Air Quality</h3>
      <span class="section-tag">Today · Low-Impact Habits</span>
    </div>

    <div class="two">
      <div class="sub-panel">
        <p class="aqi">
          <b style="background:${info.color}">${aq}</b>
          ${esc(info.label)}
        </p>
        <p class="pol">
          PM2.5 ${a.current.pm2_5}
          · PM10 ${a.current.pm10}
          · O₃ ${a.current.ozone}
          · NO₂ ${a.current.nitrogen_dioxide} µg/m³
        </p>
      </div>

      <div class="sub-panel">
        <h4>Low-Impact Habits</h4>
        <ul>${li(AIR_TIPS)}</ul>
      </div>
    </div>
  </section>

  <section class="section-card" id="week">
    <div class="section-header">
      <h3>5-Day Insight</h3>
    </div>

    <div class="week">
      ${fiveDay
        .map(
          (t, k) => `
        <div>
          <span>
            ${new Date(t + 'T12:00').toLocaleDateString(undefined, {
              weekday: 'short',
              month: 'short',
              day: 'numeric'
            })}
          </span>
          <b>${Math.round(d.temperature_2m_max[k])}°</b>
          <span>Low ${Math.round(d.temperature_2m_min[k])}°</span>
        </div>
      `
        )
        .join('')}
    </div>
  </section>
  `;

  showPhoto(pq, S.look, weatherBand);
}

document.addEventListener('click', e => {
  const modeBtn = e.target.closest('.mode-btn');
  if (modeBtn && modeBtn.dataset.cycle) {
    S.cycle = modeBtn.dataset.cycle;
    save();
    applyDayNightMode(S.cycle);
    return;
  }

  if (e.target.closest('#open-planner-btn')) {
    document.body.classList.remove('menu-open');
    const tab = $('#menu-tab');
    const scrim = $('#panel-scrim');
    if (tab) tab.setAttribute('aria-expanded', 'false');
    if (scrim) scrim.hidden = true;

    renderPlannerDayControls();
    renderPlannerOccasionChips();
    const modal = $('#planner-modal');
    if (modal) modal.hidden = false;
    return;
  }

  if (e.target.closest('#close-planner-btn')) {
    const modal = $('#planner-modal');
    if (modal) modal.hidden = true;
    return;
  }

  if (e.target.closest('#days-dec-btn')) {
    setPlannerDays(plannerDays - 1);
    return;
  }

  if (e.target.closest('#days-inc-btn')) {
    setPlannerDays(plannerDays + 1);
    return;
  }

  const dayPill = e.target.closest('[data-plan-day]');
  if (dayPill && dayPill.dataset.planDay) {
    setPlannerDays(Number(dayPill.dataset.planDay));
    return;
  }

  const plannerOccBtn = e.target.closest('.planner-occ-btn');
  if (plannerOccBtn && plannerOccBtn.dataset.plannerOcc) {
    const occ = plannerOccBtn.dataset.plannerOcc;
    if (plannerOccasions.has(occ)) {
      if (plannerOccasions.size > 1) {
        plannerOccasions.delete(occ);
      }
    } else {
      plannerOccasions.add(occ);
    }
    renderPlannerOccasionChips();
    return;
  }

  if (e.target.closest('#run-planner-btn')) {
    runPlanner();
    return;
  }

  if (e.target.closest('#stop-planner-btn')) {
    stopPlanner();
    return;
  }

  if (e.target.id === 'planner-modal') {
    const modal = $('#planner-modal');
    if (modal) modal.hidden = true;
    return;
  }

  const b = e.target.closest('#app button');
  if (!b || !S.w) return;

  if (b.dataset.act) {
    const looks = buildLooks(
      {
        feels: S.w.current.apparent_temperature,
        rain: Math.max(...S.w.hourly.precipitation_probability.slice(0, 12)),
        wind: S.w.current.wind_speed_10m,
        range: S.w.daily.temperature_2m_max[0] - S.w.daily.temperature_2m_min[0],
        gender: S.gender
      },
      S.aes,
      S.occ
    );
    const total = looks.length || 3;
    const cur = S.look ?? 0;
    S.look = b.dataset.act === 'next'
      ? (cur + 1) % total
      : (cur - 1 + total) % total;
  } else if (b.dataset.gender) {
    S.gender = normalizeGender(b.dataset.gender);
    S.look = null;
    save();
  } else if (b.dataset.aes) {
    S.aes = b.dataset.aes;
    S.look = null;
    save();
    applyTheme(S.aes);
  } else if (b.dataset.occ) {
    S.occ = b.dataset.occ;
    S.look = null;
    save();
  } else {
    return;
  }

  draw();
});

document.addEventListener('change', e => {
  const field = e.target.closest('[data-hair]');
  if (!field) return;

  const key = field.dataset.hair;
  if (!Object.prototype.hasOwnProperty.call(DEFAULT_HAIR, key)) return;

  S.hair[key] = field.value;
  S.hairSkipped = false;
  save();

  if (S.w) draw();
});

const results = $('#results');

$('#search').addEventListener('submit', async e => {
  e.preventDefault();

  const q = $('#q').value.trim();
  if (q.length < 2) {
    say('Type at least 2 letters of your city.');
    return;
  }
  document.activeElement?.blur?.();
  say('Searching…');

  try {
    const g = await getJson(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5`
    );

    if (!g.results) {
      results.innerHTML = `<li class="none">No city found. Check the spelling or try a nearby larger city.</li>`;
      results.hidden = false;
      return;
    }

    const top = g.results[0];
    if (g.results.length === 1 || String(top.name).toLowerCase() === q.toLowerCase()) {
      results.hidden = true;
      load(top);
      return;
    }

    results.innerHTML = g.results
      .map(
        (r, k) => `
      <li>
        <button type="button" data-k="${k}">
          ${esc(r.name)}
          ${r.admin1 ? ', ' + esc(r.admin1) : ''},
          ${esc(r.country || '')}
        </button>
      </li>
    `
      )
      .join('');

    results.hidden = false;
    say('Tap your city below to continue.');

    results.onclick = ev => {
      const b = ev.target.closest('button');
      if (b) {
        results.hidden = true;
        load(g.results[b.dataset.k]);
      }
    };
  } catch (err) {
    results.innerHTML = `<li class="none">${esc(err.message)}</li>`;
    results.hidden = false;
  }
});

$('#locate').addEventListener('click', () => {
  if (!navigator.geolocation) {
    return say('Location unavailable. Search for a city instead.');
  }

  say('Finding your location…');
  navigator.geolocation.getCurrentPosition(
    p =>
      load({
        name: 'Your location',
        latitude: p.coords.latitude,
        longitude: p.coords.longitude
      }),
    () => say('Location blocked or unavailable. Allow location access, or type your city instead.'),
    { timeout: 10000, maximumAge: 600000 }
  );
});

if (new URLSearchParams(location.search).has('intro')) {
  try { localStorage.removeItem('place'); } catch {}
}

const savedPlace = readStore('place', null);
if (savedPlace && readStore('onboardedV2', false)) {
  load(savedPlace);
}

/* ---------- side menu (phones) ---------- */
(() => {
  const tab = document.getElementById('menu-tab');
  const scrim = document.getElementById('panel-scrim');
  const panel = document.getElementById('side-panel');
  if (!tab || !scrim || !panel) return;

  const setMenu = open => {
    document.body.classList.toggle('menu-open', open);
    tab.setAttribute('aria-expanded', String(open));
    scrim.hidden = !open;
  };

  tab.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  scrim.addEventListener('click', () => setMenu(false));
  document.getElementById('panel-close').addEventListener('click', () => setMenu(false));
  panel.querySelector('nav').addEventListener('click', e => {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      setMenu(false);
      const plannerModal = $('#planner-modal');
      if (plannerModal && !plannerModal.hidden) plannerModal.hidden = true;
    }
  });
  document.getElementById('results')?.addEventListener('click', e => {
    if (e.target.closest('button')) setMenu(false);
  });
})();
