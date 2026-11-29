/* UNTILS developer billing page: payout details, 70/30 revenue share, payments list. */
(function () {
  "use strict";
  var A = window.UntilsAuth;
  var $ = function (id) { return document.getElementById(id); };
  var COUNTRIES = { IN: "India", US: "United States", GB: "United Kingdom", CA: "Canada", AU: "Australia", AE: "United Arab Emirates", SG: "Singapore", NP: "Nepal", BD: "Bangladesh", LK: "Sri Lanka", PK: "Pakistan", ID: "Indonesia", MY: "Malaysia", PH: "Philippines", TH: "Thailand", VN: "Vietnam", JP: "Japan", KR: "South Korea", CN: "China", HK: "Hong Kong", DE: "Germany", FR: "France", ES: "Spain", IT: "Italy", NL: "Netherlands", PT: "Portugal", PL: "Poland", SE: "Sweden", NO: "Norway", DK: "Denmark", FI: "Finland", IE: "Ireland", CH: "Switzerland", AT: "Austria", BE: "Belgium", TR: "Turkey", RU: "Russia", UA: "Ukraine", BR: "Brazil", MX: "Mexico", AR: "Argentina", CO: "Colombia", CL: "Chile", ZA: "South Africa", NG: "Nigeria", EG: "Egypt", KE: "Kenya", SA: "Saudi Arabia", NZ: "New Zealand", OT: "Other country" };
  var SYM = { INR: "\u20B9", USD: "$", EUR: "\u20AC", GBP: "\u00A3" };
  var saved = null;   /* what the server has (secret numbers are masked) */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function toLogin() { location.replace("/developers/#signin"); }
  function val(id) { return ($(id).value || "").trim(); }
  function meth() { var r = document.querySelector('input[name="bMeth"]:checked'); return r ? r.value : ""; }
  function setMeth(m) { var r = document.querySelector('input[name="bMeth"][value="' + m + '"]'); if (r) r.checked = true; }

  /* ---- country options ---- */
  var cs = $("bCountry"); cs.innerHTML = Object.keys(COUNTRIES).map(function (k) { return '<option value="' + k + '">' + esc(COUNTRIES[k]) + "</option>"; }).join(""); cs.value = "IN";
  /* the date of birth field never offers a date that makes the person younger than 18 */
  (function () { var d = new Date(); d.setFullYear(d.getFullYear() - 18); $("bDob").max = d.toISOString().slice(0, 10); $("bDob").min = "1910-01-01"; })();

  function age(dob) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob || ""); if (!m) return -1;
    var n = new Date(), a = n.getFullYear() - (+m[1]);
    if (n.getMonth() + 1 < +m[2] || (n.getMonth() + 1 === +m[2] && n.getDate() < +m[3])) a--; return a;
  }

  /* ---- show or hide the parts that depend on the choices ---- */
  function sync() {
    var c = cs.value, m = meth(), india = c === "IN";
    $("bBizW").hidden = $("bType").value !== "business";
    $("bStateL").textContent = india ? "State" : "State or region (if any)";
    $("bPostL").textContent = india ? "PIN code" : "Postal code";
    $("bTaxL").textContent = india ? "PAN number" : "Tax ID (optional)";
    $("bTax").placeholder = india ? "ABCDE1234F" : "Your tax or VAT number";
    $("bTaxH").textContent = india ? "Needed to pay you in India. It is stored privately." : "Only if your country asks for one. It is stored privately.";
    var bank = m === "bank_in" || m === "bank_intl";
    $("bBank").hidden = !bank; $("bUpiW").hidden = m !== "upi";
    $("bIfscW").hidden = m !== "bank_in"; $("bSwiftW").hidden = m !== "bank_intl"; $("bIbanW").hidden = m !== "bank_intl";
    $("bAccL").textContent = m === "bank_intl" ? "Account number or IBAN account" : "Account number";
    $("bAcc").inputMode = m === "bank_intl" ? "text" : "numeric"; $("bAcc2").inputMode = $("bAcc").inputMode;
    var sv = saved && saved.form;
    $("bAcc").placeholder = (sv && sv.accountNumberMask) ? "Saved: " + sv.accountNumberMask : "";
    $("bAccH").textContent = (sv && sv.accountNumberMask) ? "Leave it empty to keep the saved number. Type a new one to change it." : "";
    $("bAcc2").closest("label").hidden = !!(sv && sv.accountNumberMask && !val("bAcc"));
    $("bTax").placeholder = (sv && sv.taxIdMask) ? "Saved: " + sv.taxIdMask : $("bTax").placeholder;
    $("bUpi").placeholder = (sv && sv.upiMask) ? "Saved: " + sv.upiMask : "name@oksbi";
    $("bUpiH").textContent = (sv && sv.upiMask) ? "Leave it empty to keep the saved UPI ID." : "";
  }
  cs.addEventListener("change", function () {
    if (cs.value !== "IN" && meth() !== "bank_intl") setMeth("bank_intl");
    if (cs.value === "IN" && meth() === "bank_intl" && !saved) setMeth("bank_in");
    sync();
  });
  $("bType").addEventListener("change", sync); $("bAcc").addEventListener("input", sync);
  [].forEach.call(document.querySelectorAll('input[name="bMeth"]'), function (r) { r.addEventListener("change", sync); });
  ["bIfsc", "bSwift", "bIban", "bTax"].forEach(function (id) { $(id).addEventListener("input", function () { var p = this.selectionStart; this.value = this.value.toUpperCase().replace(/\s+/g, ""); try { this.setSelectionRange(p, p); } catch (e) {} }); });

  /* ---- fill the form from what is saved ---- */
  function fill(f) {
    if (!f) return;
    $("bName").value = f.legalName || ""; $("bDob").value = f.dob || ""; $("bType").value = f.type || "individual"; $("bBiz").value = f.businessName || "";
    cs.value = COUNTRIES[f.country] ? f.country : "IN"; $("bPhone").value = f.phone || "";
    $("bA1").value = f.addr1 || ""; $("bA2").value = f.addr2 || ""; $("bCity").value = f.city || ""; $("bState").value = f.state || ""; $("bPost").value = f.postal || "";
    setMeth(f.method || "bank_in"); $("bBen").value = f.beneficiary || ""; $("bBankN").value = f.bankName || ""; $("bBranch").value = f.branch || ""; $("bAccT").value = f.accountType || "savings";
    $("bIfsc").value = f.ifsc || ""; $("bSwift").value = f.swift || ""; $("bIban").value = f.iban || "";
  }

  function status(s, note, at) {
    var box = $("bSt"), sec = $("bStSec"); if (!s) { sec.hidden = true; return; }
    var T = { submitted: ["Under review", "We got your details. We check them before the first payment.", "bl-s1"], verified: ["Verified", "Your details are verified. You are ready to receive payments.", "bl-s2"], changes: ["Needs changes", "Please fix your details and save again.", "bl-s3"] }[s] || ["Saved", "", "bl-s1"];
    var d = at ? new Date(at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
    box.className = "bl-st " + T[2];
    box.innerHTML = '<span class="bl-pill">' + esc(T[0]) + "</span><div><b>" + esc(T[1]) + "</b>" + (note ? '<p class="bl-note">Message from UNTILS: ' + esc(note) + "</p>" : "") + (d ? "<small>Last saved " + esc(d) + "</small>" : "") + "</div>";
    sec.hidden = false;
  }
  function pays(list) {
    var sec = $("bPaySec"); if (!list || !list.length) { sec.hidden = true; return; }
    $("bPays").innerHTML = list.slice().reverse().map(function (p) {
      var d = new Date(p.at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
      return '<div class="bl-pay"><b>' + esc((SYM[p.currency] || "") + Number(p.amount).toLocaleString("en-IN", { maximumFractionDigits: 2 })) + " " + esc(p.currency) + "</b><span>" + esc(d) + "</span>" + (p.ref ? "<small>Reference: " + esc(p.ref) + "</small>" : "") + (p.note ? "<small>" + esc(p.note) + "</small>" : "") + "</div>";
    }).join(""); sec.hidden = false;
  }
  function apply(d) {
    saved = d;
    $("bPriv").textContent = d.encrypted ? "Your bank details are stored encrypted and are used only to pay you and to follow the tax law. They are never shown to players." : "Your details are used only to pay you and to follow the tax law. They are never shown to players.";
    if (d.exists && d.form) { fill(d.form); $("bAcc").value = ""; $("bAcc2").value = ""; $("bTax").value = ""; $("bUpi").value = ""; }
    else { setMeth("bank_in"); }
    status(d.exists ? d.status : "", d.note, d.updatedAt); pays(d.payments);
    if (d.locked) { $("bErr").textContent = "Your saved details cannot be opened right now. Please contact us."; }
    sync();
  }

  function api(method, body) {
    return A.getSession().then(function (s) {
      if (!s) { toLogin(); return null; }
      return fetch("/api/billing", { method: method, headers: { "Authorization": "Bearer " + s.access_token, "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined })
        .then(function (r) { if (r.status === 401) { toLogin(); return null; } return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, data: d }; }); });
    });
  }

  /* ---- save ---- */
  $("bForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var err = $("bErr"), btn = $("bGo"), m = meth(); err.textContent = ""; err.classList.remove("ok");
    function stop(msg, id) { err.textContent = msg; if (id && $(id)) { try { $(id).focus(); } catch (x) {} } }
    if (val("bName").length < 3) return stop("Please type your full legal name, exactly as on your ID.", "bName");
    if (!val("bDob")) return stop("Please enter your date of birth.", "bDob");
    if (age(val("bDob")) < 18) return stop("You must be 18 or older to receive payments from UNTILS. Minors cannot add payout details.", "bDob");
    if ($("bType").value === "business" && val("bBiz").length < 2) return stop("Please enter your business name.", "bBiz");
    if (val("bPhone").replace(/\D/g, "").length < 8) return stop("Please enter a valid phone number with country code.", "bPhone");
    if (val("bA1").length < 5) return stop("Please enter your address.", "bA1");
    if (val("bCity").length < 2) return stop("Please enter your city.", "bCity");
    if (cs.value === "IN" && val("bState").length < 2) return stop("Please enter your state.", "bState");
    if (!val("bPost")) return stop("Please enter your postal code.", "bPost");
    if (cs.value === "IN" && !/^[A-Za-z]{5}\d{4}[A-Za-z]$/.test(val("bTax")) && !(saved && saved.form && saved.form.taxIdMask && !val("bTax"))) return stop("Please enter a valid PAN, for example ABCDE1234F.", "bTax");
    if (!m) return stop("Please choose how you want to be paid.");
    if (val("bBen").length < 3) return stop("Please type the beneficiary name, exactly as on the bank account or UPI.", "bBen");
    var hasAcc = !!(saved && saved.form && saved.form.accountNumberMask);
    if (m !== "upi") {
      if (val("bBankN").length < 2) return stop("Please enter your bank name.", "bBankN");
      if (!val("bAcc") && !hasAcc) return stop("Please enter your account number.", "bAcc");
      if (val("bAcc") && val("bAcc") !== val("bAcc2")) return stop("The two account numbers do not match.", "bAcc2");
    }
    if (!$("bDecAge").checked) return stop("Please confirm that you are 18 years or older.", "bDecAge");
    if (!$("bDecTrue").checked) return stop("Please confirm that the details are true and the account is yours.", "bDecTrue");
    if (!$("bDecTerms").checked) return stop("Please accept the revenue share and payout terms.", "bDecTerms");
    var body = { legalName: val("bName"), dob: val("bDob"), country: cs.value, addr1: val("bA1"), addr2: val("bA2"), city: val("bCity"), state: val("bState"), postal: val("bPost"), phone: val("bPhone"), type: $("bType").value, businessName: val("bBiz"), taxId: val("bTax"), method: m, beneficiary: val("bBen"), bankName: val("bBankN"), branch: val("bBranch"), accountType: $("bAccT").value, accountNumber: val("bAcc"), accountNumberConfirm: val("bAcc2"), ifsc: val("bIfsc"), swift: val("bSwift"), iban: val("bIban"), upi: val("bUpi"), declare: { age: $("bDecAge").checked, "true": $("bDecTrue").checked, terms: $("bDecTerms").checked } };
    btn.disabled = true; btn.textContent = "SAVING...";
    api("POST", body).then(function (r) {
      if (!r) return;
      if (!r.ok) { err.textContent = r.data.error || "Could not save. Please try again."; return; }
      return api("GET").then(function (g) { if (g && g.ok) apply(g.data); err.classList.add("ok"); err.textContent = "Saved. We will check your details."; $("bDecAge").checked = $("bDecTrue").checked = $("bDecTerms").checked = false; try { $("bStSec").scrollIntoView({ behavior: "smooth", block: "center" }); } catch (x) {} });
    }).catch(function () { err.textContent = "No internet connection."; }).then(function () { btn.disabled = false; btn.textContent = "SAVE BILLING DETAILS"; });
  });

  $("dvOut").addEventListener("click", function () { this.disabled = true; A.logout().then(function () { location.href = "/developers/"; }); });

  function boot() {
    UL.spin($("bLoad"));
    A.getSession().then(function (s) {
      if (!s) return toLogin();
      return api("GET").then(function (r) {
        if (!r) return;
        if (!r.ok) { UL.fail($("bLoad"), boot); return; }
        apply(r.data); $("bl").hidden = false; UL.clear($("bLoad"));
      });
    }).catch(function () { UL.fail($("bLoad"), boot); });
  }
  sync(); boot();
})();
