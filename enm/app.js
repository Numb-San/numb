import { backend as DB, MODE, DEMO } from "./data.js";
const $ = (s, r = document) => r.querySelector(s);
const root = $("#root");
/* ---------- i18n ---------- */
const L = {
ar: { cm: "تعليق", cmT: "التعليقات", cmNone: "ما في تعليقات", cmPh: "اكتب تعليق...", cmSend: "إرسال", edit: "تعديل", share: "مشاركة", shWa: "واتساب", shTg: "تيليجرام", shCp: "نسخ", copied: "اتنسخ", cohort: "هندسة ميكانيكية · دفعة 2026", email: "البريد الإلكتروني", pw: "كلمة السر", pw2: "تأكيد كلمة السر", login: "دخول", newq: "طالب جديد؟", regnow: "سجّل الآن", haveq: "عندك حساب؟", forgot: "نسيت كلمة السر", warn: "⚠️ التطبيق مخصص لطلاب الهندسة الميكانيكية دفعة 2026 فقط. التسجيل بيتحقق من قائمة الدفعة، وأي بيانات غير مطابقة بتترفض.",
 fname: "الاسم كما في القائمة", uni: "الرقم الجامعي", major: "التخصص", mech: "هندسة ميكانيكية", send: "إرسال طلب التسجيل", wait: "طلبك قيد المراجعة", waitT: "بعد ما القائد يوافق بتفتح لك كل الصفحات. تقدر تقفل التطبيق وترجع.", rej: "ما تمت الموافقة على الحساب", rejT: "اتواصل مع قائد الدفعة.", blk: "الحساب موقوف", logout: "تسجيل الخروج",
 home: "الرئيسية", lect: "المحاضرات", labs: "اللابات", exams: "الامتحانات", lib: "المكتبة", settings: "الإعدادات", profile: "البروفايل", leader: "لوحة القائد", lang: "اللغة", dark: "الوضع الداكن", del: "حذف الحساب", delq: "حذف الحساب نهائيًا؟ بيمسح بياناتك وما بترجع.", delpw: "اكتب كلمة السر للتأكيد", cancel: "إلغاء", save: "حفظ", del1: "حذف",
 nextL: "المحاضرة الجاية", today: "محاضرات اليوم", noToday: "ما في محاضرات اليوم", posts: "آخر الأخبار", noPosts: "ما في أخبار لسه", after: "بعد", d: "يوم", h: "س", m: "د", room: "القاعة / المكان", doctor: "الدكتور", subject: "المادة", note: "ملاحظة", start: "من", end: "إلى", day: "اليوم", kind: "النوع", date: "التاريخ والوقت", title: "العنوان", exam: "امتحان", assign: "تسليم", noItems: "ما في بيانات", newPost: "خبر جديد", text: "النص", photos: "صور (حتى 3)", pdf: "ملف PDF صغير", vlink: "رابط فيديو (يوتيوب / درايف)", loc: "الموقع", locBtn: "📍 موقعي الحالي", locLink: "أو رابط خريطة", locLabel: "اسم المكان", publish: "نشر", link: "رابط", open: "فتح", bigPdf: "الملف كبير. استخدم رابط درايف بدلاً منو (الحد حوالي 500 كيلوبايت).",
 photoRule: "لازم تكون خلفية الصورة بيضاء", photoBad: "الصورة مرفوضة: لازم تكون خلفيتها بيضاء.", photoOk: "تم تحديث الصورة", changePhoto: "تغيير الصورة (خلفية بيضاء)",
 pend: "الطلبات", studs: "الطلبة", roster: "القائمة", admin: "الإدارة", approve: "قبول", reject: "رفض", block: "إيقاف", unblock: "إلغاء الإيقاف", remove: "حذف الطالب", rosterName: "الاسم في القائمة", importT: "الصق القائمة: كل سطر «رقم جامعي، الاسم»", importB: "استيراد القائمة", preview: "معاينة", rows: "سطر صالح", skip: "متخطى (مسجل)", dup: "مكرر", claimed: "مسجل", free: "غير مسجل", coL: "مساعد القائد (واحد)", setCo: "تعيين مساعد", rmCo: "إلغاء المساعد", transfer: "نقل الملكية", transferQ: "نقل ملكية التطبيق لهذا الشخص؟ بتفقد صلاحيات المالك.", ownerNoDel: "المالك ما بيقدر يحذف حسابو. انقل الملكية لشخص تاني أولاً.", owner: "المالك", coLeader: "مساعد",
 e_creds: "البريد أو كلمة السر غلط.", e_inuse: "البريد مسجل من قبل. جرّب «دخول».", e_weak: "كلمة السر لازم 6 حروف على الأقل.", e_net: "ما في اتصال بالإنترنت.", e_reg: "التسجيل مرفوض: الاسم أو الرقم الجامعي غير مطابق للقائمة، أو الرقم مسجل بحساب تاني. راجع البيانات أو كلم القائد.", e_gen: "حصل خطأ. حاول مرة تانية.", e_perm: "ما عندك صلاحية لهذا الإجراء.", e_empty: "عبّي كل الخانات.", e_pw: "كلمتا السر غير متطابقتين.", e_uni: "الرقم الجامعي أرقام فقط.",
 resetSent: "اتبعتت رسالة على بريدك.", offline: "بدون اتصال: بتشوف آخر بيانات محفوظة", needSetup: "التطبيق لسه ما اتربط بقاعدة البيانات.", compl: "أكمل التسجيل", complT: "حسابك اتعمل لكن بياناتك ما اتحفظت. اكتب الاسم والرقم الجامعي.",
 setup: "إعداد المالك", setupT: "أول مرة: سجّل بالبريد المخصص للمالك، فعّل البريد من الرسالة اللي توصل، وبعدين أنشئ التطبيق.", verifyChk: "تحققت من البريد", createApp: "إنشاء التطبيق", needVerify: "البريد لسه ما اتفعّل. افتح الرسالة واضغط الرابط.", resend: "إعادة إرسال الرسالة", setupDone: "تم الإعداد",
 sat: "السبت", sun: "الأحد", mon: "الاثنين", tue: "الثلاثاء", wed: "الأربعاء", thu: "الخميس", fri: "الجمعة", skip: "اضغط للتخطي" },
en: { cm: "Comment", cmT: "Comments", cmNone: "No comments", cmPh: "Write a comment...", cmSend: "Send", edit: "Edit", share: "Share", shWa: "WhatsApp", shTg: "Telegram", shCp: "Copy", copied: "Copied", cohort: "Mechanical Engineering · Class of 2026", email: "Email", pw: "Password", pw2: "Confirm password", login: "Sign in", newq: "New student?", regnow: "Register now", haveq: "Have an account?", forgot: "Forgot password", warn: "⚠️ This app is only for Mechanical Engineering class of 2026 students. Registration is checked against the cohort roster; non-matching data is rejected.",
 fname: "Name as in the roster", uni: "University number", major: "Major", mech: "Mechanical Engineering", send: "Send registration request", wait: "Your request is under review", waitT: "Once the leader approves, all pages open. You can close the app and come back.", rej: "Account was not approved", rejT: "Contact the cohort leader.", blk: "Account suspended", logout: "Log out",
 home: "Home", lect: "Lectures", labs: "Labs", exams: "Exams", lib: "Library", settings: "Settings", profile: "Profile", leader: "Leader panel", lang: "Language", dark: "Dark mode", del: "Delete account", delq: "Delete the account permanently? Your data is erased.", delpw: "Enter your password to confirm", cancel: "Cancel", save: "Save", del1: "Delete",
 nextL: "Next lecture", today: "Today's lectures", noToday: "No lectures today", posts: "Latest news", noPosts: "No posts yet", after: "in", d: "d", h: "h", m: "m", room: "Room / place", doctor: "Instructor", subject: "Subject", note: "Note", start: "From", end: "To", day: "Day", kind: "Type", date: "Date & time", title: "Title", exam: "Exam", assign: "Deadline", noItems: "Nothing here yet", newPost: "New post", text: "Text", photos: "Photos (up to 3)", pdf: "Small PDF", vlink: "Video link (YouTube / Drive)", loc: "Location", locBtn: "📍 My location", locLink: "or a map link", locLabel: "Place name", publish: "Publish", link: "Link", open: "Open", bigPdf: "File too large. Use a Drive link instead (limit about 500 KB).",
 photoRule: "Photo must have a white background", photoBad: "Photo rejected: the background must be white.", photoOk: "Photo updated", changePhoto: "Change photo (white background)",
 pend: "Requests", studs: "Students", roster: "Roster", admin: "Admin", approve: "Approve", reject: "Reject", block: "Suspend", unblock: "Unsuspend", remove: "Remove student", rosterName: "Roster name", importT: "Paste the roster: one line per student «number, name»", importB: "Import roster", preview: "Preview", rows: "valid rows", skip: "skipped (registered)", dup: "duplicates", claimed: "registered", free: "not registered", coL: "Co-leader (one)", setCo: "Set co-leader", rmCo: "Remove co-leader", transfer: "Transfer ownership", transferQ: "Transfer app ownership to this person? You lose owner rights.", ownerNoDel: "The owner cannot delete their account. Transfer ownership to someone else first.", owner: "Owner", coLeader: "Co-leader",
 e_creds: "Wrong email or password.", e_inuse: "Email already registered. Try signing in.", e_weak: "Password must be at least 6 characters.", e_net: "No internet connection.", e_reg: "Registration rejected: name or university number does not match the roster, or the number is already registered. Check the data or contact the leader.", e_gen: "Something went wrong. Try again.", e_perm: "You do not have permission for this action.", e_empty: "Fill all fields.", e_pw: "Passwords do not match.", e_uni: "University number must be digits only.",
 resetSent: "A message was sent to your email.", offline: "Offline: showing last saved data", needSetup: "The app is not connected to the database yet.", compl: "Complete registration", complT: "Your account exists but your details were not saved. Enter name and university number.",
 setup: "Owner setup", setupT: "First time: register with the owner email, verify it from the email you receive, then create the app.", verifyChk: "I verified the email", createApp: "Create the app", needVerify: "Email not verified yet. Open the message and press the link.", resend: "Resend message", setupDone: "Setup done",
 sat: "Sat", sun: "Sun", mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", skip: "Tap to skip" }
};
let lang = localStorage.getItem("enm_lang") || "ar", theme = localStorage.getItem("enm_theme") || "dark";
const t = k => (L[lang][k] ?? L.ar[k] ?? k);
const DAYS = [6, 0, 1, 2, 3, 4, 5];
const DN = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
function applyLook() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.className = theme; $("#tc").content = theme === "dark" ? "#080f0f" : "#f1f7f6";
  localStorage.setItem("enm_lang", lang); localStorage.setItem("enm_theme", theme);
}
/* ---------- helpers ---------- */
(function(){for(const n of ["replaceChildren","append"]){const o=Element.prototype[n];Element.prototype[n]=function(...a){return o.apply(this,a.flat(3).filter(x=>x!=null&&x!==false));};}})();
function h(tag, a, ...kids) {
  const e = document.createElement(tag);
  if (a) for (const k in a) { const v = a[k]; if (v == null || v === false) continue; if (k === "class") e.className = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? "" : v); }
  kids.flat(2).forEach(c => { if (c == null || c === false) return; e.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c); });
  return e;
}
function toast(m) { const e = $("#toast"); e.textContent = m; e.classList.remove("hide"); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.add("hide"), 2600); }
function normN(s) {
  return String(s || "").normalize("NFKD").replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
    .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/[^\p{L}\p{N} ]/gu, " ").replace(/\s+/g, " ").trim().toLowerCase();
}
function digits(s) { return String(s || "").replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x6F0)).trim(); }
function okUrl(u) { try { const x = new URL(u); return x.protocol === "https:" || x.protocol === "http:" ? x.href : null; } catch (e) { return null; } }
function errMsg(e) {
  const c = (e && e.code) || ""; if (/network/.test(c)) return t("e_net");
  if (/invalid-credential|wrong-password|user-not-found|invalid-email/.test(c)) return t("e_creds");
  if (/email-already/.test(c)) return t("e_inuse"); if (/weak-password/.test(c)) return t("e_weak");
  if (/permission-denied/.test(c)) return t("e_perm"); return t("e_gen");
}
function readFile(f) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(f); }); }
function loadImg(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
async function compress(file, max, q, maxLen) {
  const img = await loadImg(await readFile(file)); let k = Math.min(1, max / Math.max(img.width, img.height)), qq = q, out;
  for (let i = 0; i < 6; i++) { const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); out = c.toDataURL("image/jpeg", qq); if (out.length <= maxLen) return out; k *= .8; qq = Math.max(.5, qq - .08); }
  throw new Error("big");
}
async function avatarFrom(file) {
  const img = await loadImg(await readFile(file)); const s = Math.min(img.width, img.height), c = document.createElement("canvas"); c.width = c.height = 256;
  const x = c.getContext("2d"); x.fillStyle = "#000"; x.fillRect(0, 0, 256, 256); x.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 256, 256);
  const d = x.getImageData(0, 0, 256, 256).data; let tot = 0, white = 0; const edge = 14;
  for (let yy = 0; yy < 256; yy += 2) for (let xx = 0; xx < 256; xx += 2) { if (xx < edge || xx >= 256 - edge || yy < edge || yy >= 256 - edge) { const i = (yy * 256 + xx) * 4; tot++; if (d[i] > 232 && d[i + 1] > 232 && d[i + 2] > 232 && d[i + 3] > 200) white++; } }
  if (white / tot < .92) return null;
  return c.toDataURL("image/jpeg", .82);
}
/* ---------- gear intro ---------- */
function gearPath(N, rp, cx, cy, th, hub) {
  const M = 10, ro = rp + M * .75, rr = rp - M * .95, a = 2 * Math.PI / N, p = [];
  for (let k = 0; k < N; k++) for (const [o, r] of [[-.29, rr], [-.16, ro], [.16, ro], [.29, rr]]) { const g = th + k * a + o * a; p.push((cx + r * Math.cos(g)).toFixed(1) + " " + (cy + r * Math.sin(g)).toFixed(1)); }
  return "M" + p.join("L") + "Z M" + (cx - hub) + " " + cy + " a" + hub + " " + hub + " 0 1 0 " + 2 * hub + " 0 a" + hub + " " + hub + " 0 1 0 " + (-2 * hub) + " 0Z";
}
const G = (() => {
  const N = [14, 10, 18], r = N.map(n => n * 5), p12 = -72 * Math.PI / 180, p23 = 14 * Math.PI / 180;
  const c1 = [0, 0], c2 = [(r[0] + r[1]) * Math.cos(p12), (r[0] + r[1]) * Math.sin(p12)], c3 = [c2[0] + (r[1] + r[2]) * Math.cos(p23), c2[1] + (r[1] + r[2]) * Math.sin(p23)];
  const xs = [c1[0] - r[0], c3[0] + r[2], c2[0] - r[1]], ys = [c2[1] - r[1], c1[1] + r[0], c3[1] + r[2]];
  const dx = 195 - (Math.min(...xs) + Math.max(...xs)) / 2, dy = 250 - (Math.min(...ys) + Math.max(...ys)) / 2;
  return { N, r, p12, p23, c: [c1, c2, c3].map(c => [c[0] + dx, c[1] + dy]) };
})();
function gearAngles(t) {
  const th1 = t, th2 = G.p12 + Math.PI - Math.PI / G.N[1] - (G.N[0] / G.N[1]) * (th1 - G.p12);
  const th3 = G.p23 + Math.PI - Math.PI / G.N[2] - (G.N[1] / G.N[2]) * (th2 - G.p23); return [th1, th2, th3];
}
function drawGears(svg, t, col) {
  const a = gearAngles(t), hubs = [24, 18, 28], ns = "http://www.w3.org/2000/svg"; svg.replaceChildren();
  G.N.forEach((n, i) => { const p = document.createElementNS(ns, "path"); p.setAttribute("d", gearPath(n, G.r[i], G.c[i][0], G.c[i][1], a[i], hubs[i])); p.setAttribute("fill", col || "#fff"); p.setAttribute("fill-rule", "evenodd"); svg.appendChild(p); });
}
function gearMark() { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "20 130 350 240"); s.setAttribute("width", "62"); s.setAttribute("height", "46"); drawGears(s, .35); return s; }
function runIntro() {
  return new Promise(res => {
    const el = $("#intro"), svg = $("#gsvg"), w = $("#iw"); $("#ih").textContent = t("skip");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; let done = false, raf;
    const end = () => { if (done) return; done = true; cancelAnimationFrame(raf); el.classList.add("out"); setTimeout(() => el.classList.add("hide"), 650); res(); };
    el.addEventListener("click", end);
    if (reduce) { drawGears(svg, .35); w.classList.add("on"); setTimeout(end, 600); return; }
    const t0 = performance.now();
    const f = now => { const s = (now - t0) / 1000; drawGears(svg, s * 1.5); if (s > .8) w.classList.add("on"); if (s > 3.1) return end(); raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f);
  });
}
/* ---------- state ---------- */
const S = { user: null, prof: undefined, cfg: null, unsub: [], posts: [], reacts: [], comments: [], sched: [], exams: [], files: [], users: [], page: "home", day: new Date().getDay(), online: navigator.onLine };
const isLeader = () => !!(S.cfg && S.user && (S.cfg.ownerUid === S.user.uid || S.cfg.coLeaderUid === S.user.uid));
const isOwner = () => !!(S.cfg && S.user && S.cfg.ownerUid === S.user.uid);
const SETUP = new URLSearchParams(location.search).get("setup") === "1";
function clearSubs() { S.unsub.forEach(u => { try { u && u(); } catch (e) { } }); S.unsub = []; }
function setScreen(...n) { root.replaceChildren(...n.filter(Boolean)); }
function logoBlock() { return h("div", { class: "logo" }, h("div", { class: "mark" }, gearMark()), h("div", { class: "wm" }, "ENM", h("b", null, "/"), "26"), h("div", { class: "sub" }, t("cohort"))); }
function langToggle() { return h("div", { class: "lnk" }, h("button", { onclick: () => { lang = lang === "ar" ? "en" : "ar"; applyLook(); rerender(); } }, lang === "ar" ? "English" : "العربية")); }
function fld(label, input) { return h("div", { class: "fld" }, h("label", null, label), input); }
function inp(o) { return h("input", { class: "inp", autocomplete: "off", ...o }); }
let AUTH = "login";
function rerender() { if (!S.user) authScreen(AUTH); else if (S.prof === undefined) return; else route(); }
/* ---------- auth screens ---------- */
function authScreen(mode) {
  AUTH = mode;
  const em = inp({ type: "email", inputmode: "email", dir: "ltr", autocomplete: "email" }), pw = inp({ type: "password", dir: "ltr", autocomplete: mode === "login" ? "current-password" : "new-password" });
  const msg = h("div"), go = h("button", { class: "btn" }, mode === "login" ? t("login") : t("send"));
  const show = (c, m) => msg.replaceChildren(h("div", { class: c }, m));
  const nm = inp({}), un = inp({ inputmode: "numeric", dir: "ltr" }), pw2 = inp({ type: "password", dir: "ltr" }), mj = inp({ readonly: true, value: t("mech") });
  go.onclick = async () => {
    msg.replaceChildren(); go.disabled = true;
    try {
      if (mode === "login") { if (!em.value || !pw.value) throw { msg: t("e_empty") }; await DB.signIn(em.value.trim(), pw.value); }
      else {
        if (!em.value || !pw.value || !nm.value.trim() || !un.value.trim()) throw { msg: t("e_empty") };
        if (!/^\d+$/.test(digits(un.value))) throw { msg: t("e_uni") };
        if (pw.value !== pw2.value) throw { msg: t("e_pw") };
        if (pw.value.length < 6) throw { msg: t("e_weak") };
        sessionStorage.setItem("enm_pending", JSON.stringify({ name: nm.value.trim(), uni: digits(un.value) }));
        await DB.signUp(em.value.trim(), pw.value);
      }
    } catch (e) { show("err", e.msg || errMsg(e)); }
    go.disabled = false;
  };
  const sw = mode === "login"
    ? h("div", { class: "lnk" }, t("newq") + " ", h("button", { onclick: () => authScreen("reg") }, t("regnow")))
    : h("div", { class: "lnk" }, t("haveq") + " ", h("button", { onclick: () => authScreen("login") }, t("login")));
  const fg = mode === "login" ? h("div", { class: "lnk" }, h("button", { onclick: async () => { if (!em.value) return show("err", t("e_empty")); try { await DB.reset(em.value.trim()); show("ok", t("resetSent")); } catch (e) { show("err", errMsg(e)); } } }, t("forgot"))) : null;
  setScreen(h("div", { class: "scr" }, logoBlock(), h("div", { class: "warn" }, t("warn")),
    mode === "reg" ? [fld(t("fname"), nm), fld(t("uni"), un), fld(t("major"), mj)] : null,
    fld(t("email"), em), fld(t("pw"), pw), mode === "reg" ? fld(t("pw2"), pw2) : null, msg, go, fg, sw, langToggle()));
}
function profileForm() {
  const pend = JSON.parse(sessionStorage.getItem("enm_pending") || "{}");
  const nm = inp({ value: pend.name || "" }), un = inp({ inputmode: "numeric", dir: "ltr", value: pend.uni || "" }), msg = h("div"), go = h("button", { class: "btn" }, t("send"));
  go.onclick = async () => {
    msg.replaceChildren(); const uni = digits(un.value), name = nm.value.trim();
    if (!name || !uni) return msg.replaceChildren(h("div", { class: "err" }, t("e_empty")));
    if (!/^\d+$/.test(uni)) return msg.replaceChildren(h("div", { class: "err" }, t("e_uni")));
    go.disabled = true;
    try {
      await DB.batch([
        { op: "set", path: "users/" + S.user.uid, data: { uni, name, nameN: normN(name), major: "mech", email: S.user.email, photo: null, lang, status: "pending", createdAt: Date.now() } },
        { op: "update", path: "roster/" + uni, data: { claimedBy: S.user.uid } }]);
      sessionStorage.removeItem("enm_pending");
    } catch (e) { msg.replaceChildren(h("div", { class: "err" }, /permission/.test((e && e.code) || "") ? t("e_reg") : errMsg(e))); }
    go.disabled = false;
  };
  setScreen(h("div", { class: "scr" }, logoBlock(), h("div", { class: "sub", style: "margin-top:14px;font-weight:700" }, t("compl")), h("div", { class: "sub" }, t("complT")), h("div", { class: "warn" }, t("warn")),
    fld(t("fname"), nm), fld(t("uni"), un), fld(t("major"), inp({ readonly: true, value: t("mech") })), msg, go,
    h("div", { class: "lnk" }, h("button", { onclick: () => DB.signOut() }, t("logout"))), langToggle()));
  if (pend.name && pend.uni && !SETUP) setTimeout(() => go.onclick(), 50);
}
function setupScreen() {
  const nm = inp({}), msg = h("div"), go = h("button", { class: "btn" }, t("createApp")), chk = h("button", { class: "btn sec" }, t("verifyChk")), rs = h("button", { class: "btn sec" }, t("resend"));
  rs.onclick = async () => { try { await DB.verifyEmail(); msg.replaceChildren(h("div", { class: "ok" }, t("resetSent"))); } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); } };
  chk.onclick = async () => { try { S.user = await DB.reload(); msg.replaceChildren(h("div", { class: S.user.verified ? "ok" : "err" }, S.user.verified ? "✓" : t("needVerify"))); } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); } };
  go.onclick = async () => {
    try {
      S.user = await DB.reload(); if (!S.user.verified) return msg.replaceChildren(h("div", { class: "err" }, t("needVerify")));
      if (!nm.value.trim()) return msg.replaceChildren(h("div", { class: "err" }, t("e_empty")));
      await DB.batch([{ op: "set", path: "config/app", data: { ownerUid: S.user.uid, coLeaderUid: null, createdAt: Date.now() } },
        { op: "set", path: "users/" + S.user.uid, data: { uni: "owner", name: nm.value.trim(), nameN: normN(nm.value), major: "mech", email: S.user.email, photo: null, lang, status: "approved", createdAt: Date.now() } }]);
      toast(t("setupDone"));
    } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); }
  };
  if (!S.user.verified) DB.verifyEmail().catch(() => { });
  setScreen(h("div", { class: "scr" }, logoBlock(), h("div", { class: "sub", style: "margin-top:12px;font-weight:700" }, t("setup")), h("div", { class: "sub" }, t("setupT")), fld(t("fname"), nm), msg, chk, rs, go, h("div", { class: "lnk" }, h("button", { onclick: () => DB.signOut() }, t("logout")))));
}
function waitScreen(kind) {
  const m = { pending: ["⏳", t("wait"), t("waitT")], rejected: ["✋", t("rej"), t("rejT")], blocked: ["⛔", t("blk"), t("rejT")] }[kind];
  setScreen(h("div", { class: "scr" }, logoBlock(), h("div", { style: "text-align:center;font-size:46px;margin-top:26px" }, m[0]), h("div", { class: "big", style: "text-align:center" }, m[1]), h("div", { class: "sub" }, m[2]),
    h("button", { class: "btn sec", onclick: () => DB.signOut() }, t("logout")), langToggle()));
}
/* ---------- app shell ---------- */
const NAV = [["home", "⌂", "home"], ["lect", "▦", "lect"], ["labs", "⚗", "labs"], ["exams", "⏳", "exams"], ["lib", "📚", "lib"]];
let main, topTitle, bell, WELCOME = false;
function welcome(p) {
  WELCOME = false; const n = String(p.uni || "").trim(); if (!n || n === "owner") return;
  const o = h("div", { class: "wlc" }, h("div", { class: "wl" }, (lang === "ar" ? "مرحباً " : "Welcome ") + "ENM/" + n));
  document.body.appendChild(o); setTimeout(() => o.classList.add("out"), 1700); setTimeout(() => o.remove(), 2300);
}
function shell() {
  const bar = h("div", { class: "top" }, h("button", { class: "ic", "aria-label": "menu", onclick: openDrawer }, "☰"), topTitle = h("h1", null, "ENM/26"), bell = h("button", { class: "ic", "aria-label": "news", onclick: () => { S.page = "home"; route(); } }, "🔔"));
  main = h("main"); const nav = h("div", { class: "nav" }, NAV.map(([id, ic, k]) => h("button", { class: S.page === id ? "on" : "", onclick: () => { S.page = id; route(); } }, h("i", null, ic), t(k))));
  setScreen(h("div", { class: "off " + (S.online ? "hide" : ""), id: "off" }, t("offline")), bar, main, nav); updBell();
}
function markSeen() { localStorage.setItem("enm_seen", String(Date.now())); }
function updBell() { if (!bell) return; const seen = +localStorage.getItem("enm_seen") || 0, n = S.posts.filter(p => p.createdAt > seen).length; const o = bell.querySelector(".dot"); if (o) o.remove(); if (n && S.page !== "home") bell.appendChild(h("span", { class: "dot" }, n > 9 ? "9+" : String(n))); }
function route() {
  if (S.prof === undefined || !S.user) return;
  if (!S.prof) return profileForm();
  if (S.prof.status !== "approved") return waitScreen(S.prof.status);
  shell();
  ({ home: pHome, lect: () => pSched("lecture"), labs: () => pSched("lab"), exams: pExams, lib: pLib, leader: pLeader }[S.page] || pHome)();
}
function fab(fn) { main.appendChild(h("button", { class: "fab", "aria-label": "add", onclick: fn }, "+")); }
function nextLecture() {
  const now = new Date(); let best = null;
  S.sched.filter(s => s.kind === "lecture").forEach(s => {
    const [hh, mm] = s.start.split(":").map(Number);
    for (let d = 0; d < 8; d++) { const x = new Date(now); x.setDate(now.getDate() + d); if (x.getDay() !== s.day) continue; x.setHours(hh, mm, 0, 0); if (x > now) { if (!best || x < best.at) best = { at: x, s }; break; } }
  }); return best;
}
function until(date) { let m = Math.max(0, Math.round((date - Date.now()) / 60000)); const d = Math.floor(m / 1440); m -= d * 1440; const hh = Math.floor(m / 60); m -= hh * 60; return (d ? d + t("d") + " " : "") + (hh || d ? hh + t("h") + " " : "") + (d ? "" : m + t("m")); }
function pHome() {
  topTitle.textContent = "ENM/26"; markSeen(); updBell(); const nl = nextLecture();
  const td = S.sched.filter(s => s.kind === "lecture" && s.day === new Date().getDay()).sort((a, b) => a.start.localeCompare(b.start));
  main.replaceChildren(
    nl ? h("div", { class: "card next" }, h("div", { class: "tag" }, t("nextL") + " · " + t("after") + " " + until(nl.at)), h("div", { class: "big" }, nl.s.subject), h("div", { class: "mu" }, [nl.s.room, nl.s.start + " - " + nl.s.end, nl.s.doctor].filter(Boolean).join(" · "))) : null,
    h("div", { class: "sec-h" }, t("today")), td.length ? td.map(s => h("div", { class: "card" }, schedRow(s))) : h("div", { class: "empty", style: "padding:14px" }, t("noToday")),
    h("div", { class: "sec-h" }, t("posts")), S.posts.length ? S.posts.map(postCard) : h("div", { class: "empty" }, t("noPosts")));
  if (isLeader()) fab(() => postForm());
}
function schedRow(s) { return h("div", { class: "lec" }, h("div", { class: "tm" }, s.start, h("small", null, s.end)), h("div", { style: "flex:1;min-width:0" }, h("div", { class: "big", style: "font-size:15px;margin:0" }, s.subject), h("div", { class: "mu" }, [s.room, s.doctor, s.note].filter(Boolean).join(" · ")))); }
function postCard(p) {
  const imgs = (p.images || []).length ? h("div", { class: "imgs", style: "grid-template-columns:repeat(" + Math.min(2, p.images.length) + ",1fr)" }, p.images.map(src => h("img", { src, alt: "", loading: "lazy" }))) : null;
  const chips = []; const v = p.video && okUrl(p.video); if (v) chips.push(h("a", { class: "chip", href: v, target: "_blank", rel: "noopener noreferrer" }, "🎬 " + t("open")));
  const lu = p.loc && okUrl(p.loc.url); if (lu) chips.push(h("a", { class: "chip", href: lu, target: "_blank", rel: "noopener noreferrer" }, "📍 " + (p.loc.label || t("loc"))));
  (p.fileIds || []).forEach(id => { const f = S.files.find(x => x.id === id); if (f) chips.push(fileChip(f)); });
  const rc = {}; let mine = null; S.reacts.forEach(r => { if (r.p !== p.id) return; rc[r.e] = (rc[r.e] || 0) + 1; if (r.u === S.user.uid) mine = r.e; });
  const rbar = Object.keys(rc).length ? h("div", { class: "chips" }, Object.keys(rc).map(e => h("button", { class: "chip" + (mine === e ? " me" : ""), onclick: () => react(p.id, e, mine) }, e + " " + rc[e]))) : null;
  const card = h("div", { class: "card" }, h("div", { class: "row" }, h("div", { class: "mu" }, "📌 " + (p.author || "") + " · " + new Date(p.createdAt).toLocaleString(lang === "ar" ? "ar-EG" : "en-GB", { dateStyle: "medium", timeStyle: "short" })),
    isLeader() ? h("button", { class: "x fix", onclick: async () => { if (confirm(t("del1") + "?")) { try { await DB.delDoc("posts/" + p.id); } catch (e) { toast(errMsg(e)); } } } }, "✕") : null),
    p.text ? h("div", { class: "txt" }, p.text) : null, imgs, chips.length ? h("div", { class: "chips" }, chips) : null, rbar,
    h("div", { class: "acts" }, h("button", { onclick: () => cmOpen(p) }, "💬 " + (S.comments.filter(c => c.p === p.id).length || t("cm"))), h("button", { onclick: () => sharePost(p) }, "↗ " + t("share"))));
  let tm = null; const open = ev => { if (ev && ev.preventDefault) ev.preventDefault(); reactPicker(p.id, mine); };
  card.addEventListener("touchstart", () => { clearTimeout(tm); tm = setTimeout(open, 500); }, { passive: true });
  ["touchend", "touchmove", "touchcancel"].forEach(n => card.addEventListener(n, () => clearTimeout(tm), { passive: true }));
  card.addEventListener("contextmenu", open); card.style.webkitTouchCallout = "none"; card.style.userSelect = "none";
  return card;
}
const REACTS = ["👍", "❤️", "😂", "😮", "😢", "🙏"];
async function react(pid, e, mine) {
  const path = "reacts/" + pid + "_" + S.user.uid;
  try { if (mine === e) await DB.delDoc(path); else await DB.setDoc(path, { p: pid, u: S.user.uid, e }); } catch (x) { toast(errMsg(x)); }
}
function reactPicker(pid, mine) {
  if (document.querySelector(".rpick")) return;
  const o = h("div", { class: "rpick", onclick: ev => { if (ev.target === o) o.remove(); } }, h("div", { class: "rbox" }, REACTS.map(e => h("button", { class: mine === e ? "on" : "", onclick: () => { o.remove(); react(pid, e, mine); } }, e))));
  document.body.appendChild(o);
}
function fileChip(f) {
  if (f.mime === "text/uri-list") { const u = okUrl(f.data); return u ? h("a", { class: "chip", href: u, target: "_blank", rel: "noopener noreferrer" }, "🔗 " + f.name) : null; }
  return h("button", { class: "chip", onclick: () => { try { const bin = atob(f.data), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); const u = URL.createObjectURL(new Blob([a], { type: f.mime || "application/pdf" })); const l = h("a", { href: u, download: f.name }); document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 20000); } catch (e) { toast(t("e_gen")); } } }, "📄 " + f.name);
}
function pSched(kind) {
  topTitle.textContent = t(kind === "lecture" ? "lect" : "labs");
  const days = h("div", { class: "days" }, DAYS.map(d => h("button", { class: S.day === d ? "on" : "", onclick: () => { S.day = d; route(); } }, t(DN[d]))));
  const list = S.sched.filter(s => s.kind === kind && s.day === S.day).sort((a, b) => a.start.localeCompare(b.start));
  main.replaceChildren(days, list.length ? list.map(s => h("div", { class: "card", onclick: isLeader() ? () => schedForm(kind, s) : null }, schedRow(s))) : h("div", { class: "empty" }, t("noItems")));
  if (isLeader()) fab(() => schedForm(kind));
}
function modal(title, body) {
  const m = h("div", { class: "modal" }, h("div", { class: "top" }, h("button", { class: "ic", "aria-label": "close", onclick: () => m.remove() }, "✕"), h("h1", null, title)), h("div", { class: "body" }, body));
  document.body.appendChild(m); return { el: m, close: () => m.remove() };
}
function schedForm(kind, cur) {
  const d = cur || {}, day = h("select", { class: "inp" }, DAYS.map(x => h("option", { value: x, selected: (d.day ?? S.day) === x }, t(DN[x])))),
    st = inp({ type: "time", value: d.start || "08:00", dir: "ltr" }), en = inp({ type: "time", value: d.end || "09:30", dir: "ltr" }),
    sub = inp({ value: d.subject || "" }), rm = inp({ value: d.room || "" }), dr = inp({ value: d.doctor || "" }), nt = inp({ value: d.note || "" }), msg = h("div");
  const save = h("button", { class: "btn" }, t("save")); let M;
  save.onclick = async () => {
    if (!sub.value.trim() || !st.value || !en.value) return msg.replaceChildren(h("div", { class: "err" }, t("e_empty")));
    const data = { kind, day: +day.value, start: st.value, end: en.value, subject: sub.value.trim(), room: rm.value.trim(), doctor: dr.value.trim(), note: nt.value.trim() };
    try { await DB.setDoc("schedule/" + (d.id || DB.newId("schedule")), data); M.close(); } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); }
  };
  M = modal(t(kind === "lecture" ? "lect" : "labs"), [fld(t("day"), day), h("div", { class: "row" }, fld(t("start"), st), fld(t("end"), en)), fld(t("subject"), sub), fld(t("room"), rm), fld(t("doctor"), dr), fld(t("note"), nt), msg, save,
    d.id ? h("button", { class: "btn dng", style: "margin-top:12px", onclick: async () => { if (confirm(t("del1") + "?")) { try { await DB.delDoc("schedule/" + d.id); M.close(); } catch (e) { toast(errMsg(e)); } } } }, t("del1")) : null]);
}
function pExams() {
  topTitle.textContent = t("exams"); const l = [...S.exams].sort((a, b) => a.date.localeCompare(b.date));
  main.replaceChildren(l.length ? l.map(e => {
    const dt = new Date(e.date), past = dt < new Date();
    return h("div", { class: "card", style: past ? "opacity:.5" : "", onclick: isLeader() ? () => examForm(e) : null }, h("div", { class: "tag" }, (e.kind === "exam" ? "📝 " + t("exam") : "📎 " + t("assign")) + (e.subject ? " · " + e.subject : "")), h("div", { class: "big" }, e.title),
      h("div", { class: "mu" }, dt.toLocaleString(lang === "ar" ? "ar-EG" : "en-GB", { dateStyle: "full", timeStyle: "short" })), past ? null : h("div", { class: "cd" }, until(dt)), e.note ? h("div", { class: "txt" }, e.note) : null);
  }) : h("div", { class: "empty" }, t("noItems")));
  if (isLeader()) fab(() => examForm());
}
function examForm(cur) {
  const d = cur || {}, ti = inp({ value: d.title || "" }), kd = h("select", { class: "inp" }, h("option", { value: "exam", selected: d.kind !== "assignment" }, t("exam")), h("option", { value: "assignment", selected: d.kind === "assignment" }, t("assign"))),
    dt = inp({ type: "datetime-local", value: d.date || "", dir: "ltr" }), sb = inp({ value: d.subject || "" }), nt = inp({ value: d.note || "" }), msg = h("div"), save = h("button", { class: "btn" }, t("save")); let M;
  save.onclick = async () => {
    if (!ti.value.trim() || !dt.value) return msg.replaceChildren(h("div", { class: "err" }, t("e_empty")));
    try { await DB.setDoc("exams/" + (d.id || DB.newId("exams")), { title: ti.value.trim(), kind: kd.value, date: dt.value, subject: sb.value.trim(), note: nt.value.trim() }); M.close(); } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); }
  };
  M = modal(t("exams"), [fld(t("title"), ti), fld(t("kind"), kd), fld(t("date"), dt), fld(t("subject"), sb), fld(t("note"), nt), msg, save,
    d.id ? h("button", { class: "btn dng", style: "margin-top:12px", onclick: async () => { if (confirm(t("del1") + "?")) { try { await DB.delDoc("exams/" + d.id); M.close(); } catch (e) { toast(errMsg(e)); } } } }, t("del1")) : null]);
}
function pLib() {
  topTitle.textContent = t("lib"); const g = {}; S.files.forEach(f => (g[f.subject || "—"] = g[f.subject || "—"] || []).push(f));
  const keys = Object.keys(g).sort();
  main.replaceChildren(keys.length ? keys.map(k => h("div", null, h("div", { class: "sec-h" }, k), g[k].map(f => h("div", { class: "card" }, h("div", { class: "row" }, h("div", { class: "chips", style: "margin:0" }, fileChip(f)),
    isLeader() ? h("button", { class: "x fix", onclick: async () => { if (confirm(t("del1") + "?")) { try { await DB.delDoc("files/" + f.id); } catch (e) { toast(errMsg(e)); } } } }, "✕") : null))))) : h("div", { class: "empty" }, t("noItems")));
  if (isLeader()) fab(libForm);
}
function libForm() {
  const sb = inp({}), nm = inp({}), url = inp({ dir: "ltr", placeholder: "https://" }), pdf = inp({ type: "file", accept: "application/pdf" }), msg = h("div"), save = h("button", { class: "btn" }, t("save")); let M;
  save.onclick = async () => {
    try {
      if (!sb.value.trim()) return msg.replaceChildren(h("div", { class: "err" }, t("e_empty")));
      let data, mime, name = nm.value.trim();
      if (pdf.files[0]) { const f = pdf.files[0]; if (f.size > 520000) return msg.replaceChildren(h("div", { class: "err" }, t("bigPdf"))); data = (await readFile(f)).split(",")[1]; mime = "application/pdf"; name = name || f.name; }
      else { const u = okUrl(url.value.trim()); if (!u) return msg.replaceChildren(h("div", { class: "err" }, t("e_empty"))); data = u; mime = "text/uri-list"; name = name || u; }
      await DB.setDoc("files/" + DB.newId("files"), { name, mime, data, subject: sb.value.trim(), createdAt: Date.now() }); M.close();
    } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); }
  };
  M = modal(t("lib"), [fld(t("subject"), sb), fld(t("title"), nm), fld(t("pdf"), pdf), fld(t("link"), url), msg, save]);
}
function postForm() {
  const tx = h("textarea", { class: "inp" }), im = inp({ type: "file", accept: "image/*", multiple: true }), pdf = inp({ type: "file", accept: "application/pdf" }), vl = inp({ dir: "ltr", placeholder: "https://" }),
    ll = inp({ dir: "ltr", placeholder: "https://maps..." }), lb = inp({}), msg = h("div"), pub = h("button", { class: "btn" }, t("publish"));
  const gps = h("button", { class: "btn sec", onclick: () => { if (navigator.geolocation) navigator.geolocation.getCurrentPosition(p => { ll.value = "https://www.google.com/maps?q=" + p.coords.latitude.toFixed(6) + "," + p.coords.longitude.toFixed(6); }, () => toast(t("e_gen"))); } }, t("locBtn")); let M;
  pub.onclick = async () => {
    pub.disabled = true;
    try {
      const post = { createdAt: Date.now(), author: S.prof.name }; const text = tx.value.trim(); if (text) post.text = text;
      const imgs = []; for (const f of [...im.files].slice(0, 3)) imgs.push(await compress(f, 1280, .72, 230000)); if (imgs.length) post.images = imgs;
      const v = vl.value.trim(); if (v) { const u = okUrl(v); if (!u) throw { msg: t("e_empty") }; post.video = u; }
      const l = ll.value.trim(); if (l) { const u = okUrl(l); if (!u) throw { msg: t("e_empty") }; post.loc = { url: u, label: lb.value.trim() }; }
      const ops = [];
      if (pdf.files[0]) { const f = pdf.files[0]; if (f.size > 520000) throw { msg: t("bigPdf") }; const id = DB.newId("files"); ops.push({ op: "set", path: "files/" + id, data: { name: f.name, mime: "application/pdf", data: (await readFile(f)).split(",")[1], subject: "—", createdAt: Date.now() } }); post.fileIds = [id]; }
      if (!post.text && !post.images && !post.video && !post.loc && !post.fileIds) throw { msg: t("e_empty") };
      ops.push({ op: "set", path: "posts/" + DB.newId("posts"), data: post }); await DB.batch(ops); M.close();
    } catch (e) { msg.replaceChildren(h("div", { class: "err" }, e.msg || errMsg(e))); }
    pub.disabled = false;
  };
  M = modal(t("newPost"), [fld(t("text"), tx), fld(t("photos"), im), fld(t("pdf"), pdf), fld(t("vlink"), vl), h("div", { class: "fld" }, h("label", null, t("loc")), gps), fld(t("locLink"), ll), fld(t("locLabel"), lb), msg, pub]);
}
function openDrawer() {
  const p = S.prof, av = h("div", { class: "av" }, p.photo ? h("img", { src: p.photo, alt: "" }) : "👤");
  const sh = h("div", { class: "shade", onclick: close }); let dr;
  function close() { sh.remove(); dr.remove(); }
  const item = (e, label, fn, r) => h("button", { class: "it", onclick: () => { close(); fn(); } }, h("span", { class: "e" }, e), label, r ? h("span", { class: "r" }, r) : null);
  dr = h("div", { class: "drawer" }, av, h("div", { style: "font-weight:800;font-size:17px;margin-top:12px" }, p.name), h("div", { class: "mu", style: "margin:4px 0 14px" }, t("uni") + ": " + (p.uni === "owner" ? t("owner") : p.uni) + " 🔒"),
    item("👤", t("profile"), profileModal), isLeader() ? item("🛠", t("leader"), () => { S.page = "leader"; route(); }, isOwner() ? t("owner") : t("coLeader")) : null, item("⚙️", t("settings"), settingsModal),
    h("div", { style: "flex:1" }), h("div", { class: "mu", style: "text-align:center" }, "ENM/26 · v1"));
  document.body.append(sh, dr);
}
function profileModal() {
  const p = S.prof, file = inp({ type: "file", accept: "image/*", hidden: true }), av = h("div", { class: "av", style: "width:110px;height:110px;margin:10px auto;font-size:44px" }, p.photo ? h("img", { src: p.photo, alt: "" }) : "👤"), msg = h("div");
  file.onchange = async () => {
    const f = file.files[0]; if (!f) return;
    try { const out = await avatarFrom(f); if (!out) { msg.replaceChildren(h("div", { class: "err" }, t("photoBad"))); return; } await DB.updateDoc("users/" + S.user.uid, { photo: out }); av.replaceChildren(h("img", { src: out, alt: "" })); msg.replaceChildren(h("div", { class: "ok" }, t("photoOk"))); } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); }
  };
  modal(t("profile"), [av, h("button", { class: "btn sec", onclick: () => file.click() }, t("changePhoto")), file, h("div", { class: "sub" }, t("photoRule")), msg,
    fld(t("fname") + " 🔒", inp({ readonly: true, value: p.name })), fld(t("uni") + " 🔒", inp({ readonly: true, value: p.uni === "owner" ? t("owner") : p.uni, dir: "ltr" })), fld(t("major") + " 🔒", inp({ readonly: true, value: t("mech") })), fld(t("email"), inp({ readonly: true, value: p.email, dir: "ltr" }))]);
}
function settingsModal() {
  let M;
  const lg = h("div", { class: "seg" }, ["ar", "en"].map(l => h("button", { class: lang === l ? "on" : "", onclick: async () => { lang = l; applyLook(); try { await DB.updateDoc("users/" + S.user.uid, { lang: l }); } catch (e) { } M.close(); route(); settingsModal(); } }, l === "ar" ? "العربية" : "English")));
  const sw = h("button", { class: "sw " + (theme === "dark" ? "on" : ""), "aria-label": "dark", onclick: () => { theme = theme === "dark" ? "light" : "dark"; applyLook(); sw.classList.toggle("on", theme === "dark"); } });
  M = modal(t("settings"), [fld(t("lang"), lg), h("div", { class: "row", style: "margin-top:18px" }, h("div", null, "🌙 " + t("dark")), h("div", { class: "fix" }, sw)),
    h("button", { class: "btn sec", style: "margin-top:26px", onclick: async () => { M.close(); await DB.signOut(); } }, "↪ " + t("logout")), h("button", { class: "btn dng", style: "margin-top:12px", onclick: () => { M.close(); deleteAccount(); } }, "🗑 " + t("del"))]);
}
function deleteAccount() {
  if (isOwner()) { modal(t("del"), [h("div", { class: "err" }, t("ownerNoDel"))]); return; }
  const pw = inp({ type: "password", dir: "ltr" }), msg = h("div"), go = h("button", { class: "btn dng" }, t("del")); let M;
  go.onclick = async () => {
    go.disabled = true;
    try {
      await DB.reauth(pw.value); const ops = [{ op: "delete", path: "users/" + S.user.uid }];
      if (S.prof.uni) ops.push({ op: "update", path: "roster/" + S.prof.uni, data: { claimedBy: null } });
      await DB.batch(ops); await DB.deleteAuth(); M.close();
    } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); }
    go.disabled = false;
  };
  M = modal(t("del"), [h("div", { class: "err" }, t("delq")), fld(t("delpw"), pw), msg, go, h("button", { class: "btn sec", style: "margin-top:10px", onclick: () => M.close() }, t("cancel"))]);
}
/* leader panel */
let LT = "pend";
function pLeader() {
  topTitle.textContent = t("leader");
  const tabs = h("div", { class: "days" }, ["pend", "studs", "roster", "admin"].map(id => h("button", { class: LT === id ? "on" : "", onclick: () => { LT = id; pLeader(); } }, t(id))));
  const box = h("div"); main.replaceChildren(tabs, box);
  if (LT === "pend" || LT === "studs") {
    const list = S.users.filter(u => LT === "pend" ? u.status === "pending" : u.id !== S.user.uid && u.status !== "pending").sort((a, b) => String(a.name).localeCompare(String(b.name)));
    if (!list.length) box.appendChild(h("div", { class: "empty" }, t("noItems")));
    for (const u of list) {
      const rn = h("div", { class: "mu" });
      box.appendChild(h("div", { class: "card" }, h("div", { class: "row" }, h("div", { style: "flex:1" }, h("div", { class: "big", style: "font-size:15px;margin:0" }, u.name), h("div", { class: "mu", style: "direction:ltr;text-align:start" }, u.uni + " · " + u.email), rn),
        h("span", { class: "pill " + (u.status === "approved" ? "g" : u.status === "pending" ? "" : "r") + " fix" }, ({approved:"مقبول",pending:"بانتظار",rejected:"مرفوض",blocked:"محظور"})[u.status]||u.status)), h("div", { class: "row", style: "margin-top:10px" }, uActions(u))));
      DB.getDoc("roster/" + u.uni).then(r => { rn.textContent = r ? t("rosterName") + ": " + r.name : ""; }).catch(() => { });
    }
  } else if (LT === "roster") rosterTab(box); else adminTab(box);
}
function uActions(u) {
  const A = [];
  const setSt = async st => { try { const upd = { status: st }; if (st === "approved") { const r = await DB.getDoc("roster/" + u.uni); if (r && r.name) upd.name = r.name; } await DB.updateDoc("users/" + u.id, upd); } catch (e) { toast(errMsg(e)); } };
  if (u.status === "pending") A.push(h("button", { class: "btn sm", onclick: () => setSt("approved") }, t("approve")), h("button", { class: "btn sm dng", onclick: () => setSt("rejected") }, t("reject")));
  else {
    A.push(h("button", { class: "btn sm sec", onclick: () => setSt(u.status === "approved" ? "blocked" : "approved") }, u.status === "approved" ? t("block") : t("unblock")));
    A.push(h("button", { class: "btn sm dng", onclick: async () => { if (!confirm(t("remove") + "?")) return; try { await DB.batch([{ op: "delete", path: "users/" + u.id }, { op: "update", path: "roster/" + u.uni, data: { claimedBy: null } }]); } catch (e) { toast(errMsg(e)); } } }, t("remove")));
  }
  return A;
}
function parseRoster(text) {
  const rows = [], seen = new Set(); let dup = 0;
  digits(text).split(/\r?\n/).forEach(line => {
    line = line.trim(); if (!line) return;
    const m = line.match(/^(\d{3,})[\s,;\t:.\-]+(.+)$/) || line.match(/^(.+?)[\s,;\t]+(\d{3,})$/); if (!m) return;
    let uni, name; if (/^\d+$/.test(m[1])) { uni = m[1]; name = m[2]; } else { uni = m[2]; name = m[1]; }
    name = name.replace(/[,;\t]+/g, " ").replace(/\s+/g, " ").trim(); if (!name) return;
    if (seen.has(uni)) { dup++; return; } seen.add(uni); rows.push({ uni, name });
  });
  return { rows, dup };
}
async function rosterTab(box) {
  const ta = h("textarea", { class: "inp", style: "min-height:160px", dir: "auto" }), out = h("div"), pv = h("button", { class: "btn sec" }, t("preview")), go = h("button", { class: "btn" }, t("importB")); go.disabled = true; let parsed = null, exist = [];
  const stat = h("div", { class: "mu", style: "margin:10px 4px" });
  try { exist = await DB.getCol("roster"); stat.textContent = exist.length + " · " + t("claimed") + ": " + exist.filter(r => r.claimedBy).length + " · " + t("free") + ": " + exist.filter(r => !r.claimedBy).length; } catch (e) { }
  pv.onclick = () => {
    const p = parseRoster(ta.value); parsed = p; const claimed = new Set(exist.filter(r => r.claimedBy).map(r => r.id)); const ok = p.rows.filter(r => !claimed.has(r.uni)); parsed.ok = ok;
    out.replaceChildren(h("div", { class: "ok" }, ok.length + " " + t("rows") + " · " + (p.rows.length - ok.length) + " " + t("skip") + " · " + p.dup + " " + t("dup")), h("div", { class: "card", style: "margin:8px 0" }, ok.slice(0, 8).map(r => h("div", { class: "mu", dir: "auto" }, r.uni + "  " + r.name)), ok.length > 8 ? h("div", { class: "mu" }, "…") : null)); go.disabled = !ok.length;
  };
  go.onclick = async () => { go.disabled = true; try { await DB.batch(parsed.ok.map(r => ({ op: "set", path: "roster/" + r.uni, data: { name: r.name, nameN: normN(r.name), major: "mech", claimedBy: null } }))); toast("✓ " + parsed.ok.length); pLeader(); } catch (e) { toast(errMsg(e)); go.disabled = false; } };
  box.replaceChildren(h("div", { style: "padding:14px" }, h("div", { class: "mu" }, t("importT")), stat, ta, out, pv, go));
}
function adminTab(box) {
  const cand = S.users.filter(u => u.status === "approved" && u.id !== S.user.uid).sort((a, b) => String(a.name).localeCompare(String(b.name)));
  const nameOf = id => (S.users.find(u => u.id === id) || {}).name || id;
  box.replaceChildren(h("div", { class: "card" }, h("div", { class: "tag" }, t("owner")), h("div", { class: "big" }, nameOf(S.cfg.ownerUid)), h("div", { class: "tag", style: "margin-top:10px" }, t("coL")), h("div", { class: "big" }, S.cfg.coLeaderUid ? nameOf(S.cfg.coLeaderUid) : "—"),
    isOwner() && S.cfg.coLeaderUid ? h("button", { class: "btn sm dng", onclick: async () => { try { await DB.updateDoc("config/app", { coLeaderUid: null }); } catch (e) { toast(errMsg(e)); } } }, t("rmCo")) : null),
    isOwner() ? cand.map(u => h("div", { class: "card" }, h("div", { class: "big", style: "font-size:15px;margin:0" }, u.name), h("div", { class: "mu" }, u.uni), h("div", { class: "row", style: "margin-top:10px" },
      h("button", { class: "btn sm sec", onclick: async () => { try { await DB.updateDoc("config/app", { coLeaderUid: u.id }); } catch (e) { toast(errMsg(e)); } } }, t("setCo")),
      h("button", { class: "btn sm dng", onclick: async () => { if (confirm(t("transferQ")) && confirm(t("transferQ"))) { try { await DB.updateDoc("config/app", { ownerUid: u.id }); S.page = "home"; } catch (e) { toast(errMsg(e)); } } } }, t("transfer"))))) : null);
}
/* ---------- boot ---------- */
function startData() {
  clearSubs(); const er = () => { };
  S.unsub.push(DB.watchDoc("config/app", c => { S.cfg = c; watchLeaderData(); route(); }, er));
  S.unsub.push(DB.watchCol("posts", { order: "createdAt", dir: "desc", limit: 30 }, l => { S.posts = l; updBell(); if (S.page === "home") route(); }, er));
  S.unsub.push(DB.watchCol("reacts", null, l => { S.reacts = l; if (S.page === "home" && !document.querySelector(".rpick")) route(); }, er));
  S.unsub.push(DB.watchCol("comments", { order: "createdAt", dir: "desc", limit: 300 }, l => { S.comments = l; if (document.querySelector(".cmx")) cmRender(); else if (S.page === "home" && !document.querySelector(".rpick") && !document.querySelector(".modal")) route(); }, er));
  S.unsub.push(DB.watchCol("schedule", null, l => { S.sched = l; if (["home", "lect", "labs"].includes(S.page)) route(); }, er));
  S.unsub.push(DB.watchCol("exams", null, l => { S.exams = l; if (S.page === "exams") route(); }, er));
  S.unsub.push(DB.watchCol("files", null, l => { S.files = l; if (["home", "lib"].includes(S.page)) route(); }, er));
}
let leaderSub = null;
function watchLeaderData() { if (isLeader() && !leaderSub) { leaderSub = DB.watchCol("users", null, l => { S.users = l; if (S.page === "leader") pLeader(); }, () => { }); S.unsub.push(leaderSub); } }
let profUnsub = null;
function onUser(u) {
  S.user = u; clearSubs(); leaderSub = null; if (profUnsub) { try { profUnsub(); } catch (e) { } profUnsub = null; }
  S.prof = undefined; S.cfg = null; S.posts = []; S.reacts = []; S.comments = []; S.sched = []; S.exams = []; S.files = []; S.users = []; S.page = "home";
  if (!u) { authScreen(AUTH); return; }
  profUnsub = DB.watchDoc("users/" + u.uid, p => {
    const was = S.prof; S.prof = p;
    if (!p) { if (SETUP) setupScreen(); else profileForm(); return; }
    if (WELCOME && p.status === "approved") welcome(p);
    if (p.status === "approved" && !S.unsub.length) startData();
    if (p.status !== "approved" && S.unsub.length) { clearSubs(); leaderSub = null; }
    route();
  }, e => { setScreen(h("div", { class: "scr" }, logoBlock(), h("div", { class: "err" }, errMsg(e)), h("button", { class: "btn sec", onclick: () => DB.signOut() }, t("logout")))); });
}
setInterval(() => { if (S.prof && S.prof.status === "approved" && ["home", "exams"].includes(S.page) && !document.querySelector(".modal") && !document.querySelector(".drawer")) { const y = main && main.scrollTop; route(); if (main && y) main.scrollTop = y; } }, 60000);
addEventListener("online", () => { S.online = true; const o = $("#off"); if (o) o.classList.add("hide"); });
addEventListener("offline", () => { S.online = false; const o = $("#off"); if (o) o.classList.remove("hide"); });
if ("serviceWorker" in navigator && !DEMO && !new URLSearchParams(location.search).get("emu")) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => { }));
(async () => {
  applyLook(); const intro = runIntro();
  if (MODE === "unconfigured") { await intro; setScreen(h("div", { class: "scr" }, logoBlock(), h("div", { class: "err" }, t("needSetup")))); return; }
  try { await DB.init(); } catch (e) { await intro; setScreen(h("div", { class: "scr" }, logoBlock(), h("div", { class: "err" }, t("e_net")))); return; }
  let first = true; DB.onAuth(async u => { if (first) { first = false; await intro; if (u) WELCOME = true; } onUser(u); });
})();

