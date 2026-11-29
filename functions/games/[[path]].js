import { liveGames, esc, slugOf } from "../_seo.js";
import { plainReq, withHome } from "../_home.js";
import { canon, gameCats } from "../_cats.js";

/* /games/ and /games/<slug>/ both serve the SPA shell (/games/index.html).
   For a real game, the shell is rewritten on the server so Google sees the game's own
   title, description, canonical URL and schema without running JavaScript. */
export async function onRequestGet({ request, env, params }) {
  const u = new URL(request.url); u.pathname = "/games/"; u.search = "";
  const shell = await env.ASSETS.fetch(plainReq(u, request));
  const seg = (params.path || []).filter(Boolean);
  if (!seg.length) return withHome(shell, env);
  let g = null, all = [];
  try { all = await liveGames(env); g = all.find(x => x.slug === String(seg[0]).toLowerCase()); } catch (e) {}
  if (!g) return shell;

  const url = "https://untils.in/games/" + g.slug + "/";
  const title = g.title + " - Play Free Online | UNTILS";
  const desc = (g.description || ("Play " + g.title + " free on UNTILS.")).slice(0, 300);
  const img = g.banner || g.shot || g.icon || "https://untils.in/assets/img/og-image.png";
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "VideoGame", "name": g.title, "url": url, "description": desc, "image": img,
        "genre": (gameCats(g).length > 1 ? gameCats(g) : gameCats(g)[0]) || "Game", ...(g.launched ? { "datePublished": new Date(g.launched).toISOString().slice(0, 10) } : {}), ...(g.updated ? { "dateModified": new Date(g.updated).toISOString().slice(0, 10) } : {}), "gamePlatform": "Web browser", "applicationCategory": "Game",
        "operatingSystem": "Any", "inLanguage": "en", "isAccessibleForFree": true,
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "publisher": { "@type": "Organization", "name": "UNTILS", "url": "https://untils.in/" } },
      { "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "UNTILS", "item": "https://untils.in/" },
        { "@type": "ListItem", "position": 2, "name": "Games", "item": "https://untils.in/games/" },
        { "@type": "ListItem", "position": 3, "name": g.title, "item": url } ] }
    ]
  };
  const setAttr = (a, v) => ({ element(e) { e.setAttribute(a, v); } });
  const rw = new HTMLRewriter()
    .on("title", { element(e) { e.setInnerContent(title); } })
    .on('meta[name="description"]', setAttr("content", desc))
    .on('link[rel="canonical"]', setAttr("href", url))
    .on('meta[property="og:title"]', setAttr("content", title))
    .on('meta[property="og:description"]', setAttr("content", desc))
    .on('meta[property="og:url"]', setAttr("content", url))
    .on('meta[property="og:image"]', setAttr("content", img))
    .on('meta[name="twitter:title"]', setAttr("content", title))
    .on('meta[name="twitter:description"]', setAttr("content", desc))
    .on('meta[name="twitter:image"]', setAttr("content", img))
    .on('script[type="application/ld+json"]', { element(e) { e.remove(); } })
    .on("head", { element(e) { e.append('<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, "\\u003c") + "</script>", { html: true }); } })
    .on("noscript", { element(e) {
      const li = x => '<li><a href="/games/' + esc(x.slug) + '/">' + esc(x.title) + "</a></li>", rest = all.filter(x => x.slug !== g.slug);
      const mine = gameCats(g), shares = x => gameCats(x).some(c => mine.indexOf(c) > -1), same = rest.filter(shares).slice(0, 8), other = rest.filter(x => !shares(x)).slice(0, 8);
      e.setInnerContent('<div class="legal"><h1>' + esc(g.title) + '</h1><p>' + esc(g.description || desc) + '</p>' +
        (g.howto ? '<h2>How to play ' + esc(g.title) + '</h2><p>' + esc(g.howto) + '</p>' : '') +
        '<p>Category: ' + (mine.length ? mine.map(c => '<a href="/genre/' + slugOf(c) + '/">' + esc(c) + '</a>').join(', ') : 'Game') + '. Platforms: ' + (g.device === "desktop" ? "desktop browser" : "mobile and desktop browsers") + '. Play ' + esc(g.title) + ' free online on UNTILS with no download. Please enable JavaScript to play.</p>' +
        (same.length ? '<h2>More ' + esc(mine[0] || '') + ' games</h2><ul>' + same.map(li).join("") + '</ul>' : '') +
        (other.length ? '<h2>Other games to try</h2><ul>' + other.map(li).join("") + '</ul>' : '') + '</div>', { html: true });
    } });
  const res = rw.transform(shell);
  const h = new Headers(res.headers); h.set("Cache-Control", "public, max-age=300"); ["ETag", "Last-Modified", "Content-Length"].forEach(k => h.delete(k));
  return new Response(res.body, { status: 200, headers: h });
}
