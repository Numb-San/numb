(function(){
"use strict";
var $=function(i){return document.getElementById(i)};
var DEF=[["EURUSD","FX:EURUSD"],["GBPUSD","FX:GBPUSD"],["USDJPY","FX:USDJPY"],["GOLD","OANDA:XAUUSD"],["BTC","BINANCE:BTCUSDT"],["ETH","BINANCE:ETHUSDT"],["US100","CAPITALCOM:US100"],["US500","CAPITALCOM:US500"],["NVDA","NASDAQ:NVDA"],["TSLA","NASDAQ:TSLA"],["AAPL","NASDAQ:AAPL"]];
var pairs,cur,ivl=localStorage.getItem("mc_iv")||"60",tools=localStorage.getItem("mc_tools")==="1",offShown=false;
try{pairs=JSON.parse(localStorage.getItem("mc_pairs")||"null")}catch(e){}
if(!Array.isArray(pairs)||!pairs.length)pairs=DEF.slice();
cur=new URLSearchParams(location.search).get("s")||localStorage.getItem("mc_sym")||pairs[0][1];
function savePairs(){localStorage.setItem("mc_pairs",JSON.stringify(pairs))}
function toast(t){var e=$("toast");e.textContent=t;e.classList.remove("hide");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.add("hide")},2200)}
function lab(s){for(var i=0;i<pairs.length;i++)if(pairs[i][1]===s)return pairs[i][0];return s}

/* ---------- chart ---------- */
function load(sym){
  cur=sym;localStorage.setItem("mc_sym",sym);
  var c=$("chart");c.innerHTML="";
  offShown=false;if(!navigator.onLine){offShown=true;c.innerHTML='<p style="padding:20px;text-align:center;opacity:.7">ما في إنترنت. الشارت يحتاج اتصال.</p>';paint();return}
  var w=document.createElement("div");w.className="tradingview-widget-container";
  var inner=document.createElement("div");inner.className="tradingview-widget-container__widget";w.appendChild(inner);
  var s=document.createElement("script");s.type="text/javascript";s.async=true;
  s.src="https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
  s.text=JSON.stringify({"autosize":true,"symbol":sym,"interval":ivl,"timezone":"Africa/Khartoum","theme":"dark","style":"1","locale":"ar_AE","backgroundColor":"#0b0e14","allow_symbol_change":true,"calendar":false,"details":false,"hide_side_toolbar":!tools,"hide_top_toolbar":false,"hide_legend":false,"withdateranges":false,"save_image":false,"hide_volume":true,"support_host":"https://www.tradingview.com"});
  w.appendChild(s);c.appendChild(w);paint();
}
function paint(){var b=$("bar");b.innerHTML="";pairs.forEach(function(q){var e=document.createElement("button");e.textContent=q[0];if(q[1]===cur)e.className="on";e.onclick=function(){load(q[1])};b.appendChild(e)})}
window.addEventListener("online",function(){if(offShown)load(cur)}); /* reload only if the offline message was showing, so a wifi/mobile switch never wipes drawings */

/* ---------- tools toggle + full chart ---------- */
function paintTools(){$("bTools").className=tools?"on":""}
$("bTools").onclick=function(){tools=!tools;localStorage.setItem("mc_tools",tools?"1":"0");paintTools();load(cur);toast(tools?"أدوات الرسم ظهرت (الشارت اتحمل من جديد)":"أدوات الرسم اتخفت (الشارت اتحمل من جديد)")};
paintTools();
$("bFull").onclick=function(){document.body.classList.add("fs")};
$("bShow").onclick=function(){document.body.classList.remove("fs")};
/* ---------- sheets ---------- */
function show(id){["pEd","nSh","an"].forEach(function(x){if(x!==id)$(x).classList.add("hide")});$(id).classList.remove("hide")}
document.querySelectorAll("[data-close]").forEach(function(b){b.onclick=function(){$(b.getAttribute("data-close")).classList.add("hide");if(b.getAttribute("data-close")==="an")openNotes()}});

