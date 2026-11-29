import { plainReq, withHome } from "./_home.js";
/* Home page: serve the normal page, plus the category tiles and the long text, plus plain links to every live game so Google can find each game page. */
export async function onRequestGet({ request, env }) {
  const res = await env.ASSETS.fetch(plainReq(request.url, request));
  if (!res.ok || !(res.headers.get("Content-Type") || "").includes("text/html")) return res;
  return withHome(res, env);
}
