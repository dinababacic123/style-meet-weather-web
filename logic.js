
/* ==========================================================
   STYLE MEETS WEATHER
   WEATHER INTELLIGENCE & STYLING LOGIC

   Responsibilities:
   1. Temperature-based clothing recommendations
   2. Male, female and gender-neutral styling
   3. Rain, wind and humidity adjustments
   4. Footwear and accessory recommendations
   5. Hair recommendations based on weather
   6. Air quality information
   7. UV protection recommendations

   All recommendations are generated dynamically.
   ========================================================== */


/* ================= SHARED HELPERS ================= */

const pick = (value, steps) => {
  if (!Number.isFinite(value)) return steps[0];

  return steps.find(step => value < step.lt)
    || steps[steps.length - 1];
};

const safeNumber = (value, fallback = 0) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

function normalizeGender(gender) {
  const value = String(gender || 'female')
    .toLowerCase()
    .trim();

  if (['male', 'man', 'men'].includes(value)) {
    return 'male';
  }

  if (['neutral', 'gender-neutral', 'unisex'].includes(value)) {
    return 'neutral';
  }

  return 'female';
}


/* ================= TEMPERATURE CATEGORIES ================= */

const OUTFITS = [
  {
    lt: -5,
    layers: 'Extreme Cold · 4 Insulating Layers',
    top: 'Merino thermal base, heavy knit sweater and windproof down parka',
    bottom: 'Fleece-lined thermals under heavy wool trousers or insulated pants'
  },
  {
    lt: 3,
    layers: 'Freezing · 3–4 Warm Layers',
    top: 'Thermal base layer, chunky knit and tailored wool coat or puffer',
    bottom: 'Heavyweight denim, corduroy or lined trousers'
  },
  {
    lt: 9,
    layers: 'Cold · 3 Structured Layers',
    top: 'Long-sleeve ribbed top, cardigan or crewneck and wool coat',
    bottom: 'Straight-leg jeans, wool-blend trousers or midi skirt with thermal tights'
  },
  {
    lt: 14,
    layers: 'Chilly · 2–3 Transitional Layers',
    top: 'Breathable cotton tee, light knit and leather jacket, blazer or trench',
    bottom: 'Relaxed denim, tailored chinos or midi skirt'
  },
  {
    lt: 19,
    layers: 'Mild · 2 Removable Layers',
    top: 'Cotton tee or blouse with an open button-down, cardigan or cropped jacket',
    bottom: 'Light-wash jeans, linen-blend trousers or flowy skirt'
  },
  {
    lt: 25,
    layers: 'Warm · 1–2 Breathable Layers',
    top: 'Short-sleeve tee, poplin shirt or breathable tank',
    bottom: 'Tailored shorts, lightweight chinos or breezy skirt'
  },
  {
    lt: 31,
    layers: 'Hot · 1 Airy Layer',
    top: 'Sleeveless top, loose organic cotton tee or open-weave linen shirt',
    bottom: 'Wide-leg linen pants, tailored shorts or breathable skirt'
  },
  {
    lt: Infinity,
    layers: 'Heatwave · 1 Ultra-Light Layer',
    top: 'Moisture-wicking tank or featherweight linen in pale tones',
    bottom: 'Loose linen shorts or lightweight summer bottoms'
  }
];


/* ================= SOCKS & HOSIERY ================= */

const SOCKS = [
  {
    lt: 3,
    text: 'Thick merino wool crew socks or thermal socks'
  },
  {
    lt: 13,
    text: 'Ribbed crew socks or warm everyday socks'
  },
  {
    lt: 21,
    text: 'Lightweight ankle socks or fine crew socks'
  },
  {
    lt: Infinity,
    text: 'Breathable no-show socks or open footwear without socks'
  }
];


/* ================= GENDER-SPECIFIC STYLING ================= */

