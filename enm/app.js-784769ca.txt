import {createAttendance} from "./attendance.js";
import { backend as DB, MODE, DEMO } from "./data.js";
const $ = (s, r = document) => r.querySelector(s);
const root = $("#root");
/* ---------- i18n ---------- */
const L = {
ar: { chatT: "غرفة الدردشة", chatPh: "اكتب رسالة...", chatClosedT: "الغرفة مغلقة الآن", chatMutedT: "يمكنك قراءة الرسائل فقط لأن حسابك مكتوم في الغرفة.", chatEmpty: "لا توجد رسائل حتى الآن. ابدأ المحادثة.", chatOlder: "تحميل الأقدم", closeRoom: "إغلاق الغرفة", openRoom: "فتح الغرفة", mute: "كتم", unmute: "إلغاء الكتم", muted: "مكتوم", attach: "إرفاق", max10: "الحد 10 ملفات في الرسالة", tapLoad: "اضغط للتحميل", bigImg: "الصورة كبيرة جداً", bigPdf2: "يتجاوز ملف PDF ‏450 كيلوبايت. استخدم رابطًا.", voters: "من صوّت", sending: "جارٍ الإرسال...", pinT: "مثبت", pinB: "تثبيت", unpin: "إلغاء التثبيت", newB: "جديد", polls: "استطلاعات", newPoll: "استطلاع جديد", pq: "السؤال", popt: "الخيارات (واحد في كل سطر، من 2 إلى 6)", vts: "صوت", closed: "مغلق", close: "إغلاق", reopen: "فتح", srch: "ابحث في المكتبة...", gAll: "Google", gPdf: "Google PDF", gBook: "كتب", gSch: "أبحاث", gHint: "أدخل اسم الكتاب", gNote: "تُفتح النتائج في Google خارج التطبيق.", bigLib: "يتجاوز الملف 20 ميغابايت. استخدم رابط Google Drive.", upl: "جارٍ الرفع", dlFail: "تعذّر التنزيل. حاول مجددًا.", upFail: "تعذّر رفع الملف ولم يُحفظ.", cxl: "ملغاة", instBtn: "تثبيت التطبيق", muteQ: "كتم {n} من الدردشة؟", unmuteQ: "إلغاء كتم {n}؟", mlist: "المستخدمون المكتومون", unmuteAll: "إلغاء كتم الجميع", noMuted: "لا يوجد مستخدمون مكتومون", saveImg: "حفظ الصورة", themeT: "المظهر", chatBgT: "خلفية الدردشة (على هاتفك فقط)", pickImg: "اختر صورة", rmImg: "إزالة", bgFail: "تعذّر حفظ الصورة. جرّب صورة أخرى.", th_dark: "داكن", th_light: "فاتح", th_midnight: "منتصف الليل", th_amoled: "أسود", th_plum: "بنفسجي", th_sand: "رملي", instT: "ثبّت التطبيق على هاتفك لفتحه من الشاشة الرئيسية", instIos: "اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية»", pst: "مؤجلة", stLbl: "حالة المحاضرة (للمرة القادمة فقط)", stNone: "عادية", chg: "تغييرات في الجدول", filesT: "الملفات", sumT: "الملخصات", sumNew: "ملخص جديد", sumTitle: "عنوان الملخص", sumText: "نص الملخص", sumLink: "رابط (اختياري)", sumPend: "قيد المراجعة الاعتماد", sumOk: "اعتماد", sumSent: "أُرسل الملخص إلى القائد وسيظهر للجميع بعد الاعتماد.", sumWait: "ملخصات تنتظر الاعتماد", upc: "الامتحانات والتسليمات القادمة", remOn: "فعّل التنبيهات", remDone: "التنبيهات مفعّلة قبل المحاضرة بساعة، ما دام التطبيق مفتوحًا", remDen: "التنبيهات محجوبة من إعدادات المتصفح", remExam: "امتحان أو تسليم خلال 24 ساعة", pErr: "اكتب سؤالًا وخيارين على الأقل.", cm: "تعليق", cmT: "التعليقات", cmNone: "لا توجد تعليقات", cmPh: "اكتب تعليق...", cmSend: "إرسال", edit: "تعديل", share: "مشاركة", shWa: "واتساب", shTg: "تيليجرام", shCp: "نسخ", copied: "تم النسخ", cohort: "هندسة ميكانيكية · دفعة 2026", email: "البريد الإلكتروني", pw: "كلمة السر", pw2: "تأكيد كلمة السر", login: "دخول", newq: "طالب جديد؟", regnow: "سجّل الآن", haveq: "هل لديك حساب؟", forgot: "نسيت كلمة السر", warn: "⚠️ التطبيق مخصص لطلاب الهندسة الميكانيكية دفعة 2026 فقط. تُطابَق بيانات التسجيل مع قائمة الدفعة، وتُرفض البيانات غير المطابقة.",
 fname: "الاسم كما في القائمة", uni: "الرقم الجامعي", major: "التخصص", mech: "هندسة ميكانيكية", send: "إرسال طلب التسجيل", wait: "طلبك قيد المراجعة", waitT: "يمكنك فتح جميع الصفحات بعد موافقة القائد. يمكنك إغلاق التطبيق والعودة لاحقًا.", rej: "لم تتم الموافقة على الحساب", rejT: "تواصل مع قائد الدفعة.", blk: "الحساب موقوف", logout: "تسجيل الخروج",
 att: "الحضور", chatTab: "الدردشة", home: "الرئيسية", lect: "المحاضرات", labs: "المختبرات", exams: "الامتحانات", lib: "المكتبة", settings: "الإعدادات", profile: "الملف الشخصي", leader: "لوحة القائد", lang: "اللغة", dark: "الوضع الداكن", del: "حذف الحساب", delq: "هل تريد حذف حسابك نهائيًا؟ ستُحذف بياناتك ولا يمكن استعادتها.", delpw: "اكتب كلمة السر للتأكيد", cancel: "إلغاء", save: "حفظ", del1: "حذف",
 nextL: "المحاضرة القادمة", today: "محاضرات اليوم", noToday: "لا توجد محاضرات اليوم", posts: "آخر الأخبار", noPosts: "لا توجد أخبار حتى الآن", after: "بعد", d: "يوم", h: "س", m: "د", room: "القاعة / المكان", doctor: "الدكتور", subject: "المادة", note: "ملاحظة", start: "من", end: "إلى", day: "اليوم", kind: "النوع", date: "التاريخ والوقت", title: "العنوان", exam: "امتحان", assign: "تسليم", noItems: "لا توجد بيانات", newPost: "خبر جديد", text: "النص", photos: "صور (حتى 3)", pdf: "ملف PDF صغير", vlink: "رابط فيديو (YouTube / Google Drive)", loc: "الموقع", locBtn: "📍 موقعي الحالي", locLink: "أو رابط خريطة", locLabel: "اسم المكان", publish: "نشر", link: "رابط", open: "فتح", bigPdf: "الملف كبير. استخدم رابط Google Drive بدلًا منه (الحد نحو 500 كيلوبايت).",
 photoRule: "يجب أن تكون خلفية الصورة بيضاء", photoBad: "رُفضت الصورة لأن خلفيتها ليست بيضاء.", photoOk: "تم تحديث الصورة", changePhoto: "تغيير الصورة", rmPhoto: "إزالة الصورة",
 pend: "الطلبات", studs: "الطلبة", roster: "القائمة", admin: "الإدارة", approve: "قبول", reject: "رفض", block: "إيقاف", unblock: "إلغاء الإيقاف", remove: "حذف الطالب", rosterName: "الاسم في القائمة", importT: "الصق القائمة: كل سطر «رقم جامعي، الاسم»", importB: "استيراد القائمة", preview: "معاينة", rows: "سطر صالح", skip: "متخطى (مسجل)", dup: "مكرر", claimed: "مسجل", free: "غير مسجل", coL: "مساعد القائد (واحد)", setCo: "تعيين مساعد", rmCo: "إلغاء المساعد", transfer: "نقل الملكية", transferQ: "هل تريد نقل ملكية التطبيق إلى هذا الشخص؟ ستفقد صلاحيات المالك.", ownerNoDel: "لا يمكن للمالك حذف حسابه. انقل الملكية إلى شخص آخر أولًا.", owner: "المالك", coLeader: "مساعد",
 e_creds: "البريد الإلكتروني أو كلمة المرور غير صحيحة.", e_inuse: "البريد مسجل من قبل. جرّب «دخول».", e_weak: "يجب أن تتكون كلمة المرور من ستة أحرف على الأقل.", e_net: "لا يوجد اتصال بالإنترنت.", e_reg: "رُفض التسجيل: قد لا يطابق الاسم أو الرقم الجامعي أو التخصص قائمة الدفعة، أو قد يكون الرقم مرتبطًا بحساب آخر، أو لم تُرفع القائمة بعد. راجع البيانات أو تواصل مع القائد. لم تُحفظ أي بيانات.", e_gen: "حدث خطأ. حاول مجددًا.", e_perm: "ليس لديك إذن بتنفيذ هذا الإجراء.", e_empty: "املأ جميع الحقول.", e_pw: "كلمتا السر غير متطابقتين.", e_uni: "يجب أن يتكوّن الرقم الجامعي من أرقام فقط.",
 resetSent: "أُرسلت رسالة إلى بريدك الإلكتروني.", offline: "لا يوجد اتصال: تُعرض آخر بيانات محفوظة", needSetup: "لم يُربط التطبيق بقاعدة البيانات بعد.", compl: "أكمل التسجيل", complT: "أُنشئ حسابك، لكن لم تُحفظ بياناتك. أدخل الاسم والرقم الجامعي.",
 setup: "إعداد المالك", setupT: "في الإعداد الأول: سجّل بالبريد المخصص للمالك، ثم أكّد عنوان البريد من الرسالة الواردة، وأنشئ التطبيق.", verifyChk: "تحققت من البريد", createApp: "إنشاء التطبيق", needVerify: "لم يُؤكّد عنوان البريد بعد. افتح الرسالة واضغط على الرابط.", resend: "إعادة إرسال الرسالة", setupDone: "تم الإعداد", openReg: "تسجيل مفتوح مؤقت", openRegT: "يمكن للطالب الدخول مباشرة بعد التسجيل دون مطابقة قائمة الدفعة. بعد استيراد القائمة، أوقف هذا الخيار واضغط على «مطابقة المسجلين» في تبويب القائمة.", matchB: "مطابقة المسجلين مع القائمة", matchRes: "مطابق: {a}، غير مطابق: {b}", matchNone: "لا توجد حسابات تحتاج إلى المطابقة.", autoAp: "قبول تلقائي للطلاب", autoApT: "يمكن للطالب المطابق للقائمة الدخول مباشرة دون موافقتك. يمكنك حذف حساب أي طالب أو إيقافه لاحقًا.", on: "مفعّل", off: "متوقف", ownerLink: "أنا مالك التطبيق (إعداد أول مرة فقط)", backReg: "أنا طالب، رجوع للتسجيل", setupDenied: "رفض الخادم الإعداد. الأسباب المحتملة: (1) البريد الإلكتروني لا يطابق بريد المالك المحدد في القواعد، (2) أُعدّ التطبيق سابقًا بحساب آخر، (3) لم تُنشر القواعد الجديدة. التقط صورة للشاشة وأرسلها.",
 sat: "السبت", sun: "الأحد", mon: "الاثنين", tue: "الثلاثاء", wed: "الأربعاء", thu: "الخميس", fri: "الجمعة", skip: "اضغط للتخطي" },
en: { chatT: "Chat room", chatPh: "Write a message...", chatClosedT: "The room is closed right now", chatMutedT: "You are muted in the room. You can read only.", chatEmpty: "No messages yet. Start the chat!", chatOlder: "Load older", closeRoom: "Close room", openRoom: "Open room", mute: "Mute", unmute: "Unmute", muted: "Muted", attach: "Attach", max10: "Max 10 files per message", tapLoad: "Tap to load", bigImg: "Image too large", bigPdf2: "PDF larger than 450 KB. Use a link.", voters: "Who voted", sending: "Sending...", pinT: "Pinned", pinB: "Pin", unpin: "Unpin", newB: "New", polls: "Polls", newPoll: "New poll", pq: "Question", popt: "Options (one per line, 2 to 6)", vts: "votes", closed: "Closed", close: "Close", reopen: "Reopen", srch: "Search the library...", gAll: "Google", gPdf: "Google PDF", gBook: "Books", gSch: "Scholar", gHint: "Type the book name above", gNote: "Results open in Google outside the app.", bigLib: "File is over 20 MB. Use a Drive link.", upl: "Uploading", dlFail: "Download failed, try again.", upFail: "Upload failed, nothing was saved.", cxl: "Cancelled", instBtn: "Install app", muteQ: "Mute {n} in chat?", unmuteQ: "Unmute {n}?", mlist: "Muted", unmuteAll: "Unmute everyone", noMuted: "Nobody is muted", saveImg: "Save image", themeT: "Theme", chatBgT: "Chat background (this phone only)", pickImg: "Choose image", rmImg: "Remove", bgFail: "Could not save the image, try another one.", th_dark: "Dark", th_light: "Light", th_midnight: "Midnight", th_amoled: "Black", th_plum: "Plum", th_sand: "Sand", instT: "Install the app on your phone so it opens like any other app", instIos: "Tap Share, then \"Add to Home Screen\"", pst: "Postponed", stLbl: "Class status (next one only)", stNone: "Normal", chg: "Schedule changes", filesT: "Files", sumT: "Summaries", sumNew: "New summary", sumTitle: "Summary title", sumText: "Summary text", sumLink: "Link (optional)", sumPend: "Awaiting approval", sumOk: "Approve", sumSent: "Sent to the leader. It shows to everyone after approval.", sumWait: "Summaries awaiting approval", upc: "Upcoming exams and deadlines", remOn: "Enable reminders", remDone: "Reminders on (1 hour before class, app must be open)", remDen: "Notifications are blocked in browser settings", remExam: "Exam or deadline within 24 hours", pErr: "Enter a question and at least 2 options.", cm: "Comment", cmT: "Comments", cmNone: "No comments", cmPh: "Write a comment...", cmSend: "Send", edit: "Edit", share: "Share", shWa: "WhatsApp", shTg: "Telegram", shCp: "Copy", copied: "Copied", cohort: "Mechanical Engineering · Class of 2026", email: "Email", pw: "Password", pw2: "Confirm password", login: "Sign in", newq: "New student?", regnow: "Register now", haveq: "Have an account?", forgot: "Forgot password", warn: "⚠️ This app is only for Mechanical Engineering class of 2026 students. Registration is checked against the cohort roster; non-matching data is rejected.",
 fname: "Name as in the roster", uni: "University number", major: "Major", mech: "Mechanical Engineering", send: "Send registration request", wait: "Your request is under review", waitT: "Once the leader approves, all pages open. You can close the app and come back.", rej: "Account was not approved", rejT: "Contact the cohort leader.", blk: "Account suspended", logout: "Log out",
 att: "Attendance", chatTab: "Chat", home: "Home", lect: "Lectures", labs: "Labs", exams: "Exams", lib: "Library", settings: "Settings", profile: "Profile", leader: "Leader panel", lang: "Language", dark: "Dark mode", del: "Delete account", delq: "Delete the account permanently? Your data is erased.", delpw: "Enter your password to confirm", cancel: "Cancel", save: "Save", del1: "Delete",
 nextL: "Next lecture", today: "Today's lectures", noToday: "No lectures today", posts: "Latest news", noPosts: "No posts yet", after: "in", d: "d", h: "h", m: "m", room: "Room / place", doctor: "Instructor", subject: "Subject", note: "Note", start: "From", end: "To", day: "Day", kind: "Type", date: "Date & time", title: "Title", exam: "Exam", assign: "Deadline", noItems: "Nothing here yet", newPost: "New post", text: "Text", photos: "Photos (up to 3)", pdf: "Small PDF", vlink: "Video link (YouTube / Drive)", loc: "Location", locBtn: "📍 My location", locLink: "or a map link", locLabel: "Place name", publish: "Publish", link: "Link", open: "Open", bigPdf: "File too large. Use a Drive link instead (limit about 500 KB).",
 photoRule: "Photo must have a white background", photoBad: "Photo rejected: the background must be white.", photoOk: "Photo updated", changePhoto: "Change photo", rmPhoto: "Remove photo",
 pend: "Requests", studs: "Students", roster: "Roster", admin: "Admin", approve: "Approve", reject: "Reject", block: "Suspend", unblock: "Unsuspend", remove: "Remove student", rosterName: "Roster name", importT: "Paste the roster: one line per student «number, name»", importB: "Import roster", preview: "Preview", rows: "valid rows", skip: "skipped (registered)", dup: "duplicates", claimed: "registered", free: "not registered", coL: "Co-leader (one)", setCo: "Set co-leader", rmCo: "Remove co-leader", transfer: "Transfer ownership", transferQ: "Transfer app ownership to this person? You lose owner rights.", ownerNoDel: "The owner cannot delete their account. Transfer ownership to someone else first.", owner: "Owner", coLeader: "Co-leader",
 e_creds: "Wrong email or password.", e_inuse: "Email already registered. Try signing in.", e_weak: "Password must be at least 6 characters.", e_net: "No internet connection.", e_reg: "Registration rejected: name, university number or major does not match the roster, or the number is already registered, or the cohort roster has not been loaded yet. Check the data or contact the leader. Nothing was saved.", e_gen: "Something went wrong. Try again.", e_perm: "You do not have permission for this action.", e_empty: "Fill all fields.", e_pw: "Passwords do not match.", e_uni: "University number must be digits only.",
 resetSent: "A message was sent to your email.", offline: "Offline: showing last saved data", needSetup: "The app is not connected to the database yet.", compl: "Complete registration", complT: "Your account exists but your details were not saved. Enter name and university number.",
 setup: "Owner setup", setupT: "First time: register with the owner email, verify it from the email you receive, then create the app.", verifyChk: "I verified the email", createApp: "Create the app", needVerify: "Email not verified yet. Open the message and press the link.", resend: "Resend message", setupDone: "Setup done", openReg: "Temporary open registration", openRegT: "Students enter right after registering without the cohort roster. After importing the roster, switch this off and tap Match registered students in the Roster tab.", matchB: "Match registered students to roster", matchRes: "Matched: {a}, unmatched: {b}", matchNone: "No registered students need matching.", autoAp: "Auto-approve students", autoApT: "A student who matches the roster enters right away without your approval. You can still remove or suspend anyone.", on: "On", off: "Off", ownerLink: "I am the app owner (first-time setup only)", backReg: "I am a student, back to registration", setupDenied: "The server refused setup. Possible reasons: (1) the email above is not the owner email in the rules, (2) setup was already done with another account, (3) the new rules are not published. Send a screenshot.",
 sat: "Sat", sun: "Sun", mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", skip: "Tap to skip" }
};
let lang = localStorage.getItem("enm_lang") || "ar", theme = localStorage.getItem("enm_theme") || "dark";
const t = k => (L[lang][k] ?? L.ar[k] ?? k);
const DAYS = [6, 0, 1, 2, 3, 4, 5];
const DN = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const PRESETS = {
  dark: { b: "dark", sw: ["#080f0f", "#19c7a8"] }, light: { b: "light", sw: ["#f1f7f6", "#0e9f86"] },
  midnight: { b: "dark", v: { "--bg": "#0a1020", "--card": "#121a2e", "--bd": "#1f2b47", "--fg": "#e6ecfa", "--mu": "#8d9bbd", "--ac": "#5b9dff", "--ac2": "#a9ccff", "--on": "#04122b" } },
  amoled: { b: "dark", v: { "--bg": "#000000", "--card": "#0d0d0d", "--bd": "#222222" } },
  plum: { b: "dark", v: { "--bg": "#120a1a", "--card": "#1b1226", "--bd": "#2d2040", "--fg": "#f0e8f7", "--mu": "#a395b5", "--ac": "#b388ff", "--ac2": "#dcc8ff", "--on": "#1a0b33" } },
  sand: { b: "light", v: { "--bg": "#f7f1e6", "--card": "#ffffff", "--bd": "#e7dcc6", "--fg": "#2a2418", "--mu": "#7a6e55", "--ac": "#b7791f", "--ac2": "#d9a441", "--on": "#ffffff" } }
};
Object.values(PRESETS).forEach(p => { if (!p.sw) p.sw = [p.v["--bg"], p.v["--ac"] || "#19c7a8"]; });
const PVARS = ["--bg", "--card", "--bd", "--fg", "--mu", "--ac", "--ac2", "--on"];
let preset = localStorage.getItem("enm_preset") || (theme === "light" ? "light" : "dark"); if (!PRESETS[preset]) preset = "dark";
function applyLook() {
  const P = PRESETS[preset] || PRESETS.dark; theme = P.b;
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  { const ic = document.body.classList.contains("inchat"); document.body.className = theme + (ic ? " inchat" : ""); } PVARS.forEach(k => document.body.style.removeProperty(k)); if (P.v) for (const k in P.v) document.body.style.setProperty(k, P.v[k]);
  $("#tc").content = (P.v && P.v["--bg"]) || (theme === "dark" ? "#080f0f" : "#f1f7f6");
  try { const bg = localStorage.getItem("enm_chatbg"); if (bg) document.documentElement.style.setProperty("--cbg", "url(" + bg + ")"); else document.documentElement.style.removeProperty("--cbg"); } catch (e) { }
  localStorage.setItem("enm_lang", lang); localStorage.setItem("enm_theme", theme); localStorage.setItem("enm_preset", preset);
}
/* ---------- helpers ---------- */
(function(){for(const n of ["replaceChildren","append"]){const o=Element.prototype[n];Element.prototype[n]=function(...a){return o.apply(this,a.flat(3).filter(x=>x!=null&&x!==false));};}})();
const ICONS = {"▧": "<path d='M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h-3z M21 14v7h-7'/>","⌂": "<path d=\"M3 11l9-8 9 8\"/><path d=\"M5 10v10h14V10\"/>", "▦": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"17\" rx=\"2\"/><path d=\"M3 9h18M8 2v4M16 2v4\"/>", "⚗": "<path d=\"M9 3h6M10 3v6L4 19a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 19l-6-10V3\"/>", "⏳": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "📚": "<path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z\"/><path d=\"M20 17v4H6.5A2.5 2.5 0 0 1 4 18.5\"/>", "☰": "<path d=\"M4 6h16M4 12h16M4 18h16\"/>", "🔔": "<path d=\"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9\"/><path d=\"M13.7 21a2 2 0 0 1-3.4 0\"/>", "✕": "<path d=\"M6 6l12 12M18 6L6 18\"/>", "✓": "<path d=\"M5 12l5 5 10-11\"/>", "✎": "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\"/>", "📎": "<path d=\"M21 11l-9 9a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8\"/>", "➤": "<path d=\"M22 2L11 13\"/><path d=\"M22 2l-7 20-4-9-9-4z\"/>", "🔒": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>", "🔓": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 7.5-2\"/>", "🔇": "<path d=\"M11 5L6 9H2v6h4l5 4z\"/><path d=\"M23 9l-6 6M17 9l6 6\"/>", "🔊": "<path d=\"M11 5L6 9H2v6h4l5 4z\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14\"/>", "👁": "<path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "🖼": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1.5\"/><path d=\"M21 15l-5-5L5 21\"/>", "📄": "<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6M8 13h8M8 17h8\"/>", "📝": "<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6M8 13h8M8 17h8\"/>", "📌": "<path d=\"M12 17v5M9 3h6l-1 7 3 3v2H7v-2l3-3z\"/>", "📍": "<path d=\"M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>", "↗": "<path d=\"M7 17L17 7M7 7h10v10\"/>", "🔗": "<path d=\"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7\"/>", "👤": "<path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>", "🛠": "<path d=\"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z\"/>", "⚙": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z\"/>", "🌙": "<path d=\"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z\"/>", "↪": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9\"/>", "🗑": "<path d=\"M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6\"/>", "📋": "<rect x=\"9\" y=\"9\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/>", "📊": "<path d=\"M18 20V10M12 20V4M6 20v-6\"/>", "🎬": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M10 8l6 4-6 4z\" fill=\"currentColor\"/>", "⚠": "<path d=\"M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z\"/><path d=\"M12 9v4M12 17h.01\"/>", "✋": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9 9l6 6M15 9l-6 6\"/>", "⛔": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M5.6 5.6l12.8 12.8\"/>", "🟢": "<circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"#25d366\" stroke=\"none\"/>", "🔵": "<circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"#2aabee\" stroke=\"none\"/>", "💬": "<path d=\"M12 2C6.48 2 2 6.14 2 11.25c0 2.9 1.45 5.47 3.72 7.16V22l3.4-1.87c.9.25 1.86.38 2.88.38 5.52 0 10-4.14 10-9.25S17.52 2 12 2z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M5.8 13.8l4.3-5.4 2.6 2.6 4.3-2.6-4.3 5.4-2.6-2.6z\" fill=\"var(--card)\" stroke=\"none\"/>"};
const ICON_RE = new RegExp("(" + Object.keys(ICONS).join("|") + ")\\uFE0F?", "g");
function svgIcon(k) { const e = document.createElement("span"); e.className = "svgi"; e.innerHTML = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[k] + "</svg>"; return e; }
function iconify(str) { if (!ICON_RE.test(str)) { ICON_RE.lastIndex = 0; return document.createTextNode(str); } ICON_RE.lastIndex = 0; const f = document.createDocumentFragment(); let last = 0, m; while ((m = ICON_RE.exec(str))) { if (m.index > last) f.appendChild(document.createTextNode(str.slice(last, m.index))); f.appendChild(svgIcon(m[1])); last = m.index + m[0].length; } if (last < str.length) f.appendChild(document.createTextNode(str.slice(last))); return f; }
function h(tag, a, ...kids) {
  const e = document.createElement(tag);
  if (a) for (const k in a) { const v = a[k]; if (v == null || v === false) continue; if (k === "class") e.className = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? "" : v); }
  kids.flat(2).forEach(c => { if (c == null || c === false) return; e.appendChild(typeof c === "string" || typeof c === "number" ? iconify(String(c)) : c); });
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
  const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, 256, 256); x.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 256, 256);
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
  return new Promise(resolve => {
    const el = $("#intro"), svg = $("#gsvg"), w = $("#iw");
    $("#ih").textContent = t("skip");
    drawGears(svg, .35);
    w.classList.add("on");
    let done = false;
    const end = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      el.classList.add("out");
      setTimeout(() => el.classList.add("hide"), 160);
      resolve();
    };
    const timer = setTimeout(end, 360);
    el.addEventListener("click", end, {once:true});
  });
}
/* ---------- state ---------- */
const S = { sumA: [], sumM: [], sumL: [], user: null, prof: undefined, cfg: null, unsub: [], posts: [], reacts: [], comments: [], polls: [], votes: [], myvotes: [], pcounts: [], sched: [], exams: [], files: [], users: [], page: "home", day: new Date().getDay(), online: navigator.onLine };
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
function profileForm(force) {
  const pend = JSON.parse(sessionStorage.getItem("enm_pending") || "{}");
  const nm = inp({ value: pend.name || "" }), un = inp({ inputmode: "numeric", dir: "ltr", value: pend.uni || "" }), msg = h("div"), go = h("button", { class: "btn" }, t("send"));
  go.onclick = async () => {
    msg.replaceChildren(); const uni = digits(un.value), name = nm.value.trim();
    if (!name || !uni) return msg.replaceChildren(h("div", { class: "err" }, t("e_empty")));
    if (!/^\d+$/.test(uni)) return msg.replaceChildren(h("div", { class: "err" }, t("e_uni")));
    go.disabled = true;
    try {
      const cf = await DB.getDoc("config/app").catch(() => null);
      const open = cf && cf.openReg === true;
      await DB.batch([
        { op: "set", path: "users/" + S.user.uid, data: { uni, name, nameN: normN(name), major: "mech", email: S.user.email, photo: null, lang, status: open || (cf && cf.autoApprove === true) ? "approved" : "pending", createdAt: Date.now() } },
        ...(open ? [] : [{ op: "update", path: "roster/" + uni, data: { claimedBy: S.user.uid } }])]);
      sessionStorage.removeItem("enm_pending");
    } catch (e) { msg.replaceChildren(h("div", { class: "err" }, /permission/.test((e && e.code) || "") ? t("e_reg") : errMsg(e))); }
    go.disabled = false;
  };
  setScreen(h("div", { class: "scr" }, logoBlock(), h("div", { class: "sub", style: "margin-top:14px;font-weight:700" }, t("compl")), h("div", { class: "sub" }, t("complT")), h("div", { class: "warn" }, t("warn")),
    fld(t("fname"), nm), fld(t("uni"), un), fld(t("major"), inp({ readonly: true, value: t("mech") })), msg, go,
    h("div", { class: "lnk" }, h("button", { onclick: () => DB.signOut() }, t("logout"))), langToggle()));
  if (pend.name && pend.uni && (!SETUP || force)) setTimeout(() => go.onclick(), 50);
}
let SETUPERR = null;
function setupScreen() {
  const nm = inp({}), msg = h("div"), go = h("button", { class: "btn" }, t("createApp")), chk = h("button", { class: "btn sec" }, t("verifyChk")), rs = h("button", { class: "btn sec" }, t("resend"));
  rs.onclick = async () => { try { await DB.verifyEmail(); msg.replaceChildren(h("div", { class: "ok" }, t("resetSent"))); } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); } };
  chk.onclick = async () => { try { S.user = await DB.reload(); msg.replaceChildren(h("div", { class: S.user.verified ? "ok" : "err" }, S.user.verified ? "✓" : t("needVerify"))); } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); } };
  go.onclick = async () => {
    try {
      S.user = await DB.reload(); if (!S.user.verified) return msg.replaceChildren(h("div", { class: "err" }, t("needVerify")));
      if (!nm.value.trim()) return msg.replaceChildren(h("div", { class: "err" }, t("e_empty")));
      go.disabled = true; SETUPERR = null;
      await DB.batch([{ op: "set", path: "config/app", data: { ownerUid: S.user.uid, coLeaderUid: null, createdAt: Date.now() } },
        { op: "set", path: "users/" + S.user.uid, data: { uni: "owner", name: nm.value.trim(), nameN: normN(nm.value), major: "mech", email: S.user.email, photo: null, lang, status: "approved", createdAt: Date.now() } }]);
      toast(t("setupDone"));
    } catch (e) { go.disabled = false; SETUPERR = /permission/.test((e && e.code) || "") ? t("setupDenied") : errMsg(e); msg.replaceChildren(h("div", { class: "err" }, SETUPERR)); }
  };
  if (SETUPERR) msg.replaceChildren(h("div", { class: "err" }, SETUPERR));
  if (!S.user.verified && !SETUPERR) DB.verifyEmail().catch(() => { });
  setScreen(h("div", { class: "scr" }, logoBlock(), h("div", { class: "sub", style: "margin-top:12px;font-weight:700" }, t("setup")), h("div", { class: "sub", dir: "ltr" }, S.user.email), h("div", { class: "sub" }, t("setupT")), fld(t("fname"), nm), msg, chk, rs, go, h("div", { class: "lnk" }, h("button", { onclick: () => { SETUPERR = null; profileForm(); } }, t("backReg"))), h("div", { class: "lnk" }, h("button", { onclick: () => DB.signOut() }, t("logout")))));
}
function waitScreen(kind) {
  const m = { pending: ["⏳", t("wait"), t("waitT")], rejected: ["✋", t("rej"), t("rejT")], blocked: ["⛔", t("blk"), t("rejT")] }[kind];
  setScreen(h("div", { class: "scr" }, logoBlock(), h("div", { style: "text-align:center;font-size:46px;margin-top:26px" }, m[0]), h("div", { class: "big", style: "text-align:center" }, m[1]), h("div", { class: "sub" }, m[2]),
    h("button", { class: "btn sec", onclick: () => DB.signOut() }, t("logout")), langToggle()));
}
/* ---------- app shell ---------- */
const NAV = [["home", "⌂", "home"], ["lect", "▦", "lect"], ["labs", "⚗", "labs"], ["exams", "⏳", "exams"], ["lib", "📚", "lib"], ["chat", "💬", "chatTab"], ["att", "▧", "att"]];
let main, topTitle, bell, WELCOME = false, welcomeMessage = null;
function welcome(p) {
  WELCOME = false; const n = String(p.uni || "").trim(); if (!n || n === "owner") return;
  const greeting = {text:(lang === "ar" ? "مرحباً " : "Welcome ") + "ENM/" + n};
  welcomeMessage = greeting;
  setTimeout(() => { if (welcomeMessage === greeting) { welcomeMessage = null; document.querySelector(".startup-greet")?.remove(); } }, 1800);
}
function shell() {
  const bar = h("div", { class: "top" }, h("button", { class: "ic", "aria-label": lang === "ar" ? "القائمة" : "menu", onclick: openDrawer }, "☰"), topTitle = h("h1", null, "ENM/26"), bell = h("button", { class: "ic", "aria-label": lang === "ar" ? "الأخبار" : "news", onclick: () => { S.page = "home"; route(); } }, "🔔"));
  main = h("main"); const nav = h("div", { class: "nav" }, NAV.map(([id, ic, k]) => h("button", { class: S.page === id ? "on" : "", "data-page": id, onclick: () => { S.page = id; route(); } }, h("i", null, ic), id === "home" && S.page !== "home" && unseenN() ? h("span", { class: "dot nv" }) : null, id === "chat" && S.page !== "chat" && CHATBADGE ? h("span", { class: "dot nv c" }, CHATBADGE > 9 ? "9+" : String(CHATBADGE)) : null, t(k))));
  setScreen(h("div", { class: "off " + (S.online ? "hide" : ""), id: "off" }, t("offline")), bar, main, nav); updBell();
  new MutationObserver(() => document.body.classList.toggle("inchat", main.classList.contains("chatmode"))).observe(main, { attributes: true, attributeFilter: ["class"] }); document.body.classList.remove("inchat");
}
let LASTSEEN = +localStorage.getItem("enm_seen") || 0, HOMEVISIT = false;
function markSeen() { LASTSEEN = Date.now(); localStorage.setItem("enm_seen", String(LASTSEEN)); HOMEVISIT = false; }
addEventListener("pagehide", () => { if (HOMEVISIT) markSeen(); }); document.addEventListener("visibilitychange", () => { if (document.hidden && HOMEVISIT) markSeen(); });
const unseenN = () => S.posts.filter(p => p.createdAt > LASTSEEN && p.author !== (S.prof && S.prof.name)).length;
let CHATSEEN = +localStorage.getItem("enm_chatseen") || 0, CHATBADGE = 0, BADGESUB = null;
if (!CHATSEEN) { CHATSEEN = Date.now(); localStorage.setItem("enm_chatseen", String(CHATSEEN)); }
function chatSeen() { CHATSEEN = Date.now(); localStorage.setItem("enm_chatseen", String(CHATSEEN)); CHATBADGE = 0; }
function updChatBadge() { const b = document.querySelector('.nav button[data-page="chat"]'); if (!b) return; const o = b.querySelector(".dot"); if (o) o.remove(); if (CHATBADGE && S.page !== "chat") b.appendChild(h("span", { class: "dot nv c" }, CHATBADGE > 9 ? "9+" : String(CHATBADGE))); }
function stopBadge() { if (BADGESUB) { try { BADGESUB(); } catch (e) { } BADGESUB = null; } }
function watchBadge() {
  stopBadge(); if (!S.user) return;
  BADGESUB = DB.watchCol("chat", { order: "createdAt", dir: "desc", limit: 10, after: CHATSEEN }, l => { CHATBADGE = l.filter(m => m.u !== S.user.uid).length; updChatBadge(); }, () => { });
}
function updBell() { if (!bell) return; const n = unseenN(); const o = bell.querySelector(".dot"); if (o) o.remove(); if (n && S.page !== "home") bell.appendChild(h("span", { class: "dot" }, n > 9 ? "9+" : String(n))); }
const ATT = createAttendance({DB,h,context:()=>({uid:S.prof?.status === "approved" ? S.user?.uid : null,leader:isOwner(),lang})});
function route() {
  if (S.page !== "att" || S.prof?.status !== "approved" || !S.user) ATT.leave();
  if (S.prof === undefined || !S.user) return;
  if (!S.prof) return profileForm();
  if (S.prof.status !== "approved") return waitScreen(S.prof.status);
  if (S.page !== "home" && HOMEVISIT) markSeen();
  if (S.page !== "chat" && CHATSUB) { CHATSUB(); CHATSUB = null; chatSeen(); stopBadge(); }
  if (S.page === "chat") { stopBadge(); chatSeen(); } else if (!BADGESUB) watchBadge();
  shell();
  ({ home: pHome, lect: () => pSched("lecture"), labs: () => pSched("lab"), exams: pExams, lib: pLib, leader: pLeader, chat: pChat, att: () => { topTitle.textContent = t("att"); ATT.open(main); } }[S.page] || pHome)();
}
function fab(fn) { main.appendChild(h("button", { class: "fab", "aria-label": lang === "ar" ? "إضافة" : "add", onclick: fn }, "+")); }
function nextLecture() {
  const now = new Date(); let best = null;
  S.sched.filter(s => s.kind === "lecture").forEach(s => {
    const [hh, mm] = s.start.split(":").map(Number);
    for (let d = 0; d < 8; d++) { const x = new Date(now); x.setDate(now.getDate() + d); if (x.getDay() !== s.day) continue; x.setHours(hh, mm, 0, 0); if (x > now) { if (s.st === "cancelled" && s.stDate === ymd(x)) continue; if (!best || x < best.at) best = { at: x, s }; break; } }
  }); return best;
}
function until(date) { let m = Math.max(0, Math.round((date - Date.now()) / 60000)); const d = Math.floor(m / 1440); m -= d * 1440; const hh = Math.floor(m / 60); m -= hh * 60; return (d ? d + t("d") + " " : "") + (hh || d ? hh + t("h") + " " : "") + (d ? "" : m + t("m")); }
function pHome() {
  topTitle.textContent = "ENM/26"; HOMEVISIT = true; updBell(); const nl = nextLecture();
  const posts = S.posts.slice().sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.createdAt - a.createdAt);
  const td = S.sched.filter(s => s.kind === "lecture" && s.day === new Date().getDay()).sort((a, b) => a.start.localeCompare(b.start));
  const chg = S.sched.filter(stOf), upc = S.exams.map(e => ({ e, dt: new Date(e.date) })).filter(x => x.dt > new Date()).sort((a, b) => a.dt - b.dt).slice(0, 2);
  main.replaceChildren(
    welcomeMessage ? h("div", { class:"startup-greet", role:"status" }, welcomeMessage.text) : null,
    chg.length ? h("div", { class: "card warnc" }, h("div", { class: "tag" }, "⚠ " + t("chg")), chg.map(s => h("div", { class: "mu", style: "margin-top:4px;color:var(--tx)" }, (s.kind === "lab" ? "⚗ " : "▦ ") + s.subject + " · " + t(DN[s.day]) + " " + s.start + " · " + t(stOf(s) === "cancelled" ? "cxl" : "pst")))) : null,
    nl ? h("div", { class: "card next" }, h("div", { class: "tag" }, t("nextL") + " · " + t("after") + " " + until(nl.at)), h("div", { class: "big" }, nl.s.subject), h("div", { class: "mu" }, [nl.s.room, nl.s.start + " - " + nl.s.end, nl.s.doctor].filter(Boolean).join(" · "))) : null,
    upc.length ? h("div", { class: "card", onclick: () => { S.page = "exams"; route(); } }, h("div", { class: "tag" }, "⏳ " + t("upc")), upc.map(x => h("div", { style: "margin-top:8px" }, h("div", { class: "big", style: "font-size:15px;margin:0" }, (x.e.kind === "exam" ? "📝 " : "📎 ") + x.e.title + (x.e.subject ? " · " + x.e.subject : "")), h("div", { class: "cd" + (x.dt - Date.now() < 172800000 ? " urg" : ""), style: "font-size:16px" }, until(x.dt))))) : null,
    h("div", { class: "sec-h" }, t("today")), td.length ? td.map(s => h("div", { class: "card" }, schedRow(s))) : h("div", { class: "empty", style: "padding:14px" }, t("noToday")),
    S.polls.length || isLeader() ? h("div", { class: "sec-h row" }, t("polls"), isLeader() ? h("button", { class: "chip", onclick: pollForm }, "+ " + t("newPoll")) : null) : null, S.polls.map(pollCard),
    h("div", { class: "sec-h" }, t("posts")), posts.length ? posts.map(postCard) : h("div", { class: "empty" }, t("noPosts")));
  if (isLeader()) fab(() => postForm());
}
const pad2 = n => String(n).padStart(2, "0"), ymd = d => d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
function occDate(s) { const n = new Date(), x = new Date(n), [eh, em] = s.end.split(":").map(Number); let dl = (s.day - n.getDay() + 7) % 7; if (dl === 0 && n.getHours() * 60 + n.getMinutes() > eh * 60 + em) dl = 7; x.setDate(n.getDate() + dl); return ymd(x); }
const stOf = s => s.st && s.stDate === occDate(s) ? s.st : null;
function schedRow(s) { return h("div", { class: "lec" + (stOf(s) === "cancelled" ? " cx" : "") }, h("div", { class: "tm" }, s.start, h("small", null, s.end)), h("div", { style: "flex:1;min-width:0" }, h("div", { class: "big", style: "font-size:15px;margin:0" }, s.subject, " ", stOf(s) ? h("span", { class: "pill r" }, t(stOf(s) === "cancelled" ? "cxl" : "pst")) : null), h("div", { class: "mu" }, [s.room, s.doctor, s.note].filter(Boolean).join(" · ")))); }
function postCard(p) {
  const imgs = (p.images || []).length ? h("div", { class: "imgs", style: "grid-template-columns:repeat(" + Math.min(2, p.images.length) + ",1fr)" }, p.images.map(src => h("img", { src, alt: "", loading: "lazy", style: "cursor:zoom-in", onclick: () => openImgViewer(src) }))) : null;
  const chips = []; const v = p.video && okUrl(p.video); if (v) chips.push(h("a", { class: "chip", href: v, target: "_blank", rel: "noopener noreferrer" }, "🎬 " + t("open")));
  const lu = p.loc && okUrl(p.loc.url); if (lu) chips.push(h("a", { class: "chip", href: lu, target: "_blank", rel: "noopener noreferrer" }, "📍 " + (p.loc.label || t("loc"))));
  (p.fileIds || []).forEach(id => { const f = S.files.find(x => x.id === id); if (f) chips.push(fileChip(f)); });
  const rc = {}; let mine = null; S.reacts.forEach(r => { if (r.p !== p.id) return; rc[r.e] = (rc[r.e] || 0) + 1; if (r.u === S.user.uid) mine = r.e; });
  const rbar = Object.keys(rc).length ? h("div", { class: "chips" }, Object.keys(rc).map(e => h("button", { class: "chip" + (mine === e ? " me" : ""), onclick: () => react(p.id, e, mine) }, e + " " + rc[e]))) : null;
  const card = h("div", { class: "card" + (p.pinned ? " pin" : "") }, p.createdAt > LASTSEEN && p.author !== (S.prof && S.prof.name) ? h("span", { class: "nw" }, t("newB")) : null, h("div", { class: "row" }, h("div", { class: "mu" }, (p.pinned ? "📌 " + t("pinT") + " · " : "") + (p.author || "") + " · " + new Date(p.createdAt).toLocaleString(lang === "ar" ? "ar-EG" : "en-GB", { dateStyle: "medium", timeStyle: "short" })),
    isLeader() ? h("div", { class: "fix" }, h("button", { class: "x", style: "color:var(--ac)", onclick: () => pinPost(p) }, p.pinned ? "📍" : "📌"), h("button", { class: "x", onclick: async () => { if (await aconfirm(t("del1") + "?")) { try { await DB.delDoc("posts/" + p.id); } catch (e) { toast(errMsg(e)); } } } }, "✕")) : null),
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
const CH = 510000, LIB_MAX = 20 * 1024 * 1024;
async function dlChunked(f, b) {
  if (b.disabled) return; const old = b.textContent; b.disabled = true; const parts = new Array(f.chunks); let done = 0;
  try {
    for (let s = 0; s < f.chunks; s += 5) {
      await Promise.all(Array.from({ length: Math.min(5, f.chunks - s) }, (_, k) => s + k).map(async i => { const c = await DB.getDoc("filechunks/" + f.id + "_" + i); if (!c) throw new Error("missing"); const bin = atob(c.d), a = new Uint8Array(bin.length); for (let j = 0; j < bin.length; j++) a[j] = bin.charCodeAt(j); parts[i] = a; done++; b.textContent = "⏳ " + Math.round(done / f.chunks * 100) + "%"; }));
    }
    const u = URL.createObjectURL(new Blob(parts, { type: f.mime || "application/pdf" })); const l = h("a", { href: u, download: f.name }); document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
  } catch (e) { toast(t("dlFail")); }
  b.disabled = false; b.textContent = old;
}
async function upChunked(f, fid, onP) {
  const buf = new Uint8Array(await f.arrayBuffer()), n = Math.ceil(buf.length / CH), made = [];
  try {
    for (let s = 0; s < n; s += 4) {
      const ops = [];
      for (let i = s; i < Math.min(n, s + 4); i++) { const sl = buf.subarray(i * CH, (i + 1) * CH); let bin = ""; for (let k = 0; k < sl.length; k += 8192) bin += String.fromCharCode.apply(null, sl.subarray(k, k + 8192)); ops.push({ op: "set", path: "filechunks/" + fid + "_" + i, data: { f: fid, i, d: btoa(bin) } }); }
      await DB.batch(ops); ops.forEach(o => made.push(o.path)); onP(Math.min(n, s + 4) / n);
    }
  } catch (e) { try { await DB.batch(made.map(p => ({ op: "delete", path: p }))); } catch (e2) { } throw e; }
  return { n, size: buf.length };
}
function fileChip(f) {
  if (f.mime === "text/uri-list") { const u = okUrl(f.data); return u ? h("a", { class: "chip", href: u, target: "_blank", rel: "noopener noreferrer" }, "🔗 " + f.name) : null; }
  if (f.chunks) { const b = h("button", { class: "chip" }, "📄 " + f.name); b.onclick = () => dlChunked(f, b); return b; }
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
  const m = h("div", { class: "modal" }, h("div", { class: "top" }, h("button", { class: "ic", "aria-label": lang === "ar" ? "إغلاق" : "close", onclick: () => m.remove() }, "✕"), h("h1", null, title)), h("div", { class: "body" }, body));
  document.body.appendChild(m); return { el: m, close: () => m.remove() };
}
function schedForm(kind, cur) {
  const d = cur || {}, day = h("select", { class: "inp" }, DAYS.map(x => h("option", { value: x, selected: (d.day ?? S.day) === x }, t(DN[x])))),
    st = inp({ type: "time", value: d.start || "08:00", dir: "ltr" }), en = inp({ type: "time", value: d.end || "09:30", dir: "ltr" }),
    sub = inp({ value: d.subject || "" }), rm = inp({ value: d.room || "" }), dr = inp({ value: d.doctor || "" }), nt = inp({ value: d.note || "" }), msg = h("div"), stS = h("select", { class: "inp" }, [["", "stNone"], ["cancelled", "cxl"], ["postponed", "pst"]].map(([v, l]) => h("option", { value: v, selected: (stOf(d) || "") === v }, t(l))));
  const save = h("button", { class: "btn" }, t("save")); let M;
  save.onclick = async () => {
    if (!sub.value.trim() || !st.value || !en.value) return msg.replaceChildren(h("div", { class: "err" }, t("e_empty")));
    const data = { kind, day: +day.value, start: st.value, end: en.value, subject: sub.value.trim(), room: rm.value.trim(), doctor: dr.value.trim(), note: nt.value.trim() };
    if (stS.value) { data.st = stS.value; data.stDate = occDate({ day: data.day, end: data.end }); }
    try { await DB.setDoc("schedule/" + (d.id || DB.newId("schedule")), data); M.close(); } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); }
  };
  M = modal(t(kind === "lecture" ? "lect" : "labs"), [fld(t("day"), day), h("div", { class: "row" }, fld(t("start"), st), fld(t("end"), en)), fld(t("subject"), sub), fld(t("room"), rm), fld(t("doctor"), dr), fld(t("note"), nt), fld(t("stLbl"), stS), msg, save,
    d.id ? h("button", { class: "btn dng", style: "margin-top:12px", onclick: async () => { if (await aconfirm(t("del1") + "?")) { try { await DB.delDoc("schedule/" + d.id); M.close(); } catch (e) { toast(errMsg(e)); } } } }, t("del1")) : null]);
}
function pExams() {
  topTitle.textContent = t("exams"); const l = [...S.exams].sort((a, b) => a.date.localeCompare(b.date));
  main.replaceChildren(l.length ? l.map(e => {
    const dt = new Date(e.date), past = dt < new Date();
    return h("div", { class: "card", style: past ? "opacity:.5" : "", onclick: isLeader() ? () => examForm(e) : null }, h("div", { class: "tag" }, (e.kind === "exam" ? "📝 " + t("exam") : "📎 " + t("assign")) + (e.subject ? " · " + e.subject : "")), h("div", { class: "big" }, e.title),
      h("div", { class: "mu" }, dt.toLocaleString(lang === "ar" ? "ar-EG" : "en-GB", { dateStyle: "full", timeStyle: "short" })), past ? null : h("div", { class: "cd" + (dt - Date.now() < 172800000 ? " urg" : "") }, until(dt)), e.note ? h("div", { class: "txt" }, e.note) : null);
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
    d.id ? h("button", { class: "btn dng", style: "margin-top:12px", onclick: async () => { if (await aconfirm(t("del1") + "?")) { try { await DB.delDoc("exams/" + d.id); M.close(); } catch (e) { toast(errMsg(e)); } } } }, t("del1")) : null]);
}
function libTabs() { return h("div", { class: "days", style: "padding-top:10px" }, [["files", "filesT"], ["sums", "sumT"]].map(([k, l]) => h("button", { class: (pLib.tab || "files") === k ? "on" : "", onclick: () => { pLib.tab = k; route(); } }, t(l)))); }
const allSums = () => { const m = new Map(); [...S.sumA, ...S.sumM, ...S.sumL].forEach(x => m.set(x.id, x)); return [...m.values()]; };
function sumRefresh() { if (S.page === "lib" && pLib.tab === "sums" && !document.querySelector(".modal") && !document.activeElement.matches("input,textarea")) route(); }
function pSums() {
  topTitle.textContent = t("lib");
  const q = inp({ type: "search", placeholder: t("srch"), value: pSums.q || "" }), box = h("div");
  const card = (x, pend) => h("div", { class: "card" }, h("div", { class: "row" }, h("div", { style: "flex:1;min-width:0" }, h("div", { class: "tag" }, (x.subject || "") + " · " + (x.name || "") + (pend ? " · " + t("sumPend") : "")), h("div", { class: "big", style: "font-size:15px" }, x.title)),
    h("div", { class: "fix" }, isLeader() && x.status === "pending" ? h("button", { class: "chip", onclick: async () => { try { await DB.updateDoc("summaries/" + x.id, { status: "approved" }); } catch (e) { toast(errMsg(e)); } } }, "✔ " + t("sumOk")) : null,
      isLeader() || x.u === S.user.uid ? h("button", { class: "x", onclick: async () => { if (await aconfirm(t("del1") + "?")) { try { await DB.delDoc("summaries/" + x.id); } catch (e) { toast(errMsg(e)); } } } }, "✕") : null)),
    x.text ? h("div", { class: "txt" }, x.text) : null, x.link && okUrl(x.link) ? h("div", { class: "chips" }, h("a", { class: "chip", href: okUrl(x.link), target: "_blank", rel: "noopener noreferrer" }, "🔗 " + t("open"))) : null);
  const draw = () => {
    pSums.q = q.value; const nq = normN(q.value), all = allSums().filter(x => !nq || normN((x.title || "") + " " + (x.subject || "") + " " + (x.text || "")).includes(nq)).sort((a, b) => b.createdAt - a.createdAt);
    const pend = all.filter(x => x.status === "pending"), ok = all.filter(x => x.status === "approved"), g = {}; ok.forEach(x => (g[x.subject || "—"] = g[x.subject || "—"] || []).push(x));
    const ks = Object.keys(g).sort();
    box.replaceChildren(pend.length ? h("div", null, h("div", { class: "sec-h" }, t("sumWait")), pend.map(x => card(x, true))) : null, ks.length ? ks.map(k => h("div", null, h("div", { class: "sec-h" }, k), g[k].map(x => card(x, false)))) : (pend.length ? null : h("div", { class: "empty" }, t("noItems"))));
  };
  q.addEventListener("input", draw); main.replaceChildren(libTabs(), h("div", { style: "padding:0 14px" }, q), box); draw(); fab(sumForm);
}
function sumForm() {
  const sb = inp({}), ti = inp({}), tx = h("textarea", { class: "inp", rows: 8 }), lk = inp({ dir: "ltr", placeholder: "https://" }), msg = h("div"), save = h("button", { class: "btn" }, t("save")); let M;
  save.onclick = async () => {
    if (!sb.value.trim() || !ti.value.trim() || (!tx.value.trim() && !lk.value.trim())) return msg.replaceChildren(h("div", { class: "err" }, t("e_empty")));
    const d = { u: S.user.uid, name: S.prof.name, subject: sb.value.trim().slice(0, 120), title: ti.value.trim().slice(0, 120), text: tx.value.trim().slice(0, 6000), status: isLeader() ? "approved" : "pending", createdAt: Date.now() };
    if (lk.value.trim()) { const u = okUrl(lk.value.trim()); if (!u || u.length > 500) return msg.replaceChildren(h("div", { class: "err" }, t("e_empty"))); d.link = u; }
    save.disabled = true;
    try { await DB.setDoc("summaries/" + DB.newId("summaries"), d); M.close(); route(); if (!isLeader()) toast(t("sumSent")); } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); }
    save.disabled = false;
  };
  M = modal(t("sumNew"), [fld(t("subject"), sb), fld(t("sumTitle"), ti), fld(t("sumText"), tx), fld(t("sumLink"), lk), msg, save]);
}
function pLib() {
  if (pLib.tab === "sums") return pSums();
  topTitle.textContent = t("lib");
  const q = inp({ type: "search", placeholder: t("srch"), value: pLib.q || "" }), box = h("div");
  const draw = () => {
    pLib.q = q.value; const nq = normN(q.value), g = {};
    S.files.filter(f => !nq || normN((f.name || "") + " " + (f.subject || "")).includes(nq)).forEach(f => (g[f.subject || "—"] = g[f.subject || "—"] || []).push(f));
    const keys = Object.keys(g).sort();
    box.replaceChildren(keys.length ? keys.map(k => h("div", null, h("div", { class: "sec-h" }, k), g[k].map(f => h("div", { class: "card" }, h("div", { class: "row" }, h("div", { class: "chips", style: "margin:0" }, fileChip(f)),
      isLeader() ? h("button", { class: "x fix", onclick: async () => { if (await aconfirm(t("del1") + "?")) { try { const ops = [{ op: "delete", path: "files/" + f.id }]; for (let i = 0; i < (f.chunks || 0); i++) ops.push({ op: "delete", path: "filechunks/" + f.id + "_" + i }); await DB.batch(ops); } catch (e) { toast(errMsg(e)); } } } }, "✕") : null))))) : h("div", { class: "empty" }, t("noItems")));
  };
  const gs = (kind) => { const v = q.value.trim(); if (!v) return toast(t("gHint")); const e = encodeURIComponent; const u = kind === "pdf" ? "https://www.google.com/search?q=" + e(v + " filetype:pdf") : kind === "book" ? "https://www.google.com/search?tbm=bks&q=" + e(v) : kind === "sch" ? "https://scholar.google.com/scholar?q=" + e(v) : "https://www.google.com/search?q=" + e(v + " book"); window.open(u, "_blank", "noopener,noreferrer"); };
  const grow = h("div", { class: "chips", style: "margin:8px 0 0" }, [["all", "gAll"], ["pdf", "gPdf"], ["book", "gBook"], ["sch", "gSch"]].map(([k, l]) => h("button", { class: "chip", onclick: () => gs(k) }, t(l))));
  q.addEventListener("input", draw); main.replaceChildren(libTabs(), h("div", { style: "padding:12px 14px 0" }, q, grow, h("div", { class: "mu", style: "margin-top:4px" }, t("gNote"))), box); draw();
  if (isLeader()) fab(libForm);
}
function libForm() {
  const sb = inp({}), nm = inp({}), url = inp({ dir: "ltr", placeholder: "https://" }), pdf = inp({ type: "file", accept: "application/pdf" }), msg = h("div"), save = h("button", { class: "btn" }, t("save")); let M;
  save.onclick = async () => {
    try {
      if (!sb.value.trim()) return msg.replaceChildren(h("div", { class: "err" }, t("e_empty")));
      let data, mime, name = nm.value.trim();
      if (pdf.files[0] && pdf.files[0].size > 520000) {
        const f = pdf.files[0]; if (f.size > LIB_MAX) return msg.replaceChildren(h("div", { class: "err" }, t("bigLib")));
        save.disabled = true; const fid = DB.newId("files"); let nm2 = name || f.name; if (!/\.pdf$/i.test(nm2)) nm2 += ".pdf";
        try { const r = await upChunked(f, fid, p => { save.textContent = t("upl") + " " + Math.round(p * 100) + "%"; }); await DB.setDoc("files/" + fid, { name: nm2, mime: "application/pdf", subject: sb.value.trim(), createdAt: Date.now(), chunks: r.n, size: r.size }); M.close(); }
        catch (e) { msg.replaceChildren(h("div", { class: "err" }, t("upFail"))); }
        save.disabled = false; save.textContent = t("save"); return;
      }
      if (pdf.files[0]) { const f = pdf.files[0]; data = (await readFile(f)).split(",")[1]; mime = "application/pdf"; name = name || f.name; }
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
    item("💬", t("chatT"), () => { S.page = "chat"; route(); }), item("👤", t("profile"), profileModal), isLeader() ? item("🛠", t("leader"), () => { S.page = "leader"; route(); }, isOwner() ? t("owner") : t("coLeader")) : null, item("⚙️", t("settings"), settingsModal),
    h("div", { style: "flex:1" }), h("div", { class: "mu", style: "text-align:center" }, "ENM/26 · v1"));
  document.body.append(sh, dr);
}
function profileModal() {
  const p = S.prof, file = inp({ type: "file", accept: "image/*", hidden: true }), av = h("div", { class: "av", style: "width:110px;height:110px;margin:10px auto;font-size:44px" }, p.photo ? h("img", { src: p.photo, alt: "" }) : "👤"), msg = h("div");
  file.onchange = async () => {
    const f = file.files[0]; if (!f) return;
    try { const out = await avatarFrom(f); await DB.updateDoc("users/" + S.user.uid, { photo: out }); av.replaceChildren(h("img", { src: out, alt: "" })); msg.replaceChildren(h("div", { class: "ok" }, t("photoOk"))); } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); }
  };
  modal(t("profile"), [av, h("button", { class: "btn sec", onclick: () => file.click() }, t("changePhoto")), file, msg,
    fld(t("fname") + " 🔒", inp({ readonly: true, value: p.name })), fld(t("uni") + " 🔒", inp({ readonly: true, value: p.uni === "owner" ? t("owner") : p.uni, dir: "ltr" })), fld(t("major") + " 🔒", inp({ readonly: true, value: t("mech") })), fld(t("email"), inp({ readonly: true, value: p.email, dir: "ltr" }))]);
}
function themeRow() {
  const row = h("div", { style: "margin-top:18px" }), draw = () => row.replaceChildren(h("label", { class: "mu" }, t("themeT")), h("div", { class: "chips", style: "margin-top:8px" }, Object.keys(PRESETS).map(k => h("button", { class: "chip" + (preset === k ? " me" : ""), "data-th": k, onclick: () => { preset = k; applyLook(); draw(); } }, h("span", { style: "display:inline-block;width:14px;height:14px;border-radius:50%;vertical-align:middle;margin-inline-end:6px;border:1px solid #8886;background:linear-gradient(135deg," + PRESETS[k].sw[0] + " 50%," + PRESETS[k].sw[1] + " 50%)" }), t("th_" + k)))));
  draw(); return row;
}
function bgRow() {
  const row = h("div", { style: "margin-top:18px" }), fi = inp({ type: "file", accept: "image/*", style: "display:none" });
  const draw = () => { let has = null; try { has = localStorage.getItem("enm_chatbg"); } catch (e) { }
    row.replaceChildren(h("label", { class: "mu" }, t("chatBgT")), h("div", { class: "row", style: "margin-top:8px;gap:8px;justify-content:flex-start" }, has ? h("img", { src: has, alt: "", style: "width:54px;height:54px;object-fit:cover;border-radius:10px;border:1px solid var(--bd)" }) : null,
      h("button", { class: "chip", onclick: () => fi.click() }, "🖼 " + t("pickImg")), has ? h("button", { class: "chip", onclick: () => { try { localStorage.removeItem("enm_chatbg"); } catch (e) { } applyLook(); draw(); } }, "✕ " + t("rmImg")) : null), fi); };
  fi.onchange = async () => { const f = fi.files[0]; if (!f) return; try { const out = await compress(f, 1000, .7, 260000); localStorage.setItem("enm_chatbg", out); applyLook(); } catch (e) { try { localStorage.removeItem("enm_chatbg"); } catch (e2) { } toast(t("bgFail")); } fi.value = ""; draw(); };
  draw(); return row;
}
function settingsModal() {
  let M;
  const lg = h("div", { class: "seg" }, ["ar", "en"].map(l => h("button", { class: lang === l ? "on" : "", onclick: async () => { lang = l; applyLook(); try { await DB.updateDoc("users/" + S.user.uid, { lang: l }); } catch (e) { } M.close(); route(); settingsModal(); } }, l === "ar" ? "العربية" : "English")));
  const sw = h("button", { class: "sw " + (theme === "dark" ? "on" : ""), "aria-label": lang === "ar" ? "الوضع الداكن" : "dark", onclick: () => { theme = theme === "dark" ? "light" : "dark"; applyLook(); sw.classList.toggle("on", theme === "dark"); } });
  M = modal(t("settings"), [fld(t("lang"), lg), themeRow(), bgRow(), notifRow(), remRow(),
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
        h("span", { class: "pill " + (u.status === "approved" ? "g" : u.status === "pending" ? "" : "r") + " fix" }, ({approved:"مقبول",pending:"قيد المراجعة",rejected:"مرفوض",blocked:"محظور"})[u.status]||u.status)), h("div", { class: "row", style: "margin-top:10px" }, uActions(u))));
      DB.getDoc("roster/" + u.uni).then(r => { rn.textContent = r ? t("rosterName") + ": " + r.name : ""; }).catch(() => { });
    }
  } else if (LT === "roster") rosterTab(box); else adminTab(box);
}
function uActions(u) {
  const A = [];
  const setSt = async st => { try { const upd = { status: st }; if (st === "approved") { const r = await DB.getDoc("roster/" + u.uni); if (r && r.name) upd.name = r.name; } await DB.updateDoc("users/" + u.id, upd); } catch (e) { toast(errMsg(e)); } };
  if (u.status === "pending") A.push(h("button", { class: "btn sm", onclick: () => setSt("approved") }, t("approve")), h("button", { class: "btn sm dng", onclick: () => setSt("rejected") }, t("reject")));
  else {
    if (u.photo) A.push(h("button", { class: "btn sm sec", onclick: async () => { if (await aconfirm(t("rmPhoto") + "?")) { try { await DB.updateDoc("users/" + u.id, { photo: null }); } catch (e) { toast(errMsg(e)); } } } }, t("rmPhoto")));
    A.push(h("button", { class: "btn sm sec", onclick: () => setSt(u.status === "approved" ? "blocked" : "approved") }, u.status === "approved" ? t("block") : t("unblock")));
    A.push(h("button", { class: "btn sm dng", onclick: async () => { if (!await aconfirm(t("remove") + "?")) return; try { await DB.batch([{ op: "delete", path: "users/" + u.id }, { op: "update", path: "roster/" + u.uni, data: { claimedBy: null } }]); } catch (e) { toast(errMsg(e)); } } }, t("remove")));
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
  const mb = h("button", { class: "btn sec", style: "margin-top:10px" }, t("matchB")), mo = h("div", { class: "mu", style: "margin:8px 4px;white-space:pre-line", dir: "auto" });
  mb.onclick = async () => {
    mb.disabled = true;
    try {
      const ro = await DB.getCol("roster"), rm = new Map(ro.map(r => [r.id, r])), ops = [], bad = [];
      for (const u of S.users.filter(x => x.uni && x.uni !== "owner")) {
        const r = rm.get(u.uni);
        if (r && r.claimedBy === u.id) continue;
        if (r && !r.claimedBy && r.nameN === u.nameN) { ops.push({ op: "update", path: "roster/" + u.uni, data: { claimedBy: u.id } }); r.claimedBy = u.id; } else bad.push(u.name + " (" + u.uni + ")");
      }
      if (ops.length) await DB.batch(ops);
      mo.replaceChildren(ops.length || bad.length ? t("matchRes").replace("{a}", ops.length).replace("{b}", bad.length) + (bad.length ? "\n" + bad.join("، ") : "") : t("matchNone"));
    } catch (e) { toast(errMsg(e)); }
    mb.disabled = false;
  };
  box.replaceChildren(h("div", { style: "padding:14px" }, h("div", { class: "mu" }, t("importT")), stat, ta, out, pv, go, mb, mo));
}
function adminTab(box) {
  const cand = S.users.filter(u => u.status === "approved" && u.id !== S.user.uid).sort((a, b) => String(a.name).localeCompare(String(b.name)));
  const nameOf = id => (S.users.find(u => u.id === id) || {}).name || id;
  const auto = isOwner() ? h("div", { class: "card" }, h("div", { class: "row" }, h("div", null, h("div", { class: "big", style: "font-size:15px;margin:0" }, t("autoAp")), h("div", { class: "mu" }, t("autoApT"))), h("button", { class: "btn sm " + (S.cfg.autoApprove ? "" : "sec"), onclick: async () => { try { await DB.updateDoc("config/app", { autoApprove: !S.cfg.autoApprove }); } catch (e) { toast(errMsg(e)); } } }, S.cfg.autoApprove ? t("on") : t("off")))) : null;
  const openR = isOwner() ? h("div", { class: "card" }, h("div", { class: "row" }, h("div", null, h("div", { class: "big", style: "font-size:15px;margin:0" }, t("openReg")), h("div", { class: "mu" }, t("openRegT"))), h("button", { class: "btn sm " + (S.cfg.openReg ? "" : "sec"), onclick: async () => { try { await DB.updateDoc("config/app", { openReg: !S.cfg.openReg }); } catch (e) { toast(errMsg(e)); } } }, S.cfg.openReg ? t("on") : t("off")))) : null;
  box.replaceChildren(openR, auto, h("div", { class: "card" }, h("div", { class: "tag" }, t("owner")), h("div", { class: "big" }, nameOf(S.cfg.ownerUid)), h("div", { class: "tag", style: "margin-top:10px" }, t("coL")), h("div", { class: "big" }, S.cfg.coLeaderUid ? nameOf(S.cfg.coLeaderUid) : "—"),
    isOwner() && S.cfg.coLeaderUid ? h("button", { class: "btn sm dng", onclick: async () => { try { await DB.updateDoc("config/app", { coLeaderUid: null }); } catch (e) { toast(errMsg(e)); } } }, t("rmCo")) : null),
    isOwner() ? cand.map(u => h("div", { class: "card" }, h("div", { class: "big", style: "font-size:15px;margin:0" }, u.name), h("div", { class: "mu" }, u.uni), h("div", { class: "row", style: "margin-top:10px" },
      h("button", { class: "btn sm sec", onclick: async () => { try { await DB.updateDoc("config/app", { coLeaderUid: u.id }); } catch (e) { toast(errMsg(e)); } } }, t("setCo")),
      h("button", { class: "btn sm dng", onclick: async () => { if (await aconfirm(t("transferQ")) && await aconfirm(t("transferQ"))) { try { await DB.updateDoc("config/app", { ownerUid: u.id }); S.page = "home"; } catch (e) { toast(errMsg(e)); } } } }, t("transfer"))))) : null);
}
/* ---------- boot ---------- */
function startData() {
  clearSubs(); const er = () => { }; S.unsub.push(stopBadge);
  S.unsub.push(DB.watchDoc("config/app", c => { S.cfg = c; watchLeaderData(); route(); }, er));
  S.unsub.push(DB.watchCol("posts", { order: "createdAt", dir: "desc", limit: 30 }, l => { S.posts = l; updBell(); if (S.page === "home") route(); }, er));
  S.unsub.push(DB.watchCol("reacts", null, l => { S.reacts = l; if (S.page === "home" && !document.querySelector(".rpick")) route(); }, er));
  S.unsub.push(DB.watchCol("comments", { order: "createdAt", dir: "desc", limit: 300 }, l => { S.comments = l; if (document.querySelector(".cmx")) cmRender(); else if (S.page === "home" && !document.querySelector(".rpick") && !document.querySelector(".modal")) route(); }, er));
  S.unsub.push(DB.watchCol("polls", { order: "createdAt", dir: "desc", limit: 10 }, l => { S.polls = l; if (S.page === "home" && !document.querySelector(".modal")) route(); }, er));
  S.unsub.push(DB.watchCol("votes", { eq: ["u", S.user.uid] }, l => { S.myvotes = l; if (S.page === "home" && !document.querySelector(".modal")) route(); }, er));
  S.unsub.push(DB.watchCol("pollcounts", null, l => { S.pcounts = l; if (S.page === "home" && !document.querySelector(".modal")) route(); }, er));
  S.unsub.push(DB.watchCol("schedule", null, l => { S.sched = l; if (["home", "lect", "labs"].includes(S.page)) route(); }, er));
  S.unsub.push(DB.watchCol("exams", null, l => { S.exams = l; if (S.page === "exams" || (S.page === "home" && !document.querySelector(".modal"))) route(); }, er));
  S.unsub.push(DB.watchCol("summaries", { eq: ["status", "approved"] }, l => { S.sumA = l; sumRefresh(); }, er));
  S.unsub.push(DB.watchCol("summaries", { eq: ["u", S.user.uid] }, l => { S.sumM = l; sumRefresh(); }, er));
  S.unsub.push(DB.watchCol("files", null, l => { S.files = l; if (["home", "lib"].includes(S.page)) route(); }, er));
}
let leaderSub = null;
function watchLeaderData() { if (isLeader() && !leaderSub) { const a = DB.watchCol("users", null, l => { S.users = l; if (S.page === "leader") pLeader(); }, () => { }), b = DB.watchCol("votes", null, l => { S.votes = l; if (S.page === "home" && !document.querySelector(".modal")) route(); }, () => { }), c2 = DB.watchCol("summaries", null, l => { S.sumL = l; sumRefresh(); }, () => { }); leaderSub = () => { a(); b(); c2(); }; S.unsub.push(leaderSub); } }
let profUnsub = null;
function onUser(u) {
  welcomeMessage = null;
  ATT.leave();
  S.user = u; clearSubs(); if (CHATSUB) { CHATSUB(); CHATSUB = null; } leaderSub = null; if (profUnsub) { try { profUnsub(); } catch (e) { } profUnsub = null; }
  S.prof = undefined; S.cfg = null; S.posts = []; S.reacts = []; S.comments = []; S.polls = []; S.votes = []; S.myvotes = []; S.pcounts = []; S.sched = []; S.exams = []; S.files = []; S.users = []; S.sumA = []; S.sumM = []; S.sumL = []; S.page = "home";
  if (!u) { authScreen(AUTH); return; }
  profUnsub = DB.watchDoc("users/" + u.uid, p => {
    const was = S.prof; S.prof = p;
    if (!p) { if (!SETUP) { profileForm(); return; } profileForm(); DB.getDoc("config/app").then(c => { if (S.prof === null) { if (!c) setupScreen(); else profileForm(true); } }).catch(() => { }); return; }
    if (WELCOME && p.status === "approved") welcome(p);
    if (p.status === "approved" && !S.unsub.length) startData();
    if (p.status !== "approved" && S.unsub.length) { clearSubs(); leaderSub = null; }
    route();
  }, e => { setScreen(h("div", { class: "scr" }, logoBlock(), h("div", { class: "err" }, errMsg(e)), h("button", { class: "btn sec", onclick: () => DB.signOut() }, t("logout")))); }, true);
}
setInterval(() => { if (S.prof && S.prof.status === "approved" && ["home", "exams"].includes(S.page) && !document.querySelector(".modal") && !document.querySelector(".drawer")) { const y = main && main.scrollTop; route(); if (main && y) main.scrollTop = y; } }, 60000);
addEventListener("online", () => { S.online = true; const o = $("#off"); if (o) o.classList.add("hide"); });
addEventListener("offline", () => { S.online = false; const o = $("#off"); if (o) o.classList.remove("hide"); });
if ("serviceWorker" in navigator && !DEMO && !new URLSearchParams(location.search).get("emu")) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => { }));
(async () => {
  applyLook();
  setScreen(h("div", {class:"empty", role:"status"}, lang === "ar" ? "جارٍ فتح التطبيق…" : "Opening app…"));
  const intro = runIntro();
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
        h("div", { class: "fix" }, c.u === S.user.uid ? h("button", { class: "x", onclick: async () => { const v = await aprompt(t("edit"), c.text); if (v && v.trim() && v.trim() !== c.text) { try { await DB.updateDoc("comments/" + c.id, { text: v.trim().slice(0, 500), edited: true }); } catch (e) { toast(errMsg(e)); } } } }, "✎") : null,
          (c.u === S.user.uid || isLeader()) ? h("button", { class: "x", onclick: async () => { if (await aconfirm(t("del1") + "?")) { try { await DB.delDoc("comments/" + c.id); } catch (e) { toast(errMsg(e)); } } } }, "✕") : null)),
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

/* pin + polls */
async function pinPost(p) {
  try {
    const ops = []; if (!p.pinned) S.posts.filter(x => x.pinned && x.id !== p.id).forEach(x => ops.push({ op: "update", path: "posts/" + x.id, data: { pinned: false } }));
    ops.push({ op: "update", path: "posts/" + p.id, data: { pinned: !p.pinned } }); await DB.batch(ops);
  } catch (e) { toast(errMsg(e)); }
}
async function castVote(po, i) {
  const vp = "votes/" + po.id + "_" + S.user.uid, old = await DB.getDoc(vp), oo = old ? old.o : -1;
  if (oo === i) return;
  const inc = {}; inc["c" + i] = { inc: 1 }; if (oo >= 0) inc["c" + oo] = { inc: -1 };
  await DB.batch([{ op: "set", path: vp, data: { p: po.id, u: S.user.uid, o: i } }, { op: "inc", path: "pollcounts/" + po.id, data: inc }]);
}
function pollCard(po) {
  const vs = S.votes.filter(v => v.p === po.id), pc0 = S.pcounts.find(c => c.id === po.id) || {}, cn = po.options.map((_, i) => Math.max(0, +pc0["c" + i] || 0)), tot = cn.reduce((a, b) => a + b, 0), mine = (S.myvotes.find(v => v.p === po.id) || {}).o;
  return h("div", { class: "card" }, h("div", { class: "row" }, h("div", { class: "big", style: "font-size:15px;margin:0" }, "📊 " + po.q),
    isLeader() ? h("div", { class: "fix" }, h("button", { class: "x", onclick: () => votersModal(po, vs) }, "👁"), h("button", { class: "x", style: "color:var(--ac)", onclick: async () => { try { await DB.updateDoc("polls/" + po.id, { closed: !po.closed }); } catch (e) { toast(errMsg(e)); } } }, po.closed ? "🔓" : "🔒"),
      h("button", { class: "x", onclick: async () => { if (await aconfirm(t("del1") + "?")) { try { await DB.batch([{ op: "delete", path: "polls/" + po.id }, { op: "delete", path: "pollcounts/" + po.id }, ...S.votes.filter(v => v.p === po.id).map(v => ({ op: "delete", path: "votes/" + v.id }))]); } catch (e) { toast(errMsg(e)); } } } }, "✕")) : null),
    po.options.map((o, i) => { const n = cn[i], pc = tot ? Math.round(n * 100 / tot) : 0;
      return h("button", { class: "popt" + (mine === i ? " me" : ""), disabled: !!po.closed, onclick: async () => { if (mine === i) return; try { await castVote(po, i); } catch (e) { toast(errMsg(e)); } } },
        h("span", { class: "pb", style: "width:" + pc + "%" }), h("span", { class: "pl" }, o), h("span", { class: "pn" }, pc + "% · " + n)); }),
    h("div", { class: "mu", style: "margin-top:6px" }, tot + " " + t("vts") + (po.closed ? " · " + t("closed") : "")));
}
function pollForm() {
  const q = inp({ maxlength: 200 }), ta = h("textarea", { class: "inp", style: "min-height:110px" }), msg = h("div"), go = h("button", { class: "btn" }, t("publish")); let M;
  go.onclick = async () => {
    const opts = ta.value.split("\n").map(x => x.trim()).filter(Boolean).slice(0, 6).map(x => x.slice(0, 100));
    if (!q.value.trim() || opts.length < 2) return msg.replaceChildren(h("div", { class: "err" }, t("pErr")));
    go.disabled = true;
    try { await DB.setDoc("polls/" + DB.newId("polls"), { q: q.value.trim(), options: opts, closed: false, createdAt: Date.now() }); M.close(); if (S.page === "home") route(); } catch (e) { msg.replaceChildren(h("div", { class: "err" }, errMsg(e))); }
    go.disabled = false;
  };
  M = modal(t("newPoll"), [fld(t("pq"), q), fld(t("popt"), ta), msg, go]);
}

function votersModal(po, vs) {
  const nm = id => (S.users.find(u => u.id === id) || {}).name || "?";
  modal(t("voters"), [h("div", { class: "big", style: "font-size:15px" }, po.q), po.options.map((o, i) => h("div", { class: "card", style: "margin:8px 0" }, h("div", { class: "tag" }, o + " · " + vs.filter(v => v.o === i).length), h("div", { class: "mu" }, vs.filter(v => v.o === i).map(v => nm(v.u)).join("، ") || "—")))]);
}
/* ---------- chat room ---------- */
let CHATREPLY = null, CHATSUB = null, CHATN = 40, CHATCFG = null, CHATMSGS = [], CHATPICK = [], CHATBUSY = false;
const CHATF = new Map();
const CHAT_PDF_MAX = 450 * 1024, CHAT_IMG_LEN = 330000;
async function chatFile(id) {
  if (CHATF.has(id)) return CHATF.get(id);
  const d = await DB.getDoc("chatfiles/" + id); if (d) CHATF.set(id, d); return d;
}
function chatClosed() { return !!(CHATCFG && CHATCFG.open === false) && !isLeader(); }
function pChat() {
  topTitle.textContent = t("chatT"); main.classList.add("chatmode");
  const list = h("div", { class: "clist", id: "clist" }), comp = h("div", { class: "ccomp", id: "ccomp" });
  const look = h("button", { class: "chip", id: "clook", onclick: () => modal(lang === "ar" ? "مظهر الدردشة" : "Chat look", [themeRow(), bgRow()]) }, "🖼 " + (lang === "ar" ? "المظهر" : "Look"));
  const head = h("div", { class: "chead" }, isLeader() ? h("button", { class: "chip", id: "croom", onclick: async () => { try { await DB.setDoc("config/chat", { open: CHATCFG && CHATCFG.open === false }); } catch (e) { toast(errMsg(e)); } } }, "") : null, look);
  main.replaceChildren(h("div", { class: "chat" }, head, list, comp));
  if (CHATSUB) CHATSUB();
  const er = () => { };
  const u1 = DB.watchDoc("config/chat", c => { CHATCFG = c; chatHead(); chatComposer(); }, er);
  const u2 = DB.watchCol("chat", { order: "createdAt", dir: "desc", limit: CHATN }, l => { CHATMSGS = l.slice().reverse(); chatList(); }, er);
  CHATSUB = () => { try { u1(); u2(); } catch (e) { } };
  chatHead(); chatComposer(); chatList();
}
function chatHead() { const b = $("#croom"); if (b) b.replaceChildren(iconify((CHATCFG && CHATCFG.open === false) ? "🔓 " + t("openRoom") : "🔒 " + t("closeRoom"))); }
function chatList() {
  const el = $("#clist"); if (!el) return;
  const near = el.scrollHeight - el.scrollTop - el.clientHeight < 140, first = !el.children.length;
  const mutedIds = new Set();
  el.replaceChildren(
    CHATMSGS.length >= CHATN ? h("button", { class: "chip", style: "align-self:center", onclick: () => { CHATN += 40; pChat(); } }, t("chatOlder")) : null,
    CHATMSGS.length ? CHATMSGS.map((m, k) => chatBubble(m, mutedIds, CHATMSGS[k - 1], CHATMSGS[k + 1])) : h("div", { class: "empty" }, t("chatEmpty")));
  if (first || near) el.scrollTop = el.scrollHeight;
  chatLazy(el);
}
function chatAv(m) {
  const u = S.users.find(x => x.id === m.u), ph = m.u === S.user.uid ? (S.prof && S.prof.photo) : (u && u.photo);
  const nm = (m.name || "?").trim(); let hh = 0; for (const c of m.u || "") hh = (hh * 31 + c.charCodeAt(0)) % 360;
  return h("div", { class: "cav", style: ph ? "" : "background:hsl(" + hh + ",45%,38%)" }, ph ? h("img", { src: ph, alt: "" }) : (nm[0] || "?").toUpperCase());
}
function chatBubble(m, mutedIds, prev, next) {
  const mine = m.u === S.user.uid, lead = isLeader();
  const files = (m.files || []).length ? h("div", { class: "cfiles" }, m.files.map(f => f.k === "img" ? h("div", { class: "cimg", "data-fid": f.i, onclick: ev => chatOpenImg(ev.currentTarget) }, "🖼") : h("button", { class: "chip", onclick: async () => { try { const d = await chatFile(f.i); if (!d) return toast(t("e_gen")); fileChip({ name: f.n, mime: d.mime, data: d.data.split(",")[1] }).click(); } catch (e) { toast(errMsg(e)); } } }, "📄 " + f.n))) : null;
  const same = (a, b) => a && b && a.u === b.u && Math.abs(b.createdAt - a.createdAt) < 300000 && new Date(a.createdAt).toDateString() === new Date(b.createdAt).toDateString();
  const gFirst = !same(prev, m), gLast = !same(m, next);
  const tm = new Date(m.createdAt).toLocaleTimeString(lang === "ar" ? "ar-EG" : "en-GB", { hour: "2-digit", minute: "2-digit" });
  const day = !prev || new Date(prev.createdAt).toDateString() !== new Date(m.createdAt).toDateString() ? h("div", { class: "cday" }, new Date(m.createdAt).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { weekday: "short", day: "numeric", month: "short" })) : null;
  const bub = h("div", { class: "cb" + (mine ? " me" : "") + (gFirst ? " f" : "") + (gLast ? " l" : "") },
    !mine && gFirst ? h("div", { class: "cn" }, (m.name || "?")) : null,
    m.re ? h("div", { class: "cq" }, h("b", {}, m.re.n || ""), h("span", {}, m.re.t || "")) : null,
    m.text ? h("div", { class: "txt" }, m.text) : null, files,
    h("div", { class: "ct" }, (m.edited ? "✎ " + (lang === "ar" ? "معدّلة" : "edited") + " · " : "") + tm));
  const row = h("div", { class: "crw" + (mine ? " me" : "") + (gLast ? " gl" : "") },
    mine ? null : (gLast ? chatAv(m) : h("div", { class: "cav sp" })),
    h("div", { class: "cbw" }, bub));
  chatGestures(row, bub, m, mine, lead);
  return day ? h("div", { class: "cgrp" }, day, row) : row;
}
let CIO = null;
function chatLazy(el) {
  if (CIO) CIO.disconnect();
  CIO = new IntersectionObserver(es => es.forEach(async e => {
    if (!e.isIntersecting) return; const n = e.target; CIO.unobserve(n);
    try { const d = await chatFile(n.dataset.fid); if (d && d.data) { n.replaceChildren(h("img", { src: d.data, alt: "" })); n.classList.add("ok"); } } catch (x) { }
  }), { root: el, rootMargin: "200px" });
  el.querySelectorAll(".cimg").forEach(n => CIO.observe(n));
}
function openImgViewer(src) {
  if (document.querySelector(".imgv")) return;
  const o = h("div", { class: "imgv" }), save = h("button", { class: "btn sm" }, "💾 " + t("saveImg"));
  save.onclick = async () => {
    try {
      const b = await (await fetch(src)).blob(), f = new File([b], "enm-" + Date.now() + ".jpg", { type: b.type || "image/jpeg" });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; }
      const u = URL.createObjectURL(b), a = h("a", { href: u, download: f.name }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 20000);
    } catch (e) { if (e && e.name === "AbortError") return; toast(t("e_gen")); }
  };
  o.append(h("div", { class: "imgv-top" }, h("button", { class: "ic", "aria-label": lang === "ar" ? "إغلاق" : "close", onclick: () => o.remove() }, "✕"), save), h("img", { src, alt: "" }));
  o.onclick = ev => { if (ev.target === o) o.remove(); }; document.body.appendChild(o);
}
function chatOpenImg(n) { const im0 = n.querySelector("img"); if (im0) return openImgViewer(im0.src); const im = n.querySelector("img"); if (!im) return; const o = h("div", { class: "rpick", onclick: () => o.remove() }, h("img", { src: im.src, style: "max-width:96vw;max-height:90dvh;border-radius:12px" })); document.body.appendChild(o); }
function chatComposer() {
  const c = $("#ccomp"); if (!c) return;
  if (chatClosed()) return c.replaceChildren(h("div", { class: "empty", style: "padding:12px" }, t("chatClosedT")));
  const keep = c.querySelector("textarea") ? c.querySelector("textarea").value : "";
  const ta = h("textarea", { class: "inp cta", rows: 1, placeholder: t("chatPh"), maxlength: 1000 }); ta.value = keep;
  const fi = h("input", { type: "file", multiple: true, accept: "image/*,application/pdf", style: "display:none", onchange: () => { for (const f of fi.files) { if (CHATPICK.length >= 10) { toast(t("max10")); break; } CHATPICK.push(f); } fi.value = ""; chatComposer(); } });
  const send = h("button", { class: "csend", disabled: CHATBUSY }, CHATBUSY ? "…" : "➤");
  send.onclick = async () => {
    const text = ta.value.trim(); if (!text && !CHATPICK.length) return; if (CHATBUSY) return; CHATBUSY = true; send.disabled = true; toast(t("sending"));
    try {
      const mid = DB.newId("chat"), files = [], ops = [];
      for (let i = 0; i < CHATPICK.length; i++) {
        const f = CHATPICK[i], isImg = /^image\//.test(f.type);
        let data, mime;
        if (isImg) { data = await compress(f, 1280, .72, CHAT_IMG_LEN); if (data.length > CHAT_IMG_LEN) throw { msg: t("bigImg") }; mime = "image/jpeg"; }
        else if (f.type === "application/pdf") { if (f.size > CHAT_PDF_MAX) throw { msg: t("bigPdf2") }; data = await readFile(f); mime = "application/pdf"; }
        else throw { msg: t("e_gen") };
        const fid = mid + "_" + i, name = (f.name || "file").slice(0, 100);
        files.push({ i: fid, k: isImg ? "img" : "pdf", n: name });
        ops.push({ op: "set", path: "chatfiles/" + fid, data: { m: mid, u: S.user.uid, name, mime, data, createdAt: Date.now() } });
      }
      ops.unshift({ op: "set", path: "chat/" + mid, data: { u: S.user.uid, name: S.prof.name, text: text.slice(0, 1000), files, createdAt: Date.now(), ...(CHATREPLY ? { re: { n: CHATREPLY.n, t: CHATREPLY.t } } : {}) } });
      await DB.batch(ops); ta.value = ""; CHATPICK = []; CHATREPLY = null;
    } catch (e) { toast(e.msg || errMsg(e)); }
    CHATBUSY = false; chatComposer();
  };
  c.replaceChildren(CHATREPLY ? h("div", { class: "rbar" }, h("div", {}, h("b", {}, (lang === "ar" ? "رد على " : "Reply to ") + CHATREPLY.n), h("span", {}, CHATREPLY.t)), h("button", { class: "x", "aria-label": lang === "ar" ? "إلغاء" : "cancel", onclick: () => { CHATREPLY = null; chatComposer(); } }, "✕")) : null, CHATPICK.length ? h("div", { class: "chips", style: "padding:0 10px" }, CHATPICK.map((f, i) => h("button", { class: "chip", onclick: () => { CHATPICK.splice(i, 1); chatComposer(); } }, (/^image\//.test(f.type) ? "🖼 " : "📄 ") + f.name.slice(0, 18) + " ✕")), h("span", { class: "mu" }, CHATPICK.length + "/10")) : null,
    h("div", { class: "crow" }, h("button", { class: "ic", "aria-label": lang === "ar" ? "إرفاق" : "attach", onclick: () => fi.click() }, "📎"), fi, ta, send));
  ta.addEventListener("input", () => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 110) + "px"; });
}

/* ---------- reminders (in-app, no push server on the free plan) ---------- */
function remRow() {
  const N = window.Notification, row = h("div", { style: "margin-top:18px" });
  const draw = () => { const p = N ? N.permission : "none"; row.replaceChildren(p === "granted" ? h("div", { class: "mu" }, "🔔 " + t("remDone")) : p === "denied" || !N ? h("div", { class: "mu" }, "🔕 " + t("remDen")) : h("button", { class: "btn sec", onclick: async () => { try { await N.requestPermission(); } catch (e) { } draw(); remindNow(); } }, "🔔 " + t("remOn"))); };
  draw(); return row;
}
function remindNow() {
  if (!S.prof || S.prof.status !== "approved") return;
  const now = Date.now(); let seen = {}; try { seen = JSON.parse(localStorage.getItem("enm_rem") || "{}"); } catch (e) { }
  const fire = (key, title, body) => {
    if (seen[key]) return; seen[key] = now;
    try { if (window.Notification && Notification.permission === "granted") { if (navigator.serviceWorker && navigator.serviceWorker.ready) navigator.serviceWorker.ready.then(r => r.showNotification(title, { body, tag: key })).catch(() => { try { new Notification(title, { body }); } catch (e) { } }); else new Notification(title, { body }); } } catch (e) { }
    toast(title + " · " + body);
  };
  S.sched.forEach(s => {
    const [hh, mm] = s.start.split(":").map(Number), x = new Date(); x.setDate(x.getDate() + (s.day - x.getDay() + 7) % 7); x.setHours(hh, mm, 0, 0); const df = x - now;
    if (df > 0 && df <= 3600000 && stOf(s) !== "cancelled") fire(s.id + ymd(x), (s.kind === "lab" ? t("labs") : t("lect")) + " · " + s.subject, t("after") + " " + until(x) + " · " + [s.room, s.start].filter(Boolean).join(" · ") + (stOf(s) === "postponed" ? " · " + t("pst") : ""));
  });
  S.exams.forEach(e => { const df = new Date(e.date) - now; if (df > 0 && df <= 86400000) fire(e.id + "x", (e.kind === "exam" ? "📝 " : "📎 ") + e.title, t("remExam") + " · " + t("after") + " " + until(new Date(e.date))); });
  const k = Object.keys(seen); if (k.length > 150) k.sort((a, b) => seen[a] - seen[b]).slice(0, k.length - 100).forEach(x => delete seen[x]);
  try { localStorage.setItem("enm_rem", JSON.stringify(seen)); } catch (e) { }
}
setInterval(remindNow, 30000);

/* ---------- install banner ---------- */
let DEFER = null;
const isStandalone = () => (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function installBar() {
  const old = document.getElementById("instbar"); if (old) old.remove();
  if (isStandalone()) return;
  let dis = 0; try { dis = +localStorage.getItem("enm_inst_x") || 0; } catch (e) { }
  if (Date.now() - dis < 7 * 86400000) return;
  const close = () => { try { localStorage.setItem("enm_inst_x", String(Date.now())); } catch (e) { } const b = document.getElementById("instbar"); if (b) b.remove(); };
  let body;
  if (DEFER) body = [h("div", { class: "mark" }, gearMark()), h("button", { class: "btn sm", style: "flex:1", onclick: async () => { const d = DEFER; DEFER = null; try { d.prompt(); await d.userChoice; } catch (e) { } const b = document.getElementById("instbar"); if (b) b.remove(); } }, t("instBtn"))];
  else if (isIOS) body = [h("div", { class: "it" }, t("instIos"))];
  else return;
  document.body.appendChild(h("div", { id: "instbar" }, ...body, h("button", { class: "x", "aria-label": lang === "ar" ? "إغلاق" : "close", onclick: close }, "✕")));
}
addEventListener("beforeinstallprompt", e => { e.preventDefault(); DEFER = e; installBar(); });
addEventListener("appinstalled", () => { DEFER = null; const b = document.getElementById("instbar"); if (b) b.remove(); });
if (isIOS) setTimeout(installBar, 1500);

/* ---------- pull to refresh (ring + ENM) ---------- */
(function () {
  let sy = 0, dy = 0, on = false, busy = false; const el = h("div", { id: "ptr" }, h("b", null, "ENM")); document.body.appendChild(el);
  addEventListener("touchstart", e => {
    if (busy || !main || main.classList.contains("chatmode") || document.querySelector(".modal,.drawer,.imgv,.rpick,.shade") || !main.contains(e.target) || main.scrollTop > 0) return;
    sy = e.touches[0].clientY; dy = 0; on = true; el.classList.remove("rel");
  }, { passive: true });
  addEventListener("touchmove", e => {
    if (!on) return; dy = e.touches[0].clientY - sy;
    if (dy <= 0) { el.style.opacity = 0; return; }
    el.style.opacity = Math.min(1, dy / 50); el.style.transform = "translate(-50%," + Math.min(dy, 110) * .7 + "px)"; el.style.setProperty("--r", dy * 3 + "deg");
  }, { passive: true });
  addEventListener("touchend", async () => {
    if (!on) return; on = false; el.classList.add("rel");
    if (dy >= 70 && !busy) {
      busy = true; el.classList.add("spin"); el.style.opacity = 1; el.style.transform = "translate(-50%,56px)";
      const t0 = Date.now();
      try { await Promise.race([DB.getDoc("config/app"), new Promise((_, r) => setTimeout(() => r(new Error("t")), 4000))]); } catch (e) { toast(t("e_net")); }
      try { route(); } catch (e) { }
      await new Promise(r => setTimeout(r, Math.max(0, 800 - (Date.now() - t0))));
      el.classList.remove("spin"); busy = false;
    }
    el.style.opacity = 0; el.style.transform = "translate(-50%,-10px)";
  }, { passive: true });
})();

const OS_APP_ID = "6029a710-d5d2-47f6-b493-037173b21b7b";
let osReady = null;
function osInit() {
  if (osReady) return osReady;
  osReady = new Promise((res, rej) => {
    if (!OS_APP_ID) return rej(new Error("noid"));
    const s = document.createElement("script"); s.src = "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js"; s.defer = true; s.onerror = () => rej(new Error("load"));
    document.head.appendChild(s);
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    OneSignalDeferred.push(async (OS) => { try { await OS.init({ appId: OS_APP_ID, notifyButton: { enable: false }, allowLocalhostAsSecureOrigin: false }); res(OS); } catch (e) { rej(e); } });
  });
  return osReady;
}
function notifRow() {
  const row = h("div", { style: "margin-top:18px" }); const st = h("div", { class: "mu", style: "margin-top:6px;font-size:12px" });
  const on = h("button", { class: "chip", onclick: async () => { st.textContent = "…"; try { const OS = await osInit(); await OS.Notifications.requestPermission(); st.textContent = OS.User.PushSubscription.optedIn ? (lang === "ar" ? "✅ مفعّلة" : "✅ ON") : (lang === "ar" ? "❌ غير مفعّلة" : "❌ OFF"); } catch (e) { st.textContent = lang === "ar" ? (e.message === "noid" ? "لم تُضبط الإشعارات بعد" : "تعذّر تفعيل الإشعارات") : (e.message === "noid" ? "not configured yet" : "⚠ " + (e.message || e)); } } }, "🔔 " + (lang === "ar" ? "تفعيل الإشعارات" : "Enable notifications"));
  row.append(h("label", { class: "mu" }, lang === "ar" ? "الإشعارات" : "Notifications"), h("div", { style: "margin-top:8px" }, on), st); return row;
}
document.addEventListener("contextmenu", e => { const t = e.target; if (!(t && t.closest && t.closest("input,textarea,[contenteditable=true]"))) e.preventDefault(); });
document.addEventListener("selectstart", e => { const t = e.target && (e.target.nodeType === 3 ? e.target.parentElement : e.target); if (!(t && t.closest && t.closest("input,textarea,[contenteditable=true]"))) e.preventDefault(); });

/* ---------- in-app dialogs (replace browser confirm/prompt) ---------- */
function dlg(msg, opts) {
  return new Promise(res => {
    const o = h("div", { class: "dlg" }), done = v => { o.remove(); res(v); };
    const ta = opts && opts.input != null ? h("textarea", { class: "inp", rows: 3, maxlength: 1000, style: "height:auto;padding:10px;margin-top:10px" }) : null; if (ta) ta.value = opts.input;
    const ok = h("button", { class: "btn" + (opts && opts.danger ? " dng" : ""), onclick: () => done(ta ? ta.value : true) }, lang === "ar" ? "تأكيد" : "OK");
    const no = h("button", { class: "btn sec", onclick: () => done(ta ? null : false) }, lang === "ar" ? "إلغاء" : "Cancel");
    o.append(h("div", { class: "dlgb" }, h("div", { class: "dlgt" }, msg), ta, h("div", { class: "row", style: "gap:8px;margin-top:14px" }, no, ok)));
    o.onclick = ev => { if (ev.target === o) done(ta ? null : false); };
    document.body.appendChild(o); if (ta) setTimeout(() => ta.focus(), 50);
  });
}
function aconfirm(msg) { return dlg(msg, { danger: true }); }
function aprompt(msg, v) { return dlg(msg, { input: v || "" }); }
function chatMenu(m, mine, lead, x, y) {
  if (document.querySelector(".cmenu")) return;
  const ar = lang === "ar", sn = (m.text || (m.files && m.files.length ? "📎" : "")).slice(0, 80);
  const items = [[ar ? "رد" : "Reply", () => { CHATREPLY = { n: m.name || "?", t: sn }; chatComposer(); const ta = document.querySelector("#ccomp textarea"); if (ta) ta.focus(); }]];
  if (mine && m.text) items.push([ar ? "تعديل" : "Edit", async () => { const v = await aprompt(t("edit"), m.text || ""); if (v != null && v.trim() && v.trim() !== m.text) { try { await DB.updateDoc("chat/" + m.id, { text: v.trim().slice(0, 1000), edited: true }); } catch (e) { toast(errMsg(e)); } } }]);
  if (mine || lead) items.push([(ar ? "حذف" : "Delete") + (!mine ? (ar ? " (مشرف)" : " (leader)") : ""), async () => { if (!await aconfirm(t("del1") + "?")) return; try { await DB.batch([{ op: "delete", path: "chat/" + m.id }, ...(m.files || []).map(f => ({ op: "delete", path: "chatfiles/" + f.i }))]); } catch (e) { toast(errMsg(e)); } }, true]);
  const t0 = Date.now(), o = h("div", { class: "cmenu", onclick: ev => { if (ev.target === o && Date.now() - t0 > 500) o.remove(); } });
  o.append(h("div", { class: "cmb" }, items.map(([l, fn, d]) => h("button", { class: d ? "dg" : "", onclick: () => { o.remove(); fn(); } }, l))));
  document.body.appendChild(o); if (navigator.vibrate) try { navigator.vibrate(12); } catch (e) { }
}
function chatGestures(row, bub, m, mine, lead) {
  let t0 = null, sx = 0, sy = 0, dx = 0, mode = "", tm = 0;
  const clear = () => { clearTimeout(tm); tm = 0; };
  row.addEventListener("touchstart", e => { if (e.touches.length !== 1) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; mode = ""; clear(); tm = setTimeout(() => { mode = "menu"; chatMenu(m, mine, lead); }, 450); }, { passive: true });
  row.addEventListener("touchmove", e => {
    const x = e.touches[0].clientX - sx, y = e.touches[0].clientY - sy;
    if (mode === "menu") return;
    if (!mode && (Math.abs(x) > 10 || Math.abs(y) > 10)) { clear(); mode = Math.abs(x) > Math.abs(y) * 1.5 ? "swipe" : "scroll"; }
    if (mode === "swipe") { dx = Math.max(-90, Math.min(90, x)); row.style.transform = "translateX(" + dx + "px)"; row.classList.toggle("armed", Math.abs(dx) >= 60); }
  }, { passive: true });
  const end = () => { clear(); if (mode === "swipe") { const hit = Math.abs(dx) >= 60; row.style.transition = "transform .15s"; row.style.transform = ""; setTimeout(() => { row.style.transition = ""; row.classList.remove("armed"); }, 160); if (hit) { CHATREPLY = { n: m.name || "?", t: (m.text || (m.files && m.files.length ? "📎" : "")).slice(0, 80) }; chatComposer(); } } mode = ""; };
  row.addEventListener("touchend", end); row.addEventListener("touchcancel", end);
  row.addEventListener("contextmenu", e => { e.preventDefault(); if (!document.querySelector(".cmenu")) chatMenu(m, mine, lead); });
}
