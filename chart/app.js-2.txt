(function(){
"use strict";
var $=function(i){return document.getElementById(i)};
var DEF=[["EURUSD","FX:EURUSD"],["GBPUSD","FX:GBPUSD"],["USDJPY","FX:USDJPY"],["GOLD","OANDA:XAUUSD"],["BTC","BINANCE:BTCUSDT"],["ETH","BINANCE:ETHUSDT"],["US100","CAPITALCOM:US100"],["US500","CAPITALCOM:US500"],["NVDA","NASDAQ:NVDA"],["TSLA","NASDAQ:TSLA"],["AAPL","NASDAQ:AAPL"]];
var TFS=[["1","1m"],["5","5m"],["15","15m"],["30","30m"],["60","1h"],["240","4h"],["D","1D"],["W","1W"]];
var STY=[["1","🕯 Candles"],["9","🕯 Hollow"],["8","🕯 Heikin Ashi"],["0","▎Bars"],["2","📈 Line"],["3","📈 Area"]];
var IND=[["STD;RSI","RSI"],["STD;MACD","MACD"],["STD;Bollinger_Bands","Bollinger Bands"],["STD;EMA","EMA"],["STD;Stochastic","Stochastic"]];
function ls(k,d){var v=localStorage.getItem(k);return v===null?d:v}
var pairs,cur,ivl=ls("mc_iv","60"),sty=ls("mc_st","1"),theme=ls("mc_theme","dark"),tools=ls("mc_tools","0")==="1",ttb=ls("mc_ttb","0")==="1",studies=[],offShown=false;
try{pairs=JSON.parse(ls("mc_pairs","null"));studies=JSON.parse(ls("mc_ind","[]"))||[]}catch(e){}
if(!Array.isArray(pairs)||!pairs.length)pairs=DEF.slice();
cur=new URLSearchParams(location.search).get("s")||ls("mc_sym",pairs[0][1]);
function savePairs(){localStorage.setItem("mc_pairs",JSON.stringify(pairs))}
function toast(t){var e=$("toast");e.textContent=t;e.classList.remove("hide");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.add("hide")},2200)}
function lab(s){for(var i=0;i<pairs.length;i++)if(pairs[i][1]===s)return pairs[i][0];return s}
function nm(a,k){for(var i=0;i<a.length;i++)if(a[i][0]===k)return a[i][1];return k}

/* ---------- chart ---------- */
function applyTheme(){document.body.classList.toggle("light",theme==="light");$("tc").content=theme==="light"?"#ffffff":"#0b0e14"}
function load(sym){
  if(sym)cur=sym;
  localStorage.setItem("mc_sym",cur);localStorage.setItem("mc_iv",ivl);localStorage.setItem("mc_st",sty);localStorage.setItem("mc_theme",theme);localStorage.setItem("mc_ind",JSON.stringify(studies));
  var c=$("chart");c.innerHTML="";applyTheme();paint();
  offShown=false;if(!navigator.onLine){offShown=true;c.innerHTML='<p style="padding:20px;text-align:center;opacity:.7">ما في إنترنت. الشارت يحتاج اتصال.</p>';return}
  var w=document.createElement("div");w.className="tradingview-widget-container";
  var inner=document.createElement("div");inner.className="tradingview-widget-container__widget";w.appendChild(inner);
  var s=document.createElement("script");s.type="text/javascript";s.async=true;
  s.src="https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
  var L=theme==="light";
  s.text=JSON.stringify({"autosize":true,"symbol":cur,"interval":ivl,"timezone":"Africa/Khartoum","theme":theme,"style":sty,"locale":"ar_AE","backgroundColor":L?"#ffffff":"#0b0e14","allow_symbol_change":ttb,"calendar":false,"details":false,"hide_side_toolbar":!tools,"hide_top_toolbar":!ttb,"hide_legend":false,"withdateranges":false,"save_image":false,"hide_volume":true,"studies":studies,"support_host":"https://www.tradingview.com"});
  w.appendChild(s);c.appendChild(w);
}
function paint(){$("mPair").textContent=lab(cur)+" ▾";$("mTf").textContent=nm(TFS,ivl)+" ▾";$("mSt").textContent=nm(STY,sty).split(" ")[0]+" ▾"}
window.addEventListener("online",function(){if(offShown)load()}); /* reload only if the offline message was showing */