/* comments + share */
let CMP = null;
function cmOpen(p) { CMP = p; const box = h("div", { class: "cmx" }); const m = modal(t("cmT"), [box]); m.el.querySelector(".ic").addEventListener("click", () => { CMP = null; }); cmRender(); }
function cmRender() {
  const box = document.querySelector(".cmx"); if (!box || !CMP) return;
  const old = box.querySelector("textarea"), keep = old ? old.value : "";
  const list = S.comments.filter(c => c.p === CMP.id).sort((a, b) => a.createdAt - b.createdAt);
  const ta = h("textarea", { class: "inp", placeholder: t("cmPh"), maxlength: 500, style: "min-height:60px" }); ta.value = keep;
  const send = h("button", { class: "btn", onclick: async () => {
    const v = ta.value.trim(); if (!v) return; send.disabled = true;
    ta.value = ""; try { await DB.setDoc("comments/" + DB.newId("comments"), { p: CMP.id, u: S.user.uid, name: S.prof.name, text: v.slice(0, 500), createdAt: Date.now() }); } catch (e) { ta.value = v; toast(errMsg(e)); }
    send.disabled = false; } }, t("cmSend"));
  box.replaceChildren(
    list.length ? list.map(c => h("div", { class: "card", style: "margin:8px 0" },
      h("div", { class: "row" }, h("div", { class: "mu" }, c.name + " · " + new Date(c.createdAt).toLocaleString(lang === "ar" ? "ar-EG" : "en-GB", { dateStyle: "short", timeStyle: "short" }) + (c.edited ? " ✎" : "")),
        h("div", { class: "fix" }, c.u === S.user.uid ? h("button", { class: "x", onclick: async () => { const v = prompt(t("edit"), c.text); if (v && v.trim() && v.trim() !== c.text) { try { await DB.updateDoc("comments/" + c.id, { text: v.trim().slice(0, 500), edited: true }); } catch (e) { toast(errMsg(e)); } } } }, "✎") : null,
          (c.u === S.user.uid || isLeader()) ? h("button", { class: "x", onclick: async () => { if (confirm(t("del1") + "?")) { try { await DB.delDoc("comments/" + c.id); } catch (e) { toast(errMsg(e)); } } } }, "✕") : null)),
      h("div", { class: "txt" }, c.text))) : h("div", { class: "empty" }, t("cmNone")),
    h("div", { style: "margin-top:12px" }, ta, send));
}
function sharePost(p) {
  const url = location.origin + location.pathname, body = ((p.text || "").slice(0, 400) + (p.video && okUrl(p.video) ? "\n" + p.video : "")).trim(), txt = (body ? body + "\n\n" : "") + "ENM/26 · " + url;
  if (navigator.share) { navigator.share({ text: txt }).catch(() => { }); return; }
  const q = encodeURIComponent(txt);
  const m = modal(t("share"), [h("div", { class: "chips", style: "flex-direction:column" },
    h("a", { class: "chip", href: "https://wa.me/?text=" + q, target: "_blank", rel: "noopener noreferrer" }, "🟢 " + t("shWa")),
    h("a", { class: "chip", href: "https://t.me/share/url?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(body || "ENM/26"), target: "_blank", rel: "noopener noreferrer" }, "🔵 " + t("shTg")),
    h("button", { class: "chip", onclick: async () => { try { await navigator.clipboard.writeText(txt); toast(t("copied")); m.close(); } catch (e) { } } }, "📋 " + t("shCp")))]);
}
