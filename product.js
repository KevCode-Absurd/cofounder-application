const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const STEPS=["Your story","What I found","Kind of business","Idea","How it makes money","How involved","Your company"];
const NEXT=["Show me what you found","See what suits me","See ideas","See how it makes money","Choose how involved I am","Build my company",""];
const flower=`<img class="fl" src="a/flower.svg" alt="">`;
let you=null,youIn={name:"",know:"",good:[],want:""};
const S={};const fresh=()=>({step:0,max:0,model:null,idea:0,own:"",dial:1,extra:[]});
for(const k of["kevin","elena","theo","you"])S[k]=fresh();
let who="kevin";
const P=()=>who==="you"?you:PEOPLE[who];
const st=()=>S[who];
const model=()=>st().model||P().ranks[0][0];
function ideas(){const p=P(),m=model();if(m===p.ranks[0][0])return p.ideas;
 if(p.d)return IDEAS[m](p.d).map(i=>[...i,firstOnes(m,p.d)]);
 return OTHER[who][m]||[]}
// other kinds of business for the three founders, so every choice leads somewhere
const OTHER={
 kevin:{agency:[["Profit First Ads","An ad agency paid on profit after costs.","The brands you’ve already grown"],["Second Order Studio","Runs email and WhatsApp for brands that want repeat buyers.","Online brands you’ve worked with"]],d2c:[["Peach Bucket","Childproofing for small flats, sold straight to new parents.","The 100 families who bought before"],["Desk Kit","A clean desk set for people who work at home.","Founders you know"]],shop:[["The Build Room","A workroom where first-time founders come to start.","Founders in your city"],["Baby Safe","A small shop that also fits what it sells.","Parents near you"]]},
 elena:{course:[["Saturday Stems","A two-hour class for couples doing their own wedding flowers.","Couples who asked about prices"],["Shop School","Teaches new florists how to buy and price.","Your four assistants’ friends"]],local:[["Monday Flowers","Fresh lobby flowers for hotels, every Monday.","Hotels near your shop"],["Table Stems","Small weekly arrangements for restaurant tables.","Two restaurants on your street"]],software:[["Stem Count","Tells florists how many stems to order each week.","Two florists you trust"],["Bride Book","Shows couples their flowers before the day.","Couples booking this season"]]},
 theo:{course:[["Bench Hours","Six evenings on fixing electric bikes.","Your apprentice’s friends"],["Rider Basics","A one-hour class so riders can fix a flat.","Riders who visit your shop"]],d2c:[["Last Mile Kit","A pocket repair kit with the parts that fail most.","Riders who already come to your shop"],["Tough Tube","Puncture-resistant tubes in delivery bike sizes.","The riders with a flat every month"]],news:[["What Broke","One repair a week, in pictures from your bench.","Riders you already message"],["Parts Report","Which bike parts last, tested by you.","Other mechanics"]]}
};
const wave=n=>`<div class="wave" aria-hidden="true">${Array.from({length:54},(_,i)=>`<i style="height:${Math.round(12+80*Math.abs(Math.sin(i*1.7+n)*Math.cos(i*.41+n)))}%"></i>`).join("")}</div>`;
const say=t=>`<div class="msg">${flower}<div>${t}</div></div>`;
const chosen=()=>st().own?["My idea",st().own,"the first person you’d call"]:ideas()[st().idea]||ideas()[0];
const WINS={d2c:"each order leaves something after the ad",software:"customers stay long enough to pay back what it cost to win them",course:"the seats are full before the class starts",lead:"each enquiry is good enough for more than one business to pay for",local:"the stops are close together",amazon:"one product ranks for one search and never runs out",agency:"the work fits the hours",shop:"the quiet hours pay for themselves",news:"the same people open it every week",market:"buyers and sellers turn up in the same place"};
const LIVES={d2c:"each order leaves a profit",software:"customers stay",course:"the seats are full",lead:"enquiries turn into jobs",local:"the jobs are close together",amazon:"it ranks for one search",agency:"the work fits the hours",shop:"the quiet hours fill up",news:"people open it every week",market:"both sides turn up"};
const V=[
 p=>who==="you"?{c:say("Before we pick a company, tell me about you. Three questions will do for now."),
  h:`<h1>Who are you?</h1><p>The real one would be a ten-minute talk, plus your CV and the accounts you choose to connect.</p><form class="form"><div><label class="n" for="nm">Your name</label><input id="nm" type="text" maxlength="24" autocomplete="off" placeholder="First name" value="${esc(youIn.name)}"></div>
  ${pick("What do you know from the inside?","know",KNOW,[youIn.know],"radio")}${pick("What are you good at? Choose up to three","good",GOOD,youIn.good,"checkbox")}${pick("What matters most right now?","want",WANT,[youIn.want],"radio")}</form>`}
 :{c:say("Before we pick a company, tell me about you. Talk for as long as you like.")+(who==="kevin"?"":""),
  h:`<h1>Tell me your story</h1><p>Talk, upload what you have, or connect the tools you already use.</p><div class="tell"><img class="face" src="a/${p.art}.webp" alt="${p.name}"><div><div class="voice">${wave(p.name.length)}<p>${p.say}</p></div><h2 class="sub">${p.name} also shared</h2><div class="srcs">${p.src.map(s=>`<span>${icon(s[0])}${s[1]}</span>`).join("")}</div></div></div>`},
 p=>({c:say(`Thanks, ${esc(p.name)}. If I missed something, add it. I’ll use this in every decision from here.`),
  h:`<h1>Hey ${esc(p.name)}, here’s what I found</h1><p>${p.you?"From your three answers.":"From your story and the things you shared."}</p><p class="sum">${p.sum}</p><div class="tell"><img class="face" src="a/${p.art}.webp" alt=""><div><div class="prof">${p.found.map(f=>`<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join("")}${st().extra.map(x=>`<div><b>${esc(x)}</b><span>You added this</span></div>`).join("")}</div><form class="own" data-add><input type="text" maxlength="90" aria-label="Something I missed" placeholder="Add something I missed"><button class="btn dark">Add</button></form></div></div>`}),
 p=>{const rest=Object.keys(MODELS).filter(m=>!p.ranks.some(r=>r[0]===m));return{c:say(`I’d start with ${MODELS[p.ranks[0][0]].a}. ${p.ranks[0][2]} You can pick another, and I’ll build that one just as seriously.`),
  h:`<h1>The kind of business that suits you</h1><p>Each one makes money in its own way, so each gets its own plan, agents and page.</p><div class="paths">${p.ranks.map(r=>`<button data-m="${r[0]}" aria-pressed="${model()===r[0]}"><span class="im"><img src="a/${MODELS[r[0]].art}.webp" alt=""></span><span class="t"><b>${MODELS[r[0]].n}<em>${FIT[r[1]]}</em></b><p>${r[2]}</p><p class="lives">Makes money when ${LIVES[r[0]]}</p></span></button>`).join("")}</div>${p.you?`<h2 class="sub">Or choose any of these</h2><div class="more">${rest.map(m=>`<button data-m="${m}" class="sel" aria-pressed="${model()===m}">${MODELS[m].n}</button>`).join("")}</div>`:""}`}},
 p=>({c:say(`Here are ${ideas().length===3?"three":"two"} ideas that use what you know. If you came with your own, type it in and I’ll work with that.`),
  h:`<h1>Ideas for ${MODELS[model()].a}</h1><p>Each one starts with customers you can reach this week.</p><div class="ideas">${ideas().map((d,i)=>`<button data-i="${i}" aria-pressed="${!st().own&&st().idea===i}"><span><b>${d[0]}</b><p>${d[1]}</p></span><small><strong>First customers</strong>${d[2]}</small></button>`).join("")}<div class="own"><input type="text" maxlength="110" aria-label="Your own idea" placeholder="Or type your own idea" value="${esc(st().own)}"></div></div>`}),
 p=>{const m=model(),a=planFor(p,m),b=Object.keys(PLANS).filter(k=>k!==m).slice(0,1);return{c:say(`${cap(MODELS[m].a)} makes money when ${WINS[m]}. So that’s what I’ll plan the price, the ads, the page and the agents around.`),
  h:`<h1>How ${esc(chosen()[0]==="My idea"?"your company":chosen()[0])} makes money</h1><p>Move the slider to see where it stops losing money. The numbers are examples.</p><div class="mp2">${lever(a)}<dl class="pl"><div><dt>Who buys</dt><dd>${a.buy[0]}<span>${a.buy[1]}</span></dd></div><div><dt>The ad I’d start with</dt><dd>${a.find}</dd></div><div><dt>What the page has to do</dt><dd>${a.page}</dd></div><div><dt>What I’d test first</dt><dd>${a.test}</dd></div><div><dt>The number I’d watch</dt><dd>${a.watch}</dd></div><div><dt>What I’d guard against</dt><dd>${a.trap}</dd></div></dl></div><h2 class="sub">Agents on this team</h2><div class="more team">${a.team.map(t=>`<span>${t}</span>`).join("")}</div><h2 class="sub">See how another kind of business would change the plan</h2><div class="more">${p.ranks.map(r=>r[0]).map(k=>`<button data-m="${k}" class="sel" aria-pressed="${k===m}">${MODELS[k].n}</button>`).join("")}</div>`}},
 p=>{const d=DIAL[st().dial];return{c:say("How involved do you want to be? You set this once. After that I won’t stop and wait for you, unless it’s one of the things you kept."),
  h:`<h1>How involved do you want to be?</h1><p>${d.d}</p><div class="dialb">${DIAL.map((x,i)=>`<button data-d="${i}" aria-pressed="${st().dial===i}">${x.n}</button>`).join("")}</div><div class="sides"><div><h2>${face(p)}You decide</h2><ul>${CALLS.filter((_,i)=>d.you.includes(i)).map(c=>`<li>${c}</li>`).join("")}</ul></div><div><h2>${flower}I decide</h2><ul>${CALLS.filter((_,i)=>!d.you.includes(i)).map(c=>`<li>${c}</li>`).join("")}</ul></div></div><p class="limit">I can spend up to $${d.cap} a day without asking.</p>`}},
 p=>{const id=chosen(),m=MODELS[model()],own=p.co&&model()===p.ranks[0][0]&&!st().own&&st().idea===0;return{c:say(`${esc(id[0])==="My idea"?"Your company":esc(id[0])} is set up. I’ve built the first page and planned the week around what only you can do.`)+(who==="you"?"":""),
  h:`<h1>${id[0]==="My idea"?"Your company":esc(id[0])}</h1><p>${esc(id[1])}</p><div class="co"><div>${landing(p,model(),[id[0],esc(id[1]),id[2]])}<h2 class="sub">Tools for this kind of business</h2><div class="tools">${(own?p.co.tools:m.tools).map(t=>`<span>${t}</span>`).join("")}</div></div><div><h2 class="sub" style="margin-top:0">Your first week</h2><div class="week">${(own||p.you?p.week:week(id)).map(w=>`<div><time>${w[0]}</time>${w[1]}${w[2]==="you"?face(p):flower}</div>`).join("")}</div></div></div><div class="end">${who==="you"?`<a class="btn light" href="index.html#better">See how Kevin could help</a>`:`<button class="btn light" data-w="you">Try it with your own story</button>`}<button class="btn dark" data-again>Start again</button></div>`}}
];
const week=id=>[["Mon","Tell five people about it and write down what they ask","you"],["Tue","Build the first page","it"],["Wed","Set a price and a first offer","it"],["Thu",`Show it to ${id[2][0].toLowerCase()+id[2].slice(1)}`,"you"],["Fri","Change what they didn’t understand and open it","it"]];
const face=p=>p.you?`<i class="i-you">${esc((p.name==="there"?"You":p.name)[0].toUpperCase())}</i>`:`<img src="a/f-${who}.webp" alt="${p.name}">`;
function pick(l,n,o,v,t){return `<fieldset><legend>${l}</legend><div class="chips">${Object.keys(o).map(k=>`<label><input type="${t}" name="${n}" value="${k}"${v.includes(k)?" checked":""}><span>${o[k].l}</span></label>`).join("")}</div></fieldset>`}
const ready=()=>who!=="you"||st().step>0||(youIn.know&&youIn.good.length&&youIn.want);
function draw(move){const s=st(),v=V[s.step](P());
 $(".chat").innerHTML=v.c;$(".panel").innerHTML=v.h;setLevers($(".panel"));
 $("nav").innerHTML=STEPS.map((n,i)=>`<button data-s="${i}"${i===s.step?' aria-current="step"':""}${i>s.max?" disabled":""}>${n}</button>`).join("");
 $(".who").innerHTML=["kevin","elena","theo","you"].map(k=>`<button data-w="${k}" aria-pressed="${k===who}" aria-label="${k==="you"?"You":PEOPLE[k].name}">${k==="you"?`<i class="i-you">Y</i>You`:`<img src="a/f-${k}.webp" alt="">${PEOPLE[k].name}`}</button>`).join("");
 $(".go").innerHTML=(s.step?`<button class="btn dark" data-b>Back</button>`:"")+(NEXT[s.step]?`<button class="btn light" data-n${ready()?"":" disabled style='opacity:.45;cursor:default'"}>${NEXT[s.step]}</button>`:"");
 if(move){$(".panel").scrollTop=0;scrollTo(0,0);$(".panel").focus({preventScroll:true});const a=$("nav [aria-current]");a.parentNode.scrollLeft=a.offsetLeft-60}
 history.replaceState(null,"","#"+who+(s.step?"-"+(s.step+1):""))}
function go(n){const s=st();if(who==="you"&&s.step===0&&n>0){if(!ready())return;you=makeYou(youIn.name.trim(),youIn.know,youIn.good,youIn.want);s.model=null;s.idea=0;s.own=""}
 s.step=Math.max(0,Math.min(6,n));s.max=Math.max(s.max,s.step);draw(1)}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;const d=b.dataset,s=st();
 if(d.w){who=d.w;draw(1)}else if(d.s)go(+d.s);else if("n"in d)go(s.step+1);else if("b"in d)go(s.step-1);
 else if(d.m){if(d.m!==model()){s.model=d.m;s.idea=0;s.own=""}draw();$(`[data-m=${d.m}]`).focus()}
 else if(d.i){s.idea=+d.i;s.own="";draw();$(`[data-i="${d.i}"]`).focus()}
 else if(d.d){s.dial=+d.d;draw();$(`[data-d="${d.d}"]`).focus()}
 else if("again"in d){S[who]=fresh();if(who==="you")you=null;draw(1)}});
document.addEventListener("input",e=>{const t=e.target;
 if(t.id==="nm")youIn.name=t.value;
 else if(t.name==="good"){youIn.good=$$("[name=good]:checked").map(x=>x.value);if(youIn.good.length>3){t.checked=false;youIn.good=youIn.good.filter(x=>x!==t.value)}}
 else if(t.name)youIn[t.name]=t.value;
 else if(t.closest("[data-add]"))return;
 else if(t.closest(".own")){st().own=t.value.trim();$$("[data-i]").forEach(b=>b.setAttribute("aria-pressed",!st().own&&+b.dataset.i===st().idea));return}
 if(st().step===0){st().max=0;const n=$("[data-n]");n.disabled=!ready();n.style.opacity=ready()?"":".45";n.style.cursor=ready()?"":"default";$$("nav button").forEach((b,i)=>b.disabled=i>0)}});
document.addEventListener("submit",e=>{e.preventDefault();if("add"in e.target.dataset){const v=$("input",e.target).value.trim();if(v){st().extra.push(v);draw();$("[data-add] input").focus()}return}if(ready())go(1)});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.closest(".ideas .own")){e.preventDefault();go(st().step+1)}});
const h=location.hash.slice(1).split("-");if(S[h[0]]){who=h[0];const n=+h[1]-1;if(who!=="you"&&n>0&&n<7){st().step=n;st().max=n}}draw();
