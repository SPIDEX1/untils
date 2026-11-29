/* UNTILS developer billing (payout details). Not a route.
   Revenue share: the game keeps earning for the developer 70%, UNTILS keeps 30%.
   Bank details are stored in KV "bill:<userId>". If the secret BILLING_KEY is set, they are encrypted (AES-GCM) before they are stored. */
export const SHARE = { dev: 70, untils: 30 };
export const COUNTRIES = { IN: "India", US: "United States", GB: "United Kingdom", CA: "Canada", AU: "Australia", AE: "United Arab Emirates", SG: "Singapore", NP: "Nepal", BD: "Bangladesh", LK: "Sri Lanka", PK: "Pakistan", ID: "Indonesia", MY: "Malaysia", PH: "Philippines", TH: "Thailand", VN: "Vietnam", JP: "Japan", KR: "South Korea", CN: "China", HK: "Hong Kong", DE: "Germany", FR: "France", ES: "Spain", IT: "Italy", NL: "Netherlands", PT: "Portugal", PL: "Poland", SE: "Sweden", NO: "Norway", DK: "Denmark", FI: "Finland", IE: "Ireland", CH: "Switzerland", AT: "Austria", BE: "Belgium", TR: "Turkey", RU: "Russia", UA: "Ukraine", BR: "Brazil", MX: "Mexico", AR: "Argentina", CO: "Colombia", CL: "Chile", ZA: "South Africa", NG: "Nigeria", EG: "Egypt", KE: "Kenya", SA: "Saudi Arabia", NZ: "New Zealand", OT: "Other country" };
export const METHODS = { bank_in: "Bank account (India)", bank_intl: "Bank account (outside India)", upi: "UPI (India)" };
export const STATUS = ["submitted", "verified", "changes"];

const nl = t => Array.from(String(t == null ? "" : t).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim());
const line = (t, n) => nl(t).slice(0, n).join("");
const up = (t, n) => line(t, n).toUpperCase().replace(/\s+/g, "");
const digits = (t, n) => String(t == null ? "" : t).replace(/[^\d]/g, "").slice(0, n);
export const maskTail = (v, keep) => { v = String(v || ""); return v ? "\u2022".repeat(Math.max(v.length - keep, 2)) + v.slice(-keep) : ""; };

export function ageOf(dob, now) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dob || "")); if (!m) return -1;
  const y = +m[1], mo = +m[2], d = +m[3], dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return -1;
  const n = now ? new Date(now) : new Date(); let a = n.getUTCFullYear() - y;
  if (n.getUTCMonth() + 1 < mo || (n.getUTCMonth() + 1 === mo && n.getUTCDate() < d)) a--;
  return a;
}

