
const ORIGINS = [
  "http://localhost:5500",
  "http://127.0.0.1:5500",
  "http://localhost:8080"
];

const UTM =
  "?utm_source=style_meet_weather&utm_medium=referral";

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = req.headers.get("Origin");

    const cors = {
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };

    if (origin && ORIGINS.includes(origin)) {
      cors["Access-Control-Allow-Origin"] = origin;
    }

    if (req.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: cors
      });
    }

    // Handle Unsplash API requests.
    if (
      url.pathname === "/search" ||
      url.pathname === "/track"
    ) {
      if (req.method !== "GET") {
        return json({ error: "Method not allowed" }, 405);
      }

      if (!env.UNSPLASH_ACCESS_KEY) {
        return json({
          error: "Server missing UNSPLASH_ACCESS_KEY"
        }, 500);
      }

      const headers = {
        Authorization: `Client-ID ${env.UNSPLASH_ACCESS_KEY}`,
        "Accept-Version": "v1"
      };

      if (url.pathname === "/search") {
        const query = (
          url.searchParams.get("q") || ""
        ).trim().slice(0, 100);

        if (!query) {
          return json({ error: "Missing q" }, 400);
        }

        const apiUrl =
          "https://api.unsplash.com/search/photos?" +
          new URLSearchParams({
            query,
            per_page: "3",
            orientation: "portrait",
            content_filter: "high"
          });

        const response = await fetch(apiUrl, {
          headers,
          cf: {
            cacheTtl: 3600,
            cacheEverything: true
          }
        });

        if (!response.ok) {
          return json({
            error: `Unsplash ${response.status}`
          }, 502);
        }

        const data = await response.json();

        return json({
          photos: (data.results || []).map(photo => ({
            id: photo.id,
            url: photo.urls.regular,
            alt: photo.alt_description || query,
            name: photo.user.name,
            profile: photo.user.links.html + UTM,
            link: photo.links.html + UTM,
            download: photo.links.download_location
          }))
        });
      }

      if (url.pathname === "/track") {
        let location;

        try {
          location = new URL(
            url.searchParams.get("loc") || ""
          );
        } catch {
          return json({ error: "Bad loc" }, 400);
        }

        if (
          location.hostname !== "api.unsplash.com" ||
          !location.pathname.startsWith("/photos/")
        ) {
          return json({ error: "Bad loc" }, 400);
        }

        await fetch(location.href, { headers });

        return json({ ok: true });
      }
    }

    // Serve the actual website and its static files.
    return env.ASSETS.fetch(req);

    function json(data, status = 200) {
      return new Response(JSON.stringify(data), {
        status,
        headers: {
          ...cors,
          "Content-Type": "application/json"
        }
      });
    }
  }
};
