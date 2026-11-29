(function () {
  "use strict";
  var IC = "https://fjfkwfklglovuxeecxsg.supabase.co" + "/storage/v1/object/public/game-icons/";
  function liveBtns(x) { var b = [["approved", "ok", "✔ APPROVE"], ["rejected", "no", "✖ REJECT"], ["pending", "g", "Back to pending"]]; if (x.status === "approved") b.unshift(["live", "ok", "🚀 GO LIVE"]); if (x.status === "live") b.unshift(["approved", "g", "⏸ Take offline"]); return b; }
  var MOB = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && Math.min(screen.width, screen.height) < 820);
  var A = window.UntilsAuth, $ = function (i) { return document.getElementById(i); }, role = null, tab = "pending", email = "";
  function h(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function api(a, body, method) {
    return A.getSession().then(function (s) {
      if (!s) { view("login"); return { ok: false, data: {} }; }
      var hd = { "Authorization": "Bearer " + s.access_token, "Content-Type": "application/json" }, t = tok(); if (t) hd["X-Unlock"] = t;
      return fetch("/api/admin/" + a, { method: method || (body ? "POST" : "GET"), headers: hd, body: body ? JSON.stringify(body) : undefined })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (r.status === 423) relock(); return { ok: r.ok, data: d, status: r.status }; }); },
          function () { return { ok: false, data: { error: "No internet." } }; });
    });
  }
  function view(v) { lk.hidden = true; document.body.style.overflow = ""; $("login").hidden = v !== "login"; $("deny").hidden = v !== "deny"; $("app").hidden = v !== "app"; $("bar").hidden = v === "login"; }
  function init() {
    gate(true, true); UL.spin(lkc);
    api("me").then(function (r) {
      if ((!r.status && r.data && r.data.error) || r.status >= 500) return UL.fail(lkc, init);
      if (r.status === 401 || !r.ok && !r.data.role && r.status !== 403) return view("login");
      role = r.data.role; email = r.data.email; $("who").textContent = email; $("role").textContent = (role || "no access").toUpperCase();
      if (!role) return view("deny");
      $("role").className = "b" + (role === "leader" ? " lead" : "");
      return api("lock").then(function (l) {
        if (!l.ok) return l.status === 401 ? view("login") : UL.fail(lkc, init);
        hasCode = !!l.data.set; syncMenu();
        if (hasCode && !l.data.open) { setTok(""); return showUnlock(); }
        enter();
      });
    });
  }
  function enter() { $("tt").hidden = role !== "leader"; $("td").hidden = role !== "leader"; $("tc").hidden = role !== "leader"; $("tw").hidden = role !== "leader"; $("ta").hidden = role !== "leader"; $("tp").hidden = role !== "leader"; view("app"); load(); }

  /* ---------- Admin code: blur + code pad ---------- */
  var TK = "untilsAdminTok", lk = $("lk"), lkc = $("lkc"), hasCode = false;
  function tok() { try { return sessionStorage.getItem(TK) || ""; } catch (e) { return ""; } }
  function setTok(t) { try { if (t) sessionStorage.setItem(TK, t); else sessionStorage.removeItem(TK); } catch (e) { } }
  function gate(on, bare) { lk.hidden = !on; lkc.className = "lkc" + (bare ? " bare" : ""); document.body.style.overflow = on ? "hidden" : ""; if (on) lkc.innerHTML = ""; }
  function relock() { setTok(""); if (role) showUnlock(); }
  /* the code shows as * while typing; the real text stays in a hidden field */
  function pad(ph, onEnter) {
    var w = h("div", "pd"), inp = h("input"), st = h("span", "pds"), pl = h("span", "pdp", ph), cu = h("i", "pdc");
    inp.type = "password"; inp.maxLength = 64; inp.spellcheck = false; inp.setAttribute("autocomplete", "new-password"); inp.setAttribute("autocapitalize", "off"); inp.setAttribute("autocorrect", "off"); inp.setAttribute("aria-label", ph);
    w.appendChild(pl); w.appendChild(st); w.appendChild(cu); w.appendChild(inp);
    inp.addEventListener("input", function () { var n = inp.value.length; st.textContent = new Array(n + 1).join("*"); pl.hidden = n > 0; if (w.onchange) w.onchange(); });
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); if (onEnter) onEnter(); } });
    w.get = function () { return inp.value; }; w.focus = function () { inp.focus(); };
    return w;
  }
  function card(o) {
    gate(true); lkc.appendChild(h("h2", "", o.title)); if (o.sub) lkc.appendChild(h("p", "m", o.sub));
    var go = h("button", "sv", o.btn), er = h("div", "err"), row = h("div", "row"), p;
    go.disabled = true;
    p = pad(o.ph, function () { if (!go.disabled) go.click(); });
    p.onchange = function () { go.disabled = !p.get(); er.textContent = ""; };
    go.onclick = function () {
      go.disabled = true; go.textContent = "...";
      Promise.resolve(o.go(p.get(), er)).catch(function () { er.textContent = "No internet."; }).then(function () { if (go.parentNode) { go.textContent = o.btn; go.disabled = !p.get(); } });
    };
    lkc.appendChild(p); lkc.appendChild(er); row.appendChild(go);
    if (o.cancel) { var c = h("button", "g", "CANCEL"); c.onclick = function () { gate(false); }; row.appendChild(c); }
    if (o.logout) { var lo = h("button", "g", "Log out"); lo.onclick = function () { setTok(""); A.logout().then(function () { location.reload(); }); }; row.appendChild(lo); }
    lkc.appendChild(row); p.focus();
    return er;
  }
  function showUnlock() {
    card({ title: "Enter code", sub: "This portal is locked. Enter the admin code to open it.", ph: "Code", btn: "UNLOCK", logout: true,
      go: function (code, er) { return api("unlock", { code: code }).then(function (r) { if (!r.ok) { er.textContent = r.data.error || "Wrong code."; return; } setTok(r.data.token); enter(); }); } });
  }
  function setupCode() {
    var cur = "", first = "", ok = "Code saved. From now on everyone on the team needs it to open this portal.";
    function stepCur() { return card({ title: "Enter current code", ph: "Current code", btn: "NEXT", cancel: true, go: function (c) { cur = c; stepNew(); } }); }
    function stepNew() {
      card({ title: hasCode ? "Set new code" : "Set code", sub: "Letters, numbers and symbols are all fine (4 to 64 characters). It shows as * while you type.", ph: "New code", btn: "SET CODE", cancel: true,
        go: function (c, er) { if (c.length < 4) { er.textContent = "At least 4 characters, please."; return; } first = c; stepConf(); } });
    }
    function stepConf() {
      card({ title: "Confirm code", sub: "Type the same code again.", ph: "Confirm code", btn: "CONFIRM", cancel: true,
        go: function (c, er) {
          if (c !== first) { er.textContent = "The codes do not match."; return; }
          return api("setcode", { code: first, confirm: c, current: cur }).then(function (r) {
            if (!r.ok) { if (/current/i.test(r.data.error || "")) stepCur().textContent = r.data.error; else er.textContent = r.data.error || "Could not save the code."; return; }
            setTok(r.data.token); hasCode = true; syncMenu(); gate(false); var m = $("rmMsg"); m.textContent = ok; m.hidden = false; setTimeout(function () { m.hidden = true; }, 6000);
          });
        } });
    }
    if (hasCode) stepCur(); else stepNew();
  }
  function syncMenu() { $("rmSet").textContent = hasCode ? "🔒 Change code" : "🔒 Set code"; }
  $("role").onclick = function () { if (role === "leader") $("rm").hidden = !$("rm").hidden; };
  $("rmSet").onclick = function () { $("rm").hidden = true; setupCode(); };
  $("send").onclick = function () { $("le").textContent = ""; A.sendCode("signup", $("em").value.trim().toLowerCase(), "").then(function (r) { if (!r.ok) $("le").textContent = r.message; else { $("s1").hidden = true; $("s2").hidden = false; } }); };
  $("ver").onclick = function () { A.verifyCode($("em").value.trim().toLowerCase(), $("cd").value.trim()).then(function (r) { if (!r.ok) $("le").textContent = r.message; else init(); }); };
  $("out").onclick = function () { setTok(""); A.logout().then(function () { location.reload(); }); };
  document.querySelectorAll("[data-t]").forEach(function (b) { b.onclick = function () { tab = b.getAttribute("data-t"); $("det").hidden = true; load(); }; });

  function load() {
    document.querySelectorAll("[data-t]").forEach(function (b) { b.className = b.getAttribute("data-t") === tab ? "" : "g"; });
    var L = $("list"); L.innerHTML = "";
    if (tab === "team") return team(L);
    if (tab === "cats") return cats(L);
    if (tab === "about") return aboutTab(L);
    if (tab === "pay") return payTab(L);
    if (tab === "winter") return winter(L);
    if (tab === "demo") return demoTab(L);
    UL.spin(L);
    return api("games").then(function (r) {
      if (!r.ok) { if (r.status !== 423) UL.fail(L, load); return; }
      L.innerHTML = "";
      var g = (r.data.games || []).filter(function (x) { return tab === "pending" ? (x.status === "pending" || !!x.pending) : x.status !== "pending"; });
      if (!g.length) L.appendChild(h("p", "m", "No games here."));
      g.forEach(function (x) {
        var it = h("div", "it"), d = h("div"); d.appendChild(h("b", "", x.title)); d.appendChild(h("div", "m", (x.studio || "?") + " · " + (x.categories && x.categories.length ? x.categories : [x.category]).join(", ")));
        var wr = h("div"); wr.style.cssText = "display:flex;gap:10px;align-items:center"; if (x.icon) { var im = h("img"); im.src = IC + x.icon; im.width = 44; im.height = 44; im.style.borderRadius = "10px"; wr.appendChild(im); } wr.appendChild(d); it.appendChild(wr); it.appendChild(h("span", "b " + x.status, x.status.toUpperCase() + (x.popular ? " ⭐" : "") + (x.pending ? " 🔄 UPDATE" : "")));
        it.onclick = function () { open(x); }; L.appendChild(it);
      });
    });
  }
  /* ---------- Categories (leader): only a name and a picture. The word "Games" is added automatically ---------- */
  function cats(L) {
    var nm = h("input"), file = h("input"), add = h("button", "", "ADD CATEGORY"), err = h("div", "err"), ul = h("div"), pv = h("img"), imgs = null;
    nm.type = "text"; nm.maxLength = 30; nm.placeholder = "Category name, for example Racing";
    file.type = "file"; file.accept = "image/png,image/jpeg,image/webp"; pv.style.cssText = "width:56px;height:56px;border-radius:14px;object-fit:cover;display:none";
    function draw(list) {
      ul.innerHTML = ""; (list || []).forEach(function (c) {
        var r = h("div", "it"), w = h("div"), im = h("img"), nmx = h("b", "", c.name + " Games");
        w.style.cssText = "display:flex;gap:10px;align-items:center"; im.src = c.img; im.width = 44; im.height = 44; im.style.cssText = "border-radius:10px;object-fit:cover"; w.appendChild(im); w.appendChild(nmx); r.appendChild(w);
        var x = h("button", "no", "Remove");
        x.onclick = function () { if (!confirm("Remove " + c.name + " Games? Games already in it stay live, only the category button is removed.")) return; err.textContent = ""; api("cat_del", { slug: c.slug }).then(function (q) { if (!q.ok) err.textContent = q.data.error || "Could not remove."; else draw(q.data.categories); }); };
        r.appendChild(x); ul.appendChild(r);
      });
    }
    function load2() { UL.spin(ul); return api("cats").then(function (r) { if (!r.ok) { if (r.status !== 423) UL.fail(ul, load2); return; } draw(r.data.categories); }); }
    function toImgs(f) {
      return new Promise(function (ok, no) {
        var im = new Image(), u = URL.createObjectURL(f);
        im.onload = function () {
          URL.revokeObjectURL(u); if (Math.min(im.width, im.height) < 192) return no(new Error("The picture is too small. Use at least 360 x 360 px."));
          var s = Math.min(im.width, im.height);
          ok([192, 360].map(function (sz) { var c = document.createElement("canvas"); c.width = c.height = sz; c.getContext("2d").drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, sz, sz); return c.toDataURL("image/webp", 0.86); }));
        };
        im.onerror = function () { URL.revokeObjectURL(u); no(new Error("Could not read this picture.")); }; im.src = u;
      });
    }
    file.onchange = function () { imgs = null; pv.style.display = "none"; err.textContent = ""; if (!file.files[0]) return; toImgs(file.files[0]).then(function (a) { imgs = a; pv.src = a[0]; pv.style.display = "block"; }, function (e) { err.textContent = e.message; file.value = ""; }); };
    add.onclick = function () {
      err.textContent = ""; if (!nm.value.trim()) return err.textContent = "Please type the category name."; if (!imgs) return err.textContent = "Please choose a picture.";
      add.disabled = true;
      api("cat_add", { name: nm.value, img: imgs[0], big: imgs[1] }).then(function (r) { add.disabled = false; if (!r.ok) err.textContent = r.data.error || "Could not add."; else { nm.value = ""; file.value = ""; imgs = null; pv.style.display = "none"; draw(r.data.categories); } });
    };
    var row = h("div", "row"); row.appendChild(nm); row.appendChild(file); row.appendChild(pv); row.appendChild(add);
    L.appendChild(h("h2", "", "Game categories")); L.appendChild(h("p", "m", "Type only the name (for example Racing). The word Games is added automatically. Use a square picture, at least 360 x 360 px.")); L.appendChild(row); L.appendChild(err); L.appendChild(ul);
    load2();
  }
  /* ---------- Winter update (leader): switch it on or off and choose what shows ---------- */
  function winter(L) {
    var st = h("div", "m"), msg = h("div", "err"), box = h("div"); UL.spin(box);
    function opt(label, hint, key, cfg) {
      var row = h("label", "it"), cb = h("input"), tx = h("div"); cb.type = "checkbox"; cb.checked = !!cfg[key]; cb.style.cssText = "width:22px;height:22px;flex:none;margin-right:12px";
      tx.appendChild(h("b", "", label)); tx.appendChild(h("div", "m", hint)); row.style.cssText = "display:flex;align-items:center;cursor:pointer"; row.appendChild(cb); row.appendChild(tx);
      return { row: row, get: function () { return cb.checked; } };
    }
    function draw(cfg, active) {
      box.innerHTML = ""; var ctl = {};
      st.textContent = active ? "Winter is LIVE on the site right now." : "Winter is OFF. The site looks normal.";
      st.style.cssText = "font-weight:800;margin:6px 0 14px;color:" + (active ? "#0a8a4a" : "#a05a00");
      var items = [["on", "Winter mode (master switch)", "ON shows winter on every page except this admin portal. OFF turns everything off at once."],
        ["intro", "Opening animation", "A short winter intro the first time a visitor opens the site (once per visit)."],
        ["snow", "Snowfall", "Snow falls over every page. It stays away from the game window."],
        ["frost", "Frozen look", "Icy header and cards, frosted edges, icicles and a snow bank at the bottom."],
        ["click", "Click sparkles", "Ice crystals burst where a visitor taps or clicks."]];
      items.forEach(function (i) { ctl[i[0]] = opt(i[1], i[2], i[0], cfg); box.appendChild(ctl[i[0]].row); });
      var am = h("select"); [["low", "Light snow"], ["medium", "Medium snow"], ["high", "Heavy snow"]].forEach(function (o) { var op = h("option", "", o[1]); op.value = o[0]; if (cfg.amount === o[0]) op.selected = true; am.appendChild(op); });
      var un = h("input"); un.type = "date"; un.value = cfg.until || "";
      var r2 = h("div", "it"); r2.appendChild(h("b", "", "Snow amount")); r2.appendChild(am); box.appendChild(r2);
      var r3 = h("div", "it"); r3.appendChild(h("b", "", "Turn off automatically after (optional)")); r3.appendChild(un); r3.appendChild(h("div", "m", "Leave empty to keep winter until you switch it off yourself.")); box.appendChild(r3);
      var save = h("button", "", "SAVE"), pv = h("a", "", "Preview the opening animation"); pv.href = "https://untils.in/?winterintro=1"; pv.target = "_blank"; pv.rel = "noopener"; pv.style.cssText = "margin-left:14px;font-weight:700";
      save.onclick = function () {
        msg.textContent = ""; save.disabled = true;
        api("winter_set", { on: ctl.on.get(), intro: ctl.intro.get(), snow: ctl.snow.get(), frost: ctl.frost.get(), click: ctl.click.get(), amount: am.value, until: un.value }).then(function (r) {
          save.disabled = false; if (!r.ok) { msg.textContent = r.data.error || "Could not save."; return; }
          draw(r.data.winter, r.data.active); msg.style.color = "#0a8a4a"; msg.textContent = "Saved. It shows on the site within about a minute.";
        });
      };
      var bar = h("div"); bar.style.marginTop = "14px"; bar.appendChild(save); bar.appendChild(pv); box.appendChild(bar);
    }
    L.appendChild(h("h2", "", "Winter update")); L.appendChild(st); L.appendChild(box); L.appendChild(msg);
    api("winter").then(function (r) { if (!r.ok) { if (r.status !== 423) UL.fail(box, function () { L.innerHTML = ""; winter(L); }); return; } draw(r.data.winter, r.data.active); });
  }

  /* ---------- About (leader): the people on the About page. Each person has a name, role, contact email, Instagram and a long write-up (1000 words) ---------- */
  function aboutTab(L) {
    var list = [], box = h("div"), msg = h("div", "err"), wc = function (t) { return (String(t || "").trim().match(/\S+/g) || []).length; };
    function field(label, el) { var w = h("label"); w.style.cssText = "display:block;margin:8px 0 0;font-weight:700;font-size:13px"; w.appendChild(document.createTextNode(label)); el.style.cssText = "display:block;width:100%;box-sizing:border-box;margin-top:4px;font:inherit;font-weight:600;padding:10px;border:2px solid #cfe0f5;border-radius:12px"; w.appendChild(el); return w; }
    function draw() {
      box.innerHTML = "";
      if (!list.length) box.appendChild(h("p", "m", "No people yet. Press ADD PERSON."));
      list.forEach(function (m, i) {
        var c = h("div", "c"); c.style.cssText = "border:2px solid #e3eefb;margin:12px 0";
        c.appendChild(h("b", "", "Person " + (i + 1)));
        var nm = h("input"), rl = h("input"), em = h("input"), ig = h("input"), bio = h("textarea"), cnt = h("div", "m");
        nm.maxLength = 40; nm.value = m.name || ""; nm.placeholder = "Name, for example RAVI KUMAR";
        rl.maxLength = 40; rl.value = m.role || ""; rl.placeholder = "Role, for example CEO";
        em.type = "email"; em.maxLength = 120; em.value = m.email || ""; em.placeholder = "Contact email (for questions)";
        ig.maxLength = 60; ig.value = m.insta || ""; ig.placeholder = "Instagram username (or profile link)";
        bio.rows = 10; bio.maxLength = 9000; bio.value = m.bio || ""; bio.placeholder = "Write about this person (up to 1000 words). Leave an empty line between paragraphs.";
        function count() { var n = wc(bio.value); cnt.textContent = n + " / 1000 words"; cnt.style.color = n > 1000 ? "#d00" : ""; }
        nm.oninput = function () { m.name = nm.value; }; rl.oninput = function () { m.role = rl.value; };
        em.oninput = function () { m.email = em.value; }; ig.oninput = function () { m.insta = ig.value; };
        bio.oninput = function () { m.bio = bio.value; count(); }; count();
        c.appendChild(field("Name", nm)); c.appendChild(field("Role", rl)); c.appendChild(field("Contact email (visitors can ask questions here)", em)); c.appendChild(field("Instagram account", ig)); c.appendChild(field("Write-up (shown below the team)", bio)); c.appendChild(cnt);
        var row = h("div", "row"), up = h("button", "g", "↑ Up"), dn = h("button", "g", "↓ Down"), rm = h("button", "no", "Remove");
        up.onclick = function () { if (i > 0) { list.splice(i - 1, 0, list.splice(i, 1)[0]); draw(); } };
        dn.onclick = function () { if (i < list.length - 1) { list.splice(i + 1, 0, list.splice(i, 1)[0]); draw(); } };
        rm.onclick = function () { if (confirm("Remove " + (m.name || "this person") + " from the About page? (Press SAVE ALL to finish.)")) { list.splice(i, 1); draw(); } };
        row.appendChild(up); row.appendChild(dn); row.appendChild(rm); c.appendChild(row); box.appendChild(c);
      });
    }
    var add = h("button", "g", "+ ADD PERSON"), save = h("button", "", "SAVE ALL");
    add.onclick = function () { if (list.length >= 12) { msg.textContent = "At most 12 people."; return; } list.push({ name: "", role: "", email: "", insta: "", bio: "" }); draw(); };
    save.onclick = function () {
      msg.textContent = ""; msg.style.color = ""; save.disabled = true;
      api("about_save", { members: list }).then(function (r) {
        save.disabled = false;
        if (!r.ok) { msg.textContent = r.data.error || "Could not save."; return; }
        list = r.data.members || []; draw(); msg.style.color = "#0a8a3a"; msg.textContent = "Saved. The About page is updated.";
      });
    };
    var row2 = h("div", "row"); row2.appendChild(add); row2.appendChild(save);
    L.appendChild(h("h2", "", "About page team")); L.appendChild(h("p", "m", "Add or edit the people shown on the About page. The email button opens the visitor's mail app and the Instagram button opens the profile. The write-up appears in a bigger section below the team cards.")); L.appendChild(box); L.appendChild(row2); L.appendChild(msg);
    UL.spin(box); api("about").then(function (r) { if (!r.ok) { if (r.status !== 423) UL.fail(box, function () { L.innerHTML = ""; aboutTab(L); }); return; } list = r.data.members || []; draw(); });
  }

  /* ---------- Payouts (leader): the payout details developers filled in. Open a developer to copy the bank details, send the money, then note it down here ---------- */
  function payTab(L) {
    var SYM = { INR: "\u20B9", USD: "$", EUR: "\u20AC", GBP: "\u00A3" };
    var METHODS = { bank_in: "Bank account (India)", bank_intl: "Bank account (outside India)", upi: "UPI (India)" };
    var STATUS = { submitted: ["Under review", ""], verified: ["Verified", "approved"], changes: ["Needs changes", "rejected"] };
    var list = [], enc = true, filter = "";
    var head = h("div"), body = h("div");
    L.appendChild(head); L.appendChild(body);
    function money(o) { var k = Object.keys(o || {}); return k.length ? k.map(function (c) { return (SYM[c] || "") + Number(o[c]).toLocaleString("en-IN", { maximumFractionDigits: 2 }) + " " + c; }).join(" + ") : "nothing yet"; }
    function day(t) { return t ? new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "-"; }
    function copyText(text, btn) {
      var done = function (ok) { if (!btn) return; var o = btn.getAttribute("data-t") || btn.textContent; btn.setAttribute("data-t", o); btn.textContent = ok ? "Copied" : "Copy failed"; setTimeout(function () { btn.textContent = o; }, 1300); };
      function fb() { var x = document.createElement("textarea"); x.value = text; x.style.cssText = "position:fixed;opacity:0;left:0;top:0"; document.body.appendChild(x); x.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} document.body.removeChild(x); done(ok); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, fb); else fb();
    }
    function badge(st) { var t = STATUS[st] || [st, ""]; return h("span", "b " + t[1], t[0]); }

    /* ----- the list ----- */
    function showList() {
      head.innerHTML = ""; body.innerHTML = "";
      head.appendChild(h("h2", "", "Developer payouts"));
      head.appendChild(h("p", "m", "Developers fill in their payout details on the Billing page. Open a developer to see the bank or UPI details, send the money, and write down the payment here. UNTILS keeps 30% and the developer gets 70% of what a game earns."));
      if (!enc) head.appendChild(h("p", "err", "Tip: bank details are stored as plain text. In Cloudflare, add a secret named BILLING_KEY (any long random text) so they are encrypted when stored. Do it before developers add their details."));
      var n = { submitted: 0, verified: 0, changes: 0 }; list.forEach(function (x) { n[x.status] = (n[x.status] || 0) + 1; });
      head.appendChild(h("p", "m", list.length + " developer" + (list.length === 1 ? "" : "s") + ": " + n.submitted + " under review, " + n.verified + " verified, " + n.changes + " need changes."));
      var inp = h("input"); inp.type = "text"; inp.placeholder = "Search by studio, name or email"; inp.value = filter; inp.style.cssText = "margin:6px 0 10px"; inp.setAttribute("aria-label", "Search developers");
      var box = h("div");
      function draw() {
        box.innerHTML = ""; var f = filter.toLowerCase();
        var shown = list.filter(function (x) { return !f || (x.studio + " " + x.email + " " + (x.meta.legalName || "")).toLowerCase().indexOf(f) >= 0; });
        if (!shown.length) box.appendChild(h("p", "m", list.length ? "No developer matches your search." : "No developer has added payout details yet."));
        shown.forEach(function (x) {
          var it = h("div", "it"); it.tabIndex = 0; it.setAttribute("role", "button");
          var l = h("div"); l.style.minWidth = "0";
          var t = h("b", "", x.studio || x.email); t.style.overflowWrap = "anywhere"; l.appendChild(t);
          var m = h("div", "m", (x.meta.legalName || "") + " \u00B7 " + (METHODS[x.meta.method] || "") + (x.meta.tail ? " \u2022\u2022\u2022\u2022" + x.meta.tail : "")); m.style.overflowWrap = "anywhere"; l.appendChild(m);
          l.appendChild(h("div", "m", x.email + " \u00B7 updated " + day(x.updatedAt) + " \u00B7 sent so far: " + money(x.paid)));
          it.appendChild(l); it.appendChild(badge(x.status));
          function open() { showOne(x.uid); } it.onclick = open; it.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } };
          box.appendChild(it);
        });
      }
      inp.oninput = function () { filter = inp.value; draw(); };
      head.appendChild(inp); body.appendChild(box); draw();
    }

    /* ----- one developer ----- */
    function showOne(uid) {
      head.innerHTML = ""; body.innerHTML = ""; UL.spin(body);
      api("bill?uid=" + encodeURIComponent(uid)).then(function (r) {
        body.innerHTML = "";
        if (!r.ok) { if (r.status === 423) return; var e = h("p", "err", r.data.error || "Could not open."); var b = h("button", "g", "Back"); b.onclick = function () { loadList(); }; body.appendChild(e); body.appendChild(b); return; }
        var d = r.data, f = d.data, C = d.countries || {}, M = d.methods || METHODS, payments = d.payments || [];
        var back = h("button", "g", "\u2190 All developers"); back.onclick = function () { loadList(); }; head.appendChild(back);
        var ttl = h("h2", "", d.studio || d.email); ttl.style.cssText = "margin:12px 0 4px;overflow-wrap:anywhere"; head.appendChild(ttl);
        var sub = h("p", "m", d.email + " \u00B7 details saved " + day(d.updatedAt)); sub.style.overflowWrap = "anywhere"; head.appendChild(sub);

        var rows = [];
        var addr = [f.addr1, f.addr2, f.city, f.state, f.postal, C[f.country] || f.country].filter(Boolean).join(", ");
        var age = (function () { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(f.dob || ""); if (!m) return ""; var n = new Date(), a = n.getFullYear() - (+m[1]); if (n.getMonth() + 1 < +m[2] || (n.getMonth() + 1 === +m[2] && n.getDate() < +m[3])) a--; return a; })();
        var pay = [["Payout method", M[f.method] || f.method], ["Beneficiary name", f.beneficiary]];
        if (f.method === "upi") pay.push(["UPI ID", f.upi]);
        else {
          pay.push(["Bank name", f.bankName]); if (f.branch) pay.push(["Branch", f.branch]); pay.push(["Account type", f.accountType === "current" ? "Current" : "Savings"]); pay.push(["Account number", f.accountNumber]);
          if (f.method === "bank_in") pay.push(["IFSC code", f.ifsc]); else { pay.push(["SWIFT / BIC", f.swift]); if (f.iban) pay.push(["IBAN", f.iban]); }
        }
        var who = [["Full legal name", f.legalName], ["I am a", f.type === "business" ? "Business: " + (f.businessName || "") : "Individual developer"], ["Date of birth", f.dob + (age !== "" ? " (age " + age + ")" : "")], ["Phone", f.phone], ["Email", d.email], ["Country", C[f.country] || f.country], ["Address", addr], [f.country === "IN" ? "PAN" : "Tax ID", f.taxId || "-"]];
        function card(title, arr) {
          var c = h("div", "c"); c.appendChild(h("h3", "", title));
          arr.forEach(function (x) {
            var r1 = h("div", "pvr"), lb = h("div", "pvl", x[0]), v = h("div", "pvv", x[1] == null || x[1] === "" ? "-" : String(x[1])), cb = h("button", "g pvc", "Copy");
            cb.type = "button"; cb.setAttribute("aria-label", "Copy " + x[0]); cb.onclick = function () { copyText(String(x[1] || ""), cb); };
            r1.appendChild(lb); r1.appendChild(v); r1.appendChild(cb); c.appendChild(r1);
          });
          return c;
        }
        body.appendChild(card("Send the money to", pay));
        var all = h("button", "", "Copy all payout details"); all.type = "button";
        all.onclick = function () { copyText(pay.concat([["Developer", d.studio], ["Country", C[f.country] || f.country]]).map(function (x) { return x[0] + ": " + x[1]; }).join("\n"), all); };
        var ar = h("div", "row"); ar.appendChild(all); body.appendChild(ar);
        body.appendChild(card("About the developer", who));

        /* status + message */
        var sc = h("div", "c"); sc.appendChild(h("h3", "", "Check and status"));
        sc.appendChild(h("p", "m", "Mark the details as Verified after you checked them. Choose Needs changes and write what is wrong; the developer sees your message on the Billing page."));
        var sel = h("select"); Object.keys(STATUS).forEach(function (k) { var o = h("option", "", STATUS[k][0]); o.value = k; sel.appendChild(o); }); sel.value = d.status;
        var note = h("input"); note.type = "text"; note.maxLength = 300; note.placeholder = "Message for the developer (optional)"; note.value = d.note || ""; note.style.margin = "8px 0";
        var sv = h("button", "ok", "Save status"), sm = h("div", "err");
        sv.onclick = function () { sv.disabled = true; sm.textContent = ""; api("bill_set", { uid: uid, status: sel.value, note: note.value }).then(function (x) { sv.disabled = false; sm.style.color = x.ok ? "#14803c" : ""; sm.textContent = x.ok ? "Saved." : (x.data.error || "Could not save."); }); };
        sc.appendChild(sel); sc.appendChild(note); var sr = h("div", "row"); sr.appendChild(sv); sc.appendChild(sr); sc.appendChild(sm); body.appendChild(sc);

        /* money sent */
        var pc = h("div", "c"); pc.appendChild(h("h3", "", "Money sent"));
        pc.appendChild(h("p", "m", "After you transfer the money, write it down here. The developer sees this list on the Billing page."));
        var pl = h("div"), tot = h("p", "m");
        function drawPay() {
          pl.innerHTML = ""; var t = {}; payments.forEach(function (p) { t[p.currency] = Math.round(((t[p.currency] || 0) + p.amount) * 100) / 100; });
          tot.textContent = "Total sent: " + money(t);
          if (!payments.length) pl.appendChild(h("p", "m", "No payment written down yet."));
          payments.slice().reverse().forEach(function (p) {
            var it = h("div", "it"); it.style.cursor = "default";
            var lf = h("div"); lf.style.minWidth = "0"; lf.appendChild(h("b", "", (SYM[p.currency] || "") + Number(p.amount).toLocaleString("en-IN", { maximumFractionDigits: 2 }) + " " + p.currency));
            var mm = h("div", "m", day(p.at) + (p.ref ? " \u00B7 ref " + p.ref : "") + (p.note ? " \u00B7 " + p.note : "")); mm.style.overflowWrap = "anywhere"; lf.appendChild(mm);
            var del = h("button", "no", "Delete"); del.type = "button"; del.onclick = function () { if (!confirm("Delete this payment from the list?")) return; api("bill_pay_del", { uid: uid, id: p.id }).then(function (x) { if (x.ok) { payments = x.data.payments || []; drawPay(); } }); };
            it.appendChild(lf); it.appendChild(del); pl.appendChild(it);
          });
        }
        var am = h("input"); am.type = "number"; am.min = "0"; am.step = "0.01"; am.placeholder = "Amount"; am.style.width = "130px"; am.inputMode = "decimal";
        var cu = h("select"); ["INR", "USD", "EUR", "GBP"].forEach(function (k) { var o = h("option", "", k); o.value = k; cu.appendChild(o); });
        var rf = h("input"); rf.type = "text"; rf.maxLength = 60; rf.placeholder = "Reference (UTR / transaction id)"; rf.style.flex = "1 1 200px";
        var nt = h("input"); nt.type = "text"; nt.maxLength = 120; nt.placeholder = "Note (for example October earnings)"; nt.style.flex = "1 1 200px";
        var add = h("button", "ok", "Add payment"), pm = h("div", "err");
        add.onclick = function () { pm.textContent = ""; add.disabled = true; api("bill_pay_add", { uid: uid, amount: am.value, currency: cu.value, ref: rf.value, note: nt.value }).then(function (x) { add.disabled = false; if (!x.ok) { pm.textContent = x.data.error || "Could not add."; return; } payments = x.data.payments || []; am.value = rf.value = nt.value = ""; drawPay(); }); };
        var fr = h("div", "row"); [am, cu, rf, nt, add].forEach(function (e) { fr.appendChild(e); });
        pc.appendChild(tot); pc.appendChild(pl); pc.appendChild(fr); pc.appendChild(pm); body.appendChild(pc); drawPay();
      });
    }
    function loadList() {
      head.innerHTML = ""; body.innerHTML = ""; UL.spin(body);
      return api("bills").then(function (r) {
        body.innerHTML = "";
        if (!r.ok) { if (r.status !== 423) UL.fail(body, loadList); return; }
        list = r.data.bills || []; enc = r.data.encrypted !== false; showList();
      });
    }
    loadList();
  }
  function team(L) {
    var team2 = function () { UL.spin(ul); return api("staff").then(function (r) { if (!r.ok) { if (r.status !== 423) UL.fail(ul, team2); return; } draw(r.data.staff); }); };
    var row = h("div", "row"), inp = h("input"); inp.type = "email"; inp.placeholder = "Reviewer email";
    var add = h("button", "", "ADD REVIEWER"), err = h("div", "err"), ul = h("div");
    function draw(s) { ul.innerHTML = ""; (s || []).forEach(function (e) { var r = h("div", "it"); r.appendChild(h("span", "", e)); var x = h("button", "no", "Remove"); x.onclick = function () { api("staff", { email: e, remove: true }).then(function (r) { draw(r.data.staff); }); }; r.appendChild(x); ul.appendChild(r); }); if (!s || !s.length) ul.appendChild(h("p", "m", "No reviewers yet.")); }
    add.onclick = function () { err.textContent = ""; api("staff", { email: inp.value }).then(function (r) { if (!r.ok) err.textContent = r.data.error; else { inp.value = ""; draw(r.data.staff); } }); };
    row.appendChild(inp); row.appendChild(add); L.appendChild(h("h2", "", "Review team")); L.appendChild(row); L.appendChild(err); L.appendChild(ul);
    team2();
  }
  /* ---------- Docs demo (leader): files shown when a developer clicks "Demo" in the documentation ---------- */
  var MB = 1048576, MAXSEC = 15;
  var DEMO = [
    { k: "pvicon", t: "Preview icon (for games in preview)", hint: "One icon for every game that is in preview, like the ? icon on Poki. It replaces the game console picture. Square, 512 x 512 px or bigger. PNG, JPG or WebP. Maximum 2 MB. If you add nothing, a blue ? icon is used.", max: 2 * MB, video: false },
    { k: "icon", t: "Demo icon", hint: "Square, 512 x 512 px or bigger. PNG, JPG or WebP. Maximum 2 MB.", max: 2 * MB, video: false },
    { k: "banner", t: "Demo popular banner", hint: "1920 x 400 px. PNG, JPG or WebP. Maximum 2 MB.", max: 2 * MB, video: false },
    { k: "thumb", t: "Demo thumbnail", hint: "Landscape, 1280 x 720 px. Game name as a text logo slightly above the centre, only the game core in the middle, no other UI or text. PNG, JPG or WebP. Maximum 2 MB.", max: 2 * MB, video: false, landscape: true },
    { k: "shots", t: "Demo screenshots (up to 5)", hint: "Real screenshots from the game with all its UI and text, not edited. PNG, JPG or WebP. Maximum 2 MB each.", max: 2 * MB, video: false, list: 5 },
    { k: "logo", t: "Demo text logo", hint: "Transparent PNG or WebP. Maximum 2 MB.", max: 2 * MB, video: false },
    { k: "video", t: "Demo gameplay video", hint: "MP4 or WebM. Maximum " + MAXSEC + " seconds and 20 MB. No UI, text or buttons: only the game core and the action.", max: 20 * MB, video: true }
  ];
  function nice(n) { return n >= MB ? (n / MB).toFixed(2) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB"; }
  function imageOk(f) {
    return new Promise(function (res, rej) {
      var u = URL.createObjectURL(f), im = new Image();
      im.onload = function () { URL.revokeObjectURL(u); res({ w: im.naturalWidth, h: im.naturalHeight }); };
      im.onerror = function () { URL.revokeObjectURL(u); rej(new Error("This image can not be read. Try another file.")); };
      im.src = u;
    });
  }
  function videoSeconds(f) {
    return new Promise(function (res, rej) {
      var v = document.createElement("video"), u = URL.createObjectURL(f), done = false;
      function fin(d, e) { if (done) return; done = true; URL.revokeObjectURL(u); e ? rej(e) : res(d); }
      v.preload = "metadata"; v.muted = true;
      v.onloadedmetadata = function () {
        if (v.duration === Infinity || isNaN(v.duration)) { v.ontimeupdate = function () { v.ontimeupdate = null; fin(v.duration); }; v.currentTime = 1e101; }
        else fin(v.duration);
      };
      /* some browsers cannot read an MP4 here: the server then checks the MP4 length itself */
      var soft = f.type === "video/mp4";
      v.onerror = function () { soft ? fin(null) : fin(0, new Error("This video can not be read. Use a WebM file or an MP4 (H.264).")); };
      setTimeout(function () { soft ? fin(null) : fin(0, new Error("Could not read the video length. Try another file.")); }, 12000);
      v.src = u;
    });
  }
  function check(d, f) {
    var ok = d.video ? /^video\/(mp4|webm)$/.test(f.type) : /^image\/(png|jpeg|webp)$/.test(f.type);
    if (!ok) return Promise.reject(new Error(d.video ? "Use an MP4 or WebM video." : "Use a PNG, JPG or WebP image."));
    if (f.size > d.max) return Promise.reject(new Error("This file is " + nice(f.size) + ". The maximum is " + (d.max / MB) + " MB."));
    if (d.video) return videoSeconds(f).then(function (s) { if (s != null && !(s <= MAXSEC + 0.05)) throw new Error("This video is " + s.toFixed(1) + " seconds. The maximum is " + MAXSEC + " seconds."); return { dur: s }; });
    return imageOk(f).then(function (im) { if (d.landscape && im.w <= im.h) throw new Error("The thumbnail must be landscape (wider than tall). This image is " + im.w + " x " + im.h + "."); return {}; });
  }
  function send(d, f, extra) {
    return A.getSession().then(function (s) {
      if (!s) throw new Error("Please sign in again.");
      var hd = { "Authorization": "Bearer " + s.access_token, "Content-Type": f.type }, ut = tok(); if (ut) hd["X-Unlock"] = ut;
      if (extra && extra.dur) hd["X-Duration"] = String(extra.dur);
      return fetch("/api/admin/demo?kind=" + d.k, { method: "PUT", headers: hd, body: f });
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (r.status === 423) relock(); if (!r.ok) throw new Error(j.error || "Upload failed."); return j.item; }); });
  }
  function demoListCard(d, it) {
    var c = h("div", "dc"), grid = h("div", "sg"), msg = h("div", "err"), inp = h("input"), row = h("div", "row"), cnt = h("p", "m");
    inp.type = "file"; inp.multiple = true; inp.accept = "image/png,image/jpeg,image/webp";
    var up = h("button", "", "UPLOAD SCREENSHOTS"), all = h("button", "no", "REMOVE ALL"), list = ((it && it.list) || []).slice();
    function say(t, good) { msg.textContent = t || ""; msg.className = good ? "ok2" : "err"; }
    function paint() {
      grid.innerHTML = ""; cnt.textContent = list.length + " of " + d.list + " screenshots added"; all.hidden = !list.length;
      if (!list.length) grid.appendChild(h("p", "m", "Nothing added yet."));
      list.forEach(function (x) {
        var t = h("div", "st"), im = h("img"), rm = h("button", "no", "Remove"); im.src = x.url; im.alt = "Demo screenshot";
        rm.onclick = function () {
          if (!confirm("Remove this screenshot?")) return; say(""); rm.disabled = true;
          api("demo?kind=shots&n=" + encodeURIComponent(x.name), null, "DELETE").then(function (r) {
            if (!r.ok) { say(r.data.error || "Could not remove."); rm.disabled = false; return; }
            list = list.filter(function (y) { return y.name !== x.name; }); paint(); say("Removed.", true);
          });
        };
        t.appendChild(im); t.appendChild(rm); grid.appendChild(t);
      });
    }
    up.onclick = function () {
      say(""); var files = [].slice.call(inp.files || []);
      if (!files.length) { say("Choose up to " + d.list + " images first."); return; }
      if (list.length + files.length > d.list) { say("You can add " + (d.list - list.length) + " more. The maximum is " + d.list + " screenshots."); return; }
      up.disabled = true;
      (function next(i) {
        if (i >= files.length) { up.disabled = false; up.textContent = "UPLOAD SCREENSHOTS"; inp.value = ""; say("Saved. The screenshots are live in the documentation.", true); return; }
        var f = files[i]; up.textContent = "UPLOADING " + (i + 1) + " OF " + files.length + "...";
        check(d, f).then(function () { return send(d, f, {}); })
          .then(function (item) { list.push(item); paint(); next(i + 1); })
          .catch(function (e) { up.disabled = false; up.textContent = "UPLOAD SCREENSHOTS"; say(f.name + ": " + (e.message || "Upload failed.")); });
      })(0);
    };
    all.onclick = function () {
      if (!confirm("Remove all demo screenshots?")) return; say(""); all.disabled = true;
      api("demo?kind=shots", null, "DELETE").then(function (r) { all.disabled = false; if (!r.ok) say(r.data.error || "Could not remove."); else { list = []; paint(); say("Removed.", true); } });
    };
    c.appendChild(h("h3", "", d.t)); c.appendChild(h("p", "m", d.hint)); c.appendChild(cnt); c.appendChild(grid); c.appendChild(inp);
    row.appendChild(up); row.appendChild(all); c.appendChild(row); c.appendChild(msg); paint(); return c;
  }
  function demoCard(d, it) {
    var c = h("div", "dc"), pv = h("div", "dp"), msg = h("div", "err"), inp = h("input"), row = h("div", "row");
    inp.type = "file"; inp.accept = d.video ? "video/mp4,video/webm" : "image/png,image/jpeg,image/webp";
    var up = h("button", "", "UPLOAD / REPLACE"), rm = h("button", "no", "REMOVE");
    function paint(item) {
      pv.innerHTML = ""; rm.hidden = !item;
      if (!item) { pv.appendChild(h("p", "m", "Nothing added yet.")); return; }
      var e;
      if (d.video) { e = h("video"); e.controls = true; e.muted = true; e.preload = "metadata"; e.setAttribute("playsinline", ""); e.src = item.url; }
      else { e = h("img"); e.alt = d.t; e.src = item.url; }
      pv.appendChild(e);
      pv.appendChild(h("p", "m", nice(item.size || 0) + (item.dur ? " · " + item.dur.toFixed(1) + " s" : "") + " · added " + new Date(item.at).toLocaleString("en-IN")));
    }
    function say(t, good) { msg.textContent = t || ""; msg.className = good ? "ok2" : "err"; }
    up.onclick = function () {
      say(""); var f = inp.files && inp.files[0];
      if (!f) { say("Choose a file first."); return; }
      up.disabled = true; up.textContent = "CHECKING...";
      check(d, f).then(function (extra) { up.textContent = "UPLOADING..."; return send(d, f, extra); })
        .then(function (item) { paint(item); inp.value = ""; say("Saved. The demo is live in the documentation.", true); })
        .catch(function (e) { say(e.message || "Upload failed."); })
        .then(function () { up.disabled = false; up.textContent = "UPLOAD / REPLACE"; });
    };
    rm.onclick = function () {
      if (!confirm("Remove the " + d.t.toLowerCase() + "?")) return;
      say(""); rm.disabled = true;
      api("demo?kind=" + d.k, null, "DELETE").then(function (r) { if (!r.ok) say(r.data.error || "Could not remove."); else { paint(null); say("Removed.", true); } rm.disabled = false; });
    };
    c.appendChild(h("h3", "", d.t)); c.appendChild(h("p", "m", d.hint)); c.appendChild(pv); c.appendChild(inp);
    row.appendChild(up); row.appendChild(rm); c.appendChild(row); c.appendChild(msg); paint(it); return c;
  }
  /* ---------- Game Art: leader adds named sections with a demo image; they appear in the documentation ---------- */
  var ARTMAX = 3 * MB;
  function artUpload(g, name, f) {
    return A.getSession().then(function (s) {
      if (!s) throw new Error("Please sign in again.");
      var hd = { "Authorization": "Bearer " + s.access_token, "Content-Type": f.type, "X-Name": encodeURIComponent(name) }, ut = tok(); if (ut) hd["X-Unlock"] = ut;
      return fetch("/api/admin/art?group=" + g, { method: "PUT", headers: hd, body: f });
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (r.status === 423) relock(); if (!r.ok) throw new Error(j.error || "Upload failed."); return j.item; }); });
  }
  function artCard(g, title, hint, items) {
    var c = h("div", "dc ac"), list = items.slice(), grid = h("div", "ag"), msg = h("div", "err"), add = h("button", "g", "+ New section"), form = h("div", "af"), cnt = h("p", "m");
    var nm = h("input"), fi = h("input"), pv = h("div", "dp"), go = h("button", "sv", "ADD SECTION"), cx = h("button", "g", "CANCEL"), fr = h("div", "row"), fmsg = h("div", "err");
    nm.type = "text"; nm.maxLength = 40; nm.placeholder = "Section name (example: Pixel Art)"; nm.setAttribute("aria-label", "Section name");
    fi.type = "file"; fi.accept = "image/png,image/jpeg,image/webp"; fi.setAttribute("aria-label", "Demo image");
    form.hidden = true; go.disabled = true;
    function say(t, good) { msg.textContent = t || ""; msg.className = good ? "ok2" : "err"; }
    function fsay(t) { fmsg.textContent = t || ""; }
    function sync() { go.disabled = !(nm.value.trim().length >= 2 && fi.files && fi.files[0]); }
    function reset() { nm.value = ""; fi.value = ""; pv.innerHTML = ""; fsay(""); sync(); }
    function paint() {
      grid.innerHTML = ""; cnt.textContent = list.length ? list.length + " section" + (list.length > 1 ? "s" : "") + " added" : "";
      if (!list.length) grid.appendChild(h("p", "m", "Nothing added yet."));
      list.forEach(function (x) {
        var t = h("div", "st"), im = h("img"), nmx = h("b", "", x.name), rm = h("button", "no", "Remove"); im.src = x.url; im.alt = x.name;
        rm.onclick = function () {
          if (!confirm("Remove the section \"" + x.name + "\"?")) return; say(""); rm.disabled = true;
          api("art?group=" + g + "&id=" + encodeURIComponent(x.id), null, "DELETE").then(function (r) {
            if (!r.ok) { say(r.data.error || "Could not remove.", false); rm.disabled = false; return; }
            list = list.filter(function (y) { return y.id !== x.id; }); paint(); say("Removed.", true);
          });
        };
        t.appendChild(im); t.appendChild(nmx); t.appendChild(rm); grid.appendChild(t);
      });
    }
    add.onclick = function () { form.hidden = !form.hidden; add.textContent = form.hidden ? "+ New section" : "− Close"; say(""); if (!form.hidden) nm.focus(); };
    nm.addEventListener("input", function () { fsay(""); sync(); });
    fi.addEventListener("change", function () {
      fsay(""); pv.innerHTML = ""; var f = fi.files && fi.files[0]; sync(); if (!f) return;
      check({ video: false, max: ARTMAX }, f).then(function () { var im = h("img"); im.src = URL.createObjectURL(f); im.alt = "Preview"; pv.appendChild(im); })
        .catch(function (e) { fi.value = ""; fsay(e.message || "This image can not be used."); sync(); });
    });
    cx.onclick = function () { reset(); form.hidden = true; add.textContent = "+ New section"; };
    go.onclick = function () {
      var f = fi.files && fi.files[0], name = nm.value.trim(); if (!f || name.length < 2) return;
      fsay(""); go.disabled = true; go.textContent = "UPLOADING...";
      check({ video: false, max: ARTMAX }, f).then(function () { return artUpload(g, name, f); })
        .then(function (it) { list.push(it); paint(); reset(); form.hidden = true; add.textContent = "+ New section"; say("Added. It is live in the documentation.", true); })
        .catch(function (e) { fsay(e.message || "Upload failed."); })
        .then(function () { go.textContent = "ADD SECTION"; sync(); });
    };
    fr.appendChild(go); fr.appendChild(cx);
    form.appendChild(nm); form.appendChild(fi); form.appendChild(pv); form.appendChild(fr); form.appendChild(fmsg);
    c.appendChild(h("h3", "", title)); c.appendChild(h("p", "m", hint)); c.appendChild(cnt); c.appendChild(grid); c.appendChild(add); c.appendChild(form); c.appendChild(msg); paint(); return c;
  }
  function artBlock(L) {
    L.appendChild(h("h2", "", "Game Art"));
    L.appendChild(h("p", "m", "Help developers choose an art style. Add a section with a name and a demo image. It appears in the documentation under Game Art within a minute."));
    var box = h("div"), wrap = h("div", "dg"); L.appendChild(box); L.appendChild(wrap); UL.spin(box);
    return api("art").then(function (r) {
      if (!r.ok) { if (r.status !== 423) UL.fail(box, function () { L.innerHTML = ""; return demoTab(L); }); return; }
      box.innerHTML = "";
      var g = r.data.groups || {};
      wrap.appendChild(artCard("2d", "2D Art", "Pixel art, cartoon, flat, hand drawn and other 2D styles.", g["2d"] || []));
      wrap.appendChild(artCard("3d", "3D Art Style", "Low poly, stylised, realistic and other 3D styles.", g["3d"] || []));
    });
  }
  function demoTab(L) {
    L.appendChild(h("h2", "", "Documentation demo"));
    L.appendChild(h("p", "m", "These files are shown when a developer presses Demo in the documentation (icon, banner, screenshot, text logo and video). Add, replace or remove them here. Changes show on the documentation page within a minute."));
    var box = h("div"), wrap = h("div", "dg"); L.appendChild(box); L.appendChild(wrap); UL.spin(box);
    return api("demo").then(function (r) {
      wrap.innerHTML = "";
      if (!r.ok) { if (r.status !== 423) UL.fail(box, function () { L.innerHTML = ""; return demoTab(L); }); return; }
      box.innerHTML = "";
      var items = r.data.items || {};
      DEMO.forEach(function (d) { wrap.appendChild(d.list ? demoListCard(d, items[d.k]) : demoCard(d, items[d.k])); });
      var ab = h("div"); L.appendChild(ab); return artBlock(ab);
    });
  }
  function open(x) {
    var D = $("det"); D.hidden = false; D.innerHTML = ""; D.scrollIntoView({ behavior: "smooth" });
    var bi = h("img"); bi.width = 96; bi.height = 96; bi.style.borderRadius = "18px"; bi.alt = "Game icon"; if (x.icon) bi.src = IC + x.icon; else bi.hidden = true; D.appendChild(bi);
    if (role === "leader") { /* change the icon: the picture is cut to a square and shown everywhere the game appears */
      var ir = h("div", "row"), ifi = h("input"), isv = h("button", "g", "CHANGE ICON"), ims = h("div", "err");
      ifi.type = "file"; ifi.accept = "image/png,image/jpeg,image/webp"; ifi.setAttribute("aria-label", "New icon");
      var isay = function (m, ok) { ims.textContent = m; ims.style.color = ok ? "#0a8a4a" : ""; };
      var square = function (f) { return new Promise(function (res, rej) { var im = new Image(), u = URL.createObjectURL(f); im.onload = function () { URL.revokeObjectURL(u); var s = Math.min(im.width, im.height); if (s < 192) return rej(new Error("The picture is too small. Use at least 512 x 512 px.")); var c = document.createElement("canvas"); c.width = c.height = 512; c.getContext("2d").drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 512, 512); res(c.toDataURL("image/webp", 0.9)); }; im.onerror = function () { URL.revokeObjectURL(u); rej(new Error("Could not read this picture.")); }; im.src = u; }); };
      isv.onclick = function () {
        isay(""); if (!ifi.files[0]) return isay("Please choose a picture first."); isv.disabled = true;
        square(ifi.files[0]).then(function (d) { return api("icon_set", { owner: x.owner, id: x.id, img: d }); }).then(function (r) {
          isv.disabled = false; if (!r.ok) return isay(r.data.error || "Could not change the icon.");
          x.icon = r.data.icon; bi.src = IC + x.icon; bi.hidden = false; ifi.value = ""; isay("Icon changed. It shows on the site within a few minutes.", true); load();
        }, function (e) { isv.disabled = false; isay(e.message); });
      };
      ir.appendChild(ifi); ir.appendChild(isv); D.appendChild(ir); D.appendChild(ims);
    }
    if (x.banner) { var bn = h("img"); bn.src = IC + x.banner; bn.style.cssText = "width:100%;max-width:600px;border-radius:12px;display:block;margin:8px 0"; D.appendChild(bn); }
    D.appendChild(h("h2", "", x.title)); D.appendChild(h("p", "m", (x.studio || "?") + " · " + (x.categories && x.categories.length ? x.categories : [x.category]).join(", ") + " · " + x.status.toUpperCase() + " · " + (x.device === "desktop" ? "🖥 DESKTOP ONLY" : "📱 MOBILE + PC")));
    D.appendChild(h("p", "", x.description));
    if (x.pending) D.appendChild(h("p", "err", "🔄 A new version is waiting for review."));
    var pr = h("div", "row"), pb = h("button", "", "▶ PLAY"), pc = h("button", "g", "📱 Phone view"), fs = h("button", "g", "⛶ Fullscreen"), pe = h("div", "err"), box = h("div");
    pr.appendChild(pb); pr.appendChild(pc); pr.appendChild(fs); if (x.pending) { var pn = h("button", "ok", "▶ PLAY NEW VERSION"); pn.onclick = function () { runPlay(true); }; pr.appendChild(pn); }
    if (x.device === "desktop") pc.hidden = true; D.appendChild(pr); D.appendChild(pe); D.appendChild(box);
    var fr = null;
    var runPlay = function (nv) {
      pe.textContent = "";
      if (x.device === "desktop" && MOB) { box.innerHTML = ""; pe.textContent = "🚫 This game is not for mobile. It can only be played on a desktop (PC). Please review it on a PC."; return; } api("play?owner=" + x.owner + "&id=" + x.id + (nv ? "&v=new" : "")).then(function (r) {
        if (!r.ok) { pe.textContent = r.data.error || "Could not open."; return; }
        box.innerHTML = ""; fr = h("iframe", "fr"); fr.setAttribute("sandbox", "allow-scripts allow-popups allow-pointer-lock");
        fr.setAttribute("allow", "fullscreen; autoplay; gamepad"); fr.setAttribute("allowfullscreen", ""); fr.src = r.data.url; box.appendChild(fr);
      });
    };
    pb.onclick = function () { runPlay(false); };
    pc.onclick = function () { if (fr) { fr.classList.toggle("ph"); pc.textContent = fr.classList.contains("ph") ? "🖥 Desktop view" : "📱 Phone view"; } };
    fs.onclick = function () { if (fr && fr.requestFullscreen) fr.requestFullscreen(); };

    var rv = h("div"); D.appendChild(h("h3", "", "Reviews")); D.appendChild(rv);
    var ta = h("textarea"); ta.rows = 3; ta.placeholder = "Write your review (gameplay, bugs, mobile, content...)";
    var sel = h("select"); [["", "Recommendation..."], ["approve", "👍 Approve"], ["changes", "✏️ Needs changes"], ["reject", "👎 Reject"]].forEach(function (o) { var p = h("option", "", o[1]); p.value = o[0]; sel.appendChild(p); });
    var sb = h("button", "sv", "SUBMIT MY REVIEW"), se = h("div", "err"), base = { t: "", r: "" };
    function syncSb() { sb.disabled = !(ta.value !== base.t || sel.value !== base.r); }
    ta.addEventListener("input", syncSb); sel.addEventListener("change", syncSb); sb.disabled = true;
    function loadRv() {
      api("game?owner=" + x.owner + "&id=" + x.id).then(function (r) {
        rv.innerHTML = ""; (r.data.reviews || []).forEach(function (v) {
          var d = h("div", "rv"); d.appendChild(h("b", "", v.by + " — " + ({ approve: "👍 Approve", changes: "✏️ Needs changes", reject: "👎 Reject" }[v.rec] || ""))); d.appendChild(h("div", "", v.text)); rv.appendChild(d);
          if (v.by === email && !ta.value) { ta.value = v.text; sel.value = v.rec; base = { t: v.text, r: v.rec }; }
        });
        if (!(r.data.reviews || []).length) rv.appendChild(h("p", "m", "No reviews yet."));
      });
    }
    sb.onclick = function () { se.textContent = ""; api("review", { owner: x.owner, id: x.id, text: ta.value, rec: sel.value }).then(function (r) { if (!r.ok) se.textContent = r.data.error; else { se.textContent = "Saved ✓"; base = { t: ta.value, r: sel.value }; syncSb(); loadRv(); } }); };
    D.appendChild(ta); var rr = h("div", "row"); rr.appendChild(sel); rr.appendChild(sb); D.appendChild(rr); D.appendChild(se); loadRv();

    if (role === "leader") {
      D.appendChild(h("h3", "", "Leader decision")); var nt = h("input"); nt.type = "text"; nt.placeholder = "Note for the developer (shown on their dashboard)"; nt.maxLength = 500; D.appendChild(nt);
      var dr = h("div", "row"), de = h("div", "err");
      liveBtns(x).forEach(function (k) {
        var b = h("button", k[1], k[2]); b.onclick = function () { api("decide", { owner: x.owner, id: x.id, decision: k[0], note: nt.value }).then(function (r) { if (!r.ok) de.textContent = r.data.error; else { D.hidden = true; load(); } }); }; dr.appendChild(b);
      });
      if (x.pending) { [["approve", "ok", "✔ APPROVE UPDATE"], ["reject", "no", "✖ REJECT UPDATE"]].forEach(function (k) { var ub = h("button", k[1], k[2]); ub.onclick = function () { api("update", { owner: x.owner, id: x.id, decision: k[0], note: nt.value }).then(function (r) { if (!r.ok) de.textContent = r.data.error; else { D.hidden = true; load(); } }); }; dr.appendChild(ub); }); }
      if (x.status === "live") { var pp = h("button", "g", x.popular ? "✩ Remove from popular" : "⭐ Mark as popular"); pp.onclick = function () { api("popular", { owner: x.owner, id: x.id, popular: !x.popular }).then(function (r) { if (!r.ok) de.textContent = r.data.error; else { D.hidden = true; load(); } }); }; dr.appendChild(pp); }
      var rmb = h("button", "no", "🗑 Remove game from site");
      rmb.onclick = function () { if (!confirm("Remove \"" + x.title + "\" from UNTILS for good? The game and all its files will be deleted. This cannot be undone.")) return; api("remove", { owner: x.owner, id: x.id }).then(function (r) { if (!r.ok) de.textContent = r.data.error || "Could not remove."; else { D.hidden = true; load(); } }); };
      dr.appendChild(rmb);
      D.appendChild(dr); D.appendChild(de);
      D.appendChild(h("h3", "", "Message to developer"));
      (x.msgs || []).forEach(function (m) { D.appendChild(h("div", "m", "🔔 " + new Date(m.at).toLocaleDateString("en-IN") + ": " + m.text)); });
      var mi = h("input"); mi.type = "text"; mi.maxLength = 500; mi.placeholder = "Write a message (shown to the developer on their dashboard)"; D.appendChild(mi);
      var mr = h("div", "row"), mb = h("button", "", "SEND MESSAGE"), me = h("div", "err");
      mb.onclick = function () { api("message", { owner: x.owner, id: x.id, text: mi.value }).then(function (r) { if (!r.ok) me.textContent = r.data.error; else { D.hidden = true; load(); } }); };
      mr.appendChild(mb); D.appendChild(mr); D.appendChild(me);
    }
  }
  A.hasSession() ? init() : view("login");
})();
