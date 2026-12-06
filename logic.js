const pick = (v, steps) => {
  if (!Number.isFinite(v)) return steps[0];
  return steps.find(s => v < s.lt) || steps[steps.length - 1];
};

const OUTFITS = [
  { lt: -5, layers: 'Extreme Cold · 4 Insulating Layers', top: 'Merino thermal base + heavy knit sweater + windproof down parka', bottom: 'Fleece-lined thermals under heavy wool trousers or insulated pants' },
  { lt: 3, layers: 'Freezing · 3–4 Warm Layers', top: 'Fitted thermal or cotton tee + chunky knit + tailored wool coat or puffer', bottom: 'Heavyweight denim, corduroy, or lined trousers' },
  { lt: 9, layers: 'Cold · 3 Structured Layers', top: 'Long-sleeve ribbed top + cardigan or crewneck + wool coat or lined trench', bottom: 'Straight-leg jeans, wool-blend trousers, or midi skirt with thermal tights' },
  { lt: 14, layers: 'Chilly · 2–3 Transitional Layers', top: 'Breathable cotton tee + light knit + leather jacket, blazer, or trench', bottom: 'Relaxed denim, tailored chinos, or midi skirt' },
  { lt: 19, layers: 'Mild · 2 Removable Layers', top: 'Cotton tee or silk blouse + open button-down, cardigan, or cropped jacket', bottom: 'Light-wash jeans, linen-blend trousers, or flowy skirt' },
  { lt: 25, layers: 'Warm · 1–2 Breathable Layers', top: 'Short-sleeve tee, poplin shirt, or breathable tank (bring a light wrap for evening)', bottom: 'Tailored shorts, lightweight chinos, or breezy midi skirt' },
  { lt: 31, layers: 'Hot · 1 Airy Layer', top: 'Sleeveless top, loose organic cotton tee, or open-weave linen shirt', bottom: 'Wide-leg linen pants, tailored shorts, or cotton sundress' },
  { lt: Infinity, layers: 'Heatwave · 1 Ultra-Light Layer', top: 'Moisture-wicking tank or featherweight linen in pale tones', bottom: 'Loose linen shorts or airy sundress' }
];

const SOCKS = [
  { lt: 3, text: 'Thick merino wool crew, over-the-knee socks, or fleece-lined tights' },
  { lt: 13, text: 'Ribbed crew socks, sheer tights, or lace/fishnet layering under boots' },
  { lt: 21, text: 'Ankle socks, fine crew socks, or ballet hosiery' },
  { lt: Infinity, text: 'No-show liners or open sandals without socks' }
];

