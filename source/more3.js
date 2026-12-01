/* ---- checkpoint tests, final exam, skill report ---- */
const CPN=[4,8,12,16,20];
const pct=(a,b)=>b?Math.round(a/b*100):0;
const mockAvg=t=>{const m=(ST.mock||[]).filter(x=>x.t===t).map(x=>{const a=String(x.s).split("/");return a.length===2&&+a[1]?+a[0]/+a[1]:null}).filter(x=>x!==null);return m.length?Math.round(m.reduce((a,b)=>a+b,0)/m.length*100):null};
function tsMake(kind,n){const ws=kind==="fin"?[...Array(24).keys()]:[...Array(n).keys()],q=[];
const pool=[];ws.forEach(w=>shf(W[w].q.map((x,qi)=>({t:"g",w,qi,q:x[0],o:x[1],c:x[2],lv:W[w].l}))).slice(0,kind==="fin"?2:Math.ceil(20/ws.length)).forEach(x=>pool.push(x)));
shf(pool).slice(0,kind==="fin"?48:20).forEach(x=>q.push(x));
const nv=kind==="fin"?12:5,allb=[];for(let w=0;w<24;w++)for(let i=0;i<10;i++)allb.push([w,i]);
shf(ws.flatMap(w=>Array.from({length:10},(_,i)=>[w,i]))).slice(0,nv).forEach(a=>{const v=VW(a[0],a[1]);const ds=shf(allb).map(b=>VW(b[0],b[1]).bn).filter(x=>x!==v.bn).filter((x,i,r)=>r.indexOf(x)===i).slice(0,3);const o=shf([v.bn].concat(ds));q.push({t:"v",w:a[0],i:a[1],q:`"${v.en}" এর বাংলা অর্থ কী?`,o,c:o.indexOf(v.bn),lv:W[a[0]].l})});
return shf(q)}
function tsStart(kind,n){TL.ts={kind,n,q:tsMake(kind,n),i:0,a:[],done:false};TL.v="ts"}
function tsListHTML(){const T=ST.ts||{};
const row=(k,t,sub,ok,lockedMsg)=>`<button class="opt" ${ok?`data-tl="tss" data-k="${k}"`:"disabled"} style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;${ok?"":"opacity:.5"}"><span style="text-align:left">${t}<div class="note">${ok?sub:lockedMsg}</div></span><span class="pill l">${T[k]?T[k].p+"%":ok?"নতুন":"🔒"}</span></button>`;
return`${back()}<h2 style="margin:10px 0 4px">চেকপয়েন্ট ও ফাইনাল</h2><div class="note">আগের সব সপ্তাহ থেকে প্রশ্ন আসে। এতে বোঝা যায় আপনি সত্যিই মনে রেখেছেন কি না। পাস নম্বর ৭০%।</div>`
+CPN.map(n=>row("cp"+n,`📍 চেকপয়েন্ট (সপ্তাহ ১–${n})`,"২০টি ব্যাকরণ/ব্যবহার + ৫টি শব্দের প্রশ্ন",unlocked(n),`সপ্তাহ ${n} পর্যন্ত গেট পাস করলে খুলবে`)).join("")
+row("fin","🏁 ৬ মাসের ফাইনাল টেস্ট","৪৮টি ব্যাকরণ + ১২টি শব্দ, শেষে লেভেল ও দক্ষতা রিপোর্ট",ST.gate[23]>=4,"২৪ সপ্তাহ শেষ করলে খুলবে")
+(T.fin?`<button class="btn ghost" data-tl="tsrep" style="margin-top:12px;width:100%">📊 আমার রিপোর্ট দেখি</button>`:"")}
function tsHTML(){const o=TL.ts,n=o.q.length;
if(o.done)return tsResHTML();const x=o.q[o.i];
return`<div style="display:flex;justify-content:space-between;align-items:center">${back("tsl")}<span class="note">${o.i+1}/${n}</span></div><div class="meter"><i style="width:${Math.round(o.i/n*100)}%"></i></div><div class="panel"><span class="tag">${o.kind==="fin"?"ফাইনাল টেস্ট":"চেকপয়েন্ট "+o.n}</span><div class="big" style="font-size:23px;margin:14px 0">${esc(x.q)}</div>${x.o.map((t,j)=>`<button class="opt" data-tl="tsa" data-o="${j}" style="margin-top:8px">${esc(t)}</button>`).join("")}<div class="note" style="margin-top:10px">উত্তর দেওয়ার পর সঙ্গে সঙ্গে পরের প্রশ্নে যাবে। সব শেষে সঠিক উত্তর দেখাবে।</div></div>`}
function tsCalc(o){const lv={},tp={g:[0,0],v:[0,0]};o.q.forEach((x,i)=>{const ok=o.a[i]===x.c;(lv[x.lv]=lv[x.lv]||[0,0]);lv[x.lv][1]++;tp[x.t][1]++;if(ok){lv[x.lv][0]++;tp[x.t][0]++}});return{lv,tp,c:o.q.filter((x,i)=>o.a[i]===x.c).length}}
function tsRes(o){const r=tsCalc(o),p=pct(r.c,o.q.length),order=[];W.forEach(w=>{if(!order.includes(w.l))order.push(w.l)});let est=order[0];for(const l of order){const v=r.lv[l];if(v&&pct(v[0],v[1])>=65)est=l;else if(v)break}return{r,p,est,order}}
function tsResHTML(){const o=TL.ts,s=tsRes(o),{r,p,est,order}=s,pass=p>=70,wrong=o.q.map((x,i)=>[x,i]).filter(a=>o.a[a[1]]!==a[0].c).slice(0,10);
return`${back("tsl")}<div class="panel" style="text-align:center"><div style="font-size:46px">${pass?"🎉":"💪"}</div><div class="big" style="font-size:40px;color:${pass?"var(--ok)":"var(--gold)"}">${p}%</div><b>${r.c}/${o.q.length} সঠিক · ${pass?"পাস ✓":"আরেকবার চেষ্টা করুন"}</b>${o.kind==="fin"?`<div style="margin-top:10px">আনুমানিক লেভেল: <b style="color:var(--gold)">${est}</b></div>`:""}</div>
<div class="panel"><b>লেভেল অনুযায়ী</b>${order.filter(l=>r.lv[l]).map(l=>{const v=r.lv[l],q=pct(v[0],v[1]);return`<div style="margin-top:10px"><div class="step"><span>${esc(l)}</span><span class="note">${v[0]}/${v[1]} · ${q}%</span></div><div class="meter"><i style="width:${q}%;background:${q>=70?"var(--ok)":"var(--gold)"}"></i></div></div>`}).join("")}</div>
${wrong.length?`<div class="panel"><b>ভুল হওয়া প্রশ্ন (এগুলো ভুল খাতায় জমা হয়েছে)</b>${wrong.map(a=>{const x=a[0],i=a[1];return`<div style="margin-top:10px"><div>${esc(x.q)}</div><div class="note" style="color:var(--bad)">আপনার: ${o.a[i]>=0?esc(x.o[o.a[i]]):"-"}</div><div class="note" style="color:var(--ok)">সঠিক: ${esc(x.o[x.c])}</div></div>`}).join("")}</div>`:""}
${o.kind==="fin"?`<button class="btn" data-tl="tsrep">📊 পূর্ণ রিপোর্ট</button>`:""}<button class="btn ghost" data-tl="tss" data-k="${o.kind==="fin"?"fin":"cp"+o.n}" style="width:100%;margin-top:10px">আবার দিই</button>`}
function repHTML(){const f=(ST.ts||{}).fin;if(!f)return`${back("tsl")}<div class="panel"><div class="note">ফাইনাল টেস্ট দিলে রিপোর্ট পাবেন।</div></div>`;
const rd=mockAvg("Reading"),ls=mockAvg("Listening"),mk=ST.mock||[],sp=mk.filter(x=>x.t==="Speaking").length,w1=mk.filter(x=>/Writing/.test(x.t)).length,days=Object.keys(ST.done).length,ph=ST.ph||[];
const bar=(l,v,sub)=>`<div style="margin-top:12px"><div class="step"><span>${l}</span><span class="note">${v==null?"এখনো নেই":v+"%"}${sub?" · "+sub:""}</span></div><div class="meter"><i style="width:${v||0}%;background:${v>=70?"var(--ok)":"var(--gold)"}"></i></div></div>`;
return`${back("tsl")}<h2 style="margin:10px 0 4px">আমার ৬ মাসের রিপোর্ট</h2>
<div class="panel" style="text-align:center"><div class="note">ফাইনাল টেস্ট</div><div class="big" style="font-size:44px;color:var(--gold)">${f.p}%</div><div>আনুমানিক লেভেল: <b>${esc(f.lv)}</b></div></div>
<div class="panel"><b>দক্ষতা অনুযায়ী</b>${bar("শব্দভাণ্ডার",f.v)}${bar("ব্যাকরণ ও ব্যবহার",f.g)}${bar("রিডিং (মক গড়)",rd)}${bar("লিসেনিং (মক গড়)",ls)}<div class="note" style="margin-top:12px;line-height:1.7">🗣 স্পিকিং মক: ${sp}টি<br>✍️ রাইটিং মক: ${w1}টি<br>📅 শেষ করা দিন: ${days}/168<br>🔥 সর্বোচ্চ স্ট্রিক: ${ST.streak}</div></div>
${ph.length?`<div class="panel"><b>আগে ও পরে</b><div class="note" style="margin-top:8px;line-height:1.7">শুরুর লেভেল চেক: <b>${ph[0].c}/15</b><br>${ph.length>1?`সর্বশেষ লেভেল চেক: <b>${ph[ph.length-1].c}/15</b><br>`:""}ফাইনাল টেস্ট: <b>${f.p}%</b></div>${ph.length<2?`<div class="note" style="margin-top:6px">তুলনার জন্য টুলস থেকে আরেকবার "লেভেল চেক" দিন।</div>`:""}</div>`:""}
<div class="note" style="margin:8px 2px">এই রিপোর্ট শুধু প্রশ্নোত্তর ও আপনার অনুশীলনের উপর ভিত্তি করে। স্পিকিং ও রাইটিংয়ের আসল মান কোনো শিক্ষক বা সত্যিকারের IELTS টেস্টে যাচাই করুন।</div>
<button class="say" data-tl="tsshare">📤 ফলাফল শেয়ার করুন</button><div class="note" id="tsmsg" style="margin-top:6px"></div>`}
document.addEventListener("click",e=>{const t=e.target.closest("[data-tl]");if(!t||V.tab!=="tools")return;const a=t.dataset.tl;
if(a==="tsl"){TL.v="tsl";return TR()}
if(a==="tss"){const k=t.dataset.k;tsStart(k==="fin"?"fin":"cp",k==="fin"?24:+k.slice(2));return TR()}
if(a==="tsa"){const o=TL.ts;o.a[o.i]=+t.dataset.o;o.i++;if(o.i>=o.q.length){o.done=true;const s=tsRes(o),T=ST.ts||(ST.ts={}),key=o.kind==="fin"?"fin":"cp"+o.n;const old=T[key];if(!old||s.p>=old.p)T[key]={p:s.p,lv:s.est,v:pct(s.r.tp.v[0],s.r.tp.v[1]),g:pct(s.r.tp.g[0],s.r.tp.g[1]),d:Date.now()};
 o.q.forEach((x,i)=>{if(x.t==="g"&&o.a[i]!==x.c&&!ST.miss.some(m=>m[0]===x.w&&m[1]===x.qi))ST.miss.push([x.w,x.qi])});addXP(s.p>=70?30:10);save()}TR();window.scrollTo(0,0);return}
if(a==="tsrep"){TL.v="rep";return TR()}
if(a==="tsshare"){const f=(ST.ts||{}).fin,tx=`আমি "ইংরেজি শিখি" অ্যাপে ৬ মাসের কোর্স শেষ করেছি! ফাইনাল টেস্টে ${f.p}%, আনুমানিক লেভেল ${f.lv}। 🎓`;const m=$("#tsmsg");try{navigator.clipboard.writeText(tx).then(()=>{if(m)m.textContent="কপি হয়েছে ✓ এখন পেস্ট করুন।"},()=>{if(m)m.textContent=tx})}catch(x){if(m)m.textContent=tx}return}});