const GENDER_STYLES = {

  female: {
    coldBottom: 'Wool trousers, straight-leg denim or midi skirt with thermal tights',
    mildBottom: 'Straight-leg denim, tailored trousers or a flowy skirt',
    warmBottom: 'Tailored shorts, linen trousers or a breezy midi skirt',
    hotBottom: 'Wide-leg linen pants, tailored shorts or a summer dress',

    coldShoes: 'Leather ankle boots, platform boots or lined boots',
    mildShoes: 'Loafers, elegant flats, retro sneakers or ankle boots',
    warmShoes: 'Breathable sneakers, strappy sandals or mules'
  },

  male: {
    coldBottom: 'Heavyweight straight-leg denim, corduroy or tailored wool trousers',
    mildBottom: 'Relaxed straight-leg denim, tailored chinos or pleated trousers',
    warmBottom: 'Lightweight chinos, tailored trousers or tailored shorts',
    hotBottom: 'Breathable linen trousers, relaxed shorts or lightweight chinos',

    coldShoes: 'Leather boots, Chelsea boots or insulated leather footwear',
    mildShoes: 'Leather loafers, retro sneakers or minimalist boots',
    warmShoes: 'Minimal leather sneakers, loafers or breathable casual shoes'
  },

  neutral: {
    coldBottom: 'Relaxed wool trousers, straight-leg denim or wide-leg tailored pants',
    mildBottom: 'Relaxed denim, straight-leg trousers or oversized tailoring',
    warmBottom: 'Relaxed linen trousers, tailored shorts or wide-leg pants',
    hotBottom: 'Wide-leg linen trousers, relaxed shorts or lightweight pants',

    coldShoes: 'Minimal leather boots, chunky boots or classic sneakers',
    mildShoes: 'Minimal loafers, retro sneakers or Chelsea boots',
    warmShoes: 'Minimal sneakers, versatile sandals or lightweight loafers'
  }

};


/* ================= FOOTWEAR INTELLIGENCE ================= */

function getShoes(temperature, wet, gender) {

  const styles = GENDER_STYLES[gender];

  if (wet) {
    if (temperature < 1) {
      return 'Insulated waterproof boots with grippy soles for icy conditions.';
    }

    return 'Waterproof leather boots or weather-resistant shoes. Avoid suede and unsealed canvas.';
  }

  if (temperature < 10) {
    return styles.coldShoes + '.';
  }

  if (temperature <= 22) {
    return styles.mildShoes + '.';
  }

  return styles.warmShoes + '.';
}


/* ================= ACCESSORY INTELLIGENCE ================= */

function getAccessories({
  temperature,
  uv,
  wet,
  windMax
}) {

  const accessories = [];

  if (temperature < 4) {
    accessories.push(
      {
        icon: 'beanie',
        text: 'Ribbed knit beanie or warm headwear'
      },
      {
        icon: 'scarf',
        text: 'Wool or cashmere scarf'
      },
      {
        icon: 'glove',
        text: 'Lined leather or knit gloves'
      }
    );

  } else if (temperature <= 9) {

    accessories.push({
      icon: 'scarf',
      text: 'Lightweight scarf or neck wrap'
    });
  }

  if (uv >= 5) {
    accessories.push({
      icon: 'sunglasses',
      text: `UV ${Math.round(uv)} — UV400 sunglasses and SPF 30+`
    });
  }

  if (wet && windMax < 30) {
    accessories.push({
      icon: 'umbrella',
      text: 'Compact umbrella for showers'
    });
  }

  return accessories;
}


/* ================= WEATHER WARNINGS ================= */