export function advise({ feels, dew, wind, windMax, precip, dailyMax, dailyMin, uv }) {
  const safeFeels = Number.isFinite(Number(feels)) ? Number(feels) : 15;
  const t = Math.round(safeFeels);
  const o = pick(t, OUTFITS);
  const wet = Number(precip) >= 40;
  const wMax = Number.isFinite(Number(windMax)) ? Number(windMax) : 0;
  const wCur = Number.isFinite(Number(wind)) ? Number(wind) : 0;
  const uvVal = Number.isFinite(Number(uv)) ? Number(uv) : 0;
  const dMax = Number(dailyMax);
  const dMin = Number(dailyMin);
  const swing = Number.isFinite(dMax) && Number.isFinite(dMin) ? Math.round(dMax - dMin) : 0;

  let shoes;
  if (t < 1 && wet) shoes = 'Insulated waterproof boots with lug soles for icy surfaces.';
  else if (wet) shoes = 'Waterproof leather boots or weather-sealed soles. Avoid suede and unsealed canvas.';
  else if (t < 10) shoes = 'Leather ankle boots, platform boots, buckled loafers, or lined boots.';
  else if (t <= 22) shoes = 'Loafers, pointed or lace-detail flats, retro sneakers, or ankle boots.';
  else shoes = 'Breathable sneakers, strappy sandals, mules, or open-toe flats.';

  const acc = [];
  if (t < 4) {
    acc.push(
      { icon: 'beanie', text: 'Ribbed knit beanie, beret, or ear-warming headband' },
      { icon: 'scarf', text: 'Wool or cashmere scarf' },
      { icon: 'glove', text: 'Lined leather or knit gloves' }
    );
  } else if (t <= 9) {
    acc.push({ icon: 'scarf', text: 'Lightweight scarf or neck wrap (+3°C perceived warmth)' });
  }
  if (uvVal >= 5) acc.push({ icon: 'sunglasses', text: `UV ${Math.round(uvVal)} — UV400 sunglasses & SPF 30+` });
  if (wet && wMax < 30) acc.push({ icon: 'umbrella', text: 'Compact umbrella for showers' });

  const notes = [];
  const pVal = Number(precip);
  if (Number.isFinite(pVal) && pVal >= 20 && pVal < 40) {
    notes.push(`Light shower chance (${Math.round(pVal)}%): pick water-resistant outerwear over delicate fabrics.`);
  }
  if (wet && wMax >= 30) {
    notes.push(`Rain + strong gusts (${Math.round(wMax)} km/h): use a hooded coat or shell instead of an umbrella.`);
  }
  if (swing >= 8) {
    notes.push(`Wide ${swing}° temperature swing today: wear removable layers like a cardigan, blazer, or overshirt.`);
  }
  if (wCur >= 22) {
    notes.push(`Breezy conditions (${Math.round(wCur)} km/h): structured weaves, leather, or wind-blocking shells beat loose knits.`);
  }

  const hair = [];
  const dVal = Number(dew);
  if (Number.isFinite(dVal)) {
    if (dVal < 2) hair.push('Dry air / low dew point: smooth static with hair oil and hydrating leave-in conditioner.');
    else if (dVal < 15) hair.push('Balanced dew point: waves, blowouts, ribbons, and sleek styles all hold well.');
    else if (dVal < 19) hair.push('Moderate humidity: seal sleek hair with anti-humidity serum and define curls with mousse.');
    else hair.push('High humidity: claw clips, ribbons/bows, braids, or anti-frizz styling hold best.');
  }
  if (wCur >= 25) hair.push('Strong wind: pin back loose strands or wear a low bun/braid.');
  if (wet) hair.push('Damp/rainy weather: a pinned updo or braid keeps hair neat longer.');

  return {
    ...o,
    socks: pick(t, SOCKS).text,
    shoes,
    acc,
    notes: [...notes, ...hair],
    shoeIcon: t < 10 || wet ? 'boot' : 'sneaker'
  };
}

const AQI = [
  { lt: 51, label: 'Good', color: '#2f6f5e', tip: 'Clean air for outdoor plans and fresh ventilation.' },
  { lt: 101, label: 'Moderate', color: '#b5841b', tip: 'Generally fine; sensitive groups may prefer lighter outdoor effort.' },
  { lt: 151, label: 'Sensitive Groups', color: '#c86428', tip: 'Sensitive individuals should limit prolonged outdoor exertion.' },
  { lt: 201, label: 'Unhealthy', color: '#b83b3b', tip: 'Cut back on outdoor exercise and consider an FFP2/N95 mask.' },
  { lt: 301, label: 'Very Unhealthy', color: '#7a3568', tip: 'Stay indoors where possible and run a purifier.' },
  { lt: Infinity, label: 'Hazardous', color: '#5c1d2e', tip: 'Avoid outdoor exposure and follow local alerts.' }
];
export const aqiInfo = v => pick(Number(v), AQI);

export const AIR_TIPS = [
  'Walk, bike, or take transit for short trips.',
  'Turn off idling engines when parked or waiting.',
  'Keep heating/cooling moderate and maintain air filters.',
  'Avoid open burning of yard waste or refuse.'
];