/* ---------- dropdowns ---------- */
var popFor=null;
function closePop(){$("pop").classList.add("hide");popFor=null}
function openPop(btn,items,keep){
  if(popFor===btn){closePop();return}
  var p=$("pop");p.innerHTML="";
  items.forEach(function(it){var b=document.createElement("button");b.textContent=(it.on?"✓ ":"")+it.t;if(it.on)b.className="on";b.onclick=function(){if(!(keep&&it.keep))closePop();it.f();if(keep&&it.keep)openPopAgain(btn,keep)};p.appendChild(b)});
  p.classList.remove("hide");popFor=btn;
  var r=btn.getBoundingClientRect(),tb=$("top").getBoundingClientRect();
  p.style.top=(tb.bottom+2)+"px";p.style.left=Math.max(4,Math.min(r.left,innerWidth-p.offsetWidth-4))+"px";
}
function openPopAgain(btn,fn){popFor=null;openPop(btn,fn(),fn)}
document.addEventListener("pointerdown",function(e){if(popFor&&!$("pop").contains(e.target)&&e.target!==popFor)closePop()},true);
$("mPair").onclick=function(){var b=this;openPop(b,pairs.map(function(q){return{t:q[0],on:q[1]===cur,f:function(){load(q[1])}}}).concat([{t:"✎ تعديل القائمة / إضافة زوج",f:function(){renderPairs();show("pEd")}}]))};
$("mTf").onclick=function(){openPop(this,TFS.map(function(q){return{t:q[1],on:q[0]===ivl,f:function(){ivl=q[0];load()}}}))};
$("mSt").onclick=function(){openPop(this,STY.map(function(q){return{t:q[1],on:q[0]===sty,f:function(){sty=q[0];load()}}}))};
$("bTheme").onclick=function(){theme=theme==="dark"?"light":"dark";load()};
function indItems(){return IND.map(function(q){var on=studies.indexOf(q[0])>=0;return{t:q[1],on:on,keep:true,f:function(){var i=studies.indexOf(q[0]);if(i>=0)studies.splice(i,1);else studies.push(q[0]);load()}}})}
function moreItems(){return[
  {t:(tools?"✓ ":"")+"✏️ أدوات الرسم",f:function(){tools=!tools;localStorage.setItem("mc_tools",tools?"1":"0");load();toast("الشارت اتحمل من جديد")}},
  {t:"📈 مؤشرات",f:function(){setTimeout(function(){openPop($("bMore"),indItems(),indItems)},0)}},
  {t:(ttb?"✓ ":"")+"🧰 شريط TradingView (بحث ومؤشرات)",f:function(){ttb=!ttb;localStorage.setItem("mc_ttb",ttb?"1":"0");load();toast("الشارت اتحمل من جديد")}},
  {t:"📝 ملاحظات "+lab(cur),f:function(){openNotes()}},
  {t:"⛶ شارت كامل",f:function(){document.body.classList.add("fs")}}]}
$("bMore").onclick=function(){openPop(this,moreItems())};
$("bShow").onclick=function(){document.body.classList.remove("fs")};

/* ---------- sheets ---------- */
var SH=["pEd","nSh","an","stSv","stLs","stVw"];
function show(id){closePop();SH.forEach(function(x){if(x!==id)$(x).classList.add("hide")});$(id).classList.remove("hide")}
document.querySelectorAll("[data-close]").forEach(function(b){b.onclick=function(){var id=b.getAttribute("data-close");$(id).classList.add("hide");if(id==="an"&&A.back)A.back()}});

/* ---------- pairs editor ---------- */
function renderPairs(){var l=$("pList");l.innerHTML="";pairs.forEach(function(q,i){var d=document.createElement("div");d.className="pi";d.innerHTML="<span></span>";d.firstChild.textContent=q[0];var sm=document.createElement("small");sm.textContent=q[1];d.firstChild.appendChild(sm);
  var up=document.createElement("button");up.textContent="↑";up.onclick=function(){if(i>0){var t=pairs[i-1];pairs[i-1]=pairs[i];pairs[i]=t;savePairs();renderPairs()}};
  var rm=document.createElement("button");rm.textContent="✕";rm.onclick=function(){if(pairs.length<2){toast("لازم يبقى زوج واحد على الأقل");return}pairs.splice(i,1);savePairs();renderPairs();paint()};
  d.appendChild(up);d.appendChild(rm);l.appendChild(d)})}
