/* Home extras: the category tiles and the long text under the games grid.
   The server adds them to the page, but they can be missing (a game link or /about/ was opened first and then "Back to games" was pressed, or an old cached copy of the page).
   This puts them back whenever the home view is on screen and they are not there. */
(function () {
  "use strict";
  var busy = false, html = null, home = null;
  function grid() { return document.getElementById("grid"); }
  function shown() { return home && home.style.display !== "none" && grid(); }
  function missing() { return shown() && !home.querySelector(".hm-wrap"); }
  function put() {
    if (!html || !missing()) return;
    var old = home.querySelectorAll(".cx-sec"), i;
    for (i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]); /* a lone tiles block would be doubled */
    grid().insertAdjacentHTML("afterend", html);
  }
  function fix() {
    if (!missing() || busy) return;
    if (html) { put(); return; }
    busy = true;
    fetch("/api/home-extra").then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { if (d && d.html) { html = d.html; put(); } })
      .catch(function () {})
      .then(function () { busy = false; });
  }
  function start() {
    home = document.getElementById("home");
    if (!home) return;
    if (window.MutationObserver) new MutationObserver(fix).observe(home, { attributes: true, attributeFilter: ["style"] });
    window.addEventListener("popstate", function () { setTimeout(fix, 50); });
    setTimeout(fix, 800); setTimeout(fix, 3000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
