<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <title>STYLE MEETS WEATHER</title>
  <meta name="description" content="Discover outfits that match your personal style and the weather.">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Cinzel:wght@500;600;700&family=Alex+Brush&family=Anton&family=Bodoni+Moda:ital,opsz,wght@0,6..96,600;0,6..96,800;1,6..96,500&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400;1,600&family=Great+Vibes&family=Italiana&family=Jost:wght@300;400;500;600&family=Pinyon+Script&family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Space+Grotesk:wght@400;500;600&family=Syne:wght@700;800&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="styles.css">
</head>

<body class="is-intro day-mode" data-theme="Clean Girl">

  <!-- STEP-BY-STEP INTRO -->
  <section class="cover onboarding intro-sheet" id="onboarding">
    <div class="onboarding-shell intro-shell">

      <div class="wizard-bar">
        <button type="button" class="wizard-back" id="wizard-back" hidden>&larr; Back</button>
        <ol class="wizard-progress" id="wizard-progress" aria-label="Progress" hidden>
          <li></li><li></li><li></li><li></li>
        </ol>
      </div>

      <div class="wizard" id="wizard">

        <!-- WELCOME -->
        <section class="wizard-step is-active" data-step="welcome">
          <h1 class="wizard-brand">Style meets <em>weather</em></h1>
          <p class="wizard-lede">
            Your daily outfit, planned around the forecast and everything happening
            around you, with inspo pictures to match.
          </p>
          <button type="button" class="onboarding-primary" data-next>Get started <span>&rarr;</span></button>
        </section>

        <!-- 1. GENDER -->
        <section class="wizard-step" data-step="gender">
          <h2 class="wizard-q" tabindex="-1">Who are we styling?</h2>
          <p class="wizard-hint">This shapes silhouettes and footwear.</p>
          <div class="choice-grid" id="gender-options">
            <button type="button" class="choice-card intro-choice" data-gender="female">
              <span class="choice-title">Female</span>
              <span class="choice-description">Feminine silhouettes &amp; footwear</span>
              <span class="choice-check" aria-hidden="true">&check;</span>
            </button>
            <button type="button" class="choice-card intro-choice" data-gender="male">
              <span class="choice-title">Male</span>
              <span class="choice-description">Masculine silhouettes &amp; footwear</span>
              <span class="choice-check" aria-hidden="true">&check;</span>
            </button>
            <button type="button" class="choice-card intro-choice" data-gender="neutral">
              <span class="choice-title">Neutral</span>
              <span class="choice-description">Gender-neutral &amp; versatile pieces</span>
              <span class="choice-check" aria-hidden="true">&check;</span>
            </button>
          </div>
          <div class="wizard-actions">
            <button type="button" class="onboarding-primary" data-next disabled>Continue <span>&rarr;</span></button>
          </div>
        </section>

        <!-- 2. STYLE -->
        <section class="wizard-step" data-step="style">
          <h2 class="wizard-q" tabindex="-1">What&rsquo;s your style?</h2>
          <p class="wizard-hint">Pick the aesthetic closest to you. You can change it later.</p>
          <div class="aesthetic-grid" id="aesthetic-options"></div>
          <div class="wizard-actions">
            <button type="button" class="onboarding-primary" data-next disabled>Continue <span>&rarr;</span></button>
          </div>
        </section>

        <!-- 3. HAIR (skippable) -->
        <section class="wizard-step" data-step="hair">
          <h2 class="wizard-q" tabindex="-1">What&rsquo;s your hair type?</h2>
          <p class="wizard-hint">Used for hair tips based on humidity and wind. Optional.</p>
          <div class="aesthetic-grid intro-hair-grid" id="hair-options">
            <button type="button" class="aesthetic-card" data-hair-texture="Straight">
              <span>Straight</span><span class="aesthetic-arrow" aria-hidden="true">&check;</span>
            </button>
            <button type="button" class="aesthetic-card" data-hair-texture="Wavy">
              <span>Wavy</span><span class="aesthetic-arrow" aria-hidden="true">&check;</span>
            </button>
            <button type="button" class="aesthetic-card" data-hair-texture="Curly">
              <span>Curly</span><span class="aesthetic-arrow" aria-hidden="true">&check;</span>
            </button>
            <button type="button" class="aesthetic-card" data-hair-texture="Coily">
              <span>Coily</span><span class="aesthetic-arrow" aria-hidden="true">&check;</span>
            </button>
          </div>
          <div class="wizard-actions">
            <button type="button" class="onboarding-primary" data-next disabled>Continue <span>&rarr;</span></button>
            <button type="button" class="wizard-skip" id="hair-skip">Skip this step</button>
          </div>
        </section>

        <!-- 4. LOCATION -->
        <section class="wizard-step" data-step="location">
          <h2 class="wizard-q" tabindex="-1">Where are you?</h2>
          <p class="wizard-hint">We use your city for the live forecast and air quality.</p>
          <div class="location-panel intro-location-panel">
            <form id="search" role="search">
              <label for="q">City</label>
              <div class="location-input-row">
                <input id="q" name="q" type="search" placeholder="Sarajevo, Paris, Milan, Tokyo..." autocomplete="off" required>
                <button type="submit" class="onboarding-primary">See my edit <span>&rarr;</span></button>
              </div>
            </form>
            <div class="location-divider">or</div>
            <button type="button" id="locate" class="location-detect">Use my current location</button>
            <ul id="results" class="results" hidden></ul>
            <p id="status" role="status" aria-live="polite" hidden></p>
          </div>
        </section>

      </div>
    </div>
  </section>

  <!-- MAIN WEBSITE -->
  <header class="topbar" id="topbar" hidden>

    <div class="brand-wrap">
      <span class="kicker" id="cycle-badge">DAYLIGHT EDITION · 06:00–20:00</span>
      <h1>STYLE <span class="script-inline">Meets</span> WEATHER</h1>
    </div>

    <button type="button" class="menu-tab" id="menu-tab" aria-expanded="false" aria-controls="side-panel">
      <span>Menu</span>
    </button>

    <div class="panel-scrim" id="panel-scrim" hidden></div>

    <div class="topbar-panel" id="side-panel">
      <div class="panel-head">
        <p class="panel-title">Jump to</p>
        <button type="button" class="panel-close" id="panel-close" aria-label="Close menu">&times;</button>
      </div>

      <nav aria-label="Sections">
        <a href="#today">The Edit</a>
        <a href="#complete">Pieces</a>
        <a href="#style">Aesthetics</a>
        <a href="#beauty">Beauty &amp; Air</a>
        <a href="#week">5-Day</a>
      </nav>

      <div class="panel-block">
        <p class="panel-title">Look</p>
        <div class="mode-switch" role="group" aria-label="Day or night mode">
          <button type="button" class="mode-btn" data-cycle="auto" aria-pressed="true">Auto</button>
          <button type="button" class="mode-btn" data-cycle="day" aria-pressed="false">Day</button>
          <button type="button" class="mode-btn" data-cycle="night" aria-pressed="false">Night</button>
        </div>
      </div>

      <div class="panel-block">
        <p class="panel-title">City</p>
        <div class="finder" id="bar-finder"></div>
      </div>
    </div>

  </header>

  <main id="app" hidden></main>

  <script type="module" src="onboarding.js"></script>
  <script type="module" src="app.js"></script>

</body>
</html>
