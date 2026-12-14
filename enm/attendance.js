import {room,active,sessionPath,generateSession,generateToken,isToken,payload,checkIn} from './attendance-core.js';
let lib; const vendor=()=>lib||=import('./attendance-vendor.js').catch(e=>{lib=null;throw e});
export function createAttendance({DB,h,context}){
 let s, stream, loop, gen=0;
 const w=(ar,en)=>context().lang==='ar'?ar:en;
 const card=(...nodes)=>h('div',{class:'card'},nodes);
 const btn=(text,onclick,attrs={})=>h('button',{class:'btn sec',type:'button',onclick,...attrs},text);
 const notice=(x,bad=false)=>h('div',{class:bad?'err':'ok',role:'status'},x);
 const connected=x=>s===x&&x.box?.isConnected&&x.uid===context().uid&&x.leader===context().leader;
 function stop(){gen++;if(loop)cancelAnimationFrame(loop);loop=null;stream?.getTracks().forEach(t=>t.stop());stream=null;}
 function leave(){stop();s?.unsub?.();s=null;}
 function halt(){if(!s?.box?.isConnected)return;stop();s.start?.classList.remove('hide');}
 addEventListener('pagehide',halt);document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()});
 function open(container){
  const c=context();if(!s||s.uid!==c.uid||s.leader!==c.leader){leave();s={uid:c.uid,leader:c.leader,mode:'main'};}
  if(s.box?.isConnected)return;stop();s.unsub?.();s.unsub=null;
  s.box=h('section',{class:'att',id:'attendance'});container.append(s.box);
  if(c.leader)paintLeader(s);else paintStudent(s);
 }
 const back=x=>h('button',{class:'chip att-back',onclick:()=>{x.mode='main';paintLeader(x);}},w('‹ العودة','Back'));
 async function paintLeader(x){
  if(!connected(x))return;x.unsub?.();x.unsub=null;
  if(x.mode==='print')return showPrint(x);
  x.box.replaceChildren(card(w('جارٍ التحميل…','Loading…')));
  try{
   const a=await DB.attGet(active);if(!connected(x))return;
   const openId=a?.session||'', reviewId=openId||(a?.last||'');
   const msg=h('div');
   const toggle=btn(openId?w('إغلاق الحضور','Close attendance'):w('فتح الحضور','Open attendance'),async()=>{
    toggle.disabled=true;
    try{
     await DB.attTransaction(async tx=>{
      const cur=await tx.get(active);
      if(openId){if(!cur||cur.session!==openId)throw Error('changed');tx.set(active,{session:'',last:openId});}
      else{if(cur?.session)throw Error('changed');const id=generateSession();tx.set(sessionPath(id),{openedAt:tx.serverTime()});tx.set(active,{session:id,last:cur?.last||''});}
     });
     if(connected(x))paintLeader(x);
    }catch{if(connected(x)){toggle.disabled=false;msg.replaceChildren(notice(w('تغيّرت الحالة أو انقطع الاتصال. حاول مجددًا.','State changed or connection failed. Try again.'),true));}}
   });
   const rows=h('div',{class:'att-rows'});
   x.box.replaceChildren(card(h('div',{class:'big'},w('الحضور العام','General attendance')),notice(openId?w('الحضور مفتوح','Attendance open'):w('الحضور مغلق','Attendance closed')),toggle,btn(w('رمز الحضور للطباعة','Printable attendance code'),()=>{x.mode='print';paintLeader(x);}),msg),rows);
   if(reviewId)showRows(x,rows,reviewId);
   else rows.replaceChildren(h('div',{class:'empty'},w('لم تُفتح أي جلسة حضور بعد.','No attendance session has been opened yet.')));
  }catch{if(connected(x))x.box.replaceChildren(card(notice(w('تعذّر تحميل بيانات الحضور.','Could not load attendance.'),true),btn(w('حاول مجددًا','Retry'),()=>paintLeader(x))));}
 }
 function showRows(x,out,id){
  x.unsub=DB.watchCol(sessionPath(id)+'/present',{order:'scannedAt',dir:'desc'},records=>{
   if(!connected(x)||!out.isConnected)return;
   const time=t=>{t=t?.toMillis?.()??t;return t?new Intl.DateTimeFormat(context().lang==='ar'?'ar-SD':'en-GB',{hour:'numeric',minute:'2-digit',timeZone:'Africa/Khartoum'}).format(t):'';};
   const total=card(h('div',{class:'row'},h('b',null,w('الإجمالي','Total')),h('bdi',{class:'att-total',dir:'ltr'},String(records.length))));
   out.replaceChildren(total,records.length?records.map(r=>card(h('div',{class:'row'},h('b',null,r.name),h('span',{class:'mu fix'},time(r.scannedAt))),h('div',{class:'mu'},h('bdi',{dir:'ltr'},r.uni||'')))):h('div',{class:'empty'},w('لم يُسجّل أي حضور حتى الآن.','No attendance yet.')));
  },()=>{if(connected(x)&&out.isConnected)out.replaceChildren(notice(w('تعذّر تحميل القائمة.','Could not load list.'),true));});
 }
 async function showPrint(x){
  const body=card(w('جارٍ تحميل الرمز…','Loading code…'));body.classList.add('att-qr');x.box.replaceChildren(back(x),body);
  try{
   const t=await DB.attTransaction(async tx=>{const r=await tx.get(room);if(r&&isToken(r.token))return r.token;const token=generateToken();tx.set(room,{token});return token;});
   const {qr}=await vendor();const src=await qr.toDataURL(payload(t),{width:900,margin:4,errorCorrectionLevel:'M'});
   if(!connected(x)||!body.isConnected)return;
   body.replaceChildren(h('div',{class:'big'},h('bdi',{dir:'ltr'},'QRcode')),h('img',{src,alt:'QRcode'}),h('a',{class:'btn sec',href:src,download:'ENM26-door-QR.png'},w('حفظ الرمز للطباعة','Save code to print')));
  }catch{if(connected(x)&&body.isConnected)body.replaceChildren(notice(w('تعذّر إعداد الرمز.','Could not prepare the code.'),true));}
 }
 function paintStudent(x){
  const v=h('video',{autoplay:true,muted:true,playsinline:true});const cv=h('canvas');let working=false,last='',ts=0;
  const camera=h('div',{class:'att-cam'},v,h('div',{class:'att-frame'},h('i'),h('i'),h('i'),h('i')),h('div',{class:'att-hint'},w('وجّه الكاميرا نحو الرمز','Point the camera at the QR code')));
  const out=h('div',{class:'att-result','aria-live':'polite'}), current=h('div');const scan=btn(w('فتح الكاميرا','Open camera'),startCamera);x.start=scan;
  x.box.replaceChildren(current,camera,scan,out);x.activeSession=null;
  x.unsub=DB.watchDoc(active,a=>{if(!connected(x))return;x.activeSession=a?.session||null;current.replaceChildren(x.activeSession?null:card(h('div',{class:'mu'},w('لا توجد جلسة حضور مفتوحة الآن.','Attendance is closed.'))));},()=>current.replaceChildren(card(notice(w('تعذّر التحقق من جلسة الحضور المفتوحة.','Could not verify the open attendance session.'),true))));
  async function startCamera(){
   stop();const id=gen;scan.classList.add('hide');
   try{
    const got=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'}}});
    if(id!==gen||!connected(x)||document.hidden){got.getTracks().forEach(t=>t.stop());if(scan.isConnected)scan.classList.remove('hide');return;}
    stream=got;v.srcObject=got;v.muted=true;await v.play();const {decode}=await vendor();let next=0;
    const step=async t=>{
     if(id!==gen||!connected(x))return;
     if(!working&&t>=next&&v.readyState>=2){next=t+300;try{
      const z=Math.min(1,800/Math.max(v.videoWidth,v.videoHeight));cv.width=Math.round(v.videoWidth*z);cv.height=Math.round(v.videoHeight*z);const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(v,0,0,cv.width,cv.height);const p=g.getImageData(0,0,cv.width,cv.height);const code=decode(p.data,p.width,p.height,{inversionAttempts:'attemptBoth'})?.data;
      if(code&&(code!==last||Date.now()-ts>3500)){last=code;ts=Date.now();working=true;try{
       if(!x.activeSession)throw Error('closed');const r=await checkIn(DB,code,x.uid,x.activeSession);
       if(connected(x)&&id===gen){if(!r.duplicate){camera.classList.remove('att-scan-ok');void camera.offsetWidth;camera.classList.add('att-scan-ok');}out.replaceChildren(notice(h('strong',{class:'att-success-title'},r.duplicate?w('سُجّل حضورك مسبقًا','Already recorded'):w('تم تسجيل الحضور','Attendance recorded'))));stop();scan.classList.remove('hide');}
      }catch(e){if(connected(x)&&id===gen)out.replaceChildren(notice(e.message==='closed'||e.message==='switched'?w('جلسة الحضور مغلقة أو تغيّرت.','Attendance closed or changed.'):e.message==='bad-code'?w('هذا ليس رمز الحضور.','This is not the attendance code.'):w('لم يُسجّل حضورك. تحقّق من الرمز والاتصال.','Attendance was not recorded. Check the code and connection.'),true));}finally{working=false;}}
     }catch{}}
     if(id===gen)loop=requestAnimationFrame(step);
    };
    if(id===gen)loop=requestAnimationFrame(step);
   }catch{if(id===gen&&connected(x)){stop();scan.classList.remove('hide');out.replaceChildren(notice(w('تعذّر فتح الكاميرا. تحقّق من الإذن وحاول مجددًا.','Camera unavailable. Check permission and try again.'),true));}}
  }
 }
 return {open,leave};
}
