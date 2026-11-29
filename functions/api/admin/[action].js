import { notify } from "../../_mail.js";
import { loadCats, saveCats, cleanCatName, decodeImg } from "../../_cats.js";
import { purgeGame } from "../games.js";
import { loadAbout, cleanAbout } from "../../_about.js";
import { STATUS, METHODS, COUNTRIES, unseal, cleanPayment } from "../../_billing.js";
import { WDEF, cleanWinter, forgetWinter, winterActive } from "../../_winter.js";
import { J, me, sign, withStudio, getLock, unlocked, unlockTok, checkCode, hashCode, rnd, SUPA } from "../../_lib.js";
const ID = /^[a-z0-9-]{8,40}$/, UID = /^[0-9a-f-]{36}$/, EM = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export async function onRequest({ request, env, params, waitUntil }) {
  if (!env.GAMES) return J({ error: "KV GAMES missing" }, 500);
  const u = await me(request, env);
  if (!u) return J({ error: "Sign in again." }, 401);
  const a = params.action, q = new URL(request.url).searchParams;
  if (a === "me") return J({ email: u.email, role: u.role });
  if (!u.role) return J({ error: "No access." }, 403);
  const lead = u.role === "leader";
  const b = request.method === "POST" ? await request.json().catch(() => ({})) : {};
  const o = String(q.get("owner") || b.owner || ""), i = String(q.get("id") || b.id || "");
  const gk = "game:" + o + ":" + i;
  const idok = UID.test(o) && ID.test(i);

  /* ---- admin code (lock) ---- */
  if (a === "lock") return J({ set: !!(await getLock(env)), open: await unlocked(request, env, u) });
  if (a === "unlock" || a === "setcode") {
    if (request.method !== "POST") return J({ error: "Bad request." }, 405);
    if (!env.PLAY_SECRET) return J({ error: "PLAY_SECRET is not set on the server." }, 500);
    const l = await getLock(env), code = String(b.code || "");
    if (a === "unlock") {
      if (!l) return J({ ok: true, token: "" });
      const c = await checkCode(env, u.email, code, l);
      return c.ok ? J({ ok: true, token: await unlockTok(env, u.email, l) }) : J({ error: c.error }, c.status);
    }
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    if (l) { const c = await checkCode(env, u.email, String(b.current || ""), l); if (!c.ok) return J({ error: c.status === 429 ? c.error : "Current code is wrong." }, c.status); }
    if (code.length < 4 || code.length > 64) return J({ error: "The code must be 4 to 64 characters." }, 400);
    if (code !== String(b.confirm || "")) return J({ error: "The two codes do not match." }, 400);
    const salt = rnd(16), nl = { salt, hash: await hashCode(code, salt), v: rnd(8), at: Date.now(), by: u.email };
    await env.GAMES.put("admin:lock", JSON.stringify(nl));
    return J({ ok: true, token: await unlockTok(env, u.email, nl) });
  }
  if (!(await unlocked(request, env, u))) return J({ error: "Enter the admin code.", locked: true }, 423);

  if (a === "games") {
    const out = []; let c;
    do { const l = await env.GAMES.list({ prefix: "game:", cursor: c });
      out.push(...await Promise.all(l.keys.map(k => env.GAMES.get(k.name, "json"))));
      c = l.list_complete ? null : l.cursor; } while (c);
    return J({ games: await withStudio(env, out.filter(g => g && g.status !== "draft").sort((x, y) => y.createdAt - x.createdAt)) });
  }
  if (a === "game") {
    if (!idok) return J({ error: "Bad id." }, 400);
    const g = await env.GAMES.get(gk, "json"); if (!g) return J({ error: "Not found." }, 404);
    const l = await env.GAMES.list({ prefix: "review:" + o + ":" + i + ":" });
    const reviews = (await Promise.all(l.keys.map(k => env.GAMES.get(k.name, "json")))).filter(Boolean);
    await withStudio(env, [g]);
    return J({ game: g, reviews });
  }
  if (a === "play") {
    const pg = idok ? await env.GAMES.get(gk, "json") : null;
    if (!pg) return J({ error: "Not found." }, 404);
    const nv = q.get("v") === "new" && pg.pending;
    if (!env.PLAY_SECRET || !env.SUPABASE_SERVICE_KEY) return J({ error: "PLAY_SECRET / SUPABASE_SERVICE_KEY not set." }, 500);
    const exp = Math.floor(Date.now() / 1000) + 7200, s = [o, i, exp].concat(nv ? ["n"] : []).join("~");
    return J({ url: "/play/" + s + "~" + await sign(env, s) + "/index.html" });
  }
  if (a === "review" && request.method === "POST") {
    const text = String(b.text || "").trim(), rec = String(b.rec || "");
    if (!idok || !(await env.GAMES.get(gk))) return J({ error: "Not found." }, 404);
    if (text.length < 3 || text.length > 1500) return J({ error: "Review must be 3 to 1500 characters." }, 400);
    if (["approve", "changes", "reject"].indexOf(rec) < 0) return J({ error: "Choose a recommendation." }, 400);
    await env.GAMES.put("review:" + o + ":" + i + ":" + u.email, JSON.stringify({ by: u.email, text, rec, at: Date.now() }));
    return J({ ok: true });
  }
  if (a === "decide" && request.method === "POST") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    const d = String(b.decision || "");
    if (["approved", "rejected", "pending", "live"].indexOf(d) < 0 || !idok) return J({ error: "Bad request." }, 400);
    const g = await env.GAMES.get(gk, "json"); if (!g) return J({ error: "Not found." }, 404);
    if (d === "live" && g.status !== "approved" && g.status !== "live") return J({ error: "Approve the game first." }, 400);
    const prev = g.status, prevNote = g.note;
    g.status = d; g.note = String(b.note || "").slice(0, 500); g.decidedAt = Date.now(); if (d === "live" && !g.launchedAt) g.launchedAt = Date.now();
    await env.GAMES.put(gk, JSON.stringify(g));
    if (d === "rejected" && (prev !== "rejected" || prevNote !== g.note)) await notify(env, waitUntil, "rejected", g, { reason: g.note });   /* email: sorry + the leader's reason */
    if (d === "live" && prev !== "live") await notify(env, waitUntil, "live", g);                                                          /* email: hurray */
    return J({ ok: true });
  }
  if (a === "update" && request.method === "POST") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    if (!idok) return J({ error: "Bad request." }, 400);
    const g = await env.GAMES.get(gk, "json"); if (!g || !g.pending) return J({ error: "No update waiting." }, 404);
    if (b.decision === "approve") { g.path = g.pending.path; g.version = (g.version || 1) + 1; g.updateNote = ""; g.versionAt = Date.now(); }
    else if (b.decision === "reject") g.updateNote = String(b.note || "Update rejected").slice(0, 300);
    else return J({ error: "Bad request." }, 400);
    delete g.pending; g.updatedAt = Date.now();
    await env.GAMES.put(gk, JSON.stringify(g));
    await notify(env, waitUntil, b.decision === "approve" ? "update_live" : "update_rejected", g, { reason: g.updateNote });
    return J({ ok: true });
  }
  if (a === "message" && request.method === "POST") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    const text = String(b.text || "").trim();
    if (!idok || text.length < 2 || text.length > 500) return J({ error: "Message must be 2 to 500 characters." }, 400);
    const g = await env.GAMES.get(gk, "json"); if (!g) return J({ error: "Not found." }, 404);
    g.msgs = (g.msgs || []).concat([{ text, at: Date.now() }]).slice(-20);
    await env.GAMES.put(gk, JSON.stringify(g));
    await notify(env, waitUntil, "message", g, { text });   /* email: Message from UNTILS Team */
    return J({ ok: true });
  }
  /* ---- WINTER UPDATE: on / off and options (leader) ---- */
  if (a === "winter") { let w = null; try { w = await env.GAMES.get("cfg:winter", "json"); } catch (e) {} const cfg = cleanWinter(w || WDEF); return J({ winter: cfg, active: winterActive(cfg) }); }
  if (a === "winter_set" && request.method === "POST") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    const cfg = cleanWinter(b); await env.GAMES.put("cfg:winter", JSON.stringify(cfg)); forgetWinter();
    return J({ ok: true, winter: cfg, active: winterActive(cfg) });
  }
  /* ---- change a game's icon (leader): the new picture is shown on the home page, category pages and in previews ---- */
  if (a === "icon_set" && request.method === "POST") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    if (!idok) return J({ error: "Bad request." }, 400);
    if (!env.SUPABASE_SERVICE_KEY) return J({ error: "SUPABASE_SERVICE_KEY is not set." }, 500);
    const g = await env.GAMES.get(gk, "json"); if (!g) return J({ error: "Not found." }, 404);
    const im = decodeImg(b.img); if (!im) return J({ error: "Please choose a valid picture (PNG, JPG or WebP)." }, 400);
    const ext = im.type === "image/png" ? "png" : im.type === "image/jpeg" ? "jpg" : "webp", path = o + "/" + i + "-i" + Date.now() + "." + ext, key = env.SUPABASE_SERVICE_KEY;
    const up = await fetch(SUPA + "/storage/v1/object/game-icons/" + path, { method: "POST", headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": im.type }, body: im.bytes });
    if (!up.ok) return J({ error: "Could not save the picture. Please try again." }, 502);
    const old = g.icon; g.icon = path; g.updatedAt = Date.now();
    await env.GAMES.put(gk, JSON.stringify(g));
    if (old && old !== path && String(old).startsWith(o + "/") && !(g.pending && g.pending.icon === old)) { try { await fetch(SUPA + "/storage/v1/object/game-icons/" + old, { method: "DELETE", headers: { apikey: key, Authorization: "Bearer " + key } }); } catch (e) {} }
    return J({ ok: true, icon: path });
  }
  if (a === "remove" && request.method === "POST") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    if (!idok) return J({ error: "Bad request." }, 400);
    const g = await env.GAMES.get(gk, "json"); if (!g) return J({ error: "Not found." }, 404);
    const r = await purgeGame(env, o, i);
    return J({ ok: true, files: r.files, warn: r.warn });
  }
  if (a === "popular" && request.method === "POST") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    if (!idok) return J({ error: "Bad request." }, 400);
    const g = await env.GAMES.get(gk, "json"); if (!g) return J({ error: "Not found." }, 404);
    g.popular = !!b.popular; await env.GAMES.put(gk, JSON.stringify(g));
    return J({ ok: true });
  }
  /* ---- categories: name + picture only, "Games" is added when it is shown ---- */
  if (a === "cats") return J({ categories: await loadCats(env) });
  if (a === "cat_add" && request.method === "POST") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    const list = await loadCats(env), nm = cleanCatName(b.name);
    if (nm.error) return J({ error: nm.error }, 400);
    if (list.length >= 40) return J({ error: "You can have at most 40 categories." }, 400);
    if (list.some(c => c.slug === nm.slug || String(c.name).toLowerCase() === nm.name.toLowerCase())) return J({ error: "This category already exists." }, 400);
    const small = decodeImg(b.img), big = decodeImg(b.big);
    if (!small || !big) return J({ error: "Please choose a valid picture (PNG, JPG or WebP)." }, 400);
    const v = Date.now();
    await env.GAMES.put("catimg:" + nm.slug, small.bytes, { metadata: { type: small.type } });
    await env.GAMES.put("catimg:" + nm.slug + "-lg", big.bytes, { metadata: { type: big.type } });
    list.push({ name: nm.name, slug: nm.slug, img: "/cat-img/" + nm.slug + ".webp?v=" + v, big: "/cat-img/" + nm.slug + "-lg.webp?v=" + v });
    await saveCats(env, list);
    return J({ ok: true, categories: list });
  }
  if (a === "cat_del" && request.method === "POST") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    const slug = String(b.slug || ""), list = await loadCats(env), c = list.find(x => x.slug === slug);
    if (!c) return J({ error: "Category not found." }, 404);
    if (list.length <= 1) return J({ error: "Keep at least one category." }, 400);
    const rest = list.filter(x => x.slug !== slug);
    await saveCats(env, rest);
    if (/^\/cat-img\//.test(c.img || "")) { await env.GAMES.delete("catimg:" + slug); await env.GAMES.delete("catimg:" + slug + "-lg"); }
    return J({ ok: true, categories: rest });
  }
  /* ---- Developer payouts (leader): the payout details developers filled in, a status and a log of money sent ---- */
  if (a === "bills") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    const out = []; let c;
    do { const l = await env.GAMES.list({ prefix: "bill:", cursor: c });
      const rs = await Promise.all(l.keys.map(k => env.GAMES.get(k.name, "json")));
      rs.forEach(r => { if (!r) return; const tot = {}; (r.payments || []).forEach(p => { tot[p.currency] = Math.round(((tot[p.currency] || 0) + p.amount) * 100) / 100; });
        out.push({ uid: r.uid, studio: r.studio || "", email: r.email, status: r.status, updatedAt: r.updatedAt, meta: r.meta || {}, paid: tot, payCount: (r.payments || []).length }); });
      c = l.list_complete ? null : l.cursor; } while (c);
    out.sort((x, y) => (x.status === "submitted" ? 0 : 1) - (y.status === "submitted" ? 0 : 1) || y.updatedAt - x.updatedAt);
    return J({ bills: out, encrypted: !!env.BILLING_KEY });
  }
  if (a === "bill") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    const uid = q.get("uid") || ""; if (!UID.test(uid)) return J({ error: "Bad request." }, 400);
    const r = await env.GAMES.get("bill:" + uid, "json"); if (!r) return J({ error: "Not found." }, 404);
    const d = await unseal(env, r.data);
    if (!d) return J({ error: "These details are encrypted and cannot be opened. Check that the BILLING_KEY secret is set." }, 500);
    return J({ uid: r.uid, studio: r.studio || "", email: r.email, status: r.status, note: r.note || "", createdAt: r.createdAt, updatedAt: r.updatedAt, payments: r.payments || [], data: d, methods: METHODS, countries: COUNTRIES });
  }
  if ((a === "bill_set" || a === "bill_pay_add" || a === "bill_pay_del") && request.method === "POST") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    const uid = String(b.uid || ""); if (!UID.test(uid)) return J({ error: "Bad request." }, 400);
    const bk = "bill:" + uid, r = await env.GAMES.get(bk, "json"); if (!r) return J({ error: "Not found." }, 404);
    if (a === "bill_set") {
      if (STATUS.indexOf(b.status) < 0) return J({ error: "Choose a status." }, 400);
      r.status = b.status; r.note = String(b.note || "").replace(/[\u0000-\u001f<>]/g, " ").trim().slice(0, 300); r.reviewedAt = Date.now(); r.reviewedBy = u.email;
    } else if (a === "bill_pay_add") {
      const c = cleanPayment(b); if (c.error) return J({ error: c.error }, 400);
      r.payments = (r.payments || []).concat([c.pay]).slice(-500);
    } else r.payments = (r.payments || []).filter(p => p.id !== String(b.id || ""));
    await env.GAMES.put(bk, JSON.stringify(r));
    return J({ ok: true, status: r.status, note: r.note || "", payments: r.payments || [] });
  }
  /* ---- About page people (leader): name, role, email, Instagram and a long write-up ---- */
  if (a === "about") { if (!lead) return J({ error: "Only the leader can do this." }, 403); return J({ members: await loadAbout(env) }); }
  if (a === "about_save" && request.method === "POST") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    const r = cleanAbout(b.members); if (r.error) return J({ error: r.error }, 400);
    await env.GAMES.put("cfg:about", JSON.stringify(r.list));
    return J({ ok: true, members: r.list });
  }
  if (a === "staff") {
    if (!lead) return J({ error: "Only the leader can do this." }, 403);
    if (request.method === "POST") {
      const e = String(b.email || "").trim().toLowerCase();
      if (!EM.test(e)) return J({ error: "Invalid email." }, 400);
      if (b.remove) await env.GAMES.delete("staff:" + e); else await env.GAMES.put("staff:" + e, "1");
    }
    const l = await env.GAMES.list({ prefix: "staff:" });
    return J({ staff: l.keys.map(k => k.name.slice(6)) });
  }
  return J({ error: "Unknown action." }, 404);
}
