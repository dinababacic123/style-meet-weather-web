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

  const badge = $('#cycle-badge');

  if (badge) {
    badge.textContent = night
      ? 'NOIR EDITION · 20:00–06:00'
      : 'DAYLIGHT EDITION · 06:00–20:00';
  }

  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.setAttribute(
      'aria-pressed',
      String(btn.dataset.cycle === cyclePref)
    );
  });
}

function applyTheme(aes) {
  document.body.dataset.theme = aes;
}

function enterApp() {
  const searchEl = $('#search');
  const resultsEl = $('#results');
  const statusEl = $('#status');
  const barFinder = $('#bar-finder');

  if (document.body.classList.contains('is-intro')) {
    if (barFinder && searchEl) {
      barFinder.append(searchEl, resultsEl, statusEl);
    }

    document.body.classList.remove('is-intro');
    $('#app').hidden = false;

    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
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

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(
      res.status === 429
        ? 'Too many requests. Try again shortly.'
        : 'Error loading data (' + res.status + ').'
    );
  }

  const d = await res.json();

  writeStore(key, {
    t: Date.now(),
    d
  });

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


// ==========================================
// UNSPLASH PHOTO API
// ==========================================

// Add your actual deployed Cloudflare Worker URL here.
const PHOTO_API = '';

const tracked = new Set();

async function photosFor(q) {
  if (!PHOTO_API) return null;

  if (S.photos[q]) {
    return S.photos[q];
  }

  try {
    const r = await fetch(
      `${PHOTO_API}/search?q=${encodeURIComponent(q)}`
    );

    if (!r.ok) return null;

    return (S.photos[q] = (await r.json()).photos);

  } catch {
    return null;
  }
}

async function showPhoto(q, k) {
  const ph = await photosFor(q);
  const p = ph && ph[k];
  const el = $('#plate');

  if (!p || !el || el.dataset.key !== q + '|' + k) {
    return;
  }

  el.className = 'photo';

  el.innerHTML = `
    <img src="${esc(p.url)}" alt="${esc(p.alt)}">

    <p class="credit">
      Photo by
      <a
        href="${esc(p.profile)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        ${esc(p.name)}
      </a>
      on
      <a
        href="https://unsplash.com/?utm_source=style_meet_weather&utm_medium=referral"
        target="_blank"
        rel="noopener noreferrer"
      >
        Unsplash
      </a>
    </p>
  `;

  if (!tracked.has(p.id)) {
    tracked.add(p.id);

    fetch(
      `${PHOTO_API}/track?loc=${encodeURIComponent(p.download)}`
    ).catch(() => {});
  }
}


// ==========================================
// USER PREFERENCES
// ==========================================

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

  aes: AESTHETICS.includes(savedPrefs.aes)
    ? savedPrefs.aes
    : 'Clean Girl',

  occ: OCCASIONS.includes(savedPrefs.occ)
    ? savedPrefs.occ
    : 'Coffee date',

  cycle: ['auto', 'day', 'night'].includes(savedPrefs.cycle)
    ? savedPrefs.cycle
    : 'auto',

  hair: {
    ...DEFAULT_HAIR,
    ...(savedPrefs.hair || {})
  }
};

const save = () => writeStore('prefs', {
  aes: S.aes,
  occ: S.occ,
  cycle: S.cycle,
  hair: S.hair
});


// ==========================================
// PERSONAL HAIR RECOMMENDATION ENGINE
// ==========================================