$("pAdd").onclick=function(){var sym=$("pSym").value.trim().toUpperCase().replace(/\s+/g,"");var lb=$("pLab").value.trim();
  if(!/^[A-Z0-9._!-]+(:[A-Z0-9._!-]+)?$/.test(sym)){toast("الرمز غير صحيح. مثال: FX:EURUSD");return}
  if(pairs.some(function(p){return p[1]===sym})){toast("موجود من قبل");return}
  if(!lb)lb=sym.split(":").pop();pairs.push([lb,sym]);savePairs();$("pSym").value="";$("pLab").value="";renderPairs();load(sym);toast("أضفت "+lb)};
$("pReset").onclick=function(){if(confirm("استرجاع القائمة الافتراضية؟")){pairs=DEF.slice();savePairs();renderPairs();paint()}};

/* ---------- IndexedDB ---------- */
var db;
function idb(){return new Promise(function(res,rej){if(db)return res(db);var r=indexedDB.open("mychart",2);
  r.onupgradeneeded=function(){var d=r.result;
    if(!d.objectStoreNames.contains("notes"))d.createObjectStore("notes",{keyPath:"sym"});
    if(!d.objectStoreNames.contains("imgs")){var s=d.createObjectStore("imgs",{keyPath:"id",autoIncrement:true});s.createIndex("sym","sym")}
    if(!d.objectStoreNames.contains("states"))d.createObjectStore("states",{keyPath:"id",autoIncrement:true})};
  r.onsuccess=function(){db=r.result;res(db)};r.onerror=function(){rej(r.error)}})}
function tx(store,mode,fn){return idb().then(function(d){return new Promise(function(res,rej){var t=d.transaction(store,mode),s=t.objectStore(store),r=fn(s);t.oncomplete=function(){res(r&&r.result)};t.onerror=function(){rej(t.error)}})})}
function getNote(sym){return tx("notes","readonly",function(s){return s.get(sym)})}
function putNote(o){return tx("notes","readwrite",function(s){return s.put(o)})}
function imgsOf(sym){return tx("imgs","readonly",function(s){return s.index("sym").getAll(sym)})}
function putImg(o){return tx("imgs","readwrite",function(s){return s.put(o)})}
function delImg(id){return tx("imgs","readwrite",function(s){return s.delete(id)})}
function putSt(o){return tx("states","readwrite",function(s){return s.put(o)})}
function delSt(id){return tx("states","readwrite",function(s){return s.delete(id)})}
function allSt(){return tx("states","readonly",function(s){return s.getAll()})}
function shrink(file){return new Promise(function(res){var im=new Image(),u=URL.createObjectURL(file);im.onload=function(){var m=1800,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(b){res(b)},"image/jpeg",.88)};im.onerror=function(){res(file)};im.src=u})}

/* ---------- notes per pair ---------- */
var urls=[];
function openNotes(){
  $("nTitle").textContent="ملاحظات: "+lab(cur);show("nSh");
  getNote(cur).then(function(n){$("nTxt").value=n?n.text:""});
  imgsOf(cur).then(function(list){urls.forEach(URL.revokeObjectURL);urls=[];var g=$("gal");g.innerHTML="";
    list.sort(function(a,b){return b.t-a.t}).forEach(function(o){var im=document.createElement("img");var u=URL.createObjectURL(o.blob);urls.push(u);im.src=u;im.onclick=function(){annotate(o,"imgs",openNotes)};g.appendChild(im)});
    if(!list.length)g.innerHTML='<p class="hint" style="grid-column:1/-1">ما في صور محفوظة لهذا الزوج.</p>'})
}
var nt;$("nTxt").oninput=function(){clearTimeout(nt);var sym=cur,v=$("nTxt").value;nt=setTimeout(function(){putNote({sym:sym,text:v})},400)};
$("nAdd").onclick=function(){$("nFile").click()};
$("nFile").onchange=function(){var fs=Array.prototype.slice.call($("nFile").files),sym=cur;$("nFile").value="";
  fs.reduce(function(p,f){return p.then(function(){return shrink(f).then(function(b){return putImg({sym:sym,blob:b,t:Date.now()})})})},Promise.resolve()).then(function(){toast("اتحفظت");openNotes()}).catch(function(){toast("فشل الحفظ")})};
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();

