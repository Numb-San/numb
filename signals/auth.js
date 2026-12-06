import { firebaseConfig } from './firebase-config.js';
// >>> الصق معرف المشرف (UID) هنا بدل FSL0rccHWbbrrTsGwuqFOflTlwr1 مع الإبقاء على علامتي التنصيص <<<
const ADMIN_UID = 'FSL0rccHWbbrrTsGwuqFOflTlwr1';
const V = '10.12.2';
const B = 'https://www.gstatic.com/firebasejs/' + V + '/';
const ready = !String(firebaseConfig.apiKey).startsWith('PASTE');
const COUNTRIES = [
['السودان','249'],['مصر','20'],['السعودية','966'],['الإمارات','971'],['قطر','974'],['الكويت','965'],
['البحرين','973'],['عُمان','968'],['الأردن','962'],['لبنان','961'],['العراق','964'],['سوريا','963'],
['اليمن','967'],['فلسطين','970'],['ليبيا','218'],['تونس','216'],['الجزائر','213'],['المغرب','212'],
['موريتانيا','222'],['الصومال','252'],['جيبوتي','253'],['جنوب السودان','211'],['إثيوبيا','251'],['إريتريا','291'],
['تشاد','235'],['كينيا','254'],['أوغندا','256'],['نيجيريا','234'],['غانا','233'],['جنوب أفريقيا','27'],
['تركيا','90'],['إيران','98'],['باكستان','92'],['الهند','91'],['بنغلاديش','880'],['إندونيسيا','62'],
['ماليزيا','60'],['بريطانيا','44'],['أيرلندا','353'],['فرنسا','33'],['ألمانيا','49'],['إيطاليا','39'],
['إسبانيا','34'],['هولندا','31'],['السويد','46'],['الولايات المتحدة','1'],['كندا','1'],['أستراليا','61'],
['البرازيل','55'],['روسيا','7']
];
const ERR = {
'auth/email-already-in-use':'هذا البريد مسجل من قبل. جرّب تسجيل الدخول.',
'auth/invalid-email':'البريد الإلكتروني غير صحيح.',
'auth/weak-password':'كلمة المرور ضعيفة. استخدم 6 أحرف أو أكثر.',
'auth/invalid-credential':'البريد أو كلمة المرور غير صحيحة.',
'auth/user-not-found':'البريد أو كلمة المرور غير صحيحة.',
'auth/wrong-password':'البريد أو كلمة المرور غير صحيحة.',
'auth/too-many-requests':'محاولات كثيرة. انتظر قليلاً ثم حاول مرة أخرى.',
'auth/network-request-failed':'لا يوجد اتصال بالإنترنت.',
'auth/operation-not-allowed':'تسجيل الدخول بالبريد غير مفعّل في Firebase.'
};
function msg(e){ return ERR[e && e.code] || ('حدث خطأ: ' + ((e && e.code) || e)); }
function css(){
var s = document.createElement('style');
s.textContent = '#ax{position:fixed;inset:0;background:#0b1220;z-index:99;overflow:auto;padding:16px;color:#eef3fa;font-family:inherit}'
+ '#ax .bx{max-width:420px;margin:20px auto}#ax h2{text-align:center;font-size:22px}'
+ '#ax input,#ax select{width:100%;margin:6px 0;padding:12px;font:inherit;font-size:16px;color:#eef3fa;background:#0d1627;border:1px solid #30425f;border-radius:12px}'
+ '#ax button{width:100%;margin:8px 0;padding:13px;font:inherit;font-size:17px;font-weight:700;border:0;border-radius:12px;background:#3b82f6;color:#fff}'
+ '#ax .t{display:flex;gap:6px}#ax .t button{background:#0d1627;border:1px solid #30425f}#ax .t button.on{background:#3b82f6}'
+ '#ax .ph{display:flex;gap:6px;direction:ltr}#ax .ph select{width:55%;direction:rtl;padding:12px 6px}#ax .ph input{width:45%}#ax .e{color:#ff9a9a;min-height:22px;font-size:14px}'
+ '#ax .s{color:#9fb0c9;font-size:13px;line-height:1.6}#ax label{font-size:14px;color:#b4c2d9}'
+ '#ax a{color:#6aa6ff}.axb{font-size:13px;padding:6px 10px;margin-inline-start:6px;border-radius:10px;border:1px solid #30425f;background:#0d1627;color:#eef3fa;text-decoration:none}';
document.head.appendChild(s);
}
function overlay(){
var d = document.createElement('div');
d.id = 'ax';
var opts = COUNTRIES.map(function(c,i){ return '<option value="'+c[1]+'"'+(i==0?' selected':'')+'>'+c[0]+' (+'+c[1]+')</option>'; }).join('');
d.innerHTML = '<div class="bx"><h2>Signal X Zone</h2>'
+ '<div class="t"><button id="axL" class="on">دخول</button><button id="axS">حساب جديد</button></div>'
+ '<div id="axN" style="display:none"><input id="axName" placeholder="الاسم" maxlength="60"></div>'
+ '<input id="axE" type="email" placeholder="البريد الإلكتروني" autocomplete="email" dir="ltr">'
+ '<div id="axP" style="display:none"><label>الدولة ورقم الهاتف</label><div class="ph"><select id="axC">'+opts+'</select><input id="axPh" type="tel" placeholder="9XXXXXXXX" dir="ltr"></div></div>'
+ '<input id="axW" type="password" placeholder="كلمة المرور (6 أحرف أو أكثر)" autocomplete="current-password" dir="ltr">'
+ '<div id="axK" style="display:none" class="s"><label><input id="axA" type="checkbox" style="width:auto"> أوافق على حفظ بريدي ورقمي لإدارة حسابي، وأفهم أن التوصيات تعليمية وليست نصيحة استثمارية.</label></div>'
+ '<div class="e" id="axR"></div>'
+ '<button id="axG">دخول</button>'
+ '<div class="s"><a href="#" id="axF">نسيت كلمة المرور؟</a></div>'
+ '<p class="s">رقم الهاتف يُحفظ في ملفك فقط ولا يتم التحقق منه برسالة نصية حالياً.</p></div>';
document.body.appendChild(d);
return d;
}
async function start(){
css();
var A = await import(B + 'firebase-app.js');
var Au = await import(B + 'firebase-auth.js');
var F = await import(B + 'firebase-firestore.js');
var app = A.initializeApp(firebaseConfig);
var auth = Au.getAuth(app);
var db = F.getFirestore(app);
var ov = overlay();
ov.style.display = 'none';
var mode = 'in';
var $ = function(i){ return document.getElementById(i); };
function setMode(m){
mode = m;
$('axL').className = m=='in' ? 'on' : '';
$('axS').className = m=='up' ? 'on' : '';
$('axN').style.display = $('axP').style.display = $('axK').style.display = m=='up' ? 'block' : 'none';
$('axG').textContent = m=='in' ? 'دخول' : 'إنشاء حساب';
$('axR').textContent = '';
}
$('axL').onclick = function(){ setMode('in'); };
$('axS').onclick = function(){ setMode('up'); };
$('axF').onclick = async function(e){
e.preventDefault();
var em = $('axE').value.trim();
if(!em){ $('axR').textContent = 'اكتب بريدك أولاً.'; return; }
try{ await Au.sendPasswordResetEmail(auth, em); $('axR').textContent = 'تم إرسال رابط إعادة التعيين إلى بريدك.'; }
catch(x){ $('axR').textContent = msg(x); }
};
$('axG').onclick = async function(){
var em = $('axE').value.trim().toLowerCase(), pw = $('axW').value;
$('axR').textContent = '';
$('axG').disabled = true;
try{
if(mode == 'in'){
await Au.signInWithEmailAndPassword(auth, em, pw);
}else{
var digits = $('axPh').value.replace(/\D/g,'').replace(/^0+/,'');
if(!$('axName').value.trim()){ throw {code:'x', message:''}; }
if(digits.length < 6 || digits.length > 12){ $('axR').textContent = 'رقم الهاتف غير صحيح.'; $('axG').disabled = false; return; }
if(!$('axA').checked){ $('axR').textContent = 'يجب الموافقة أولاً.'; $('axG').disabled = false; return; }
var c = $('axC');
localStorage.setItem('sxz_pending', JSON.stringify({name:$('axName').value.trim().slice(0,60), country:c.options[c.selectedIndex].text.split(' (')[0], phone:'+'+c.value+digits}));
await Au.createUserWithEmailAndPassword(auth, em, pw);
}
}catch(x){
$('axR').textContent = x.code == 'x' ? 'اكتب اسمك.' : msg(x);
}
$('axG').disabled = false;
};
function bar(user){
var h = document.querySelector('header');
var old = document.getElementById('axBar');
if(old) old.remove();
if(!h || !user) return;
var s = document.createElement('span');
s.id = 'axBar';
var html = '';
if(user.uid == ADMIN_UID) html += '<a class="axb" href="admin.html">لوحة التحكم</a>';
html += '<a class="axb" href="#" id="axO">خروج</a>';
s.innerHTML = html;
h.appendChild(s);
document.getElementById('axO').onclick = function(e){ e.preventDefault(); Au.signOut(auth); };
}
Au.onAuthStateChanged(auth, async function(user){
if(!user){ ov.style.display = 'block'; bar(null); return; }
ov.style.display = 'none';
bar(user);
try{
var ref = F.doc(db, 'users', user.uid);
var snap = await F.getDoc(ref);
if(snap.exists()){
await F.updateDoc(ref, {lastLogin: F.serverTimestamp()});
}else{
var p = {};
try{ p = JSON.parse(localStorage.getItem('sxz_pending') || '{}'); }catch(e){}
await F.setDoc(ref, {email:user.email, name:p.name||'', country:p.country||'', phone:p.phone||'', createdAt:F.serverTimestamp(), lastLogin:F.serverTimestamp()});
localStorage.removeItem('sxz_pending');
}
}catch(e){ console.warn('profile', e); }
});
}
if(ready){ start().catch(function(e){ console.warn('auth failed to start', e); }); }
else{ console.warn('Signal X Zone: firebase-config.js not filled yet, login is off.'); }