function getHairAdvice(hair, weather) {

  const {
    texture,
    length,
    density,
    frizz,
    styling
  } = hair;

  const {
    dew,
    wind,
    rain,
    feels
  } = weather;

  const advice = [];


  // HUMIDITY

  if (dew >= 18) {

    advice.push(
      texture === 'Curly' || texture === 'Coily'

        ? 'High humidity: use leave-in conditioner and curl cream to help maintain definition.'

        : 'High humidity: use an anti-frizz serum and avoid excessive brushing.'
    );

  } else if (dew <= 8) {

    advice.push(
      'Low humidity: your hair may feel dry. Try a hydrating conditioner or lightweight hair oil.'
    );

  } else {

    advice.push(
      'Humidity is moderate: a lightweight leave-in product may be enough.'
    );
  }


  // FRIZZ

  if (frizz === 'High') {

    advice.push(
      'Frizz control: consider a smoothing cream or anti-frizz serum.'
    );

  }

  if (frizz === 'Low') {

    advice.push(
      'Your hair has a low-frizz profile: keep products lightweight.'
    );

  }


  // WIND

  if (wind >= 25) {

    advice.push(
      'Windy conditions: try a secured bun, braid or ponytail.'
    );

  }


  // RAIN

  if (rain >= 50) {

    advice.push(
      'Rain is likely: consider a protective hairstyle and bring a hood or umbrella.'
    );

  }


  // TEMPERATURE

  if (feels <= 5) {

    advice.push(
      'Cold weather: protect your hair from dry air and friction from scarves.'
    );

  }


  // TEXTURE

  const textureAdvice = {

    Straight:
      'Straight hair: try a smoothing serum or a little root volume.',

    Wavy:
      'Wavy hair: use a light curl-enhancing mousse to define your natural texture.',

    Curly:
      'Curly hair: use curl cream and avoid brushing dry curls.',

    Coily:
      'Coily hair: prioritise moisture and use a nourishing leave-in conditioner.'

  };


  // LENGTH

  const lengthAdvice = {

    Short:
      'Short hair: experiment with texture, volume or a sleek finish.',

    Medium:
      'Medium-length hair: loose waves, half-up styles and soft layers are versatile.',

    Long:
      'Long hair: braids, loose waves and protective updos are practical options.'

  };


  // STYLING PREFERENCE

  const stylingAdvice = {

    Natural:
      'Styling idea: embrace your natural texture with minimal heat.',

    Sleek:
      'Styling idea: try a sleek ponytail or polished bun.',

    Voluminous:
      'Styling idea: add root lift and use a volumising mousse.',

    'Low maintenance':
      'Styling idea: choose an easy hairstyle that needs minimal restyling.'

  };


  advice.push(
    textureAdvice[texture] || textureAdvice.Wavy
  );

  advice.push(
    lengthAdvice[length] || lengthAdvice.Medium
  );


  // DENSITY

  if (density === 'Fine') {

    advice.push(
      'Fine hair: avoid heavy oils and creams that can flatten your roots.'
    );

  }

  if (density === 'Thick') {

    advice.push(
      'Thick hair: section your hair when styling and use products that provide control.'
    );

  }


  advice.push(
    stylingAdvice[styling] || stylingAdvice.Natural
  );

  return advice;
}


// ==========================================
// INITIALISE WEBSITE
// ==========================================

applyTheme(S.aes);

applyDayNightMode(S.cycle);

setInterval(() => {
  applyDayNightMode(S.cycle);
}, 60 * 1000);


// ==========================================
// LOAD WEATHER DATA
// ==========================================

