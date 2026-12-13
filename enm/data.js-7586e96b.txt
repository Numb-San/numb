/* ENM/26 data layer. Real backend = Firebase (Auth + Firestore, free Spark plan). Mock backend = ?demo=... for previews only. */
const V = "10.14.1", B = "https://www.gstatic.com/firebasejs/" + V + "/";
export const CONFIG = {
  apiKey: "AIzaSyBRsXY_RnUuMpxX9Ue-m6vaRNC2XXSazDg", authDomain: "enm26-3df8e.firebaseapp.com", projectId: "enm26-3df8e",
  storageBucket: "enm26-3df8e.firebasestorage.app", messagingSenderId: "440951598057", appId: "1:440951598057:web:52d6392002aef923e0b978"
};
const q = new URLSearchParams(location.search);
export const DEMO = q.get("demo");           // demo=leader|student|pending|new (mock data, no network)
export const EMU = q.get("emu") === "1";     // local emulator test only
const configured = CONFIG.apiKey && CONFIG.apiKey.indexOf("PASTE") !== 0;
export const MODE = DEMO ? "mock" : (configured || EMU ? "firebase" : "unconfigured");

let A, F, auth, fdb;                           // firebase modules
async function boot() {
  const app = await import(B + "firebase-app.js");
  A = await import(B + "firebase-auth.js");
  F = await import(B + "firebase-firestore.js");
  const fa = app.initializeApp(EMU ? { apiKey: "x", projectId: "demo-enm", authDomain: "demo-enm.firebaseapp.com" } : CONFIG);
  auth = A.getAuth(fa);
  try { fdb = F.initializeFirestore(fa, EMU ? { experimentalForceLongPolling: true } : { localCache: F.persistentLocalCache({ tabManager: F.persistentSingleTabManager() }) }); }
  catch (e) { fdb = F.getFirestore(fa); }
  if (EMU) { A.connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true }); F.connectFirestoreEmulator(fdb, "127.0.0.1", 8181); }
}
const dref = p => F.doc(fdb, ...p.split("/"));

export const real = {
  mode: "firebase",
  async init() { await boot(); },
  onAuth(cb) { return A.onAuthStateChanged(auth, u => cb(u ? { uid: u.uid, email: (u.email || "").toLowerCase(), verified: u.emailVerified } : null)); },
  signIn: (e, p) => A.signInWithEmailAndPassword(auth, e, p),
  signUp: (e, p) => A.createUserWithEmailAndPassword(auth, e, p),
  signOut: () => A.signOut(auth),
  reset: e => A.sendPasswordResetEmail(auth, e),
  async verifyEmail() { await A.sendEmailVerification(auth.currentUser); },
  async reload() { await auth.currentUser.reload(); await auth.currentUser.getIdToken(true); const u = auth.currentUser; return { uid: u.uid, email: (u.email || "").toLowerCase(), verified: u.emailVerified }; },
  async reauth(pw) { await A.reauthenticateWithCredential(auth.currentUser, A.EmailAuthProvider.credential(auth.currentUser.email, pw)); },
  async deleteAuth() { await A.deleteUser(auth.currentUser); },
  watchDoc(p, cb, er, confirmed) { if (!confirmed) return F.onSnapshot(dref(p), s => cb(s.exists() ? { id: s.id, ...s.data() } : null), er); let last; return F.onSnapshot(dref(p), { includeMetadataChanges: true }, s => { if (s.metadata.hasPendingWrites) return; const v = s.exists() ? { id: s.id, ...s.data() } : null, j = JSON.stringify(v); if (j === last) return; last = j; cb(v); }, er); },
  watchCol(c, o, cb, er) {
    let qq = F.collection(fdb, c), cs = [];
    if (o && o.eq) cs.push(F.where(o.eq[0], "==", o.eq[1]));
    if (o && o.after != null) cs.push(F.where(o.order, ">", o.after));
    if (o && o.order) cs.push(F.orderBy(o.order, o.dir || "asc"));
    if (o && o.limit) cs.push(F.limit(o.limit));
    return F.onSnapshot(F.query(qq, ...cs), s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))), er);
  },
  async attGet(p) { const d=await F.getDocFromServer(dref(p)); return d.exists()?{id:d.id,...d.data()}:null; },
  async attCol(c) { return (await F.getDocsFromServer(F.collection(fdb,c))).docs.map(d=>({id:d.id,...d.data()})); },
  async attCount(c) { return (await F.getCountFromServer(F.collection(fdb,c))).data().count; },
  attTransaction(fn) {
    return F.runTransaction(fdb, tx => fn({
      async get(p) { const d = await tx.get(dref(p)); return d.exists() ? d.data() : null; },
      set(p,d) { tx.set(dref(p),d); },
      serverTime: () => F.serverTimestamp()
    }));
  },
  async getDoc(p) { const s = await F.getDoc(dref(p)); return s.exists() ? { id: s.id, ...s.data() } : null; },
  async getCol(c) { const s = await F.getDocs(F.collection(fdb, c)); return s.docs.map(d => ({ id: d.id, ...d.data() })); },
  async batch(ops) {
    for (let i = 0; i < ops.length; i += 400) {
      const b = F.writeBatch(fdb);
      ops.slice(i, i + 400).forEach(o => { const r = dref(o.path); if (o.op === "set") b.set(r, o.data); else if (o.op === "inc") { const x = {}; for (const k in o.data) x[k] = F.increment(o.data[k].inc); b.set(r, x, { merge: true }); } else if (o.op === "update") b.update(r, o.data); else b.delete(r); });
      await b.commit();
    }
  },
  setDoc: (p, d) => F.setDoc(dref(p), d),
  updateDoc: (p, d) => F.updateDoc(dref(p), d),
  delDoc: p => F.deleteDoc(dref(p)),
  newId: c => F.doc(F.collection(fdb, c)).id
};

