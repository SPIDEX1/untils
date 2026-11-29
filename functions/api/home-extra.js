import { liveGames } from "../_seo.js";
import { loadCats } from "../_cats.js";
import { homeHTML } from "../_home.js";
/* The category tiles and the long text of the home page as one piece of HTML. The page script (assets/js/home-extra.js) uses it when the server did not add them. */
export async function onRequestGet({ env }) {
  let games = []; try { games = await liveGames(env); } catch (e) {}
  const cats = await loadCats(env);
  return new Response(JSON.stringify({ html: homeHTML(games, cats) }), { headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=300" } });
}
