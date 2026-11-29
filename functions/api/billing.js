import { J, me } from "../_lib.js";
import { SHARE, cleanBilling, seal, unseal, publicForm, metaOf } from "../_billing.js";
/* Developer billing API. GET = my payout details (numbers masked), POST = save them. */
export async function onRequest({ request, env }) {
  if (!env.GAMES) return J({ error: "KV GAMES missing" }, 500);
  const u = await me(request, env);
  if (!u) return J({ error: "Sign in again." }, 401);
  const k = "bill:" + u.id, rec = await env.GAMES.get(k, "json");
  if (request.method === "GET") {
    const d = rec ? await unseal(env, rec.data) : null;
    return J({ share: SHARE, encrypted: !!env.BILLING_KEY, email: u.email, studio: u.studio || "", exists: !!rec, locked: !!(rec && !d), status: rec ? rec.status : "", note: rec ? rec.note || "" : "", updatedAt: rec ? rec.updatedAt : 0, form: publicForm(d), payments: rec ? rec.payments || [] : [] });
  }
  if (request.method !== "POST") return J({ error: "Not allowed." }, 405);
  let b = {}; try { b = await request.json(); } catch (e) {}
  const old = rec ? await unseal(env, rec.data) : null;
  if (rec && !old) return J({ error: "Your saved details cannot be opened right now. Please contact us." }, 500);
  const r = cleanBilling(b, old);
  if (r.error) return J({ error: r.error }, 400);
  const now = Date.now(), next = { v: 1, uid: u.id, email: u.email, studio: u.studio || "", status: "submitted", note: "", createdAt: rec ? rec.createdAt : now, updatedAt: now, payments: rec ? rec.payments || [] : [], meta: metaOf(r.data), data: await seal(env, r.data) };
  await env.GAMES.put(k, JSON.stringify(next));
  return J({ ok: true, status: next.status, updatedAt: now, form: publicForm(r.data) });
}
