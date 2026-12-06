// Cloudflare Worker: keeps the Unsplash key secret and forwards two requests from the website.
// ORIGINS must list every address your site is served from (add your live domain when you deploy).
const ORIGINS = ['http://localhost:5500', 'http://127.0.0.1:5500', 'http://localhost:8080'];
const UTM = '?utm_source=style_meet_weather&utm_medium=referral';

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = req.headers.get('Origin') || '';
    const allowedOrigin = ORIGINS.includes(origin) ? origin : ORIGINS[0];
    const cors = {
      'Access-Control-Allow-Origin': allowedOrigin,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin'
    };

    if (req.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    const json = (o, s = 200) => new Response(JSON.stringify(o), {
      status: s,
      headers: { ...cors, 'Content-Type': 'application/json' }
    });

    if (!env.UNSPLASH_ACCESS_KEY) {
      return json({ error: 'Server missing UNSPLASH_ACCESS_KEY' }, 500);
    }

    const headers = {
      Authorization: `Client-ID ${env.UNSPLASH_ACCESS_KEY}`,
      'Accept-Version': 'v1'
    };

    if (url.pathname === '/search') {
      const q = (url.searchParams.get('q') || '').trim().slice(0, 100);
      if (!q) return json({ error: 'Missing q' }, 400);
      const api = 'https://api.unsplash.com/search/photos?' + new URLSearchParams({
        query: q,
        per_page: '3',
        orientation: 'portrait',
        content_filter: 'high'
      });
      const r = await fetch(api, { headers, cf: { cacheTtl: 3600, cacheEverything: true } });
      if (!r.ok) {
        return json({ error: 'Unsplash ' + r.status }, r.status === 403 || r.status === 429 ? 429 : 502);
      }
      const d = await r.json();
      return json({
        photos: (d.results || []).map(p => ({
          id: p.id,
          url: p.urls.regular,
          alt: p.alt_description || q,
          name: p.user.name,
          profile: p.user.links.html + UTM,
          link: p.links.html + UTM,
          download: p.links.download_location
        }))
      });
    }

    if (url.pathname === '/track') {
      let loc;
      try {
        loc = new URL(url.searchParams.get('loc') || '');
      } catch {
        return json({ error: 'Bad loc' }, 400);
      }
      if (loc.hostname !== 'api.unsplash.com' || !loc.pathname.startsWith('/photos/')) {
        return json({ error: 'Bad loc' }, 400);
      }
      await fetch(loc.href, { headers });
      return json({ ok: true });
    }

    // Serve the website's static files (HTML, CSS, JS).
return env.ASSETS.fetch(req);
  }
};