/* ---------------- mock (previews / UI tests only) ---------------- */
function mockBackend() {
  const now = Date.now(), H = 3600e3;
  const S = {
    config: { app: { ownerUid: "u_owner", coLeaderUid: "u_s1" } },
    users: {
      u_owner: { uni: "20260001", name: "عبدالله أحمد", nameN: "x", major: "mech", email: "owner@enm.app", photo: null, lang: "ar", status: "approved" },
      u_s1: { uni: "20260102", name: "ياسر محمد", nameN: "x", major: "mech", email: "s1@x.com", photo: null, lang: "ar", status: "approved" },
      u_p1: { uni: "20260230", name: "مها علي", nameN: "x", major: "mech", email: "p1@x.com", photo: null, lang: "ar", status: "pending" },
      u_p2: { uni: "20260231", name: "خالد عمر", nameN: "x", major: "mech", email: "p2@x.com", photo: null, lang: "ar", status: "pending" }
    },
    roster: { "20260230": { name: "مها علي حسن", nameN: "mha", major: "mech", claimedBy: "u_p1" }, "20260231": { name: "خالد عمر", nameN: "k", major: "mech", claimedBy: "u_p2" }, "20260300": { name: "سارة خالد", nameN: "s", major: "mech", claimedBy: null } },
    posts: {
      p1: { text: "تغيير مكان محاضرة الأحد من قاعة 4 إلى قاعة 7. يُرجى الحضور مبكرًا.", images: [], fileIds: ["f1"], loc: { url: "https://maps.google.com/?q=15.55,32.53", label: "القاعة 7" }, createdAt: now - 2 * H, author: "عبدالله أحمد" },
      p2: { text: "شرح مراجعة الميكانيكا (فيديو)", images: [], video: "https://youtube.com/watch?v=demo", createdAt: now - 26 * H, author: "عبدالله أحمد" }
    },
    files: { f1: { name: "الجدول المعدّل.pdf", mime: "application/pdf", data: "JVBERi0=", subject: "عام", createdAt: now }, f2: { name: "ملخص الديناميكا", mime: "text/uri-list", data: "https://drive.google.com/", subject: "ديناميكا", createdAt: now } },
    ...(DEMO === "leader" ? {"doorSessions/deadbeef000000000001/present": { demo_row: {name:"طالب تجريبي",uni:"20260345",scannedAt:now} }} : {}),
    doorAttendance:{room:{token:"e".repeat(32)},active:{session:"deadbeef000000000001",last:""}}, doorSessions:{deadbeef000000000001:{openedAt:now}},
    schedule: {}, exams: {}, attendanceKeys: {u_s1:Object.fromEntries(Array.from({length:8},(_,i)=>[String(i+1),String(i+1).repeat(32)]))}, attendanceLectures: Object.fromEntries(Array.from({length:8},(_,i)=>[String(i+1),{title:"محاضرة تجريبية " + (i+1),date:"2026-12-"+(18+i)}]))
  };
  const nd = new Date(), dow = nd.getDay(), pad = n => String(n).padStart(2, "0");
  const hh = nd.getHours();
  [["lecture", dow, hh + 1, "ديناميكا حرارية 2", "قاعة 4", "د. محمد"], ["lecture", dow, hh + 3, "ميكانيكا الموائع", "قاعة 2", "د. سمية"], ["lecture", (dow + 1) % 7, 9, "رسم هندسي", "قاعة 1", "م. أحمد"], ["lab", (dow + 2) % 7, 10, "معمل المواد", "معمل 3", "م. هالة"]].forEach((r, i) => {
    S.schedule["s" + i] = { kind: r[0], day: r[1], start: pad(Math.min(r[2], 21)) + ":00", end: pad(Math.min(r[2] + 1, 22)) + ":30", subject: r[3], room: r[4], doctor: r[5], note: "" };
  });
  S.exams.e1 = { title: "امتحان منتصف الفصل: ديناميكا", kind: "exam", date: new Date(now + 9 * 24 * H).toISOString().slice(0, 16), subject: "ديناميكا", note: "" };
  S.exams.e2 = { title: "تسليم تقرير المعمل", kind: "assignment", date: new Date(now + 3 * 24 * H).toISOString().slice(0, 16), subject: "مواد", note: "" };
  const subs = [];
  const emit = () => subs.forEach(s => s());
  const split = p => p.split("/");
  const get = p => { const parts=split(p), c=parts.slice(0,-1).join("/"), i=parts.at(-1); const d = S[c] && S[c][i]; return d ? { id: i, ...d } : null; };
  const uidMap = { leader: "u_owner", student: "u_s1", pending: "u_p1", new: null };
  let user = DEMO in uidMap && uidMap[DEMO] ? { uid: uidMap[DEMO], email: (S.users[uidMap[DEMO]] || {}).email || "", verified: true } : (DEMO === "new" ? { uid: "u_new", email: "new@x.com", verified: true } : null);
  const authCbs = [];
  return {
    mode: "mock", async init() { },
    onAuth(cb) { authCbs.push(cb); setTimeout(() => cb(user), 0); return () => { }; },
    async signIn(e) { user = { uid: "u_s1", email: e, verified: true }; authCbs.forEach(c => c(user)); },
    async signUp(e) { user = { uid: "u_new", email: e, verified: true }; authCbs.forEach(c => c(user)); },
    async signOut() { user = null; authCbs.forEach(c => c(null)); }, async reset() { }, async verifyEmail() { }, async reload() { return user; }, async reauth() { }, async deleteAuth() { user = null; authCbs.forEach(c => c(null)); },
    watchDoc(p, cb) { let last; const f=()=>{const value=get(p), serial=JSON.stringify(value);if(last===serial)return;last=serial;cb(value);};subs.push(f);f();return ()=>{const i=subs.indexOf(f);if(i>=0)subs.splice(i,1);}; },
    watchCol(c, o, cb) { const f = () => { let a = Object.keys(S[c] || {}).map(i => ({ id: i, ...S[c][i] })); if (o && o.eq) a = a.filter(x => x[o.eq[0]] === o.eq[1]); if (o && o.after != null) a = a.filter(x => x[o.order] > o.after); if (o && o.order) a.sort((x, y) => (x[o.order] > y[o.order] ? 1 : -1) * (o.dir === "desc" ? -1 : 1)); cb(a); }; subs.push(f); f(); return () => { const i=subs.indexOf(f);if(i>=0)subs.splice(i,1); }; },
    async attGet(p) { return get(p); },
    async attCol(c) { return this.getCol(c); },
    async attCount(c) { return Object.keys(S[c] || {}).length; },
    async attTransaction(fn) {
      const pending=[];
      const result=await fn({get:async p=>get(p),set:(path,data)=>pending.push({op:"set",path,data}),serverTime:()=>Date.now()});
      if(pending.length) await this.batch(pending); return result;
    },
    async getDoc(p) { return get(p); }, async getCol(c) { return Object.keys(S[c] || {}).map(i => ({ id: i, ...S[c][i] })); },
    async batch(ops) {
      ops.forEach(o => { const parts=split(o.path), c=parts.slice(0,-1).join("/"), i=parts.at(-1); S[c] = S[c] || {}; if (o.op === "set") S[c][i] = o.data; else if (o.op === "inc") { const x = { ...(S[c][i] || {}) }; for (const k in o.data) x[k] = (x[k] || 0) + o.data[k].inc; S[c][i] = x; } else if (o.op === "update") S[c][i] = { ...S[c][i], ...o.data }; else delete S[c][i]; });
      emit();
    },
    async setDoc(p, d) { return this.batch([{ op: "set", path: p, data: d }]); }, async updateDoc(p, d) { return this.batch([{ op: "update", path: p, data: d }]); }, async delDoc(p) { return this.batch([{ op: "delete", path: p }]); },
    newId: c => "n" + Math.random().toString(36).slice(2, 9)
  };
}
export const backend = MODE === "firebase" ? real : (MODE === "mock" ? mockBackend() : { mode: "unconfigured", async init() { }, onAuth(cb) { setTimeout(() => cb(null), 0); return () => { }; } });
