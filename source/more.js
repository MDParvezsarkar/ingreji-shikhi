/* ---- level check, pronunciation guide, auto writing check, translate practice, streak freeze, weekly report, theme ---- */
const PGD=[
["th: থ ও দ নয়","জিভের ডগা উপরের-নিচের দাঁতের মাঝে হালকা রেখে বাতাস ছাড়ুন। 'থ' বা 'দ' বললে ভুল হয়।",["think","three","thank","month","this","that","mother"]],
["v: ভ নয়","উপরের দাঁত নিচের ঠোঁটে ছুঁয়ে আওয়াজ করুন। ঠোঁট দুটো একসাথে করে 'ভ' বলবেন না।",["very","voice","visit","video","love","over"]],
["w: উ-এর মতো ঠোঁট গোল","ঠোঁট গোল করে 'উ'-র মতো শুরু করে খুলুন। 'ওয়াটার' নয়, 'ওয়োটার'-এর কাছাকাছি।",["water","work","want","window","week","white"]],
["f: ফ নয় (ph নয়)","উপরের দাঁত নিচের ঠোঁটে ছুঁয়ে বাতাস ছাড়ুন। বাংলা 'ফ' দুই ঠোঁটে হয়, ইংরেজি f দাঁতে।",["file","coffee","fifty","office","family","food"]],
["z ও s: জ নয়","z বলতে দাঁত প্রায় বন্ধ করে 'জ্জ্' গুনগুন আওয়াজ। 'জ' (j) থেকে আলাদা।",["zoo","zero","busy","music","please","job"]],
["sh, s, ch","'sh' মুখে ঠোঁট একটু গোল। 'ch' চ-এর মতো, 'sh' শ-এর মতো।",["ship","sheep","she","see","chair","cheap"]],
["t ও d: ট ড নয়","জিভ দাঁতের গোড়ায় ছোঁবে, মূর্ধায় নয়। 'ট' বললে ইংরেজি t-এর শব্দ আসে না।",["time","tea","ten","today","dad","doctor"]],
["ছোট ও বড় স্বর","ship (ছোট ই) আর sheep (লম্বা ঈ) এক নয়। অর্থ বদলে যায়।",["ship","sheep","full","fool","bit","beat"]],
["-ed শেষ হলে","worked = 'ওয়ার্কট', played = 'প্লেড', wanted = 'ওয়ান্টিড'। সবসময় 'এড' বলবেন না।",["worked","played","wanted","needed","watched","opened"]],
["-s / -es শেষ হলে","books = 'বুকস', dogs = 'ডগজ', watches = 'ওয়াচিজ'। শেষ শব্দ অনুযায়ী বদলায়।",["books","dogs","watches","buses","friends","names"]],
["নিঃশব্দ অক্ষর (silent)","কিছু অক্ষর লেখা থাকে কিন্তু উচ্চারণ হয় না।",["knife","write","know","hour","listen","walk","island"]],
["শব্দে জোর (stress)","ইংরেজিতে একটি অংশে জোর দিতে হয়। ভুল জায়গায় জোর দিলে বোঝা কঠিন হয়।",["important","banana","computer","photograph","family","development"]],
["দুর্বল 'অ' (schwa)","অজোর অক্ষর খুব ছোট করে 'অ'-র মতো বলুন। 'এ-বাউট' নয়, 'অবাউট'।",["about","teacher","family","today","problem","support"]],
["r ও h","r: জিভ কুঁচকে, কোথাও ছুঁবে না। h: গলা থেকে হালকা বাতাস।",["red","right","really","house","hour","help"]]];
const PLWS=[0,1,2,4,6,8,10,12,14,16,18,20,21,22,23];
const pad=n=>String(n).padStart(2,"0"),ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
function logX(n){const l=ST.log||(ST.log={});const k=ymd(new Date());l[k]=(l[k]||0)+n;const ks=Object.keys(l).sort();while(ks.length>70)delete l[ks.shift()]}
function stk(t){const ds=t.toDateString(),y=new Date(t-864e5).toDateString(),y2=new Date(t-2*864e5).toDateString();if(ST.last===ds)return;
if(ST.last===y)ST.streak++;else if(ST.last===y2&&(ST.fr||0)>0&&ST.streak>0){ST.fr--;ST.streak++;ST.frused=1}else ST.streak=1;
if(ST.streak>0&&ST.streak%7===0&&(ST.fr||0)<2)ST.fr=(ST.fr||0)+1;ST.last=ds}
function applyTheme(){document.documentElement.dataset.theme=ST.theme==="light"?"light":"dark"}applyTheme();
function themeHTML(){return`<div class="panel"><b>🎨 থিম</b><div style="display:flex;gap:8px;margin-top:8px"><button class="say" data-st="th" data-v="dark" style="${ST.theme!=="light"?"background:var(--gold);color:var(--gold-fg)":""}">🌙 ডার্ক</button><button class="say" data-st="th" data-v="light" style="${ST.theme==="light"?"background:var(--gold);color:var(--gold-fg)":""}">☀️ লাইট</button></div></div>`}
function weeklyHTML(){const l=ST.log||{},now=new Date(),days=[];for(let i=6;i>=0;i--){const d=new Date(now-i*864e5);days.push({k:ymd(d),w:["রবি","সোম","মঙ্গল","বুধ","বৃহ","শুক্র","শনি"][d.getDay()],x:l[ymd(d)]||0})}
const mx=Math.max(20,...days.map(d=>d.x)),act=days.filter(d=>d.x>0).length,tot=days.reduce((a,d)=>a+d.x,0),wk=Date.now()-7*864e5,mk=(ST.mock||[]).filter(m=>m.d>wk).length;
return`<div class="panel"><b>📈 এই সপ্তাহের রিপোর্ট</b><div style="display:flex;gap:6px;align-items:flex-end;height:90px;margin:12px 0 4px">${days.map(d=>`<div style="flex:1;text-align:center"><div style="height:${Math.max(4,Math.round(d.x/mx*70))}px;background:${d.x?"var(--gold)":"var(--line)"};border-radius:6px"></div><div class="note" style="font-size:12px;margin-top:3px">${d.w}</div></div>`).join("")}</div>
<div class="grid3" style="margin-top:8px"><div class="panel"><b>${act}/7</b><span class="note">সক্রিয় দিন</span></div><div class="panel"><b>${tot}</b><span class="note">XP</span></div><div class="panel"><b>${mk}</b><span class="note">মক টেস্ট</span></div></div>
<div class="note" style="margin-top:10px">⭐ সেভ করা শব্দ: ${Object.keys(ST.saved||{}).length} · ভুল প্রশ্ন রিভিশনে: ${(ST.miss||[]).length} · 🧊 স্ট্রিক ফ্রিজ: ${ST.fr||0}</div>
<div class="note" style="margin-top:4px">${act>=5?"দারুণ! এই ধারা ধরে রাখুন।":act>=3?"ভালো চলছে। আগামী সপ্তাহে ৫ দিন লক্ষ্য রাখুন।":"কম দিন হয়েছে। প্রতিদিন মাত্র ৩০ মিনিট দিলেই হবে।"} টানা ৭ দিনে একটি 🧊 ফ্রিজ মেলে। একদিন মিস করলে স্বয়ংক্রিয়ভাবে ব্যবহার হয়।</div><button class="say" data-st="share" style="margin-top:10px">📤 অগ্রগতি শেয়ার করুন</button><div class="note" id="shmsg" style="margin-top:6px"></div></div>`}
/* writing auto check */
const LINK=["however","therefore","moreover","in addition","for example","for instance","on the other hand","in conclusion","as a result","although","while","whereas","because","firstly","secondly","finally","furthermore","in contrast","similarly"];
function wcheck(tx,t){const out=[],add=(m,s)=>{if(out.length<14)out.push([m,s])};const ctx=(m)=>"“…"+tx.slice(Math.max(0,m.index-18),m.index+m[0].length+14).replace(/\s+/g," ")+"…”";
const R=[[/\b(\w{2,})\s+\1\b/gi,"একই শব্দ পরপর দুইবার",m=>!/^(had|that)$/i.test(m[1])],
[/(^|[.!?]\s+)[a-z]/g,"বাক্য ছোট হাতের অক্ষরে শুরু হয়েছে (বড় হাতের হবে)"],
[/\bi\b(?![.'’])/g,"'I' সবসময় বড় হাতের হবে"],
[/\b(peoples|informations|advices|equipments|furnitures|knowledges)\b/gi,"এই শব্দের বহুবচন হয় না (uncountable)"],
[/\bmore (better|bigger|easier|faster|cheaper|harder|higher|worse)\b/gi,"'more' আর '-er' একসাথে নয়"],
[/\b(discuss about|return back|can able|am agree|is agree|are agree|cousin brother|cousin sister|off course|alot)\b/gi,"সাধারণ ভুল প্রয়োগ"],
[/\b(he|she|it) (don't|do not|have|are|were)\b/gi,"he/she/it-এর সাথে does/has/is/was হবে"],
[/\b(they|we|you|people|students) (was|has|doesn't)\b/gi,"they/we/you/people-এর সাথে were/have/do হবে"],
[/\b(he|she|it|everyone|nobody) (go|like|want|need|make|take|work|live|play|study|think|know|say|get|use|help|come|believe)\b/gi,"তৃতীয় পুরুষ এক বচনে verb-এ s/es লাগবে"],
[/\b(didn't|did not) (went|came|saw|took|made|gave|ate|got|had|knew)\b/gi,"did not-এর পর verb-এর মূল রূপ হবে (go, come…)"],
[/\b(can|could|should|must|will|would|may|might) (goes|has|does|makes|gives|takes|comes|goed)\b/gi,"modal-এর পর verb-এর মূল রূপ হবে"],
[/\ba (?!uni|use|eu|one|ur|hour|honest)[aeiou]\w*/gi,"স্বরবর্ণের আগে 'an' হবে"],
[/\ban (?!hour|honest|honor|heir)[bcdfghjklmnpqrstvwxyz]\w*/gi,"ব্যঞ্জনবর্ণের আগে 'a' হবে"],
[/\b(much) (people|friends|books|students|cars|problems)\b/gi,"গোনা যায় এমন শব্দের আগে 'many' হবে"],
[/\bless (people|students|cars|problems)\b/gi,"গোনা যায় এমন শব্দে 'fewer' হবে"],
[/\bthere is (many|several|a lot of|some|two|three)\s+\w+s\b/gi,"বহুবচনে 'there are' হবে"],
[/[a-z][,;:][A-Za-z]|[a-z]\.[A-Z][a-z]/g,"বিরামচিহ্নের পর স্পেস নেই"],
[/\b(don't|can't|won't|isn't|it's|didn't|doesn't|couldn't|wouldn't|I'm|I've)\b/gi,"ফর্মাল লেখায় সংক্ষিপ্ত রূপ নয় (do not লিখুন)"]];
for(const r of R){let m;const re=new RegExp(r[0].source,r[0].flags);let n=0;while((m=re.exec(tx))&&n<2){if(!r[2]||r[2](m)){add(ctx(m),r[1]);n++}if(m[0].length===0)re.lastIndex++}}
const sent=tx.split(/(?<=[.!?])\s+/).filter(s=>s.trim());sent.forEach(s=>{if(wcount(s)>38)add("“"+s.slice(0,50)+"…”","এই বাক্যটি খুব লম্বা (৩৮+ শব্দ)। দুই ভাগ করুন")});
if(tx.trim()&&!/[.!?]["”]?\s*$/.test(tx.trim()))add("শেষ বাক্য","শেষে দাঁড়ি (.) নেই");
const low=tx.toLowerCase(),lk=LINK.filter(x=>low.includes(x));
const stats=[];stats.push(`বাক্য: ${sent.length}, গড় দৈর্ঘ্য: ${sent.length?Math.round(wcount(tx)/sent.length):0} শব্দ`);
stats.push(`সংযোজক শব্দ (linker): ${lk.length}টি${lk.length<3?" , কম। however, for example, as a result ব্যবহার করুন":" ✓"}`);
if(t===2){const pa=tx.split(/\n\s*\n/).filter(x=>x.trim()).length;stats.push(`অনুচ্ছেদ: ${pa}টি${pa<4?" , ৪টি অনুচ্ছেদ (ভূমিকা, ২ বডি, উপসংহার) দরকার":" ✓"}`)}
if(t===1&&/\b(I think|in my opinion|I believe)\b/i.test(tx))stats.push("Task 1 এ নিজের মত লিখবেন না, শুধু তথ্য লিখুন");
const stop=new Set("the a an and or but of to in on at for with is are was were be been it this that as by from not have has had i you he she they we will would can could should may might also more most very than then there their its our your my his her them".split(" ")),fq={};(low.match(/[a-z']{4,}/g)||[]).forEach(w=>{if(!stop.has(w))fq[w]=(fq[w]||0)+1});const top=Object.entries(fq).sort((a,b)=>b[1]-a[1])[0];if(top&&top[1]>=6)stats.push(`'${top[0]}' শব্দটি ${top[1]} বার এসেছে। প্রতিশব্দ ব্যবহার করুন`);
return{out,stats}}
function wAuto(tx,t){const r=wcheck(tx,t);return`<div class="panel"><b>⚙️ অটো চেক (AI ছাড়াই)</b>${r.out.length?r.out.map(x=>`<div style="margin-top:10px"><div class="note" style="color:var(--gold)">${esc(x[0])}</div><div>${esc(x[1])}</div></div>`).join(""):`<div class="note" style="margin-top:8px;color:var(--ok)">পরিচিত ভুল পাওয়া যায়নি ✓</div>`}<div class="note" style="margin-top:12px;line-height:1.7">${r.stats.map(esc).join("<br>")}</div><div class="note" style="margin-top:8px">এটি শুধু পরিচিত ভুল ধরে, সব ভুল নয়। তাই নিজেও একবার পড়ে দেখুন।</div></div>`}
/* level check */
function plStart(){const q=PLWS.map(w=>{const x=pick(W[w].q);return{w,q:x[0],o:x[1],c:x[2]}});TL.pl={q,i:0,a:[],done:false};TL.v="pl"}
function plHTML(){const o=TL.pl,n=o.q.length;
if(o.done){const c=o.q.filter((x,i)=>o.a[i]===x.c).length;let lead=0;while(lead<n&&o.a[lead]===o.q[lead].c)lead++;const idx=Math.min(n-1,Math.round((lead+c)/2)),w=PLWS[Math.min(n-1,Math.max(0,idx))],lv=c<=2?"A1":W[w].l;
return`${back()}<h2 style="margin:10px 0 4px">আপনার লেভেল</h2><div class="panel" style="text-align:center"><div class="big" style="font-size:44px;color:var(--gold)">${lv}</div><div class="step" style="margin-top:8px"><span>সঠিক</span><b>${c}/${n}</b></div></div>
<div class="panel"><b>এখন কী করবেন</b><div class="note" style="line-height:1.7;margin-top:6px">${c<=4?"সপ্তাহ ১ থেকে শুরু করুন। এটাই আপনার জন্য ঠিক।":`প্ল্যান সপ্তাহ ১ থেকেই শুরু হবে, গেট-নিয়ম বদলাবে না। তবে প্রথম দিকের সপ্তাহগুলো আপনার কাছে সহজ লাগবে। তাই প্রতিদিন ২–৩টি সেশন করে দ্রুত এগিয়ে প্রায় <b>সপ্তাহ ${Math.max(1,w+1-2)}</b> এর কাছে পৌঁছান। সেখান থেকে ধীরে, ভালো করে শিখুন।`}</div></div><button class="btn ghost" data-tl="pl0" style="width:100%;margin-top:12px">আবার দিই</button>`}
const x=o.q[o.i];return`<div style="display:flex;justify-content:space-between;align-items:center">${back()}<span class="note">${o.i+1}/${n}</span></div><div class="meter"><i style="width:${Math.round(o.i/n*100)}%"></i></div><div class="panel"><span class="tag">লেভেল চেক</span><div class="big" style="font-size:24px;margin:14px 0">${esc(x.q)}</div>${x.o.map((t,j)=>`<button class="opt" data-tl="pla" data-o="${j}" style="margin-top:8px">${esc(t)}</button>`).join("")}<button class="say" data-tl="pla" data-o="-1" style="margin-top:12px">জানি না, এড়িয়ে যাই</button></div>`}
function pgHTML(){return`${back()}<h2 style="margin:10px 0 4px">উচ্চারণ গাইড</h2><div class="note">বাংলাভাষীদের সবচেয়ে বেশি যেসব উচ্চারণে ভুল হয়। 🔊 চেপে শুনুন, তারপর নিজে জোরে বলুন।</div>${PGD.map(g=>`<div class="panel"><b>${esc(g[0])}</b><div class="note" style="margin:6px 0 10px;line-height:1.6">${esc(g[1])}</div><div style="display:flex;gap:8px;flex-wrap:wrap">${g[2].map(w=>`<button class="say" data-tl="say" data-s="${esc(w)}">🔊 ${esc(w)}</button>`).join("")}</div></div>`).join("")}`}
/* translate practice */
function trStart(){TL.tr={q:shf(TRD).slice(0,8),i:0,ans:"",res:null,ok:0,listen:false,live:""};TL.v="tr"}
function trHTML(){const o=TL.tr,n=o.q.length;if(o.i>=n)return`${back()}<div class="panel" style="text-align:center"><div style="font-size:48px">🏁</div><b>শেষ! ${o.ok}/${n} ঠিক</b><div class="note" style="margin-top:6px">বাংলা ভেবে ইংরেজিতে বলার অভ্যাসই আসল কাজের কথা বলা।</div></div><button class="btn" data-tl="tr0" style="margin-top:12px">আরও ৮টি</button>`;
const q=o.q[o.i];let h=`<div style="display:flex;justify-content:space-between;align-items:center">${back()}<span class="note">${o.i+1}/${n}</span></div><div class="meter"><i style="width:${Math.round(o.i/n*100)}%"></i></div><div class="panel"><span class="tag">বাংলা → ইংরেজি</span><div class="big" style="font-size:24px;margin:14px 0">${esc(q[0])}</div>`;
if(!o.res){h+=`<textarea id="trin" style="min-height:90px" placeholder="ইংরেজিতে লিখুন বা 🎤 দিয়ে বলুন">${esc(o.ans)}</textarea>${DIC?`<div style="margin-top:8px"><button class="say" data-tl="trmic">${o.listen?"⏹ থামুন":"🎤 বলে লিখুন"}</button></div><div class="sub" id="trlive">${o.listen?esc(o.live||"শুনছি... (বলা শেষ হলে নিজে থেকেই বন্ধ হবে)"):""}</div>`:""}<button class="btn" data-tl="trsub" style="margin-top:12px">মিলিয়ে দেখি</button></div>`}
else{const sc=o.res.sc;h+=`<div class="note">আপনার উত্তর (সবুজ = মডেলের শব্দ পেয়েছেন, লাল = পাননি):</div><div class="en" style="font-size:20px;margin:8px 0">${o.res.html}</div><div class="note">মডেল উত্তর:</div><div style="font-size:20px;font-weight:700;color:var(--ok)">${esc(q[1])}</div>${tts?`<button class="mini" data-tl="say" data-s="${esc(q[1])}" style="margin-top:8px">🔊</button>`:""}<div class="note" style="margin-top:10px">${Math.round(sc*100)}% মিলেছে${sc>=.6?" ✓ ভালো":" · অন্যভাবেও ঠিক হতে পারে, মডেলের সাথে তুলনা করুন"}</div></div><button class="btn" data-tl="trn" style="margin-top:12px">${o.i===n-1?"শেষ":"পরের বাক্য →"}</button>`}return h}
function trMicInit(){if(!DIC||TL.trReg)return;TL.trReg=1;DIC.onPartial(({text})=>{const o=TL.tr;if(V.tab==="tools"&&TL.v==="tr"&&o&&o.listen){o.live=text;const e=$("#trlive");if(e)e.textContent=text||"শুনছি... (বলা শেষ হলে নিজে থেকেই বন্ধ হবে)"}});DIC.onFinal(({text})=>{const o=TL.tr;if(V.tab==="tools"&&TL.v==="tr"&&o&&o.listen){o.ans=(o.ans+text).trim();const e=$("#trin");if(e)e.value=o.ans}});DIC.onState(({state})=>{const o=TL.tr;if(state==="idle"&&o&&o.listen){o.listen=false;if(V.tab==="tools"&&TL.v==="tr")TR()}})}
document.addEventListener("click",e=>{const t=e.target.closest("[data-tl]");if(!t||V.tab!=="tools")return;const a=t.dataset.tl;
if(a==="pl0"){plStart();return TR()}
if(a==="pla"){const o=TL.pl;o.a[o.i]=+t.dataset.o;o.i++;if(o.i>=o.q.length){o.done=true;const c=o.q.filter((x,i)=>o.a[i]===x.c).length;ST.place={c,d:Date.now()};ST.ph=(ST.ph||[]).concat([{c,d:Date.now()}]);addXP(10);save()}return TR()}
if(a==="pg"){TL.v="pg";return TR()}
if(a==="tr0"){trStart();return TR()}
if(a==="trmic"){if(!DIC)return;trMicInit();const o=TL.tr;if(DIC.active()){DIC.stop().catch(()=>{});return}o.listen=true;o.live="";DIC.start({language:"en-US"}).catch(()=>{o.listen=false;TR()});return TR()}
if(a==="trsub"){const o=TL.tr;try{if(DIC&&DIC.active())DIC.stop().catch(()=>{})}catch(x){}o.listen=false;o.res=cmp(o.q[o.i][1],o.ans);if(o.res.sc>=.6){o.ok++;addXP(3)}return TR()}
if(a==="trn"){const o=TL.tr;o.i++;o.ans="";o.res=null;return TR()}});
document.addEventListener("input",e=>{if(e.target.id==="trin"&&TL.tr)TL.tr.ans=e.target.value});
document.addEventListener("click",e=>{const t=e.target.closest("[data-st]");if(!t||t.dataset.st!=="th")return;ST.theme=t.dataset.v;applyTheme();save();R()});