/* ---------- pairs editor ---------- */
function renderPairs(){var l=$("pList");l.innerHTML="";pairs.forEach(function(q,i){var d=document.createElement("div");d.className="pi";d.innerHTML="<span></span>";d.firstChild.textContent=q[0];var sm=document.createElement("small");sm.textContent=q[1];d.firstChild.appendChild(sm);
  var up=document.createElement("button");up.textContent="↑";up.onclick=function(){if(i>0){var t=pairs[i-1];pairs[i-1]=pairs[i];pairs[i]=t;savePairs();renderPairs();paint()}};
  var rm=document.createElement("button");rm.textContent="✕";rm.onclick=function(){if(pairs.length<2){toast("لازم يبقى زوج واحد على الأقل");return}pairs.splice(i,1);savePairs();renderPairs();paint()};
  d.appendChild(up);d.appendChild(rm);l.appendChild(d)})}
$("bEdit").onclick=function(){renderPairs();show("pEd")};
$("pAdd").onclick=function(){var sym=$("pSym").value.trim().toUpperCase().replace(/\s+/g,"");var lb=$("pLab").value.trim();
  if(!/^[A-Z0-9._!-]+(:[A-Z0-9._!-]+)?$/.test(sym)){toast("الرمز غير صحيح. مثال: FX:EURUSD");return}
  if(pairs.some(function(p){return p[1]===sym})){toast("موجود من قبل");return}
  if(!lb)lb=sym.split(":").pop();pairs.push([lb,sym]);savePairs();$("pSym").value="";$("pLab").value="";renderPairs();paint();load(sym);toast("أضفت "+lb)};
$("pReset").onclick=function(){if(confirm("استرجاع القائمة الافتراضية؟")){pairs=DEF.slice();savePairs();renderPairs();paint()}};

/* ---------- IndexedDB notes + images ---------- */
var db;
function idb(){return new Promise(function(res,rej){if(db)return res(db);var r=indexedDB.open("mychart",1);
  r.onupgradeneeded=function(){var d=r.result;d.createObjectStore("notes",{keyPath:"sym"});var s=d.createObjectStore("imgs",{keyPath:"id",autoIncrement:true});s.createIndex("sym","sym")};
  r.onsuccess=function(){db=r.result;res(db)};r.onerror=function(){rej(r.error)}})}
function tx(store,mode,fn){return idb().then(function(d){return new Promise(function(res,rej){var t=d.transaction(store,mode),s=t.objectStore(store),r=fn(s);t.oncomplete=function(){res(r&&r.result)};t.onerror=function(){rej(t.error)}})})}
function getNote(sym){return tx("notes","readonly",function(s){return s.get(sym)})}
function putNote(o){return tx("notes","readwrite",function(s){return s.put(o)})}
function imgsOf(sym){return tx("imgs","readonly",function(s){return s.index("sym").getAll(sym)})}
function putImg(o){return tx("imgs","readwrite",function(s){return s.put(o)})}
function delImg(id){return tx("imgs","readwrite",function(s){return s.delete(id)})}
var urls=[];
function openNotes(){
  $("nTitle").textContent="ملاحظات: "+lab(cur);show("nSh");
  getNote(cur).then(function(n){$("nTxt").value=n?n.text:""});
  imgsOf(cur).then(function(list){urls.forEach(URL.revokeObjectURL);urls=[];var g=$("gal");g.innerHTML="";
    list.sort(function(a,b){return b.t-a.t}).forEach(function(o){var im=document.createElement("img");var u=URL.createObjectURL(o.blob);urls.push(u);im.src=u;im.onclick=function(){annotate(o)};g.appendChild(im)});
    if(!list.length)g.innerHTML='<p class="hint" style="grid-column:1/-1">ما في صور محفوظة لهذا الزوج.</p>'})
}
$("bNotes").onclick=openNotes;
var nt;$("nTxt").oninput=function(){clearTimeout(nt);var sym=cur,v=$("nTxt").value;nt=setTimeout(function(){putNote({sym:sym,text:v})},400)};
$("nAdd").onclick=function(){$("nFile").click()};
function shrink(file){return new Promise(function(res){var im=new Image(),u=URL.createObjectURL(file);im.onload=function(){var m=1800,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(b){res(b)},"image/jpeg",.88)};im.onerror=function(){res(file)};im.src=u})}
$("nFile").onchange=function(){var fs=Array.prototype.slice.call($("nFile").files),sym=cur;$("nFile").value="";
  fs.reduce(function(p,f){return p.then(function(){return shrink(f).then(function(b){return putImg({sym:sym,blob:b,t:Date.now()})})})},Promise.resolve()).then(function(){toast("اتحفظت");openNotes()}).catch(function(){toast("فشل الحفظ")})};
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();

