"use strict";
/* Mongoose BD — offline bilingual field guide to Bangladesh's 3 mongoose species.
   Facts checked 2026-12-14 against Banglapedia "Mongoose", the Bangladesh mammal
   list (IUCN global status), and HBW species accounts. Sizes are typical ranges. */
const SPECIES=[
 {id:"small",en:"Small Indian Mongoose",bn:"বেজি / নকুল",sci:"Urva auropunctata",old:"Herpestes auropunctatus / H. javanicus",
  body:[25,37],tail:[19,29],weight:[0.31,0.66],
  lookEn:"Olive-brown, gold-flecked silky fur; tail clearly shorter than the body.",
  lookBn:"জলপাই-বাদামি, সোনালি ছিটেযুক্ত নরম লোম; লেজ শরীরের চেয়ে স্পষ্ট ছোট।",
  habEn:"Bushes, hedges and cultivated fields; digs its own burrow. Widely distributed across Bangladesh.",
  habBn:"ঝোপঝাড়, বেড়া ও চাষের জমি; নিজে গর্ত খুঁড়ে থাকে। সারা বাংলাদেশে বিস্তৃত।",
  dietEn:"Rats, mice, snakes, scorpions, centipedes, wasps and insects of all kinds.",
  dietBn:"ইঁদুর, সাপ, বিছে, কেন্নো, বোলতা ও নানা পোকামাকড়।",
  statusEn:"IUCN global: Least Concern. Banglapedia: no immediate threat in Bangladesh.",
  statusBn:"বৈশ্বিক IUCN: ন্যূনতম উদ্বেগ। বাংলাপিডিয়া: বাংলাদেশে তাৎক্ষণিক হুমকি নেই।",threat:false},
 {id:"grey",en:"Indian Grey Mongoose",bn:"বড় বেজি",sci:"Urva edwardsii",old:"Herpestes edwardsii",
  body:[36,45],tail:[45,45],weight:[0.9,1.7],
  lookEn:"Yellowish-grey with light/dark rings on each hair; tail about as long as the body, tip white or yellowish-red.",
  lookBn:"হলদেটে ধূসর, প্রতিটি লোমে হালকা-গাঢ় বলয়; লেজ প্রায় শরীরের সমান, ডগা সাদা বা হলদে-লাল।",
  habEn:"Open land, scrub and cultivation, often near homes; shelters under rocks, bushes, termite mounds or in drains.",
  habBn:"খোলা জমি, ঝোপ ও চাষের জমি, প্রায়ই বাড়ির কাছে; পাথর, ঝোপ, উইঢিবি বা নর্দমায় আশ্রয় নেয়।",
  dietEn:"Small mammals, reptiles, amphibians, insects; rarely birds' eggs, carrion, fruit and roots.",
  dietBn:"ছোট স্তন্যপায়ী, সরীসৃপ, উভচর, পোকামাকড়; মাঝে মাঝে পাখির ডিম, মৃতদেহ, ফল ও শিকড়।",
  statusEn:"IUCN global: Least Concern. Older Banglapedia national note: vulnerable in Bangladesh — habitat loss and killing as a pest are the main threats.",
  statusBn:"বৈশ্বিক IUCN: ন্যূনতম উদ্বেগ। বাংলাপিডিয়ার পুরনো জাতীয় নোট: বাংলাদেশে বিপন্নপ্রবণ — আবাস ধ্বংস ও ক্ষতিকর ভেবে হত্যাই প্রধান হুমকি।",threat:true},
 {id:"crab",en:"Crab-eating Mongoose",bn:"কাঁকড়াভুক বেজি",sci:"Urva urva",old:"Herpestes urva",
  body:[45,50],tail:[25,30],weight:[1.8,2.3],
  lookEn:"Largest of the three; dusky iron-grey, with a white stripe from the mouth along each side of the neck to the shoulders.",
  lookBn:"তিনটির মধ্যে সবচেয়ে বড়; মলিন লোহা-ধূসর, মুখ থেকে ঘাড়ের দুই পাশ দিয়ে কাঁধ পর্যন্ত সাদা ডোরা।",
  habEn:"Stream and river banks; an expert swimmer and diver.",
  habBn:"খাল-নদীর পাড়; দক্ষ সাঁতারু ও ডুবুরি।",
  dietEn:"Mainly frogs, fish and crabs hunted along the water's edge.",
  dietBn:"প্রধানত ব্যাঙ, মাছ ও কাঁকড়া — পানির ধারে শিকার করে।",
  statusEn:"IUCN global: Least Concern. Older Banglapedia national note: endangered in Bangladesh.",
  statusBn:"বৈশ্বিক IUCN: ন্যূনতম উদ্বেগ। বাংলাপিডিয়ার পুরনো জাতীয় নোট: বাংলাদেশে বিপন্ন।",threat:true}
];
const FACTS=[
 {big:"3",en:"mongoose species live in Bangladesh",bn:"টি বেজি প্রজাতি বাংলাদেশে থাকে"},
 {big:"Herpestidae",en:"the mongoose family, order Carnivora",bn:"বেজির পরিবার, বর্গ Carnivora"},
 {big:"~60",en:"days' gestation for the grey mongoose; it can breed year-round",bn:"দিনের গর্ভকাল বড় বেজির; সারা বছর প্রজনন করতে পারে"},
 {big:"7 / 12",en:"years typical lifespan of the grey mongoose — wild / captivity",bn:"বছর বড় বেজির সাধারণ আয়ু — বন্য / বন্দি অবস্থায়"},
 {big:"Day",en:"active by day (diurnal), hunting singly or in pairs",bn:"দিনে সক্রিয়, একা বা জোড়ায় শিকার করে"},
 {big:"Snake",en:"famous cobra opponent — quick reflexes and some venom resistance, not invincibility",bn:"কোবরার বিখ্যাত প্রতিপক্ষ — দ্রুত প্রতিক্রিয়া ও কিছু বিষ-প্রতিরোধ, অজেয় নয়"}
];
const QUIZ=[
 {qEn:"How many mongoose species live in Bangladesh?",qBn:"বাংলাদেশে কয়টি বেজি প্রজাতি থাকে?",optsEn:["3","5","1"],optsBn:["৩","৫","১"],a:0},
 {qEn:"Which mongoose has a white stripe along its neck?",qBn:"কোন বেজির ঘাড়ে সাদা ডোরা থাকে?",optsEn:["Crab-eating mongoose","Small Indian mongoose","Indian grey mongoose"],optsBn:["কাঁকড়াভুক বেজি","বেজি / নকুল","বড় বেজি"],a:0},
 {qEn:"What is the Bangla name of the Indian grey mongoose?",qBn:"Indian grey mongoose-এর বাংলা নাম কী?",optsEn:["বড় বেজি","কাঁকড়াভুক বেজি","নকুল"],optsBn:["বড় বেজি","কাঁকড়াভুক বেজি","নকুল"],a:0},
 {qEn:"Which is the smallest of the three?",qBn:"তিনটির মধ্যে সবচেয়ে ছোট কোনটি?",optsEn:["Small Indian mongoose","Crab-eating mongoose","Indian grey mongoose"],optsBn:["বেজি / নকুল","কাঁকড়াভুক বেজি","বড় বেজি"],a:0},
 {qEn:"The crab-eating mongoose is famous for being an expert…",qBn:"কাঁকড়াভুক বেজি দক্ষ…",optsEn:["Swimmer and diver","Climber of tall trees","Night hunter"],optsBn:["সাঁতারু ও ডুবুরি","লম্বা গাছে ওঠায়","রাতের শিকারি"],a:0},
 {qEn:"Mongooses are mostly active…",qBn:"বেজিরা প্রধানত সক্রিয়…",optsEn:["By day","At midnight","Only in winter"],optsBn:["দিনে","মধ্যরাতে","শুধু শীতে"],a:0},
 {qEn:"The grey mongoose's tail is about…",qBn:"বড় বেজির লেজ প্রায়…",optsEn:["As long as its body","Half its body","Twice its body"],optsBn:["শরীরের সমান লম্বা","শরীরের অর্ধেক","শরীরের দ্বিগুণ"],a:0},
 {qEn:"If you meet a wild mongoose, you should…",qBn:"বন্য বেজির দেখা পেলে উচিত…",optsEn:["Watch from a distance, never handle it","Pick it up as a pet","Feed it by hand"],optsBn:["দূর থেকে দেখা, কখনো ধরা নয়","পোষা প্রাণী হিসেবে ধরা","হাতে খাওয়ানো"],a:0}
];
/* ---- pure logic (tested in Node) ---- */
function identify(obs){
  const score={small:0,grey:0,crab:0};
  if(obs.neckStripe==="yes")score.crab+=3;
  if(obs.neckStripe==="no"){score.small+=1;score.grey+=1;}
  if(obs.size==="small")score.small+=2;
  if(obs.size==="medium")score.grey+=2;
  if(obs.size==="large")score.crab+=2;
  if(obs.habitat==="water")score.crab+=2;
  if(obs.habitat==="field"){score.small+=1;score.grey+=1;}
  if(obs.habitat==="scrub")score.grey+=1;
  if(obs.tail==="shorter")score.small+=2;
  if(obs.tail==="equal")score.grey+=2;
  if(obs.tail==="bare-tip")score.crab+=1;
  const ranked=Object.entries(score).sort((a,b)=>b[1]-a[1]);
  return {best:ranked[0][1]>0?ranked[0][0]:null,score,ranked};
}
function validateSighting(s,today){
  const errs=[];
  if(!SPECIES.some(x=>x.id===s.species))errs.push("species");
  if(!s.place||!String(s.place).trim())errs.push("place");
  if(s.date&&today&&s.date>today)errs.push("future-date");
  const n=Number(s.count);
  if(!Number.isInteger(n)||n<1||n>50)errs.push("count");
  return errs;
}
function searchSpecies(q){
  q=String(q||"").trim().toLowerCase();
  if(!q)return SPECIES.slice();
  return SPECIES.filter(s=>[s.en,s.bn,s.sci,s.old,s.lookEn,s.habEn].join(" ").toLowerCase().includes(q));
}
function quizScore(answers){let n=0;QUIZ.forEach((q,i)=>{if(answers[i]===q.a)n++;});return n;}
function parseImport(text){
  let d;try{d=JSON.parse(text);}catch(e){return {ok:false,error:"json"};}
  if(!d||d.app!=="mongoose-bd"||!Array.isArray(d.sightings))return {ok:false,error:"shape"};
  for(const s of d.sightings){if(validateSighting(s,"9999-12-31").length)return {ok:false,error:"entry"};}
  return {ok:true,sightings:d.sightings,best:Number.isInteger(d.best)?d.best:0};
}
function bnNum(v,lang){return lang==="bn"?String(v).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]):String(v);}
if(typeof module!=="undefined"&&module.exports){module.exports={SPECIES,FACTS,QUIZ,identify,validateSighting,searchSpecies,quizScore,parseImport,bnNum};}

