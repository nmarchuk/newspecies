// Cloudflare Pages Function: same-origin proxy for the podcast RSS feed.
// Served at /feed so the browser never has to cross origins (no CORS proxy).
export async function onRequest() {
    const FEED_URL = "https://anchor.fm/s/3a86c1f0/podcast/rss";

    const upstream = await fetch(FEED_URL, {
        headers: { "User-Agent": "newspecies-site/1.0 (+https://newspecies.pages.dev)" },
        // Cache the feed at the edge so we are not hammering Anchor on every load.
        cf: { cacheTtl: 300, cacheEverything: true },
    });

    if (!upstream.ok) {
        return new Response("Could not fetch podcast feed.", { status: 502 });
    }

    const xml = await upstream.text();
    return new Response(xml, {
        headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=300",
        },
    });
}
