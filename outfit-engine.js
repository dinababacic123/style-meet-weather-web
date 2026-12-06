
/* ==========================================================
   STYLE MEETS WEATHER
   OUTFIT RECOMMENDATION ENGINE

   Supports:
   - Female styling
   - Male styling
   - Gender-neutral styling
   - 14 fashion aesthetics
   - Cold, mild and warm weather
   - Rain and wind adjustments
   - Occasion-based recommendations
   ========================================================== */


/* ================= GENDER NORMALIZATION ================= */

function normalizeGender(gender) {
  const value = String(gender || 'female')
    .toLowerCase()
    .trim();

  if (['male', 'man', 'men'].includes(value)) {
    return 'male';
  }

  if (
    ['neutral', 'gender-neutral', 'unisex'].includes(value)
  ) {
    return 'neutral';
  }

  return 'female';
}


/* ================= GARMENT ADAPTATION ================= */

/**
 * Adapts the original outfit catalog to the
 * user's selected styling preference.
 *
 * Female:
 * Keeps the original catalog recommendations.
 *
 * Male:
 * Prioritizes menswear silhouettes and garments.
 *
 * Neutral:
 * Prioritizes versatile, non-gendered silhouettes.
 */

function adaptTop(top, gender) {
  if (gender === 'female') {
    return top;
  }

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
  if (gender === 'female') {
    return bottom;
  }

  const hasSkirtOrDress =
    /\b(skirt|dress)\b/i.test(bottom);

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
    if (band === 'warm') {
      return 'Tailored shorts or relaxed-fit trousers';
    }

    return 'Straight-leg or relaxed tailored trousers';
  }

  if (band === 'warm') {
    return 'Relaxed wide-leg trousers or tailored shorts';
  }

  return 'Wide-leg tailored trousers';
}


function adaptShoes(shoes, gender, wet, band) {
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

  if (wet) {
    result = `Waterproof ${result}`;
  }

  return result;
}


/* ================= WEATHER LOGIC ================= */

function getWeatherBand(feels) {
  if (feels < 9) {
    return 'cold';
  }

  if (feels < 22) {
    return 'mild';
  }

  return 'warm';
}


/**
 * Determines whether additional layering is necessary.
 */

function needsExtraLayer({
  band,
  rain,
  wind,
  range
}) {
  return (
    (band === 'warm' && Number(range) >= 8) ||
    (band === 'warm' && Number(wind) >= 22) ||
    (band === 'warm' && Number(rain) >= 40)
  );
}


/* ================= OCCASION SCORING ================= */

function calculateOccasionScore(
  occasion,
  index,
  rain,
  wind
) {
  let score = 85;

  const preferences = {
    'Office': {
      preferred: 0,
      bonus: 10
    },
    'Coffee date': {
      preferred: 1,
      bonus: 9
    },
    'Casual walk': {
      preferred: 2,
      bonus: 9
    },
    'Evening out': {
      preferred: 1,
      bonus: 8
    }
  };

  const preference = preferences[occasion];

  if (preference && preference.preferred === index) {
    score += preference.bonus;
  } else {
    score += (2 - index) * 2;
  }

  if (Number(rain) >= 40) {
    score += 3;
  }

  if (Number(wind) >= 22 && index === 0) {
    score += 2;
  }

  return Math.min(99, Math.max(76, score));
}


/* ================= MAIN OUTFIT ENGINE ================= */

/**
 * Generates three outfit recommendations based on:
 *
 * @param {Object} weather
 * @param {number} weather.feels
 * @param {number} weather.rain
 * @param {number} weather.wind
 * @param {number} weather.range
 * @param {string} weather.gender
 *
 * @param {string} aes Selected aesthetic
 * @param {string} occ Selected occasion
 *
 * @returns {Array} Three personalized outfits
 */

export function buildLooks(
  {
    feels,
    rain,
    wind,
    range,
    gender = 'female'
  },
  aes = 'Clean Girl',
  occ = 'Coffee date'
) {

  // 1. Normalize user preferences.

  const selectedGender = normalizeGender(gender);

  // 2. Safely process weather values.

  const safeFeels =
    Number.isFinite(Number(feels))
      ? Number(feels)
      : 15;

  const safeRain = Number(rain) || 0;
  const safeWind = Number(wind) || 0;
  const safeRange = Number(range) || 0;

  const wet = safeRain >= 40;
  const windy = safeWind >= 22;

  // 3. Determine the appropriate weather category.

  const band = getWeatherBand(safeFeels);

  // 4. Retrieve the selected aesthetic.

  const templates =
    CATALOG[aes] || CATALOG['Clean Girl'];

  // 5. Determine additional layering.

  const extraLayer = needsExtraLayer({
    band,
    rain: safeRain,
    wind: safeWind,
    range: safeRange
  });

  // 6. Generate three outfit variations.

  return templates.map((template, index) => {

    const outfit = template[band];

    // Adapt garments to gender preference.

    const top = adaptTop(
      outfit.top,
      selectedGender
    );

    const bottom = adaptBottom(
      outfit.bottom,
      selectedGender,
      band
    );

    const shoes = adaptShoes(
      outfit.shoes,
      selectedGender,
      wet,
      band
    );

    // Weather-aware outerwear.

    let outer = outfit.outer;

    if (extraLayer) {
      outer += ' (recommended backup layer)';
    }

    // Weather-aware footwear.

    const usesCoat =
      band === 'cold' || wet || windy;

    const usesShorts =
      /\bshorts\b/i.test(bottom);

    const usesBoots =
      band === 'cold' ||
      wet ||
      /\bboots\b/i.test(shoes);

    // 7. Assemble individual outfit pieces.

    const pieces = [

      {
        role: 'outer',
        icon: usesCoat ? 'coat' : 'tee',
        name: outer
      },

      {
        role: 'top',
        icon: 'tee',
        name: top
      },

      {
        role: 'bottom',
        icon: usesShorts ? 'shorts' : 'trousers',
        name: bottom
      },

      {
        role: 'shoes',
        icon: usesBoots ? 'boot' : 'sneaker',
        name: shoes
      }

    ];

    // 8. Calculate outfit relevance.

    const score = calculateOccasionScore(
      occ,
      index,
      safeRain,
      safeWind
    );

    // 9. Return the completed recommendation.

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


/* ================= AVAILABLE EXPORTS ================= */

/**
 * Returns all available aesthetics.
 */

export function getAesthetics() {
  return [...AESTHETICS];
}


/**
 * Returns all available occasions.
 */

export function getOccasions() {
  return [...OCCASIONS];
}


/**
 * Returns the available gender preferences.
 */

export function getGenderOptions() {
  return [
    'male',
    'female',
    'neutral'
  ];
}