function getWeatherNotes({
  temperature,
  precip,
  wind,
  windMax,
  swing
}) {

  const notes = [];

  if (precip >= 20 && precip < 40) {
    notes.push(
      `Light shower possibility (${Math.round(precip)}%): choose water-resistant outerwear.`
    );
  }

  if (precip >= 40 && windMax >= 30) {
    notes.push(
      `Rain and strong gusts (${Math.round(windMax)} km/h): choose a hooded waterproof jacket instead of an umbrella.`
    );
  }

  if (swing >= 8) {
    notes.push(
      `Temperature changes by ${swing}°C today. Wear removable layers that you can adjust throughout the day.`
    );
  }

  if (wind >= 22) {
    notes.push(
      `Windy conditions (${Math.round(wind)} km/h): choose structured fabrics and wind-resistant outerwear.`
    );
  }

  if (temperature >= 27) {
    notes.push(
      'High temperatures: prioritize breathable fabrics, light colours and hydration.'
    );
  }

  if (temperature < 0) {
    notes.push(
      'Freezing conditions: cover exposed skin and prioritize insulating layers.'
    );
  }

  return notes;
}


/* ================= HAIR & HUMIDITY LOGIC ================= */

function getHairAdvice({
  dew,
  wind,
  wet
}) {

  const advice = [];

  if (Number.isFinite(dew)) {

    if (dew < 2) {
      advice.push(
        'Dry air: use hydrating leave-in conditioner and a lightweight hair oil to reduce static.'
      );

    } else if (dew < 15) {

      advice.push(
        'Balanced humidity: blowouts, sleek hairstyles, waves and natural curls should hold well.'
      );

    } else if (dew < 19) {

      advice.push(
        'Moderate humidity: use anti-humidity serum for sleek hairstyles and mousse for defined curls.'
      );

    } else {

      advice.push(
        'High humidity: consider braids, claw clips, sleek buns or anti-frizz styling products.'
      );
    }
  }

  if (wind >= 25) {
    advice.push(
      'Windy weather: secure loose strands with a low bun, braid or hair accessories.'
    );
  }

  if (wet) {
    advice.push(
      'Rainy conditions: a pinned hairstyle or braid can help keep hair neat.'
    );
  }

  return advice;
}


/* ================= MAIN WEATHER ADVISOR ================= */

/**
 * Main recommendation function.
 *
 * @param {Object} weather
 * @param {number} weather.feels
 * @param {number} weather.dew
 * @param {number} weather.wind
 * @param {number} weather.windMax
 * @param {number} weather.precip
 * @param {number} weather.dailyMax
 * @param {number} weather.dailyMin
 * @param {number} weather.uv
 * @param {string} weather.gender
 *
 * @returns {Object} Weather-based styling recommendations.
 */

