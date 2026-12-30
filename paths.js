// What Kevin learned at each business, laid out as a path a founder can walk: what to say, the ad, the page, the first test, the profit.
{const P=[
 {co:0,n:"Gehna",f:"Things people save up for",a:["Sell the day it’s for, like a mum’s sixtieth","Show it being worn, up close","Put the weight, the price and the returns side by side","The price broken down, or one price","Wait out the weeks people take before you judge an ad"]},
 {co:5,n:"Oceedee",f:"Things people buy on sight",a:["One outfit for one evening","Let the picture sell it, and make each new ad a new idea","Open with the outfit from the ad, sizes in view","Shown on a person, or laid flat","Take off returns before you call an ad a winner"]},
 {co:12,n:"Peach Bucket",f:"Things that fix a worry at home",a:["Name the worry, like a sharp corner at head height","Show it happening in a real home","Say what fits, what it costs and how long it takes","One pack, or a set for the whole home","Take off the product, the delivery and the returns"]},
 {co:4,n:"SendMails",f:"Software",a:["Name the job it takes off their desk","Answer what they’re already searching for","Show it working before you ask for an email","A short trial, or a free plan","Count the people who pay and stay"]},
 {co:2,n:"Save My Exams",f:"Learning",a:["Start with the exam they’re worried about","Begin weeks before, and spend more as it gets close","Show their subject first","A free question, or a free lesson","Save money in the quiet weeks for the busy ones"]},
 {co:8,n:"Flexiple",f:"Bringing two sides together",a:["Pick the side to win first","Make a different ad for each side","Give each side its own page","Three questions, or a call","Count the introductions that end in a hire"]},
 {co:11,n:"Xperuse",f:"Local services",a:["One job, in one area","Show real work finished nearby","Phone number, reviews and the next free time","Call now, or ask for a price","Keep the jobs close together"]},
 {co:3,n:"Maybe Finance",f:"Businesses people find by searching",a:["Answer one question better than anyone","Start with pages, then pay for ads","Give the answer first, then the product","A guide, or a calculator","Give a page time to climb before you judge it"]}];
const S=["What to say","The ad","The page","What to test first","The profit"],XY=[[14.5,70],[29.5,72],[46,71],[66,70],[88,71]];
const box=$("#paths");if(box){const pick=$(".road-pt",box),st=$(".road-ps",box),band=$(".road-pb",box),me=$(".road-pw",box);let cur=0,at=0,timer=0,shown=false;
me.innerHTML=`<svg viewBox="0 0 9 14" shape-rendering="crispEdges" aria-hidden="true">${["..22222..",".2222222.",".2111112.",".1131311.",".1111111.","..11111..",".4444444.","444444444","144444441","144444441",".4444444.",".55...55.",".55...55.",".66...66."].flatMap((r,y)=>[...r].map((c,x)=>c==="."?"":`<rect x="${x}" y="${y}" width="1.03" height="1.03" fill="${{1:"#d9a27c",2:"#3b2a22",3:"#171717",4:"#ffd43b",5:"#35507f",6:"#2a2a2a"}[c]}"/>`)).join("")}</svg>`;
$(".road-pi",box).innerHTML=`<p></p><button type="button" data-co="0"></button>`;
pick.innerHTML=P.map(p=>`<button type="button"><b>${p.f}</b><span>${p.n}</span></button>`).join("");
const go=i=>{at=i;[...st.children].forEach((e,n)=>{e.classList.toggle("on",n===i);e.classList.toggle("been",n<i);$("button",e).setAttribute("aria-pressed",n===i)});band.style.setProperty("--x",XY[i][0]);band.style.setProperty("--y",XY[i][1]+"%")};
const walk=()=>{clearInterval(timer);if(calm){go(4);return}go(0);if(!shown)return;timer=setInterval(()=>{if(at<4)go(at+1);if(at===4)clearInterval(timer)},1900)};
const show=i=>{cur=i;const p=P[i],w=WORK[p.co];[...pick.children].forEach((b,n)=>b.setAttribute("aria-pressed",n===i));
 $(".road-pi p",box).textContent=w.d;const g=$(".road-pi button",box);g.dataset.co=p.co;g.textContent=`See what I learned at ${p.n}`;
 st.innerHTML=S.map((s,n)=>`<li><button type="button" aria-pressed="false"><small>${s}</small><b>${p.a[n]}</b></button></li>`).join("");[...st.children].forEach((e,n)=>$("button",e).onclick=()=>{clearInterval(timer);go(n)});walk()};
[...pick.children].forEach((b,i)=>b.onclick=()=>{shown=true;show(i)});show(0);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();shown=true;walk()}},{threshold:.5}).observe(band)}
}