/* Checks what the developer typed. "old" is what is already saved (blank sensitive fields keep the old value). */
export function cleanBilling(i, old, now) {
  i = i || {}; old = old || {};
  const o = {}, bad = m => ({ error: m });
  o.legalName = line(i.legalName, 80);
  if (o.legalName.length < 3 || !/^[\p{L}][\p{L}\s.'\-]*$/u.test(o.legalName)) return bad("Please type your full legal name, exactly as on your ID (letters only).");
  o.dob = String(i.dob || "").trim();
  const age = ageOf(o.dob, now);
  if (age < 0 || age > 110) return bad("Please enter your date of birth.");
  if (age < 18) return bad("You must be 18 or older to receive payments from UNTILS. Minors cannot add payout details.");
  o.country = String(i.country || "").toUpperCase(); if (!COUNTRIES[o.country]) return bad("Please choose your country.");
  o.addr1 = line(i.addr1, 120); if (o.addr1.length < 5) return bad("Please enter your address (house number and street).");
  o.addr2 = line(i.addr2, 120);
  o.city = line(i.city, 60); if (o.city.length < 2) return bad("Please enter your city.");
  o.state = line(i.state, 60); if (o.country === "IN" && o.state.length < 2) return bad("Please enter your state.");
  o.postal = line(i.postal, 12).toUpperCase(); if (!/^[A-Z0-9][A-Z0-9 \-]{2,10}$/.test(o.postal)) return bad("Please enter a valid postal code.");
  if (o.country === "IN" && !/^\d{6}$/.test(o.postal)) return bad("An Indian PIN code has 6 digits.");
  o.phone = String(i.phone || "").replace(/[^\d+]/g, "").slice(0, 16); const pd = o.phone.replace(/\D/g, "");
  if (pd.length < 8 || pd.length > 15) return bad("Please enter a valid phone number with country code, for example +91 98xxxxxxxx.");
  o.type = i.type === "business" ? "business" : "individual";
  o.businessName = o.type === "business" ? line(i.businessName, 100) : ""; if (o.type === "business" && o.businessName.length < 2) return bad("Please enter your business name.");
  /* tax id: PAN for India (needed for payouts), optional tax id for the rest */
  let tax = up(i.taxId, 30) || String(old.taxId || "");
  if (o.country === "IN") { if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(tax)) return bad("Please enter a valid PAN, for example ABCDE1234F. It is needed to pay you in India."); }
  else if (tax && !/^[A-Z0-9\-\/.]{3,30}$/.test(tax)) return bad("The tax ID is not valid.");
  o.taxId = tax;
  o.method = METHODS[i.method] ? i.method : "";
  if (!o.method) return bad("Choose how you want to be paid.");
  if (o.method === "bank_in" && o.country !== "IN") return bad("Bank account (India) needs India as the country. Choose Bank account (outside India) instead.");
  if (o.method === "upi" && o.country !== "IN") return bad("UPI works only with India as the country.");
  o.beneficiary = line(i.beneficiary, 80);
  if (o.beneficiary.length < 3 || !/^[\p{L}][\p{L}\s.'&\-]*$/u.test(o.beneficiary)) return bad("Please type the beneficiary name, exactly as it is on the bank account or UPI.");
  if (o.method === "upi") {
    const u = line(i.upi, 60).toLowerCase().replace(/\s+/g, "") || String(old.upi || "");
    if (!/^[a-z0-9._\-]{2,}@[a-z][a-z0-9.\-]{1,}$/.test(u)) return bad("Please enter a valid UPI ID, for example name@oksbi.");
    o.upi = u; o.bankName = ""; o.branch = ""; o.accountType = ""; o.accountNumber = ""; o.ifsc = ""; o.swift = ""; o.iban = "";
  } else {
    o.bankName = line(i.bankName, 80); if (o.bankName.length < 2) return bad("Please enter your bank name.");
    o.branch = line(i.branch, 80);
    o.accountType = i.accountType === "current" ? "current" : "savings";
    let acc = up(i.accountNumber, 34) || String(old.accountNumber || "");
    const same = (i.accountNumberConfirm == null) ? true : up(i.accountNumberConfirm, 34) === up(i.accountNumber, 34);
    if (up(i.accountNumber, 34) && !same) return bad("The two account numbers do not match.");
    if (o.method === "bank_in") {
      if (!/^\d{9,18}$/.test(acc)) return bad("An Indian bank account number has 9 to 18 digits.");
      o.ifsc = up(i.ifsc, 11); if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(o.ifsc)) return bad("Please enter a valid IFSC code, for example SBIN0001234.");
      o.swift = ""; o.iban = "";
    } else {
      if (!/^[A-Z0-9]{4,34}$/.test(acc)) return bad("Please enter a valid account number.");
      o.swift = up(i.swift, 11); if (!/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(o.swift)) return bad("Please enter a valid SWIFT / BIC code (8 or 11 characters).");
      o.iban = up(i.iban, 34); if (o.iban && !/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(o.iban)) return bad("The IBAN is not valid. Leave it empty if your country has no IBAN.");
      o.ifsc = "";
    }
    o.accountNumber = acc; o.upi = "";
  }
  const dc = i.declare || {};
  if (dc.age !== true) return bad("Please confirm that you are 18 years or older.");
  if (dc.true !== true) return bad("Please confirm that the details are true and the account is yours.");
  if (dc.terms !== true) return bad("Please accept the revenue share and payout terms.");
  o.declaredAt = now ? +new Date(now) : Date.now();
  return { data: o };
}

/* ---- encryption (optional) ---- */
const b64 = u8 => btoa(String.fromCharCode(...u8)), unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function key(env) { const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("untils-billing~" + env.BILLING_KEY)); return crypto.subtle.importKey("raw", h, "AES-GCM", false, ["encrypt", "decrypt"]); }
export async function seal(env, obj) {
  if (!env.BILLING_KEY) return { enc: 0, d: obj };
  const iv = crypto.getRandomValues(new Uint8Array(12)), ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await key(env), new TextEncoder().encode(JSON.stringify(obj)));
  return { enc: 1, iv: b64(iv), ct: b64(new Uint8Array(ct)) };
}
export async function unseal(env, s) {
  if (!s) return null;
  if (!s.enc) return s.d || null;
  if (!env.BILLING_KEY) return null;
  try { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(s.iv) }, await key(env), unb64(s.ct)))); } catch (e) { return null; }
}

/* what the developer sees back (sensitive numbers are masked) */
export function publicForm(d) {
  if (!d) return null;
  const f = Object.assign({}, d);
  f.accountNumberMask = maskTail(d.accountNumber, 4); f.taxIdMask = maskTail(d.taxId, 4); f.upiMask = d.upi ? d.upi.replace(/^(.{2}).*(@.*)$/, "$1\u2022\u2022\u2022$2") : "";
  delete f.accountNumber; delete f.taxId; delete f.upi; return f;
}
export function metaOf(d) { return { legalName: d.legalName, country: d.country, method: d.method, bankName: d.bankName || "", tail: d.method === "upi" ? "" : String(d.accountNumber || "").slice(-4) }; }
export function cleanPayment(p) {
  p = p || {}; const amount = Math.round(Number(p.amount) * 100) / 100;
  if (!isFinite(amount) || amount <= 0 || amount > 100000000) return { error: "Enter the amount that you sent." };
  const cur = ["INR", "USD", "EUR", "GBP"].includes(p.currency) ? p.currency : "INR";
  return { pay: { id: Math.random().toString(36).slice(2, 10), amount, currency: cur, ref: line(p.ref, 60), note: line(p.note, 120), at: Date.now() } };
}
