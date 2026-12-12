/* ==========================================================
   STYLE MEETS WEATHER
   OUTFIT RECOMMENDATION ENGINE
   ========================================================== */

export const AESTHETICS = [
  'Clean Girl',
  'Old Money',
  'Dark Academia',
  'Light Academia',
  'Coquette',
  'Baddie',
  'Alt',
  'Retro & Vintage',
  'Streetwear',
  'Y2K & Grunge',
  'Cottagecore',
  'Fairycore',
  'Techwear',
  'Cyberpunk'
];

export const OCCASIONS = [
  'Coffee date',
  'Office',
  'Casual walk',
  'Evening out',
  'University / Study',
  'Brunch',
  'Gym / Errands',
  'Travel'
];

const DEFAULT_LOOKS = [
  {
    title: 'Everyday Edit',
    blurb: 'Balanced proportions and weather-smart layers that take the guesswork out of getting dressed.',
    cold: {
      outer: 'Tailored wool coat',
      top: 'Ribbed knit sweater',
      bottom: 'Straight-leg tailored trousers',
      shoes: 'Leather ankle boots'
    },
    mild: {
      outer: 'Structured trench or overshirt',
      top: 'Breathable blouse',
      bottom: 'Relaxed denim or trousers',
      shoes: 'Loafers or retro sneakers'
    },
    warm: {
      outer: 'Light linen overshirt',
      top: 'Breathable cotton top',
      bottom: 'Wide-leg linen trousers',
      shoes: 'Minimal sneakers or sandals'
    }
  },
  {
    title: 'Off-Duty Contrast',
    blurb: 'Relaxed staples paired with crisp structure for changing light and shifting temperatures.',
    cold: {
      outer: 'Insulated puffer or coat',
      top: 'Chunky knit top',
      bottom: 'Heavyweight denim',
      shoes: 'Lug-sole boots'
    },
    mild: {
      outer: 'Cropped jacket',
      top: 'Fitted tee or blouse',
      bottom: 'Pleated trousers',
      shoes: 'Classic sneakers'
    },
    warm: {
      outer: 'Open button-down',
      top: 'Light tank or tee',
      bottom: 'Tailored shorts or breezy skirt',
      shoes: 'Sandals or light sneakers'
    }
  },
  {
    title: 'After-Hours Shift',
    blurb: 'Polished texture and easy movement from daytime plans straight into the evening.',
    cold: {
      outer: 'Longline tailored coat',
      top: 'Fine-knit turtleneck',
      bottom: 'Tailored trousers',
      shoes: 'Sleek boots'
    },
    mild: {
      outer: 'Blazer or structured jacket',
      top: 'Silk-feel blouse or knit',
      bottom: 'Tailored trousers',
      shoes: 'Loafers or pointed flats'
    },
    warm: {
      outer: 'Lightweight kimono or overshirt',
      top: 'Breathable camisole or tee',
      bottom: 'Flowy midi skirt or tailored pants',
      shoes: 'Strappy sandals or loafers'
    }
  }
];

const CATALOG = Object.fromEntries(
  AESTHETICS.map(aes => [
    aes,
    DEFAULT_LOOKS.map(look => ({ ...look }))
  ])
);

function normalizeGender(gender) {
  const value = String(gender || 'female').toLowerCase().trim();
  if (['male', 'man', 'men'].includes(value)) return 'male';
  if (['neutral', 'gender-neutral', 'unisex'].includes(value)) return 'neutral';
  return 'female';
}

function adaptTop(top, gender) {
  if (gender === 'female') return top;

  if (gender === 'male') {
    return top
      .replace(/\bblouse\b/gi, 'button-down shirt')
      .replace(/\bcamisole\b/gi, 'fitted cotton tee')
      .replace(/\bpuff-sleeve\b/gi, 'structured')
      .replace(/\blace-trim\b/gi, 'textured')
      .replace(/\bcorset-style\b/gi, 'fitted')
      .replace(/\bballet\b/gi, 'fine-knit')
      .replace(/\bsleeveless knit shell\b/gi, 'knit polo')
      .replace(/\bfloral cotton top\b/gi, 'cotton shirt')
      .replace(/\bfeminine top\b/gi, 'fitted shirt');
  }

  return top
    .replace(/\bblouse\b/gi, 'relaxed button-down shirt')
    .replace(/\bcamisole\b/gi, 'minimal sleeveless top')
    .replace(/\bpuff-sleeve\b/gi, 'relaxed')
    .replace(/\blace-trim\b/gi, 'textured')
    .replace(/\bcorset-style\b/gi, 'structured')
    .replace(/\bsleeveless knit shell\b/gi, 'sleeveless knit')
    .replace(/\bfeminine top\b/gi, 'minimal top');
}

function adaptBottom(bottom, gender, band) {
  if (gender === 'female') return bottom;

  const hasSkirtOrDress = /\b(skirt|dress)\b/i.test(bottom);

  if (!hasSkirtOrDress) {
    if (gender === 'male') {
      return bottom
        .replace(/\bhigh-waist\b/gi, 'relaxed-fit')
        .replace(/\bmini\/midi\b/gi, 'tailored')
        .replace(/\bpleated\b/gi, 'tailored');
    }

    return bottom
      .replace(/\bhigh-waist\b/gi, 'relaxed-fit')
      .replace(/\bpleated\b/gi, 'relaxed')
      .replace(/\bfitted\b/gi, 'straight-leg');
  }

  if (gender === 'male') {
    return band === 'warm'
      ? 'Tailored shorts or relaxed-fit trousers'
      : 'Straight-leg or relaxed tailored trousers';
  }

  return band === 'warm'
    ? 'Relaxed wide-leg trousers or tailored shorts'
    : 'Wide-leg tailored trousers';
}