/* ---------- annotate ---------- */
var A={rec:null,col:"#ff3b30",tool:"pen",hist:[],img:null};
var COLS=["#ff3b30","#2ebd85","#ffd60a","#ffffff","#2962ff"];
var cv=$("cv"),cx=cv.getContext("2d");
COLS.forEach(function(c,i){var e=document.createElement("i");e.style.background=c;if(i===0)e.className="on";e.onclick=function(){A.col=c;[].forEach.call($("cols").children,function(x){x.className=""});e.className="on"};$("cols").appendChild(e)});
$("tPen").onclick=function(){A.tool="pen";$("tPen").className="on";$("tLine").className=""};
$("tLine").onclick=function(){A.tool="line";$("tLine").className="on";$("tPen").className=""};
function annotate(rec){A.rec=rec;A.hist=[];var u=URL.createObjectURL(rec.blob),im=new Image();
  im.onload=function(){cv.width=im.width;cv.height=im.height;cx.drawImage(im,0,0);URL.revokeObjectURL(u);show("an")};im.src=u}
function pt(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]}
var drawing=false,p0,snap;
function lw(){return Math.max(3,cv.width/260)}
cv.onpointerdown=function(e){e.preventDefault();cv.setPointerCapture(e.pointerId);drawing=true;p0=pt(e);A.hist.push(cx.getImageData(0,0,cv.width,cv.height));if(A.hist.length>15)A.hist.shift();snap=cx.getImageData(0,0,cv.width,cv.height);cx.strokeStyle=A.col;cx.lineWidth=lw();cx.lineCap="round";cx.lineJoin="round";cx.beginPath();cx.moveTo(p0[0],p0[1])};
cv.onpointermove=function(e){if(!drawing)return;var p=pt(e);if(A.tool==="pen"){cx.lineTo(p[0],p[1]);cx.stroke()}else{cx.putImageData(snap,0,0);cx.beginPath();cx.moveTo(p0[0],p0[1]);cx.lineTo(p[0],p[1]);cx.stroke()}};
cv.onpointerup=cv.onpointercancel=function(){drawing=false};
$("tUndo").onclick=function(){var h=A.hist.pop();if(h)cx.putImageData(h,0,0)};
$("tSave").onclick=function(){cv.toBlob(function(b){A.rec.blob=b;putImg(A.rec).then(function(){toast("اتحفظ");$("an").classList.add("hide");openNotes()})},"image/jpeg",.9)};
$("tDel").onclick=function(){if(confirm("حذف الصورة؟"))delImg(A.rec.id).then(function(){$("an").classList.add("hide");openNotes()})};

/* ---------- backup ---------- */
function b2d(b){return new Promise(function(r){var f=new FileReader();f.onload=function(){r(f.result)};f.readAsDataURL(b)})}
$("bExp").onclick=function(){
  tx("notes","readonly",function(s){return s.getAll()}).then(function(notes){return tx("imgs","readonly",function(s){return s.getAll()}).then(function(imgs){
    return Promise.all(imgs.map(function(o){return b2d(o.blob).then(function(d){return{sym:o.sym,t:o.t,data:d}})})).then(function(im){
      var j=JSON.stringify({v:2,pairs:pairs,notes:notes,imgs:im}),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([j],{type:"application/json"}));a.download="mychart-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();toast("نزلت النسخة")})})})
};
$("bImp").onclick=function(){$("impF").click()};
$("impF").onchange=function(){var f=$("impF").files[0];$("impF").value="";if(!f)return;var r=new FileReader();r.onload=function(){try{var j=JSON.parse(r.result);
  if(!confirm("الاسترجاع بيضيف الملاحظات والصور ويستبدل قائمة الأزواج. تكمل؟"))return;
  if(Array.isArray(j.pairs)&&j.pairs.length){pairs=j.pairs;savePairs();paint()}
  var ps=(j.notes||[]).map(function(n){return putNote(n)});
  (j.imgs||[]).forEach(function(o){ps.push(fetch(o.data).then(function(x){return x.blob()}).then(function(b){return putImg({sym:o.sym,t:o.t,blob:b})}))});
  Promise.all(ps).then(function(){toast("تم الاسترجاع");openNotes()})}catch(e){toast("ملف غير صالح")}};r.readAsText(f)};

/* ---------- PWA ---------- */
if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
paint();load(cur);
})();