/* ---------- saved states ---------- */
var pend=null,sUrls=[];
function meta(o){return o.sym+" · "+nm(TFS,o.iv)+" · "+nm(STY,o.st).replace(/^\S+\s/,"")+" · "+o.theme+(o.ind&&o.ind.length?" · +"+o.ind.length+" ind":"")+" · "+new Date(o.t).toLocaleString("en-GB",{dateStyle:"short",timeStyle:"short"})}
$("bSave").onclick=function(){pend=null;$("stPicked").textContent="";$("stTitle").value="";$("stNote").value="";
  $("stInfo").textContent=cur+" · "+nm(TFS,ivl)+" · "+nm(STY,sty).replace(/^\S+\s/,"")+" · "+theme;$("stTitle").placeholder=lab(cur)+" "+nm(TFS,ivl);show("stSv")};
$("stPick").onclick=function(){$("stFile").click()};
$("stFile").onchange=function(){var f=$("stFile").files[0];$("stFile").value="";if(!f)return;shrink(f).then(function(b){pend=b;$("stPicked").textContent="✓ الصورة جاهزة"})};
$("stGo").onclick=function(){var o={sym:cur,iv:ivl,st:sty,theme:theme,ind:studies.slice(),title:$("stTitle").value.trim()||lab(cur)+" "+nm(TFS,ivl),note:$("stNote").value,blob:pend||null,t:Date.now()};
  putSt(o).then(function(){$("stSv").classList.add("hide");toast("اتحفظت الحالة")}).catch(function(){toast("فشل الحفظ")})};
$("bList").onclick=function(){
  allSt().then(function(list){sUrls.forEach(URL.revokeObjectURL);sUrls=[];var g=$("stGrid");g.innerHTML="";
    list.sort(function(a,b){return b.t-a.t}).forEach(function(o){var d=document.createElement("div");d.className="sc";var im;
      if(o.blob){im=document.createElement("img");var u=URL.createObjectURL(o.blob);sUrls.push(u);im.src=u}else{im=document.createElement("div");im.className="ph"}
      d.appendChild(im);var t=document.createElement("div");t.textContent=o.title;var m=document.createElement("div");m.style.opacity=".6";m.textContent=o.sym.split(":").pop()+" · "+nm(TFS,o.iv);t.appendChild(m);d.appendChild(t);
      d.onclick=function(){applyState(o);viewState(o)};g.appendChild(d)});
    if(!list.length)g.innerHTML='<p class="hint" style="grid-column:1/-1">ما في حالات محفوظة. حلل شارت واضغط 💾.</p>';
    show("stLs")})};
function applyState(o){cur=o.sym;ivl=o.iv;sty=o.st;theme=o.theme;studies=(o.ind||[]).slice();load()}
var vu=null;
function viewState(o){
  $("svTitle").textContent=o.title;$("svMeta").textContent=meta(o);$("svNote").textContent=o.note||"";
  if(vu)URL.revokeObjectURL(vu);vu=null;var im=$("svImg");
  if(o.blob){vu=URL.createObjectURL(o.blob);im.src=vu;im.classList.remove("hide");im.onclick=function(){annotate(o,"states",function(){viewState(o)})}}else{im.removeAttribute("src");im.classList.add("hide")}
  $("svOpen").onclick=function(){applyState(o);$("stVw").classList.add("hide")};
  $("svImgB").onclick=function(){$("svFile").click()};
  $("svFile").onchange=function(){var f=$("svFile").files[0];$("svFile").value="";if(!f)return;shrink(f).then(function(b){o.blob=b;return putSt(o)}).then(function(){viewState(o)})};
  $("svDel").onclick=function(){if(confirm("حذف الحالة؟"))delSt(o.id).then(function(){$("bList").onclick()})};
  show("stVw");
}

/* ---------- annotate ---------- */
var A={rec:null,store:"imgs",back:null,col:"#ff3b30",tool:"pen",hist:[]};
var COLS=["#ff3b30","#2ebd85","#ffd60a","#ffffff","#2962ff"];
var cv=$("cv"),cx=cv.getContext("2d");
COLS.forEach(function(c,i){var e=document.createElement("i");e.style.background=c;if(i===0)e.className="on";e.onclick=function(){A.col=c;[].forEach.call($("cols").children,function(x){x.className=""});e.className="on"};$("cols").appendChild(e)});
$("tPen").onclick=function(){A.tool="pen";$("tPen").className="on";$("tLine").className=""};
$("tLine").onclick=function(){A.tool="line";$("tLine").className="on";$("tPen").className=""};
function annotate(rec,store,back){A.rec=rec;A.store=store;A.back=back;A.hist=[];var u=URL.createObjectURL(rec.blob),im=new Image();
  im.onload=function(){cv.width=im.width;cv.height=im.height;cx.drawImage(im,0,0);URL.revokeObjectURL(u);show("an")};im.src=u}
