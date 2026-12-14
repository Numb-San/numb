export const room='doorAttendance/room', active='doorAttendance/active';
export const sessionPath=id=>`doorSessions/${id}`;
export const rowPath=(id,uid)=>`${sessionPath(id)}/present/${uid}`;
export const isToken=t=>typeof t==='string'&&/^[0-9a-f]{32}$/.test(t);
export const isSession=t=>typeof t==='string'&&/^[0-9a-f]{20}$/.test(t);
export const generateToken=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
export const generateSession=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),b=>b.toString(16).padStart(2,'0')).join('');
export const payload=t=>`ENM26DOOR1:${t}`;
export const parse=s=>typeof s==='string'&&s.startsWith('ENM26DOOR1:')&&isToken(s.slice(11))?s.slice(11):null;
export async function checkIn(DB,s,uid,expected){const token=parse(s);if(!token)throw Error('bad-code');return DB.attTransaction(async tx=>{
 const a=await tx.get(active); if(!a||!isSession(a.session))throw Error('closed'); if(a.session!==expected)throw Error('switched');
 const sd=await tx.get(sessionPath(a.session)); if(!sd)throw Error('closed');
 const p=rowPath(a.session,uid),old=await tx.get(p); if(old)return {duplicate:true};
 const user=await tx.get('users/'+uid); if(!user||user.status!=='approved')throw Error('ineligible');
 tx.set(p,{name:user.name,uni:user.uni,proof:token,scannedAt:tx.serverTime()}); return {duplicate:false};
});}
