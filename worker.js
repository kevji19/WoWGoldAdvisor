const API = "https://api.ahledger.com";
const MARKET = "forever.normal.alliance.us";

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders(),
      ...extra
    }
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders() });
    }

    if (url.pathname === "/api/health") {
      return json({
        ok: true,
        market: MARKET,
        provider: "AHledger",
        apiKeyConfigured: Boolean(env.AHLEDGER_API_KEY)
      });
    }

    if (!url.pathname.startsWith("/api/")) {
      return env.ASSETS.fetch(request);
    }

    const routes = {
      "/api/markets": "/v1/markets",
      "/api/crafting": `/v1/crafting/${MARKET}`,
      "/api/deals": `/v1/deals/${MARKET}`,
      "/api/disenchant": `/v1/disenchant/${MARKET}`,
      "/api/economy": `/v1/economy/${MARKET}`,
      "/api/structure": `/v1/structure/${MARKET}`
    };

    let upstreamPath = routes[url.pathname];

    if (url.pathname === "/api/prices") {
      const itemId = url.searchParams.get("item");
      if (!itemId || !/^\d{1,10}$/.test(itemId)) {
        return json({ error: "Paramètre item invalide. Exemple : /api/prices?item=2589" }, 400);
      }
      upstreamPath = `/v1/prices/${MARKET}/${itemId}`;
    }

    if (!upstreamPath) {
      return json({ error: "Route API inconnue." }, 404);
    }

    const upstream = new URL(API + upstreamPath);
    for (const [key, value] of url.searchParams.entries()) {
      if (url.pathname === "/api/prices" && key === "item") continue;
      upstream.searchParams.set(key, value);
    }

    const headers = { "Accept": "application/json" };
    if (env.AHLEDGER_API_KEY) {
      headers["Authorization"] = `Bearer ${env.AHLEDGER_API_KEY}`;
    }

    try {
      const response = await fetch(upstream.toString(), { headers });
      const body = await response.text();

      // Preserve upstream cache policy: do not retain AHledger answers beyond its cache time.
      const outHeaders = new Headers(corsHeaders());
      outHeaders.set("Content-Type", response.headers.get("Content-Type") || "application/json; charset=utf-8");
      const cacheControl = response.headers.get("Cache-Control");
      if (cacheControl) outHeaders.set("Cache-Control", cacheControl);
      const etag = response.headers.get("ETag");
      if (etag) outHeaders.set("ETag", etag);
      const attribution = response.headers.get("X-AHledger-Attribution");
      if (attribution) outHeaders.set("X-AHledger-Attribution", attribution);

      return new Response(body, { status: response.status, headers: outHeaders });
    } catch (error) {
      return json({ error: "Impossible de joindre AHledger.", detail: String(error) }, 502);
    }
  }
};