export function advise({
  feels,
  dew,
  wind,
  windMax,
  precip,
  dailyMax,
  dailyMin,
  uv,
  gender = 'female'
}) {

  // 1. Normalize user preferences.

  const selectedGender = normalizeGender(gender);

  // 2. Validate incoming weather data.

  const temperature = safeNumber(feels, 15);
  const humidityPoint = safeNumber(dew, NaN);

  const currentWind = safeNumber(wind);
  const maximumWind = safeNumber(windMax);

  const rainProbability = safeNumber(precip);
  const uvIndex = safeNumber(uv);

  const maximumTemperature = safeNumber(dailyMax, temperature);
  const minimumTemperature = safeNumber(dailyMin, temperature);

  // 3. Calculate weather conditions.

  const wet = rainProbability >= 40;

  const temperatureSwing = Math.round(
    maximumTemperature - minimumTemperature
  );

  const band =
    temperature < 9 ? 'cold' :
    temperature < 19 ? 'mild' :
    temperature < 27 ? 'warm' :
    'hot';

  // 4. Retrieve the temperature-specific outfit template.

  const outfit = pick(
    temperature,
    OUTFITS
  );

  // 5. Generate gender-specific bottoms.

  const styles = GENDER_STYLES[selectedGender];

  let bottom;

  if (temperature < 9) {
    bottom = selectedGender === 'female'
      ? outfit.bottom
      : styles.coldBottom;

  } else if (temperature < 19) {
    bottom = selectedGender === 'female'
      ? outfit.bottom
      : styles.mildBottom;

  } else if (temperature < 27) {
    bottom = selectedGender === 'female'
      ? outfit.bottom
      : styles.warmBottom;

  } else {
    bottom = selectedGender === 'female'
      ? outfit.bottom
      : styles.hotBottom;
  }

  // 6. Generate weather-specific footwear.

  const shoes = getShoes(
    temperature,
    wet,
    selectedGender
  );

  // 7. Determine additional accessories.

  const accessories = getAccessories({
    temperature,
    uv: uvIndex,
    wet,
    windMax: maximumWind
  });

  // 8. Generate weather warnings.

  const notes = getWeatherNotes({
    temperature,
    precip: rainProbability,
    wind: currentWind,
    windMax: maximumWind,
    swing: temperatureSwing
  });

  // 9. Generate hair recommendations.

  const hairAdvice = getHairAdvice({
    dew: humidityPoint,
    wind: currentWind,
    wet
  });

  // 10. Determine socks.

  const socks = pick(
    temperature,
    SOCKS
  ).text;

  // 11. Return complete recommendation object.

  return {

    gender: selectedGender,

    weatherBand: band,

    temperature,

    layers: outfit.layers,

    top: outfit.top,

    bottom,

    shoes,

    socks,

    acc: accessories,

    notes: [
      ...notes,
      ...hairAdvice
    ],

    hair: hairAdvice,

    topIcon: 'tee',

    bottomIcon: 'trousers',

    shoeIcon:
      temperature < 10 || wet
        ? 'boot'
        : 'sneaker',

    weather: {
      temperature,
      feelsLike: temperature,
      precipitation: rainProbability,
      wind: currentWind,
      windMax: maximumWind,
      temperatureSwing,
      uv: uvIndex,
      humidityPoint,
      rainy: wet
    }

  };

}


/* ================= AIR QUALITY INTELLIGENCE ================= */

const AQI = [

  {
    lt: 51,
    label: 'Good',
    color: '#2f6f5e',
    tip: 'Clean air for outdoor plans and fresh ventilation.'
  },

  {
    lt: 101,
    label: 'Moderate',
    color: '#b5841b',
    tip: 'Generally fine. Sensitive individuals may prefer lighter outdoor activity.'
  },

  {
    lt: 151,
    label: 'Sensitive Groups',
    color: '#c86428',
    tip: 'Sensitive individuals should limit prolonged outdoor exertion.'
  },

  {
    lt: 201,
    label: 'Unhealthy',
    color: '#b83b3b',
    tip: 'Reduce outdoor exercise and consider a well-fitting FFP2/N95 mask.'
  },

  {
    lt: 301,
    label: 'Very Unhealthy',
    color: '#7a3568',
    tip: 'Stay indoors where possible and use appropriate indoor air filtration.'
  },

  {
    lt: Infinity,
    label: 'Hazardous',
    color: '#5c1d2e',
    tip: 'Avoid outdoor exposure and follow local air-quality alerts.'
  }

];


/**
 * Returns an air-quality category.
 */

export const aqiInfo = value => {
  const aqi = safeNumber(value, 0);
  return pick(aqi, AQI);
};


/* ================= ENVIRONMENTAL TIPS ================= */

export const AIR_TIPS = [

  'Walk, bike or take transit for short trips.',

  'Turn off idling engines when parked or waiting.',

  'Keep heating and cooling moderate and maintain air filters.',

  'Avoid open burning of yard waste or refuse.'

];


/* ================= PUBLIC API ================= */

/**
 * Available gender preferences.
 */

export function getGenderOptions() {
  return [
    'male',
    'female',
    'neutral'
  ];
}


/**
 * Returns the available weather categories.
 */

export function getWeatherBands() {
  return [
    'cold',
    'mild',
    'warm',
    'hot'
  ];
}