async function load(place) {

  say('Loading forecast…');

  try {

    const {
      latitude: la,
      longitude: lo
    } = place;

    [S.w, S.a] = await Promise.all([

      getJson(
        `https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&current=temperature_2m,apparent_temperature,dew_point_2m,wind_speed_10m,weather_code&hourly=precipitation_probability,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,uv_index_max,weather_code&timezone=auto&forecast_days=5`
      ),

      getJson(
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${la}&longitude=${lo}&current=us_aqi,pm2_5,pm10,ozone,nitrogen_dioxide&timezone=auto`
      )

    ]);

    S.place = place;

    S.look = null;

    writeStore('place', place);

    say('');

    enterApp();

  } catch (e) {

    say(e.message);

  }
}


// ==========================================
// MAIN WEBSITE RENDERING
// ==========================================

function draw() {

  if (!S.w || !S.a || !S.place) return;

  applyTheme(S.aes);

  applyDayNightMode(S.cycle);


  const {
    w,
    a,
    place
  } = S;

  const c = w.current;

  const h = w.hourly;

  const d = w.daily;


  const i = Math.max(
    0,
    h.time.findIndex(
      t => t.slice(0, 13) === c.time.slice(0, 13)
    )
  );


  const rain = Math.max(
    ...h.precipitation_probability.slice(i, i + 12)
  );

  const windMax = Math.max(
    ...h.wind_speed_10m.slice(i, i + 12)
  );

  const range =
    d.temperature_2m_max[0] -
    d.temperature_2m_min[0];


  // WEATHER ADVICE

  const adv = advise({

    feels: c.apparent_temperature,

    dew: c.dew_point_2m,

    wind: c.wind_speed_10m,

    windMax,

    precip: rain,

    dailyMax: d.temperature_2m_max[0],

    dailyMin: d.temperature_2m_min[0],

    uv: d.uv_index_max[0]

  });


  // OUTFIT GENERATION

  const looks = buildLooks({

    feels: c.apparent_temperature,

    rain,

    wind: c.wind_speed_10m,

    range

  }, S.aes, S.occ);


  if (S.look == null || S.look >= looks.length) {

    S.look = looks.reduce(
      (b, l, k) => l.score > looks[b].score ? k : b,
      0
    );

  }


  const L = looks[S.look];


  // AIR QUALITY

  const aq = Math.round(
    a.current.us_aqi ?? 0
  );

  const info = aqiInfo(aq);


  // UV

  const uv = d.uv_index_max[0];

  const uvL =
    uv < 3 ? 'Low' :
    uv < 6 ? 'Moderate' :
    uv < 8 ? 'High' :
    'Very High';


  // DATE

  const date = new Date().toLocaleDateString(
    'en-US',
    {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    }
  );


  // HELPERS

  const li = arr =>
    arr.map(x => `<li>${esc(x)}</li>`).join('');


  const chips = (list, cur, attr) =>
    list.map(x => `
      <button
        type="button"
        class="chip"
        data-${attr}="${esc(x)}"
        aria-pressed="${x === cur}"
      >
        ${esc(x)}
      </button>
    `).join('');


  // SHOES

  const shoes =
    L.pieces.find(p => p.role === 'shoes') ||
    {
      icon: adv.shoeIcon,
      name: adv.shoes
    };


  // ACCESSORIES

  const extras = [

    {
      icon: shoes.icon,
      name: 'Footwear',
      text: shoes.name
    },

    {
      icon: 'sock',
      name: 'Socks & Hosiery',
      text: adv.socks
    },

    ...adv.acc.map(x => ({
      icon: x.icon,
      name: NAMES[x.icon] || 'Accessory',
      text: x.text
    })),

    {
      icon: 'bag',
      name: 'Bag',
      text: range >= 8
        ? 'Roomy bag for spare layers'
        : 'Structured everyday bag'
    }

  ];


  // SEASON

  const ft = Math.round(c.apparent_temperature);

  const season =
    ft < 9 ? 'winter' :
    ft < 18 ? 'autumn' :
    ft < 25 ? 'spring' :
    'summer';


  // PINTEREST SEARCH

  const pinQ = [

    S.aes,

    S.occ,

    season,

    rain >= 40 ? 'rainy' : '',

    'outfit',

    ...L.pieces.slice(0, 2).map(p => p.name)

  ].filter(Boolean).join(' ');


  const pq = `${season} ${S.aes} outfit`;


  const pinUrl =
    'https://www.pinterest.com/search/pins/?q=' +
    encodeURIComponent(pinQ);


  // ==========================================
  // WEBSITE HTML
  // ==========================================

  $('#app').innerHTML = `

  <!-- TODAY'S OUTFIT -->

  <section class="section-card" id="today">

    <div class="hero">

      <div class="copy">

        <p class="date">
          ${esc(date)}
        </p>


        <div class="weather-strip">

          <b>
            ${Math.round(c.temperature_2m)}°C
          </b>

          <span>
            Feels ${Math.round(c.apparent_temperature)}°
          </span>

          <span>·</span>

          <span>
            ${esc(place.name)}
          </span>

          <span>·</span>

          <span>
            ${cond(c.weather_code)}
          </span>

        </div>


        <div class="hero-headline">

          <h2>
            ${esc(L.title)}
          </h2>

          <span class="hero-script">
            ${esc(S.aes)}
          </span>

        </div>


        <p class="blurb">
          ${esc(L.blurb)}
        </p>


        <div class="layer-badge">
          ${esc(adv.layers)}
        </div>


        <p class="pieces">
          ${L.pieces.map(p => esc(p.name)).join(' · ')}
        </p>


        <div class="pager">

          <button
            type="button"
            data-act="prev"
            aria-label="Previous look"
          >
            ‹
          </button>

          <span>
            0${S.look + 1} / 0${looks.length}
          </span>

          <button
            type="button"
            data-act="next"
            aria-label="Next look"
          >
            ›
          </button>

          <span class="match">
            ${esc(S.occ)} · ${L.score}% match
          </span>

        </div>


        <a
          class="pin"
          href="${esc(pinUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Pinterest Inspiration ↗
        </a>


        <dl class="stats">

          <div>
            <dt>Rain</dt>
            <dd>${rain}%</dd>
          </div>

          <div>
            <dt>Wind</dt>
            <dd>${Math.round(c.wind_speed_10m)} km/h</dd>
          </div>

          <div>
            <dt>UV</dt>
            <dd>${uvL}</dd>
          </div>

        </dl>

      </div>


      <!-- OUTFIT VISUAL -->

      <div
        class="plate"
        id="plate"
        data-key="${esc(pq)}|${S.look}"
      >

        ${L.pieces.map(p => `

          <figure>

            ${icon(p.icon)}

            <figcaption>
              ${esc(p.name)}
            </figcaption>

          </figure>

        `).join('')}

      </div>

    </div>

  </section>


  <!-- PIECES AND GEAR -->

  <section class="section-card" id="complete">

    <div class="section-header">

      <h3>
        Pieces &amp; Gear
      </h3>

      <span class="section-tag">
        Footwear · Hosiery · Weather
      </span>

    </div>


    <div class="tiles">

      ${extras.map(x => `

        <article>

          ${icon(x.icon)}

          <h4>
            ${esc(x.name)}
          </h4>

          ${x.text ? `
            <p>${esc(x.text)}</p>
          ` : ''}

        </article>

      `).join('')}

    </div>

  </section>


  <!-- AESTHETICS AND OCCASIONS -->

  <section class="section-card" id="style">

    <div class="section-header">

      <h3>
        Aesthetics &amp; Occasion
      </h3>

      <span class="section-tag">
        Theme · Fonts · Backdrop
      </span>

    </div>


    <div class="tuner-grid">

      <div class="tuner-group">

        <label>
          Aesthetics
        </label>

        <div
          class="chips"
          role="group"
          aria-label="Aesthetics"
        >

          ${chips(AESTHETICS, S.aes, 'aes')}

        </div>

      </div>


      <div class="tuner-group">

        <label>
          Occasion
        </label>

        <div
          class="chips"
          role="group"
          aria-label="Occasion"
        >

          ${chips(OCCASIONS, S.occ, 'occ')}

        </div>

      </div>

    </div>

  </section>


  <!-- BEAUTY AND AIR -->

  <section class="section-card" id="beauty">

    <div class="section-header">

      <h3>
        Beauty &amp; Air
      </h3>

      <span class="section-tag">
        Your Hair · Weather · Air Quality
      </span>

    </div>


    <!-- HAIR PROFILE -->

    <div class="hair-profile">

      <div class="hair-profile-heading">

        <div>

          <span class="eyebrow">
            YOUR PERSONAL BEAUTY PROFILE
          </span>

          <h4>
            My Hair Profile
          </h4>

          <p>
            Personalise your hair recommendations.
          </p>

        </div>

        <span class="hair-symbol" aria-hidden="true">
          ✳
        </span>

      </div>


      <div class="hair-fields">


        <!-- HAIR TEXTURE -->

        <label>
          Hair texture

          <select data-hair="texture">

            ${[
              'Straight',
              'Wavy',
              'Curly',
              'Coily'
            ].map(x => `

              <option
                value="${x}"
                ${S.hair.texture === x ? 'selected' : ''}
              >
                ${x}
              </option>

            `).join('')}

          </select>

        </label>


        <!-- HAIR LENGTH -->

        <label>
          Hair length

          <select data-hair="length">

            ${[
              'Short',
              'Medium',
              'Long'
            ].map(x => `

              <option
                value="${x}"
                ${S.hair.length === x ? 'selected' : ''}
              >
                ${x}
              </option>

            `).join('')}

          </select>

        </label>


        <!-- HAIR DENSITY -->

        <label>
          Hair density

          <select data-hair="density">

            ${[
              'Fine',
              'Medium',
              'Thick'
            ].map(x => `

              <option
                value="${x}"
                ${S.hair.density === x ? 'selected' : ''}
              >
                ${x}
              </option>

            `).join('')}

          </select>

        </label>


        <!-- FRIZZ LEVEL -->

        <label>
          Frizz level

          <select data-hair="frizz">

            ${[
              'Low',
              'Moderate',
              'High'
            ].map(x => `

              <option
                value="${x}"
                ${S.hair.frizz === x ? 'selected' : ''}
              >
                ${x}
              </option>

            `).join('')}

          </select>

        </label>


        <!-- STYLING PREFERENCE -->

        <label>
          Preferred styling

          <select data-hair="styling">

            ${[
              'Natural',
              'Sleek',
              'Voluminous',
              'Low maintenance'
            ].map(x => `

              <option
                value="${x}"
                ${S.hair.styling === x ? 'selected' : ''}
              >
                ${x}
              </option>

            `).join('')}

          </select>

        </label>


      </div>

    </div>


    <!-- HAIR AND AIR QUALITY -->

    <div class="two">


      <div class="sub-panel">

        <h4>
          Hair Forecast &amp; Recommendations
        </h4>

        <p class="hair-weather-summary">
          Based on your hair profile and today's weather.
        </p>

        <ul class="hair-advice-list">

          ${li(getHairAdvice(S.hair, {

            dew: Number(c.dew_point_2m),

            wind: Number(c.wind_speed_10m),

            rain: Number(rain),

            feels: Number(c.apparent_temperature)

          }))}

        </ul>

      </div>


      <div class="sub-panel">

        <h4>
          Air Quality
        </h4>

        <p class="aqi">

          <b style="background:${info.color}">
            ${aq}
          </b>

          ${esc(info.label)}

        </p>

        <p>
          ${esc(info.tip)}
        </p>

        <p class="pol">

          PM2.5 ${a.current.pm2_5}

          · PM10 ${a.current.pm10}

          · O₃ ${a.current.ozone}

          · NO₂ ${a.current.nitrogen_dioxide} µg/m³

        </p>


        <h4>
          Low-Impact Habits
        </h4>

        <ul>
          ${li(AIR_TIPS)}
        </ul>

      </div>

    </div>

  </section>


  <!-- FIVE DAY FORECAST -->

  <section class="section-card" id="week">

    <div class="section-header">

      <h3>
        5-Day Outlook
      </h3>

      <span class="section-tag">
        Forecast
      </span>

    </div>


    <div class="week">

      ${d.time.map((t, k) => `

        <div>

          <span>
            ${new Date(t + 'T12:00').toLocaleDateString(
              undefined,
              {
                weekday: 'short',
                month: 'short',
                day: 'numeric'
              }
            )}
          </span>

          <b>
            ${Math.round(d.temperature_2m_max[k])}°
          </b>

          <span>
            Low ${Math.round(d.temperature_2m_min[k])}°
          </span>

        </div>

      `).join('')}

    </div>

  </section>

  `;


  // LOAD OUTFIT PHOTO

  showPhoto(pq, S.look);

}


// ==========================================
// BUTTON INTERACTIONS
// ==========================================

document.addEventListener('click', e => {

  const modeBtn = e.target.closest('.mode-btn');

  if (modeBtn && modeBtn.dataset.cycle) {

    S.cycle = modeBtn.dataset.cycle;

    save();

    applyDayNightMode(S.cycle);

    return;
  }


  const b = e.target.closest('#app button');

  if (!b || !S.w) return;


  // PREVIOUS OR NEXT OUTFIT

  if (b.dataset.act) {

    S.look = (
      S.look +
      (b.dataset.act === 'next' ? 1 : 2)
    ) % 3;

  }


  // CHANGE AESTHETIC

  else if (b.dataset.aes) {

    S.aes = b.dataset.aes;

    S.look = null;

    save();

    applyTheme(S.aes);

  }


  // CHANGE OCCASION

  else if (b.dataset.occ) {

    S.occ = b.dataset.occ;

    S.look = null;

    save();

  }


  else {

    return;

  }


  draw();

});


// ==========================================
// HAIR PROFILE INTERACTIONS
// ==========================================

document.addEventListener('change', e => {

  const field = e.target.closest('[data-hair]');

  if (!field) return;


  const key = field.dataset.hair;


  if (!Object.prototype.hasOwnProperty.call(DEFAULT_HAIR, key)) {
    return;
  }


  S.hair[key] = field.value;

  save();


  if (S.w) {
    draw();
  }

});


// ==========================================
// CITY SEARCH
// ==========================================

const results = $('#results');

$('#search').addEventListener('submit', async e => {

  e.preventDefault();


  const q = $('#q').value.trim();


  if (q.length < 2) return;


  try {

    const g = await getJson(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5`
    );


    if (!g.results) {

      results.innerHTML = `
        <li class="none">
          No city found.
        </li>
      `;

      results.hidden = false;

      return;

    }


    results.innerHTML = g.results.map((r, k) => `

      <li>

        <button
          type="button"
          data-k="${k}"
        >

          ${esc(r.name)}

          ${r.admin1 ? ', ' + esc(r.admin1) : ''},

          ${esc(r.country || '')}

        </button>

      </li>

    `).join('');


    results.hidden = false;


    results.onclick = ev => {

      const b = ev.target.closest('button');

      if (b) {

        results.hidden = true;

        load(g.results[b.dataset.k]);

      }

    };


  } catch (err) {

    results.innerHTML = `
      <li class="none">
        ${esc(err.message)}
      </li>
    `;

    results.hidden = false;

  }

});


// ==========================================
// USE CURRENT LOCATION
// ==========================================

$('#locate').addEventListener('click', () => {

  if (!navigator.geolocation) {

    return say(
      'Location unavailable. Search for a city instead.'
    );

  }


  navigator.geolocation.getCurrentPosition(

    p => load({

      name: 'Your location',

      latitude: p.coords.latitude,

      longitude: p.coords.longitude

    }),


    () => say(
      'Location blocked. Search for a city instead.'
    )

  );

});


// ==========================================
// RESTORE LAST SEARCHED LOCATION
// ==========================================

const savedPlace = readStore('place', null);

if (savedPlace) {

  load(savedPlace);

}
