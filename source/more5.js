/* ---- vocabulary library (25 words/week), onboarding, badges ---- */
const VWXN=(w,i)=>{const src=w<12?VOCX1[w]:VOCX2[w-12];const a=src[i].split("|");return{en:a[0],bn:a[1],em:a[2],ex:a[3],bx:a[4],pr:a[5]}};
const _fcPool=fcPool,_fcCard=fcCard;
fcPool=function(){const out=_fcPool();for(let w=0;w<24;w++){if(!unlocked(w))break;if(!weekDone(w))continue;for(let i=0;i<15;i++)out.push("x-"+w+"-"+i)}return out};
fcCard=function(k){if(k[0]==="x"){const a=k.split("-"),v=VWXN(+a[1],+a[2]);if(v.pr&&!PRN[v.en])PRN[v.en]=v.pr;return{k,t:"v",en:v.en,bn:v.bn,em:v.em,ex:v.ex,bx:v.bx}}return _fcCard(k)};
TL.vxw=0;
function vxHTML(){let h=`${back()}<h2 style="margin:10px 0 4px">📚 শব্দভান্ডার (প্রতি সপ্তাহে ২৫টি)</h2><div class="note">যে সপ্তাহ খোলা আছে তার শব্দ এখানে। 🔊 চাপলে উচ্চারণ শুনুন।</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0">`;
for(let w=0;w<24;w++)h+=unlocked(w)?`<button class="mini" data-tl="vxw" data-w="${w}" style="${w===TL.vxw?"border-color:var(--gold);color:var(--gold)":""}">${w+1}</button>`:`<button class="mini" disabled style="opacity:.4">🔒${w+1}</button>`;
h+=`</div>`;const w=TL.vxw;const row=(v,x)=>`<div class="panel" style="display:flex;gap:10px;align-items:flex-start"><div style="font-size:30px">${v.em}</div><div style="flex:1;min-width:0"><b style="font-size:18px">${esc(v.en)}</b> <span style="color:var(--gold)">${esc(v.bn)}</span>${x&&x.pr?`<div class="note">🗣 ${esc(x.pr)}</div>`:PRN[v.en]?`<div class="note">🗣 ${esc(PRN[v.en])}</div>`:""}<div style="margin-top:4px">${esc(v.ex)}</div><div class="note">${esc(v.bx)}</div></div>${tts?`<button class="mini" data-tl="say" data-s="${esc(v.en)}. ${esc(v.ex)}">🔊</button>`:""}</div>`;
h+=`<div class="note">সপ্তাহ ${w+1} · ২৫টি শব্দ</div>`;for(let i=0;i<10;i++)h+=row(VW(w,i));for(let i=0;i<15;i++){const v=VWXN(w,i);h+=row(v,v)}return h}
const _toolsHTML=toolsHTML;
toolsHTML=function(){if(TL.v==="vx")return vxHTML();let h=_toolsHTML();const m='<div class="panel"><b>🧠 আজকের রিভিশন';const p=`<div class="panel"><b>📚 শব্দভান্ডার</b><div class="note" style="margin:6px 0 10px">প্রতি সপ্তাহের ২৫টি শব্দ, উচ্চারণ ও উদাহরণসহ।</div><button class="btn" data-tl="vx">খুলুন</button></div>`;return TL.v==="home"?h.replace(m,p+m):h};
document.addEventListener("click",e=>{const t=e.target.closest("[data-tl]");if(!t||V.tab!=="tools")return;const a=t.dataset.tl;if(a==="vx"){TL.v="vx";TR()}else if(a==="vxw"){TL.vxw=+t.dataset.w;TR()}});

