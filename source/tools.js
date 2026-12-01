const TL={v:"home",cat:0,hide:0,sp:null,wr:null,rd:null};
const fm=s=>{s=Math.max(0,s);return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
const pick=a=>a[Math.floor(Math.random()*a.length)],shf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
let TT=null;function tStop(){clearInterval(TT);TT=null;try{if(DIC&&DIC.active())DIC.stop().catch(()=>{})}catch(e){}}
const mocks=()=>ST.mock||(ST.mock=[]);
function addMock(t,s){mocks().push({t,s,d:Date.now()});if(ST.mock.length>30)ST.mock.shift();addXP(20);save()}
const back=(to)=>`<button class="btn ghost" data-tl="${to||"home"}" style="box-shadow:none;font-size:15px;padding:8px 14px">← ${to?"ফিরে যান":"টুলস"}</button>`;
const wcount=t=>(String(t).trim().match(/\S+/g)||[]).length;
function toolsHTML(){const v=TL.v;
if(v==="vp")return vpHomeHTML();if(v==="vpr")return vprHTML();if(v==="vpf")return vpfHTML();if(v==="em")return emListHTML();if(v==="emw")return emHTML();if(v==="rl")return rlListHTML();if(v==="rlr")return rlHTML();if(v==="tsl")return tsListHTML();if(v==="ts")return tsHTML();if(v==="rep")return repHTML();if(v==="bc")return bcListHTML();if(v==="bcr")return bcHTML();if(v==="cl")return clHTML();if(v==="cp")return cpHTML();if(v==="nb")return nbHTML();if(v==="pl")return plHTML();if(v==="pg")return pgHTML();if(v==="tr")return trHTML();if(v==="fc")return fcHTML();if(v==="pb")return pbHTML();if(v==="sp")return spHTML();if(v==="wr")return wrHTML();if(v==="rd")return qzHTML();
let h=`<h2 style="margin:8px 0 4px">টুলস</h2><div class="note">৬ মাসের প্ল্যানের বাইরে বাড়তি প্র্যাকটিস। প্ল্যান যেমন চলছে তেমনই চলবে।</div>
<div class="panel" style="border-color:var(--gold)"><b>🎙 দৈনিক কথোপকথন (১০–১৫ মিনিট)</b><div class="note" style="margin:6px 0 10px">রোজ মুখে কথা বলার অনুশীলন। অ্যাপ বলবে, আপনি উত্তর দেবেন, ভুল হলে ঠিক বাক্য শুনিয়ে আবার বলতে বলবে। আজ: ${Math.floor(vpToday()/60)} মিনিট।</div><button class="btn" data-tl="vp">শুরু করি</button></div>
<div class="panel"><b>✉️ ইমেইল প্র্যাকটিস</b><div class="note" style="margin:6px 0 10px">অফিসের ১০টি বাস্তব ইমেইল লিখুন, চেকলিস্ট ও মডেলের সাথে মেলান।</div><button class="btn" data-tl="em">খুলুন</button></div>
<div class="panel"><b>📄 বাস্তব জীবনের রিডিং</b><div class="note" style="margin:6px 0 10px">নোটিশ, মেনু, SMS, চাকরির বিজ্ঞাপন, বিল পড়ে প্রশ্নের উত্তর।</div><button class="btn" data-tl="rl">খুলুন</button></div>
<div class="panel"><b>🎭 কথোপকথন চয়েস</b><div class="note" style="margin:6px 0 10px">অন্য পক্ষ কথা বলবে, আপনি ৩টি উত্তরের সেরাটা বেছে নিন। ইন্টারভিউ, মিটিং, ভিডিও কল, ডাক্তার, ব্যাংক, বেতন আলোচনা ও ২১টি পরিস্থিতি (লম্বা মিটিং সিমুলেটর সহ)।</div><button class="btn" data-tl="bc">শুরু করি</button></div>
<div class="panel"><b>💬 কথোপকথন লাইব্রেরি</b><div class="note" style="margin:6px 0 10px">প্রতি সপ্তাহে ৩টি কথোপকথন। শুনুন ও চরিত্র নিয়ে রোল প্লে করুন (২-৩ জনের)।</div><button class="btn" data-tl="cl">খুলুন</button></div>
<div class="panel"><b>📕 ভুল খাতা</b><div class="note" style="margin:6px 0 10px">ভুল করা প্রশ্ন, সেভ করা ও ভুলে যাওয়া শব্দ এক জায়গায়, সেখান থেকেই রিভিশন।</div><button class="btn" data-tl="nb">খুলুন</button></div>
<div class="panel"><b>🧠 আজকের রিভিশন</b><div class="note" style="margin:6px 0 10px">শেখা শব্দ ও বাক্য ঠিক সময়ে আবার সামনে আসে। ${fcDue().length?fcDue().length+"টি কার্ড বাকি":"এখন কোনো কার্ড বাকি নেই"}। ১০টি করে হয়, ২ মিনিটের কাজ।</div><button class="btn" data-tl="fc0">রিভিশন শুরু</button></div>
<div class="panel"><b>🇧🇩→🇬🇧 বাংলা থেকে ইংরেজি</b><div class="note" style="margin:6px 0 10px">বাংলায় একটি বাক্য আসবে, আপনি ইংরেজিতে লিখুন বা বলুন। দৈনন্দিন ও অফিসের ৪০টি বাক্য।</div><button class="btn" data-tl="tr0">শুরু করি</button></div>
<div class="panel"><b>🗣 উচ্চারণ গাইড</b><div class="note" style="margin:6px 0 10px">th, v, w, f, z, t/d ও আরও ১৪টি সাধারণ উচ্চারণ ভুল, বাংলায় টিপসসহ।</div><button class="btn" data-tl="pg">খুলুন</button></div>
<div class="panel"><b>🏁 চেকপয়েন্ট ও ফাইনাল টেস্ট</b><div class="note" style="margin:6px 0 10px">প্রতি ৪ সপ্তাহে ২৫টি প্রশ্ন, আর ২৪ সপ্তাহ শেষে ফাইনাল। শেষে লেভেল ও দক্ষতার রিপোর্ট।</div><button class="btn" data-tl="tsl">খুলুন</button></div>
<div class="panel"><b>🎯 লেভেল চেক</b><div class="note" style="margin:6px 0 10px">১৫টি প্রশ্নে জেনে নিন আপনি কোন লেভেলের কাছাকাছি।${ST.place?" (আগের ফল: "+ST.place.c+"/15)":""}</div><button class="btn" data-tl="pl0">শুরু করি</button></div>
<div class="panel"><b>📚 মিটিং, প্রেজেন্টেশন ও অফিসের ফ্রেজ ব্যাংক</b><div class="note" style="margin:6px 0 10px">${PB.reduce((a,c)=>a+c.g.reduce((b,g)=>b+g.p.length,0),0)}টি দরকারি বাক্য, বাংলা অর্থসহ। শুনুন, লুকিয়ে মনে করুন, মুখে বলুন।</div><button class="btn" data-tl="pb">খুলুন</button></div>
<div class="panel"><b>🎓 IELTS মক টেস্ট</b><div class="note" style="margin:6px 0 10px">টাইমারসহ আসল পরীক্ষার মতো প্র্যাকটিস। প্রতিবার নতুন টপিক আসে।</div>
<button class="opt" data-tl="sp0">🗣 স্পিকিং: পার্ট ১, ২, ৩ <span class="note">· প্রায় ১২ মিনিট</span></button>
<button class="opt" data-tl="w1" style="margin-top:8px">📊 রাইটিং টাস্ক ১ <span class="note">· ২০ মিনিট, ১৫০ শব্দ</span></button>
<button class="opt" data-tl="w2" style="margin-top:8px">✍️ রাইটিং টাস্ক ২ <span class="note">· ৪০ মিনিট, ২৫০ শব্দ</span></button>
<button class="opt" data-tl="rd0" style="margin-top:8px">📖 রিডিং <span class="note">· পাসেজ + ৫ প্রশ্ন</span></button>
<button class="opt" data-tl="ls0" style="margin-top:8px">🎧 লিসেনিং <span class="note">· শুনে ৫ প্রশ্ন</span></button>
<div class="note" style="margin-top:10px">টিপ: ১৬ সপ্তাহ শেষ করার পর থেকে সপ্তাহে একটি করে মক দিন।</div></div>`;
const m=mocks().slice(-6).reverse();
h+=`<div class="panel"><b>আপনার মক রেকর্ড</b>${m.length?m.map(x=>`<div class="step" style="margin-top:8px"><span>${esc(x.t)}</span><span class="pill l">${esc(x.s)}</span></div>`).join(""):`<div class="note" style="margin-top:6px">এখনো কোনো মক দেননি।</div>`}</div>`;return h}
function pbHTML(){const c=PB[TL.cat];
return`${back()}<h2 style="margin:10px 0 8px">ফ্রেজ ব্যাংক</h2><div style="display:flex;gap:8px;flex-wrap:wrap">${PB.map((x,i)=>`<button class="say" data-tl="cat" data-i="${i}" style="${i===TL.cat?"background:var(--gold);color:var(--gold-fg)":""}">${x.ic} ${x.t}</button>`).join("")}</div>
<div style="display:flex;gap:8px;align-items:center;margin-top:12px"><button class="say" data-tl="hide">${TL.hide?"👁 ইংরেজি দেখাই":"🙈 ইংরেজি লুকাই"}</button><span class="note">${TL.hide?"বাংলা দেখে ইংরেজি বলুন, তারপর বাক্যে চাপ দিয়ে মিলিয়ে নিন।":"বাক্যে চাপ দিলে লুকানো ইংরেজি দেখা যাবে।"}</span></div>`
+c.g.map(g=>`<div class="panel"><b>${esc(g.n)}</b>${g.p.map(x=>{const a=x.split("|");return`<div class="pbr"><div data-tl="rev" style="flex:1;min-width:0"><div class="pbe ${TL.hide?"hid":""}">${esc(a[0])}</div><div class="note">${esc(a[1])}</div></div>${tts?`<button class="mini" data-tl="say" data-s="${esc(a[0])}" aria-label="শুনুন">🔊</button>`:""}</div>`}).join("")}</div>`).join("")}
/* ---------- Speaking ---------- */
function spStart(){const t=pick(IS.p1),c=pick(IS.p2),st=[];shf(t.q).slice(0,4).forEach(q=>st.push({part:1,q,sec:30,top:t.t}));st.push({part:2,c,prep:60,sec:120});shf(c.f).slice(0,4).forEach(q=>st.push({part:3,q,sec:45,top:c.c}));
TL.sp={steps:st,i:0,ans:st.map(()=>""),notes:"",ph:"talk",left:30,over:false,listen:false,live:"",fin:false};spBegin();TL.v="sp"}
function spBegin(){const o=TL.sp,s=o.steps[o.i];o.over=false;o.live="";if(s.part===2){o.ph="prep";o.left=s.prep}else{o.ph="talk";o.left=s.sec}tStop();tStart("sp")}
function tStart(k){clearInterval(TT);TT=setInterval(()=>{if(V.tab!=="tools"){tStop();return}const o=TL[k];if(!o||o.over||o.fin){return}o.left--;const e=$("#tclk");if(e)e.textContent=fm(o.left);
if(o.left<=0){if(k==="sp"&&o.ph==="prep"){o.ph="talk";o.left=o.steps[o.i].sec;TR()}else{o.over=true;clearInterval(TT);TR()}}},1000)}
function spHTML(){const o=TL.sp;if(o.fin)return spEnd();const s=o.steps[o.i],n=o.steps.length;
let h=`<div style="display:flex;justify-content:space-between;align-items:center">${back()}<span class="note">${o.i+1}/${n}</span></div><div class="meter"><i style="width:${Math.round(o.i/n*100)}%"></i></div>`;
if(s.part===2){h+=`<div class="panel"><span class="tag">পার্ট ২ · ${o.ph==="prep"?"ভাবার সময় ১ মিনিট":"এবার ২ মিনিট বলুন"}</span><div class="big" style="font-size:22px;margin:10px 0">${esc(s.c.c)}</div><div class="note">You should say:</div>${s.c.b.map(x=>`<div style="margin-top:4px">• ${esc(x)}</div>`).join("")}</div>`;if(o.ph==="prep")h+=`<textarea id="tsn2" placeholder="পয়েন্টগুলো এখানে নোট করুন (ঐচ্ছিক)">${esc(o.notes)}</textarea>`}
else h+=`<div class="panel"><span class="tag">পার্ট ${s.part}${s.part===1?" · "+esc(s.top):""}</span><div class="big" style="font-size:24px;margin:12px 0">${esc(s.q)}</div>${tts?`<button class="say" data-tl="say" data-s="${esc(s.q)}">🔊 প্রশ্নটা শুনুন</button>`:""}</div>`;
h+=`<div class="clock" id="tclk" style="${o.over?"color:var(--bad)":""}">${fm(o.left)}</div>`;
if(o.over)h+=`<div class="note" style="text-align:center">সময় শেষ। পরের প্রশ্নে যান।</div>`;
if(o.ph==="prep")h+=`<button class="btn" data-tl="spgo">এখনই বলা শুরু করি</button>`;
else{h+=`<div class="note" style="text-align:center">জোরে ইংরেজিতে বলুন। থামবেন না, ভুল হলেও এগোন।</div>`;
 h+=DIC?`<div style="display:flex;justify-content:center"><button class="say" data-tl="mic">${o.listen?"⏹ থামুন":"🎤 বলে লিখুন"}</button></div><div class="sub" id="tlive" style="text-align:center">${o.listen?esc((o.live||"").trim()||"শুনছি... (বলা শেষ হলে নিজে থেকেই বন্ধ হবে)"):""}</div>`:"";
 h+=(DIC||SMP)?`<textarea id="tsn" placeholder="${DIC?"আপনার কথা এখানে লেখা হবে। ঠিকও করতে পারেন।":"যা বললেন তা লিখুন (AI ফিডব্যাকের জন্য, ঐচ্ছিক)"}">${esc(o.ans[o.i])}</textarea>`:"";
 h+=`<button class="btn" data-tl="spn" style="margin-top:12px">${o.i===n-1?"শেষ করি ✓":"পরের প্রশ্ন →"}</button>`}return h}
function spEnd(){const o=TL.sp,all=o.steps.map((s,i)=>`${s.part===2?s.c.c:s.q}\n→ ${o.ans[i]||"(লেখা নেই)"}`).join("\n\n"),has=o.ans.some(x=>x.trim());
return`${back()}<h2 style="margin:10px 0 4px">স্পিকিং মক শেষ ✓</h2><div class="note">+২০ XP। আপনি পার্ট ১, ২ ও ৩ সম্পন্ন করেছেন।</div>
<div class="panel"><b>নিজে মিলিয়ে দেখুন</b><div class="note" style="line-height:1.7;margin-top:6px">☐ প্রতিটি উত্তরে অন্তত ২–৩টি বাক্য বলেছি<br>☐ "because", "for example" দিয়ে কারণ বা উদাহরণ দিয়েছি<br>☐ পার্ট ২ তে পুরো ২ মিনিট চালিয়ে গেছি<br>☐ থেমে গেলে "Well, let me think…" বলে সামলেছি<br>☐ অতীত ও বর্তমান কাল ঠিক রেখেছি</div></div>
${SMP&&has?`<button class="btn" data-tl="spai" style="margin-top:12px">🤖 AI ব্যান্ড ফিডব্যাক</button><div class="fbk" id="tai"></div>`:`<div class="note" style="margin-top:10px">${SMP?"AI ফিডব্যাকের জন্য উত্তর লেখা (বা 🎤 দিয়ে বলে লেখা) দরকার।":"AI ফিডব্যাক এই ব্রাউজারে চালু নেই।"}</div>`}
<button class="btn ghost" data-tl="sp0" style="margin-top:12px;width:100%">আরেকটি মক দিই</button>`}
/* ---------- Writing ---------- */
function wrStart(t){const task=t===1?pick(IS.w1):pick(IS.w2);TL.wr={t,task,sec:t===1?1200:2400,min:t===1?150:250,left:t===1?1200:2400,text:"",go:false,over:false,fin:false,ck:[]};TL.v="wr";tStop()}
function wrTask(o){const k=o.task;return o.t===1?`<div class="panel"><span class="tag">রাইটিং টাস্ক ১</span><div style="margin:10px 0">${esc(k.t)}</div><div style="overflow-x:auto"><table class="tb"><tr>${k.h.map(x=>`<th>${esc(x)}</th>`).join("")}</tr>${k.r.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</table></div><div class="note" style="margin-top:8px">Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.</div></div>`:`<div class="panel"><span class="tag">রাইটিং টাস্ক ২ · ${esc(k.k)}</span><div style="margin:10px 0;font-size:19px">${esc(k.t)}</div><div class="note">Give reasons for your answer and include relevant examples. Write at least 250 words.</div></div>`}
function wrHTML(){const o=TL.wr;if(o.fin)return wrEnd();let h=`${back()}${wrTask(o)}`;
if(!o.go){h+=`<div class="panel"><b>লেখার কাঠামো</b><div class="note" style="line-height:1.7;margin-top:6px">${o.t===1?"১) ভূমিকা: টেবিলে কী আছে নিজের ভাষায় লিখুন<br>২) ওভারভিউ: সবচেয়ে বড় বাড়া, কমা বা পার্থক্য<br>৩) বিস্তারিত ১: সংখ্যাসহ তুলনা<br>৪) বিস্তারিত ২: সংখ্যাসহ তুলনা<br>নিজের মত দেবেন না, শুধু তথ্য লিখবেন।":"১) ভূমিকা: প্রশ্নটা নিজের ভাষায় আবার লিখুন + আপনার মত<br>২) বডি ১: মূল পয়েন্ট + কারণ + উদাহরণ<br>৩) বডি ২: দ্বিতীয় পয়েন্ট + কারণ + উদাহরণ<br>৪) উপসংহার: মতটা এক-দুই বাক্যে আবার বলুন"}</div></div><button class="btn" data-tl="wrgo">টাইমার শুরু করি (${o.t===1?"২০":"৪০"} মিনিট)</button>`;return h}
h+=`<div class="clock" id="tclk" style="${o.over?"color:var(--bad)":""}">${fm(o.left)}</div><textarea id="twr" style="min-height:260px" placeholder="এখানে ইংরেজিতে লিখুন...">${esc(o.text)}</textarea><div class="step" style="margin-top:6px"><span class="note" id="wc">${wcount(o.text)} শব্দ</span><span class="note">লক্ষ্য: ${o.min}+</span></div>${o.over?`<div class="note" style="color:var(--bad)">সময় শেষ। এবার জমা দিন।</div>`:""}<button class="btn" data-tl="wrsub" style="margin-top:10px">জমা দিই ✓</button>`;return h}
function wrEnd(){const o=TL.wr,n=wcount(o.text),ok=n>=o.min,cl=o.t===1?["সব তথ্য নিজের ভাষায় লিখেছি (টেবিল থেকে হুবহু কপি নয়)","একটি ওভারভিউ বাক্য আছে","কমপক্ষে ৪টি সংখ্যা দিয়ে তুলনা করেছি","'while', 'whereas', 'compared with' ব্যবহার করেছি","শেষে ৩ মিনিট চেক করেছি (বানান, a/the, কাল)"]:["প্রশ্নের সব অংশের উত্তর দিয়েছি","ভূমিকায় আমার মত পরিষ্কার","প্রতি বডিতে একটা কারণ ও একটা উদাহরণ","সংযোজক ব্যবহার করেছি (however, therefore)","উপসংহারে নতুন পয়েন্ট আনিনি"];
return`${back()}<h2 style="margin:10px 0 4px">জমা হয়েছে ✓</h2><div class="panel"><div class="step"><b>${n} শব্দ</b><span class="pill ${ok?"":"l"}">${ok?"সীমা ঠিক আছে":o.min+"+ দরকার"}</span></div><div class="note" style="margin-top:6px">${ok?"শব্দসংখ্যা ঠিক আছে।":"কম লিখলে Task Achievement-এ নম্বর কাটা যায়। পরের বার আরও লিখুন।"}</div></div>
${wAuto(o.text,o.t)}<div class="panel"><b>নিজে চেক করুন</b>${cl.map((x,i)=>`<label style="display:flex;gap:10px;margin-top:10px;align-items:flex-start"><input type="checkbox" data-tl="ck" data-i="${i}" ${o.ck[i]?"checked":""} style="margin-top:5px;width:18px;height:18px"><span>${esc(x)}</span></label>`).join("")}</div>
${SMP&&n>20?`<button class="btn" data-tl="wrai" style="margin-top:12px">🤖 AI ব্যান্ড ফিডব্যাক</button><div class="fbk" id="tai"></div>`:""}
<button class="btn ghost" data-tl="w${o.t}" style="margin-top:12px;width:100%">আরেকটি দিই</button>`}
/* ---------- Reading / Listening ---------- */
function qzStart(k){const it=pick(k==="rd"?IS.rd:IS.ls);TL.rd={k,it,a:[],done:false,plays:0};if(k==="rd"){TL.rd.left=420;TL.rd.over=false;tStop();tStart("rd")}else tStop();TL.v="rd"}
function qzQs(o){return o.k==="rd"?o.it.q.map(x=>[x[0],["True","False","Not Given"],x[1]]):o.it.q}
function qzHTML(){const o=TL.rd,qs=qzQs(o);let h=`${back()}<h2 style="margin:10px 0 4px">${o.k==="rd"?"📖 রিডিং":"🎧 লিসেনিং"}: ${esc(o.it.t)}</h2>`;
if(o.k==="rd")h+=`<div class="panel"><div style="line-height:1.7">${esc(o.it.p)}</div></div><div class="clock" id="tclk" style="font-size:36px;${o.over?"color:var(--bad)":""}">${fm(o.left)}</div><div class="note" style="text-align:center">True = পাসেজে আছে · False = উল্টো আছে · Not Given = পাসেজে বলা নেই</div>`;
else h+=`<div class="panel"><div class="note">রেকর্ডিংটি শুনুন (${o.plays}/2 বার শোনা হয়েছে)। প্রতিটি কথা মনোযোগ দিয়ে শুনে তারপর উত্তর দিন।</div>${tts?`<button class="btn" data-tl="lplay" ${o.plays>=2&&!o.done?"disabled":""} style="margin-top:10px">🎧 ${o.plays?"আবার শুনি":"শুনি"}</button>`:`<div class="note">এই ব্রাউজারে অডিও চলে না। নিচে ট্রান্সক্রিপ্ট পড়ে অনুশীলন করুন।</div><div style="margin-top:8px">${o.it.l.map(x=>esc(x[1])).join(" ")}</div>`}</div>`;
qs.forEach((q,i)=>{h+=`<div class="panel"><b>${i+1}. ${esc(q[0])}</b>${q[1].map((x,j)=>{const c=o.done?(j===q[2]?"right":o.a[i]===j?"wrong":""):o.a[i]===j?"right":"";return`<button class="opt ${c}" data-tl="ans" data-q="${i}" data-o="${j}" ${o.done?"disabled":""} style="margin-top:8px;${!o.done&&o.a[i]===j?"border-color:var(--gold)":""}">${esc(x)}</button>`}).join("")}</div>`});
if(!o.done)h+=`<button class="btn" data-tl="qsub" style="margin-top:12px" ${qs.some((q,i)=>o.a[i]===undefined)?"disabled":""}>উত্তর জমা দিই ✓</button>`;
else{const sc=qs.filter((q,i)=>o.a[i]===q[2]).length;h+=`<div class="panel"><b>স্কোর: ${sc}/${qs.length}</b><div class="note" style="margin-top:6px">${sc>=4?"চমৎকার!":sc>=3?"ভালো, আরেকটু অনুশীলন করুন।":"পাসেজ বা ট্রান্সক্রিপ্ট আবার পড়ুন, তারপর নতুনটা দিন।"}</div></div>${o.k==="ls"?`<div class="panel"><b>ট্রান্সক্রিপ্ট</b>${o.it.l.map(x=>`<div style="margin-top:6px"><b>${esc(x[0])}:</b> ${esc(x[1])}</div>`).join("")}</div>`:""}<button class="btn ghost" data-tl="${o.k==="rd"?"rd0":"ls0"}" style="margin-top:12px;width:100%">আরেকটি দিই</button>`}return h}
/* ---------- glue ---------- */
function TR(){if(V.tab==="tools"){$("#main").innerHTML=toolsHTML();}}
async function tAI(p,out){if(!SMP||!out)return;out.textContent="ভাবছি...";try{const r=await SMP(p,{cache:false,onText:({text})=>{out.textContent=text}});out.textContent=r.text;const m=String(r.text).match(/Band[^0-9]{0,6}([0-9](?:\.[0-9])?)/i);return m?m[1]:null}catch(e){out.textContent=e&&e.code==="not_granted"?"AI চালু করার অনুমতি দেওয়া হয়নি।":"এখন AI ফিডব্যাক পাওয়া যাচ্ছে না। পরে চেষ্টা করুন।"}}
const FM="সহজ বাংলায়, সর্বোচ্চ ২০০ শব্দে, markdown বা তারকাচিহ্ন ছাড়া এই ফরম্যাটে লেখো:\nBand: x.x (আনুমানিক)\nভালো দিক: (এক লাইন)\nমূল ভুল: (সর্বোচ্চ ৩টি, প্রতিটি এক লাইনে, কারণসহ)\nব্যান্ড বাড়াতে: (২টি নির্দিষ্ট পরামর্শ)";
function tMicInit(){if(!DIC||TL.reg)return;TL.reg=1;DIC.onPartial(({text})=>{const o=TL.sp;if(V.tab==="tools"&&TL.v==="sp"&&o&&o.listen){o.live=text;const e=$("#tlive");if(e)e.textContent=text||"শুনছি... (বলা শেষ হলে নিজে থেকেই বন্ধ হবে)"}});
DIC.onFinal(({text})=>{const o=TL.sp;if(V.tab==="tools"&&TL.v==="sp"&&o&&o.listen){o.ans[o.i]=(o.ans[o.i]+text).trim();const e=$("#tsn");if(e)e.value=o.ans[o.i]}});
DIC.onState(({state})=>{const o=TL.sp;if(state==="idle"&&o&&o.listen){o.listen=false;if(V.tab==="tools"&&TL.v==="sp")TR()}})}
document.addEventListener("click",e=>{const t=e.target.closest("[data-tl]");if(!t||V.tab!=="tools")return;const a=t.dataset.tl;
if(a==="home"){tStop();TL.v="home";return TR()}
if(a==="pb"){TL.v="pb";return TR()}
if(a==="cat"){TL.cat=+t.dataset.i;return TR()}
if(a==="hide"){TL.hide=!TL.hide;return TR()}
if(a==="rev"){const x=t.querySelector(".pbe");if(x)x.classList.toggle("hid");return}
if(a==="say"){return speak(t.dataset.s)}
if(a==="sp0"){spStart();return TR()}
if(a==="spgo"){const s=TL.sp;s.ph="talk";s.left=s.steps[s.i].sec;return TR()}
if(a==="spn"){const s=TL.sp;try{if(DIC&&DIC.active())DIC.stop().catch(()=>{})}catch(x){}s.listen=false;if(s.i>=s.steps.length-1){s.fin=true;tStop();addMock("Speaking",s.ans.filter(x=>x.trim()).length+"/"+s.steps.length+" লেখা");return TR()}s.i++;spBegin();return TR()}
if(a==="mic"){if(!DIC)return;tMicInit();const s=TL.sp;if(DIC.active()){DIC.stop().catch(()=>{});return}s.listen=true;s.live="";DIC.start({language:"en-US"}).catch(()=>{s.listen=false;TR()});return TR()}
if(a==="spai"){const s=TL.sp,all=s.steps.map((x,i)=>`[Part ${x.part}] ${x.part===2?x.c.c:x.q}\nAnswer: ${s.ans[i]||"(none)"}`).join("\n\n");tAI(`You are an IELTS speaking examiner. The candidate is a Bangladeshi learner. Below are the questions and the candidate's answers as typed or speech-to-text (punctuation and capital letters should be ignored; pronunciation cannot be judged from text).\n\n${all.slice(0,5000)}\n\nEstimate a band score for fluency & coherence, vocabulary and grammar only. ${FM}`,$("#tai")).then(b=>{if(b){const m=mocks();if(m.length){m[m.length-1].s="Band ~"+b;save()}}});return}
if(a==="w1"||a==="w2"){wrStart(a==="w1"?1:2);return TR()}
if(a==="wrgo"){TL.wr.go=true;tStart("wr");return TR()}
if(a==="wrsub"){const w=TL.wr;w.fin=true;tStop();addMock("Writing T"+w.t,wcount(w.text)+" শব্দ");return TR()}
if(a==="ck"){TL.wr.ck[+t.dataset.i]=t.checked;return}
if(a==="wrai"){const w=TL.wr,pr=w.t===1?`Task 1: ${w.task.t}\nData: ${w.task.h.join(" | ")}; ${w.task.r.map(r=>r.join(" | ")).join("; ")}`:`Task 2: ${w.task.t}`;tAI(`You are an IELTS writing examiner. The candidate is a Bangladeshi learner.\n${pr}\n\nCandidate's answer (${wcount(w.text)} words):\n"""${w.text.slice(0,3500)}"""\n\nEstimate the band using Task ${w.t===1?"Achievement":"Response"}, Coherence, Lexical Resource and Grammar. Then show the corrected version of the first paragraph in English. ${FM}`,$("#tai")).then(b=>{if(b){const m=mocks();if(m.length){m[m.length-1].s="Band ~"+b;save()}}});return}
if(a==="rd0"){qzStart("rd");return TR()}
if(a==="ls0"){qzStart("ls");return TR()}
if(a==="lplay"){const r=TL.rd;if(r.plays>=2&&!r.done)return;r.plays++;speakSeq(r.it.l.map(x=>[x[1],x[0].charCodeAt(0)-65]));return TR()}
if(a==="ans"){const r=TL.rd;if(r.done)return;r.a[+t.dataset.q]=+t.dataset.o;const y=window.scrollY;TR();window.scrollTo(0,y);return}
if(a==="qsub"){const r=TL.rd,qs=qzQs(r),sc=qs.filter((q,i)=>r.a[i]===q[2]).length;r.done=true;tStop();try{speechSynthesis.cancel()}catch(x){}addMock(r.k==="rd"?"Reading":"Listening",sc+"/"+qs.length);TR();window.scrollTo(0,0)}});
document.addEventListener("input",e=>{const t=e.target;if(V.tab!=="tools")return;if(t.id==="twr"){TL.wr.text=t.value;const w=$("#wc");if(w)w.textContent=wcount(t.value)+" শব্দ"}else if(t.id==="tsn"){TL.sp.ans[TL.sp.i]=t.value}else if(t.id==="tsn2"){TL.sp.notes=t.value}});