function adaptShoes(shoes, gender, wet) {
  let result = shoes;

  if (gender === 'male') {
    result = result
      .replace(/\bballet flats\b/gi, 'minimal leather sneakers')
      .replace(/\bballet\b/gi, 'minimal leather')
      .replace(/\bribbon-tie\b/gi, 'classic leather')
      .replace(/\bheels\b/gi, 'leather loafers')
      .replace(/\bflats\b/gi, 'leather loafers')
      .replace(/\bstrappy\b/gi, 'minimal')
      .replace(/\bleather flats\b/gi, 'leather loafers')
      .replace(/\bpointed\b/gi, 'classic leather');
  }

  if (gender === 'neutral') {
    result = result
      .replace(/\bballet flats\b/gi, 'minimal sneakers')
      .replace(/\bballet\b/gi, 'minimal')
      .replace(/\bribbon-tie\b/gi, 'minimal')
      .replace(/\bheels\b/gi, 'minimal loafers')
      .replace(/\bflats\b/gi, 'minimal sneakers')
      .replace(/\bstrappy\b/gi, 'minimal')
      .replace(/\bpointed\b/gi, 'minimal');
  }

  if (wet && !/\bwaterproof\b/i.test(result)) {
    result = `Waterproof ${result}`;
  }

  return result;
}

function getWeatherBand(feels) {
  if (feels < 9) return 'cold';
  if (feels < 22) return 'mild';
  return 'warm';
}

function needsExtraLayer({ band, rain, wind, range }) {
  return (
    (band === 'warm' && Number(range) >= 8) ||
    (band === 'warm' && Number(wind) >= 22) ||
    (band === 'warm' && Number(rain) >= 40)
  );
}

function calculateOccasionScore(occasion, index, rain, wind) {
  let score = 85;

  const preferences = {
    'Office': { preferred: 0, bonus: 10 },
    'University / Study': { preferred: 0, bonus: 9 },
    'Coffee date': { preferred: 1, bonus: 9 },
    'Brunch': { preferred: 1, bonus: 9 },
    'Casual walk': { preferred: 2, bonus: 9 },
    'Gym / Errands': { preferred: 1, bonus: 8 },
    'Travel': { preferred: 0, bonus: 9 },
    'Evening out': { preferred: 2, bonus: 10 }
  };

  const preference = preferences[occasion];
  if (preference && preference.preferred === index) {
    score += preference.bonus;
  } else {
    score += (2 - index) * 2;
  }

  if (Number(rain) >= 40) score += 3;
  if (Number(wind) >= 22 && index === 0) score += 2;

  return Math.min(99, Math.max(76, score));
}

export function buildLooks(
  { feels, rain, wind, range, gender = 'female' },
  aes = 'Clean Girl',
  occ = 'Coffee date'
) {
  const selectedGender = normalizeGender(gender);
  const safeFeels = Number.isFinite(Number(feels)) ? Number(feels) : 15;
  const safeRain = Number(rain) || 0;
  const safeWind = Number(wind) || 0;
  const safeRange = Number(range) || 0;

  const wet = safeRain >= 40;
  const windy = safeWind >= 22;
  const band = getWeatherBand(safeFeels);
  const templates = CATALOG[aes] || CATALOG['Clean Girl'];

  const extraLayer = needsExtraLayer({
    band,
    rain: safeRain,
    wind: safeWind,
    range: safeRange
  });

  return templates.map((template, index) => {
    const outfit = template[band];
    const top = adaptTop(outfit.top, selectedGender);
    const bottom = adaptBottom(outfit.bottom, selectedGender, band);
    const shoes = adaptShoes(outfit.shoes, selectedGender, wet);

    let outer = outfit.outer;
    if (extraLayer) {
      outer += ' (recommended backup layer)';
    }

    const usesCoat = band === 'cold' || wet || windy;
    const usesShorts = /\bshorts\b/i.test(bottom);
    const usesBoots = band === 'cold' || wet || /\bboots\b/i.test(shoes);

    const pieces = [
      { role: 'outer', icon: usesCoat ? 'coat' : 'tee', name: outer },
      { role: 'top', icon: 'tee', name: top },
      { role: 'bottom', icon: usesShorts ? 'shorts' : 'trousers', name: bottom },
      { role: 'shoes', icon: usesBoots ? 'boot' : 'sneaker', name: shoes }
    ];

    const score = calculateOccasionScore(occ, index, safeRain, safeWind);

    return {
      id: `${aes}-${selectedGender}-${band}-${index}`,
      title: template.title,
      style: `${aes} · ${occ}`,
      gender: selectedGender,
      weather: band,
      blurb: template.blurb,
      score,
      pieces
    };
  });
}

export function getAesthetics() {
  return [...AESTHETICS];
}

export function getOccasions() {
  return [...OCCASIONS];
}

export function getGenderOptions() {
  return ['male', 'female', 'neutral'];
}