/* ---- badges ---- */
const BD=[
["d1","🌱","প্রথম দিন শেষ",s=>dn(s)>=1],["d7","📅","৭ দিন শেষ",s=>dn(s)>=7],["d30","🗓️","৩০ দিন শেষ",s=>dn(s)>=30],["d100","🏆","১০০ দিন শেষ",s=>dn(s)>=100],
["s3","🔥","৩ দিনের স্ট্রিক",s=>s.streak>=3],["s7","🔥","৭ দিনের স্ট্রিক",s=>s.streak>=7],["s30","🔥","৩০ দিনের স্ট্রিক",s=>s.streak>=30],
["x500","⭐","৫০০ XP",s=>s.xp>=500],["x2000","🌟","২০০০ XP",s=>s.xp>=2000],["x10000","💫","১০,০০০ XP",s=>s.xp>=10000],
["g1","🚪","১ম গেট পাস",s=>gn(s)>=1],["g6","🎖️","৬টি গেট পাস",s=>gn(s)>=6],["g12","🥈","১২টি গেট পাস",s=>gn(s)>=12],["g24","🥇","২৪টি গেট পাস – কোর্স শেষ!",s=>gn(s)>=24],
["f50","🧠","৫০টি কার্ড রিভিশন",s=>Object.keys(s.fc||{}).length>=50],["f200","🧠","২০০টি কার্ড রিভিশন",s=>Object.keys(s.fc||{}).length>=200],
["vp","🎙","১ ঘণ্টা কথা বলা",s=>Object.values(s.vpt||{}).reduce((a,b)=>a+b,0)>=3600],
["m1","📝","প্রথম মক টেস্ট",s=>(s.mock||[]).length>=1],["m10","📝","১০টি মক টেস্ট",s=>(s.mock||[]).length>=10]];
function dn(s){return Object.keys(s.done||{}).filter(k=>s.done[k]).length}
function gn(s){return Object.keys(s.gate||{}).filter(k=>s.gate[k]>=4).length}
let _bdBusy=0,_tq=[];
function toast(ic,tx,big){_tq.push([ic,tx,big]);if(_tq.length===1)toastNext()}
function toastNext(){const q=_tq[0];if(!q)return;let el=document.getElementById("toast");if(!el){el=document.createElement("div");el.id="toast";el.setAttribute("role","status");el.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:84px;z-index:50;max-width:92vw;padding:12px 18px;border-radius:14px;background:var(--panel,#222);border:2px solid var(--gold,#e5b341);color:var(--text,#fff);text-align:center;box-shadow:0 6px 24px #0008;font-weight:600";document.body.appendChild(el)}
el.innerHTML=`<div style="font-size:${q[2]?54:30}px">${q[0]}</div><div>${esc(q[1])}</div>`;el.style.display="block";setTimeout(()=>{el.style.display="none";_tq.shift();setTimeout(toastNext,250)},q[2]?3800:2800)}
function chkBadges(){if(_bdBusy)return;_bdBusy=1;try{const b=ST.bd||(ST.bd={});let ch=0;
if(!ST.bdInit){ST.bdInit=1;BD.forEach(x=>{if(x[3](ST))b[x[0]]=Date.now()});ch=1}
else BD.forEach(x=>{if(!b[x[0]]&&x[3](ST)){b[x[0]]=Date.now();ch=1;toast(x[1],"নতুন ব্যাজ: "+x[2],/^g/.test(x[0]))}});
const cl=ST.cel||(ST.cel={});for(let w=0;w<24;w++)if(ST.gate&&ST.gate[w]>=4&&!cl[w]){cl[w]=1;ch=1;if(ST.bdInit&&ST.bdOk)toast("🎉","সপ্তাহ "+(w+1)+" পাস! অভিনন্দন, পরের সপ্তাহ খুলে গেছে।",1)}
ST.bdOk=1;if(ch)try{localStorage.setItem("ingreji-v1",JSON.stringify(ST))}catch(e){}}finally{_bdBusy=0}}
function badgesHTML(){const b=ST.bd||{};const n=BD.filter(x=>b[x[0]]).length;return`<div class="panel"><b>🏅 ব্যাজ (${n}/${BD.length})</b><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">${BD.map(x=>`<div title="${esc(x[2])}" style="width:76px;text-align:center;opacity:${b[x[0]]?1:.3}"><div style="font-size:30px">${x[1]}</div><div class="note" style="font-size:11px">${esc(x[2])}</div></div>`).join("")}</div></div>`}

/* ---- onboarding ---- */
window.OB=window.OB||{s:0};
function obNeeded(){return !ST.onb&&!window.__NOONB&&dn(ST)===0}
function obHTML(){const s=OB.s,dots=[0,1,2,3].map(i=>`<span style="width:9px;height:9px;border-radius:50%;display:inline-block;margin:0 3px;background:${i===s?"var(--gold)":"var(--line,#555)"}"></span>`).join("");let h=`<div class="panel" style="text-align:center;padding:24px 16px">`;
if(s===0)h+=`<div style="font-size:56px">👋</div><h2 style="margin:8px 0">ইংরেজি শিখি-তে স্বাগতম!</h2><div style="line-height:1.7">২৪ সপ্তাহে, রোজ মাত্র ৩০ মিনিটে, শূন্য থেকে ইংরেজিতে কথা বলা, বোঝা, পড়া ও লেখা, তারপর IELTS-এর প্রস্তুতি। সম্পূর্ণ বিনামূল্যে।</div>`;
else if(s===1)h+=`<div style="font-size:56px">🗓️</div><h2 style="margin:8px 0">প্রতিদিন কী হবে</h2><div style="text-align:left;line-height:1.8;max-width:420px;margin:auto">১. নতুন শব্দ শুনুন ও বলুন<br>২. বাক্য ও গ্রামার প্র্যাকটিস<br>৩. কথোপকথন শুনুন ও নিজে বলুন<br>৪. ছোট লেখা ও রিডিং<br>৫. ছোট কুইজ<br><br>প্রতি সপ্তাহ শেষে একটি গেট টেস্ট আছে। পাস করলে পরের সপ্তাহ খোলে।</div>`;
else if(s===2)h+=`<div style="font-size:56px">🔊</div><h2 style="margin:8px 0">সাউন্ড ও মাইক</h2><div style="line-height:1.7">ফোনের ভলিউম চালু রাখুন। নিচের বাটনে চাপ দিয়ে শুনে দেখুন। বলার প্র্যাকটিসের সময় ব্রাউজার মাইকের অনুমতি চাইবে, "Allow" দিন।</div>${tts?`<button class="btn" data-ob="snd" style="margin-top:12px">🔊 শুনে দেখি</button>`:`<div class="note" style="margin-top:10px">এই ব্রাউজারে সাউন্ড চলছে না। Chrome ব্যবহার করুন।</div>`}`;
else h+=`<div style="font-size:56px">🎯</div><h2 style="margin:8px 0">কোথা থেকে শুরু করবেন?</h2><div style="line-height:1.7">আগে কিছু জানা থাকলে ৫ মিনিটের লেভেল চেক দিন। না হলে সরাসরি প্রথম দিন থেকে শুরু করুন।</div><button class="btn" data-ob="lv" style="margin-top:14px;width:100%">📊 লেভেল চেক দিই</button><button class="btn ghost" data-ob="go" style="margin-top:10px;width:100%">▶️ সরাসরি শুরু করি</button>`;
h+=`<div style="margin-top:16px">${dots}</div>`;if(s<3)h+=`<div class="ctl" style="margin-top:14px;justify-content:center">${s?`<button class="btn ghost" data-ob="prev">← আগে</button>`:""}<button class="btn" data-ob="next">পরের ধাপ →</button></div><button class="note" data-ob="skip" style="background:none;border:0;margin-top:10px;text-decoration:underline;color:inherit">এড়িয়ে যাই</button>`;return h+`</div>`}
const _R5=R;
R=function(){_R5();if(V.sess&&V.tab==="today"&&V.sess.c&&V.sess.c[V.sess.i]){const k=V.sess.w+":"+V.sess.i+":"+V.sess.c.length;if(window.__apk!==k){try{autoPlay()}catch(e){}}}if(obNeeded()&&V.tab==="today"&&!V.sess){const m=$("#main");if(m)m.innerHTML=obHTML()}};
document.addEventListener("click",e=>{const t=e.target.closest("[data-ob]");if(!t)return;const a=t.dataset.ob;
if(a==="next"){OB.s=Math.min(3,OB.s+1);R()}else if(a==="prev"){OB.s=Math.max(0,OB.s-1);R()}
else if(a==="snd"){try{speak("Hello! Welcome to Ingreji Shikhi. Let's learn English together.")}catch(x){}}
else if(a==="skip"||a==="go"){ST.onb=1;save();V.tab="today";R()}
else if(a==="lv"){ST.onb=1;save();V.tab="tools";plStart();R()}});
if(obNeeded())R();