/* ---- browser UI ---- */
if(typeof document!=="undefined"){
const $=id=>document.getElementById(id);
let lang=localStorage.getItem("mongoose-lang")||"en";
let sightings=[];try{sightings=JSON.parse(localStorage.getItem("mongoose-sightings")||"[]");}catch(e){sightings=[];}
let best=Number(localStorage.getItem("mongoose-best")||0);
let tab=0,answers={},obs={};
const T={
 en:{sub:"বেজি — Bangladesh's three mongooses, offline",tabs:["Guide","Species","ID Helper","Sighting Log","Quiz","Data"],
  guideH:"Meet the beji",guideP:"A flash of grey-brown fur crossing the village path, tail up, nose working — that is a beji, one of Bangladesh's quiet pest controllers. It eats the rats and snakes people fear, yet is often killed as a pest itself. This guide covers all three species recorded in Bangladesh.",
  safety:"Watch from a distance. Never handle, corner or try to keep a wild mongoose — it is a wild carnivore and can bite. If any wild animal bites you, wash with soap under running water for at least 15 minutes and go to a hospital the same day.",
  speciesH:"The three species",search:"Search name, scientific name, habitat…",body:"Head + body",tail:"Tail",weight:"Weight",look:"Look",hab:"Habitat",diet:"Diet",status:"Status",cm:"cm",kg:"kg",typical:"typical range",
  idH:"Which beji did you see?",idP:"Answer what you noticed — the helper scores the three species. A field guess, not a certainty.",
  qStripe:"White stripe from mouth along the neck?",qSize:"Overall size?",qHab:"Where was it?",qTail:"Tail compared with body?",
  yes:"Yes",no:"No",small:"Small (cat-sized or less)",medium:"Medium",large:"Large (biggest beji)",
  water:"Stream / pond bank",field:"Field, hedge, village path",scrub:"Scrub / open land",
  shorter:"Clearly shorter",equal:"About as long as body",bare:"Shorter, tip looks bare",
  bestMatch:"Best match",scores:"Scores",pickSome:"Pick at least one clue.",
  logH:"My sightings",species:"Species",place:"Place",date:"Date",count:"How many",add:"Add sighting",
  needPlace:"Place is required.",future:"Date cannot be in the future.",badCount:"Count must be 1–50.",noSight:"No sightings yet — add your first beji.",
  quizH:"Beji quiz",score:"Score",bestScore:"Best score",
  dataH:"Your data",exportB:"Export JSON",importB:"Import",eraseB:"Erase all",eraseHint:"Type DELETE to erase sightings and best score.",
  imported:"Imported.",badImport:"That file is not a valid Mongoose BD export.",erased:"Erased.",
  foot:"Sources checked 2026-12-14: Banglapedia “Mongoose” (species, Bangla names, sizes, older national status); List of mammals of Bangladesh (IUCN global Least Concern for all three); HBW small Indian mongoose account (size/weight). Sizes are typical ranges, not measurements of any individual. Muse Project Factory Ω run #630. Works fully offline; data stays in your browser."},
 bn:{sub:"বাংলাদেশের তিন বেজি — অফলাইন গাইড",tabs:["গাইড","প্রজাতি","শনাক্তকরণ","দেখার খাতা","কুইজ","তথ্য"],
  guideH:"বেজির সঙ্গে পরিচয়",guideP:"গ্রামের পথ পেরিয়ে যাওয়া ধূসর-বাদামি লোমের ঝলক, লেজ উঁচু, নাক সচল — এই হলো বেজি, বাংলাদেশের নীরব ক্ষতিকর-প্রাণী নিয়ন্ত্রক। মানুষ যেসব ইঁদুর-সাপকে ভয় পায় সেগুলোই খায়, তবু নিজেই প্রায়ই ক্ষতিকর ভেবে মারা পড়ে। এই গাইডে বাংলাদেশে নথিভুক্ত তিনটি প্রজাতিই আছে।",
  safety:"দূর থেকে দেখুন। বন্য বেজিকে কখনো ধরবেন না, কোণঠাসা করবেন না, পোষার চেষ্টা করবেন না — এটি বন্য মাংসাশী, কামড়াতে পারে। কোনো বন্য প্রাণী কামড়ালে সাবান দিয়ে অন্তত ১৫ মিনিট চলমান পানিতে ধুয়ে সেদিনই হাসপাতালে যান।",
  speciesH:"তিনটি প্রজাতি",search:"নাম, বৈজ্ঞানিক নাম, আবাস খুঁজুন…",body:"মাথা + শরীর",tail:"লেজ",weight:"ওজন",look:"চেহারা",hab:"আবাস",diet:"খাদ্য",status:"অবস্থা",cm:"সেমি",kg:"কেজি",typical:"সাধারণ পরিসর",
  idH:"কোন বেজি দেখলেন?",idP:"যা লক্ষ্য করেছেন উত্তর দিন — সহায়কটি তিন প্রজাতিকে নম্বর দেবে। এটি মাঠের অনুমান, নিশ্চয়তা নয়।",
  qStripe:"মুখ থেকে ঘাড় বরাবর সাদা ডোরা?",qSize:"সামগ্রিক আকার?",qHab:"কোথায় ছিল?",qTail:"শরীরের তুলনায় লেজ?",
  yes:"হ্যাঁ",no:"না",small:"ছোট (বিড়ালের মতো বা ছোট)",medium:"মাঝারি",large:"বড় (সবচেয়ে বড় বেজি)",
  water:"খাল / পুকুরের পাড়",field:"মাঠ, বেড়া, গ্রামের পথ",scrub:"ঝোপ / খোলা জমি",
  shorter:"স্পষ্ট ছোট",equal:"প্রায় শরীরের সমান",bare:"ছোট, ডগা খালি মনে হয়",
  bestMatch:"সেরা মিল",scores:"নম্বর",pickSome:"অন্তত একটি সূত্র বাছুন।",
  logH:"আমার দেখা বেজি",species:"প্রজাতি",place:"জায়গা",date:"তারিখ",count:"কয়টি",add:"যোগ করুন",
  needPlace:"জায়গা আবশ্যক।",future:"তারিখ ভবিষ্যতের হতে পারে না।",badCount:"সংখ্যা ১–৫০ হতে হবে।",noSight:"এখনো কোনো দেখা নেই — প্রথম বেজিটি যোগ করুন।",
  quizH:"বেজি কুইজ",score:"স্কোর",bestScore:"সেরা স্কোর",
  dataH:"আপনার তথ্য",exportB:"JSON রপ্তানি",importB:"আমদানি",eraseB:"সব মুছুন",eraseHint:"দেখার খাতা ও সেরা স্কোর মুছতে DELETE লিখুন।",
  imported:"আমদানি হয়েছে।",badImport:"ফাইলটি বৈধ Mongoose BD রপ্তানি নয়।",erased:"মুছে ফেলা হয়েছে।",
  foot:"উৎস যাচাই ২০২৬-১২-১৪: বাংলাপিডিয়া “Mongoose” (প্রজাতি, বাংলা নাম, আকার, পুরনো জাতীয় অবস্থা); List of mammals of Bangladesh (তিনটিরই বৈশ্বিক IUCN ন্যূনতম উদ্বেগ); HBW ছোট বেজির বিবরণ (আকার/ওজন)। আকারগুলো সাধারণ পরিসর। Muse Project Factory Ω run #630। সম্পূর্ণ অফলাইন; তথ্য আপনার ব্রাউজারেই থাকে।"}
};
const t=()=>T[lang],n=v=>bnNum(v,lang);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const spName=s=>lang==="bn"?s.bn:s.en;
function save(){localStorage.setItem("mongoose-sightings",JSON.stringify(sightings));localStorage.setItem("mongoose-best",String(best));}
function range(a,unit){return a[0]===a[1]?`${n(a[0])} ${unit}`:`${n(a[0])}–${n(a[1])} ${unit}`;}
function speciesCard(s){const L=lang==="bn";
 return `<article class="card"><h3>${esc(spName(s))}</h3><p><em>${s.sci}</em> <span class="tag">${esc(s.old)}</span></p>
 <p><b>${t().body}:</b> ${range(s.body,t().cm)} · <b>${t().tail}:</b> ${range(s.tail,t().cm)} · <b>${t().weight}:</b> ${range(s.weight,t().kg)} <span class="tag">${t().typical}</span></p>
 <p><b>${t().look}:</b> ${esc(L?s.lookBn:s.lookEn)}</p><p><b>${t().hab}:</b> ${esc(L?s.habBn:s.habEn)}</p>
 <p><b>${t().diet}:</b> ${esc(L?s.dietBn:s.dietEn)}</p>
 <p><b>${t().status}:</b> ${esc(L?s.statusBn:s.statusEn)}</p></article>`;}
function render(){
 $("subtitle").textContent=t().sub;$("langBtn").textContent=lang==="en"?"বাংলা":"English";$("foot").textContent=t().foot;
 document.documentElement.lang=lang==="bn"?"bn":"en";
 $("tabs").innerHTML=t().tabs.map((x,i)=>`<button type="button" class="${i===tab?"on":""}" data-tab="${i}">${x}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=Number(b.dataset.tab);render();});
 const m=$("main");
 if(tab===0){m.innerHTML=`<h2>${t().guideH}</h2><p style="line-height:1.65">${t().guideP}</p>
  <div class="grid">${FACTS.map(f=>`<div class="card"><div class="big">${esc(n(f.big))}</div><p>${esc(lang==="bn"?f.bn:f.en)}</p></div>`).join("")}</div>
  <p class="note" style="margin-top:16px">⚠️ ${t().safety}</p>`;}
 else if(tab===1){m.innerHTML=`<h2>${t().speciesH}</h2><input id="q" type="search" placeholder="${t().search}" aria-label="${t().search}">
  <div class="grid" id="list">${SPECIES.map(speciesCard).join("")}</div>`;
  $("q").oninput=e=>{$("list").innerHTML=searchSpecies(e.target.value).map(speciesCard).join("");};}
 else if(tab===2){const r=identify(obs);const bestSp=SPECIES.find(s=>s.id===r.best);
  const grp=(key,label,opts)=>`<label>${label}</label><div class="row" style="margin-bottom:12px">${opts.map(([v,l])=>`<button type="button" class="btn ${obs[key]===v?"":"alt"}" data-k="${key}" data-v="${v}">${l}</button>`).join("")}</div>`;
  m.innerHTML=`<h2>${t().idH}</h2><p>${t().idP}</p>
  ${grp("neckStripe",t().qStripe,[["yes",t().yes],["no",t().no]])}
  ${grp("size",t().qSize,[["small",t().small],["medium",t().medium],["large",t().large]])}
  ${grp("habitat",t().qHab,[["water",t().water],["field",t().field],["scrub",t().scrub]])}
  ${grp("tail",t().qTail,[["shorter",t().shorter],["equal",t().equal],["bare-tip",t().bare]])}
  <div class="card" id="idResult">${bestSp?`<h3>${t().bestMatch}: ${esc(spName(bestSp))} (<em>${bestSp.sci}</em>)</h3><p>${t().scores}: ${r.ranked.map(([id,sc])=>`${esc(spName(SPECIES.find(s=>s.id===id)))} ${n(sc)}`).join(" · ")}</p>`:`<p>${t().pickSome}</p>`}</div>`;
  m.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{obs[b.dataset.k]=obs[b.dataset.k]===b.dataset.v?undefined:b.dataset.v;render();});}
 else if(tab===3){m.innerHTML=`<h2>${t().logH}</h2>
  <label>${t().species}</label><select id="lspecies">${SPECIES.map(s=>`<option value="${s.id}">${esc(spName(s))}</option>`).join("")}</select>
  <label>${t().place}</label><input id="lplace" type="text">
  <label>${t().date}</label><input id="ldate" type="date">
  <label>${t().count}</label><input id="lcount" type="number" min="1" max="50" value="1">
  <button class="btn" id="ladd" type="button">${t().add}</button><p class="err" id="lerr"></p>
  <div id="llist">${sightings.length?`<table><tr><th>${t().species}</th><th>${t().place}</th><th>${t().date}</th><th>${t().count}</th></tr>${sightings.map(s=>`<tr><td>${esc(spName(SPECIES.find(x=>x.id===s.species)||SPECIES[0]))}</td><td>${esc(s.place)}</td><td>${esc(n(s.date||""))}</td><td>${n(s.count)}</td></tr>`).join("")}</table>`:`<p>${t().noSight}</p>`}</div>`;
  $("ladd").onclick=()=>{const s={species:$("lspecies").value,place:$("lplace").value.trim(),date:$("ldate").value,count:Number($("lcount").value)};
   const errs=validateSighting(s,new Date().toISOString().slice(0,10));
   if(errs.length){$("lerr").textContent=errs.includes("place")?t().needPlace:errs.includes("future-date")?t().future:t().badCount;return;}
   sightings.unshift(s);save();render();};}
 else if(tab===4){const sc=quizScore(answers);
  m.innerHTML=`<h2>${t().quizH}</h2><p id="qscore"><b>${t().score}: ${n(sc)}/${n(QUIZ.length)}</b> · ${t().bestScore}: ${n(best)}/${n(QUIZ.length)}</p>
  ${QUIZ.map((q,qi)=>`<div class="card" style="margin-bottom:12px"><h3>${n(qi+1)}. ${esc(lang==="bn"?q.qBn:q.qEn)}</h3>
   ${(lang==="bn"?q.optsBn:q.optsEn).map((o,oi)=>`<button type="button" class="quizopt ${answers[qi]!==undefined?(oi===q.a?"right":answers[qi]===oi?"wrong":""):""}" data-q="${qi}" data-o="${oi}">${esc(o)}</button>`).join("")}</div>`).join("")}`;
  m.querySelectorAll(".quizopt").forEach(b=>b.onclick=()=>{answers[b.dataset.q]=Number(b.dataset.o);
   const s2=quizScore(answers);if(s2>best){best=s2;save();}render();});}
 else{m.innerHTML=`<h2>${t().dataH}</h2>
  <div class="row"><button class="btn" id="exp" type="button">${t().exportB}</button></div>
  <label style="display:block;margin-top:16px">${t().importB}</label><textarea id="imp" rows="5"></textarea>
  <button class="btn alt" id="impBtn" type="button">${t().importB}</button>
  <label style="display:block;margin-top:16px">${t().eraseHint}</label><input id="erase" type="text">
  <button class="btn danger" id="eraseBtn" type="button">${t().eraseB}</button><p class="err" id="derr"></p>`;
  $("exp").onclick=()=>{const blob=new Blob([JSON.stringify({app:"mongoose-bd",sightings,best},null,2)],{type:"application/json"});
   const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="mongoose-bd-export.json";a.click();URL.revokeObjectURL(a.href);};
  $("impBtn").onclick=()=>{const r=parseImport($("imp").value);
   if(!r.ok){$("derr").textContent=t().badImport;return;}sightings=r.sightings;best=r.best;save();$("derr").textContent=t().imported;};
  $("eraseBtn").onclick=()=>{if($("erase").value!=="DELETE")return;sightings=[];best=0;answers={};save();$("derr").textContent=t().erased;};}
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("mongoose-lang",lang);render();};
render();
}
