import { esc, slugOf, liveGames } from "./_seo.js";
import { MIN_CAT, UI_CSS, base, canon, catsOf, gamesIn, infoOf, label, loadCats, mainIn, tilesHTML } from "./_cats.js";
/* Home page: after the games grid come the category tiles and then a long text section. Built from the real live games. Not a route. */
const clip = (t, n) => { t = String(t || "").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : t; };
const first = t => (String(t || "").match(/^.*?[.!?](\s|$)/) || [String(t || "")])[0].trim();
const fd = ms => { try { return new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }); } catch (e) { return ""; } };
const link = g => '<a href="/games/' + esc(g.slug) + '/">' + esc(g.title) + "</a>";

/* the 15 category tiles (always shown, they are the way into every category) */
export const tilesSection = cats => UI_CSS + '<section class="cx-sec" aria-label="Game categories"><h2>Browse By Category</h2><div class="cx-grid">' + tilesHTML(cats, "") + "</div></section>";

/* the long text below the games */
export function textSection(games, cats) {
  const n = games.length, faq = (q, a) => "<h4>" + q + "</h4><p>" + a + "</p>";
  const all = catsOf(games, cats).map(c => ({ c, list: gamesIn(games, c) })), big = all.filter(x => x.list.length >= MIN_CAT), cs = (big.length ? big : all).sort((a, b) => b.list.length - a.list.length || a.c.localeCompare(b.c));
  const desktopOnly = games.some(g => g.device === "desktop"), c0 = cs.length ? cs[0].c : "Arcade";
  const lead = '<h2>Play Free Online Games on UNTILS</h2><p class="hm-lead"><b>UNTILS is a web gaming platform where you can play free online games instantly, right in your browser.</b> There is nothing to download, nothing to install and nothing to pay, and you do not even need an account to start playing. Open the site, pick a game, press Play and you are in.</p>' +
    (n ? "<p>Right now there " + (n === 1 ? "is <b>1 free game</b>" : "are <b>" + n + " free games</b>") + " waiting for you, and every one of them runs in your browser. " +
      (desktopOnly ? "Most games work on mobile, tablet and desktop, and the few made only for computers say so on their page." : "All of the games work on mobile, tablet and desktop.") + "</p>" : "<p>New games are being added to UNTILS right now, so please check back soon.</p>");
  const what = "<h3>What is UNTILS?</h3><p>UNTILS is a home for free browser games. Instead of searching for a game, downloading a big file and waiting for it to install, you simply open a page and play. Our games are HTML5 games, which means they run inside any modern browser such as Chrome, Edge, Firefox or Safari, on a phone, a tablet or a computer. Whether you have two minutes between lessons or a whole evening free, there is something here to play.</p>" +
    "<p>The games are made by independent developers from around the world. They upload their work to UNTILS themselves, and our team checks every game before it goes live, so you can open a game and start playing without worry. That mix of fresh ideas from many creators and a human check from us is what makes UNTILS different from a pile of random links.</p>";
  const why = "<h3>Why play on UNTILS?</h3><ul>" +
    "<li><b>Free to play.</b> You never need to pay to open or play a game.</li>" +
    "<li><b>Instant.</b> No download, no install and no sign-up. Press Play and the game starts in your browser.</li>" +
    "<li><b>Works on your device.</b> Play on your phone, tablet or computer, whichever is closest to you.</li>" +
    "<li><b>Checked by our team.</b> Every game is reviewed before it is published.</li>" +
    "<li><b>Always something new.</b> Independent developers keep adding games, so there is a reason to come back.</li>" +
    (cs.length ? "<li><b>A game for every mood.</b> Browse " + cs.slice(0, 4).map(x => esc(base(x.c).toLowerCase())).join(", ") + " and more, or use the search bar to find a game by name.</li>" : "") +
    "<li><b>Your language.</b> Use the language button at the bottom of the page to read UNTILS in your own language. Games from developers stay in their own language.</li>" +
    "<li><b>Your opinion counts.</b> Like or dislike a game and see how other players rated it, to find the best ones faster.</li></ul>";
  const how = "<h3>How to start playing</h3><ol><li>Choose a game from the list at the top of this page, search for a name, or open a category below.</li>" +
    "<li>Open the game page to read what the game is about and how to play it.</li>" +
    "<li>Press Play. Use the Maximize button if you want the game to fill your screen, and press Esc to come back.</li></ol>";
  if (!n) return '<section class="hm-wrap"><div class="hm-text tx">' + lead + what + why + how + "</div></section>";
  const top = games.slice().sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || (b.launched || 0) - (a.launched || 0)).slice(0, 5);
  const fresh = games.slice().sort((a, b) => (b.launched || 0) - (a.launched || 0)).slice(0, 5);
  /* each "Try" suggestion uses a different game, and a game is only suggested under its MAIN category (the first one the developer chose), never under its extra categories */
  const used = new Set(), byPop = (a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || (b.launched || 0) - (a.launched || 0);
  let tries = "", shown = 0;
  for (const x of cs) {
    if (shown >= 3) break;
    const g = mainIn(games, x.c).sort(byPop).find(q => !used.has(q.slug)); if (!g) continue;
    used.add(g.slug); shown++;
    tries += "<li>Like " + esc(x.c.toLowerCase()) + " games? Try " + link(g) + ". " + esc(clip(first(g.description), 130)) + "</li>";
  }
  return '<section class="hm-wrap"><div class="hm-text tx">' + lead + what + why + how +
    "<h3>Not sure where to begin?</h3>" + (tries ? "<ul>" + tries + "</ul>" : "") +
    "<p>New games arrive all the time, because independent developers upload them to UNTILS themselves. Our team checks every game before it goes live.</p>" +
    "<h3>Top free games</h3><p>Start with these " + top.length + " games:</p><ol>" + top.map(g => "<li>" + link(g) + " <span>" + esc(canon(g.category) || "Game") + "</span></li>").join("") + "</ol>" +
    "<h3>New on UNTILS</h3><ul>" + fresh.map(g => "<li>" + link(g) + (g.launched ? " <span>added " + fd(g.launched) + "</span>" : "") + "</li>").join("") + "</ul>" +
    (cs.length ? "<h3>What kind of game are you in the mood for?</h3>" + cs.map(x => '<p><b><a href="/genre/' + slugOf(x.c) + '/">' + esc(label(x.c)) + "</a></b> (" + x.list.length + "): " + esc(first(infoOf(x.c))) + "</p>").join("") : "") +
    '<h3>Made by developers like you</h3><p>Do you build HTML5 games? Create a free account on the <a href="https://developer.untils.in/">UNTILS developer portal</a>, upload your game, add a description and screenshots, and send it for review. You get the result by email within 2 days, and once your game is live it reaches players for free.</p>' +
    "<h3>Questions</h3>" +
    faq("What is UNTILS?", "UNTILS is a web gaming platform where you can play free online games in your browser, on your phone or computer, with nothing to download.") +
    faq("Are the games on UNTILS really free?", "Yes. Every game on UNTILS is free to play. You do not need to pay for anything or install an app.") +
    faq("Do I need an account to play?", "No. You can open a game and play straight away. An account is only needed if you are a developer who wants to upload games.") +
    faq("Do I need to download anything?", "No. Games open and play right in your browser. You only need an internet connection and a modern browser.") +
    faq("Can I play on my phone?", "Yes. Most games work on phones, tablets and computers. Games made only for computers say so on their game page.") +
    faq("How do I find a game I like?", "Use the search bar at the top, or open a category such as " + esc(c0) + " to see every game of that kind.") +
    faq("How can I add my own game?", "Create a developer account, upload your HTML5 game and submit it for review. Our team replies by email within 2 days.") +
    "</div></section>";
}
/* each part is built on its own: if one fails, the other still shows */
const safe = f => { try { return f(); } catch (e) { return ""; } };
export const homeHTML = (games, cats) => safe(() => tilesSection(cats)) + safe(() => textSection(games, cats));

/* a request for the page itself, without the browser's "did it change?" headers, so the page always comes back whole (never an empty 304) */
export const plainReq = (url, req) => { const h = new Headers(req.headers); ["If-None-Match", "If-Modified-Since", "Range"].forEach(k => h.delete(k)); return new Request(url, { method: "GET", headers: h }); };

/* tiles and text go after the games grid. If anything goes wrong the original page is returned untouched (and the page script puts them back). */
export async function withHome(res, env) {
  try {
    if (!res.ok || !(res.headers.get("Content-Type") || "").includes("text/html")) return res;
    let games = []; try { games = await liveGames(env); } catch (e) {}
    const cats = await loadCats(env), html = homeHTML(games, cats);
    if (!html) return res;
    const out = new HTMLRewriter().on("div#grid", { element(e) { e.after(html, { html: true }); } }).transform(res);
    const h = new Headers(out.headers); h.set("Cache-Control", "public, max-age=300"); ["ETag", "Last-Modified", "Content-Length"].forEach(k => h.delete(k));
    return new Response(out.body, { status: res.status, headers: h });
  } catch (e) { return res; }
}