function pt(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]}
var drawing=false,p0,snap;
function lw(){return Math.max(3,cv.width/260)}
cv.onpointerdown=function(e){e.preventDefault();cv.setPointerCapture(e.pointerId);drawing=true;p0=pt(e);A.hist.push(cx.getImageData(0,0,cv.width,cv.height));if(A.hist.length>15)A.hist.shift();snap=cx.getImageData(0,0,cv.width,cv.height);cx.strokeStyle=A.col;cx.lineWidth=lw();cx.lineCap="round";cx.lineJoin="round";cx.beginPath();cx.moveTo(p0[0],p0[1])};
cv.onpointermove=function(e){if(!drawing)return;var p=pt(e);if(A.tool==="pen"){cx.lineTo(p[0],p[1]);cx.stroke()}else{cx.putImageData(snap,0,0);cx.beginPath();cx.moveTo(p0[0],p0[1]);cx.lineTo(p[0],p[1]);cx.stroke()}};
cv.onpointerup=cv.onpointercancel=function(){drawing=false};
$("tUndo").onclick=function(){var h=A.hist.pop();if(h)cx.putImageData(h,0,0)};
$("tSave").onclick=function(){cv.toBlob(function(b){A.rec.blob=b;tx(A.store,"readwrite",function(s){return s.put(A.rec)}).then(function(){toast("اتحفظ");$("an").classList.add("hide");A.back&&A.back()})},"image/jpeg",.9)};
$("tDel").onclick=function(){if(confirm("حذف الصورة؟")){if(A.store==="states"){A.rec.blob=null;putSt(A.rec).then(function(){$("an").classList.add("hide");A.back&&A.back()})}else delImg(A.rec.id).then(function(){$("an").classList.add("hide");A.back&&A.back()})}};

/* ---------- backup ---------- */
function b2d(b){return new Promise(function(r){var f=new FileReader();f.onload=function(){r(f.result)};f.readAsDataURL(b)})}
$("bExp").onclick=function(){
  Promise.all([tx("notes","readonly",function(s){return s.getAll()}),tx("imgs","readonly",function(s){return s.getAll()}),allSt()]).then(function(r){
    return Promise.all([Promise.all(r[1].map(function(o){return b2d(o.blob).then(function(d){return{sym:o.sym,t:o.t,data:d}})})),Promise.all(r[2].map(function(o){var c=Object.assign({},o);delete c.id;delete c.blob;return(o.blob?b2d(o.blob):Promise.resolve(null)).then(function(d){c.data=d;return c})}))]).then(function(x){
      var j=JSON.stringify({v:3,pairs:pairs,notes:r[0],imgs:x[0],states:x[1]}),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([j],{type:"application/json"}));a.download="mychart-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();toast("نزلت النسخة")})})
};
$("bImp").onclick=function(){$("impF").click()};
$("impF").onchange=function(){var f=$("impF").files[0];$("impF").value="";if(!f)return;var r=new FileReader();r.onload=function(){try{var j=JSON.parse(r.result);
  if(!confirm("الاسترجاع بيضيف الملاحظات والصور والحالات ويستبدل قائمة الأزواج. تكمل؟"))return;
  if(Array.isArray(j.pairs)&&j.pairs.length){pairs=j.pairs;savePairs();paint()}
  var ps=(j.notes||[]).map(function(n){return putNote(n)});
  (j.imgs||[]).forEach(function(o){ps.push(fetch(o.data).then(function(x){return x.blob()}).then(function(b){return putImg({sym:o.sym,t:o.t,blob:b})}))});
  (j.states||[]).forEach(function(o){var d=o.data;delete o.data;ps.push((d?fetch(d).then(function(x){return x.blob()}):Promise.resolve(null)).then(function(b){o.blob=b;return putSt(o)}))});
  Promise.all(ps).then(function(){toast("تم الاسترجاع");openNotes()})}catch(e){toast("ملف غير صالح")}};r.readAsText(f)};

/* ---------- PWA ---------- */
if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
load();
})();
