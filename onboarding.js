/**
 * First-run onboarding presentation.
 * Keeps screen markup separate from app state and weather logic.
 */
export const ONBOARDING_STEPS = ['welcome', 'gender', 'style', 'location'];

export function renderOnboardingScreen({ step, gender, aesthetic, aesthetics, escapeHtml }) {
  const screens = {
    welcome: `
      <div class="welcome-layout">
        <p class="eyebrow">THE DAILY STYLE FORECAST</p>
        <h2 class="welcome-heading">Dress for the <em>day.</em><br>Stay true to your style.</h2>
        <p class="onboarding-copy">A wardrobe that understands your aesthetic, adapts to the weather, and makes getting dressed feel effortless.</p>
        <button class="onboarding-primary" type="button" data-onboarding="next">Build my style <span>↗</span></button>
        <p class="micro-note">PERSONAL STYLE · LOCAL WEATHER · DAILY OUTFIT IDEAS</p>
      </div>`,
    gender: `
      <div class="step-heading"><p class="eyebrow">01 / YOUR FIT PREFERENCE</p><h2>How should we style your outfits?</h2><p>Choose the fit direction you want to see. This shapes silhouettes, clothing pieces and outfit recommendations.</p></div>
      <div class="choice-grid gender-grid">
        ${[
          ['male','Male','Masculine silhouettes, menswear staples and relaxed or tailored fits.','M'],
          ['female','Female','Feminine silhouettes, styling details and a broad range of fits.','F'],
          ['neutral','Neutral','Gender-neutral pieces, adaptable proportions and versatile styling.','N']
        ].map(([value,title,desc,letter]) => `<button type="button" class="choice-card ${gender===value?'is-selected':''}" data-gender="${value}" aria-pressed="${gender===value}"><span class="choice-mark">${letter}</span><span class="choice-title">${title}</span><span class="choice-description">${desc}</span><span class="choice-check">✓</span></button>`).join('')}
      </div>
      <div class="step-actions"><button class="onboarding-back" type="button" data-onboarding="back">Back</button><button class="onboarding-primary" type="button" data-onboarding="next">Continue <span>↗</span></button></div>`,
    style: `
      <div class="step-heading"><p class="eyebrow">02 / YOUR AESTHETIC</p><h2>What's your personal style?</h2><p>Pick the aesthetic that feels most like you. You can change it any time inside the app.</p></div>
      <div class="aesthetic-grid">${aesthetics.map((name,index) => `<button type="button" class="aesthetic-card ${aesthetic===name?'is-selected':''}" data-aesthetic="${escapeHtml(name)}" aria-pressed="${aesthetic===name}"><span class="aesthetic-number">${String(index+1).padStart(2,'0')}</span><span>${escapeHtml(name)}</span><span class="aesthetic-arrow">↗</span></button>`).join('')}</div>
      <div class="step-actions"><button class="onboarding-back" type="button" data-onboarding="back">Back</button><button class="onboarding-primary" type="button" data-onboarding="next">Continue <span>↗</span></button></div>`,
    location: `
      <div class="step-heading"><p class="eyebrow">03 / YOUR LOCATION</p><h2>Where are you dressing for?</h2><p>We use your location to check the local forecast and build outfits that make sense for the conditions.</p></div>
      <div class="location-panel">
        <form id="search" role="search" onsubmit="event.preventDefault()">
          <label for="q">CITY OR LOCATION</label>
          <div class="location-input-row"><input id="q" name="q" type="search" placeholder="Try Sarajevo, Paris, Milan…" autocomplete="off" aria-label="City name" required><button type="submit" class="onboarding-primary">Search ↗</button></div>
          <ul id="results" class="results" hidden></ul><p id="status" role="status" hidden></p>
        </form>
        <div class="location-divider"><span>OR</span></div>
        <button type="button" id="locate" class="location-detect">◎ Use my current location</button>
        <p class="micro-note">YOUR LOCATION IS USED TO FETCH WEATHER. IT IS NOT DISPLAYED PUBLICLY.</p>
      </div>
      <div class="step-actions"><button class="onboarding-back" type="button" data-onboarding="back">Back</button><span class="location-hint">Choose a city or use location to enter your app.</span></div>`
  };

  return screens[step] || screens.welcome;
}
