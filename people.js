// Shared by the story page and the prototype. Kevin’s facts are real. Elena and Theo are examples.
const MODELS={
 software:{n:"Software",a:"a software product",pg:"Set it up in an afternoon. Stop whenever you like.",art:"m-software",you:"You know the problem from the inside",it:"Product, support, billing",btn:"Start free",need:"software needs someone who can build it and keep fixing it",tools:["Product builder","Support inbox","Billing","Usage reports"],lay:"software"},
 d2c:{n:"Online store",a:"an online store",pg:"Made in small batches. Send it back if it isn’t right.",art:"m-d2c",you:"You choose the product and what it stands for",it:"Store, ads, stock, refunds",btn:"Buy now",need:"a store needs a product people remember",tools:["Storefront","Ad studio","Stock and suppliers","Returns"],lay:"store"},
 amazon:{n:"Amazon seller",a:"an Amazon store",pg:"Arrives tomorrow. Free returns for 30 days.",art:"m-amazon",you:"You pick the product and the supplier",it:"Listings, keywords, prices, reviews",btn:"Add to cart",need:"Amazon rewards people who watch the numbers",tools:["Listing builder","Keyword tracker","Price watch","Reorder planner"],lay:"store"},
 lead:{n:"Lead generation",a:"a lead generation site",pg:"Tell us what you need and we’ll find you three people nearby.",art:"m-lead",you:"You know which customers are worth paying for",it:"Pages, forms, matching, follow-up",btn:"Get my quote",need:"lead generation is mostly finding buyers cheaply",tools:["Page maker","Quote form","Lead matching","Follow-up"],lay:"service"},
 local:{n:"Local service",a:"a local service",pg:"Pick a day. We’ll text you when we’re on our way.",art:"m-local",you:"You do the visits, or hire someone who does",it:"Bookings, routes, reminders, invoices",btn:"Book a visit",need:"local work runs on turning up and being trusted",tools:["Bookings","Route planner","Reminders","Invoices"],lay:"service"},
 agency:{n:"Agency",a:"an agency",pg:"Tell us what isn’t working. We’ll look at it with you, free, for half an hour.",art:"m-agency",you:"You bring the judgement clients pay for",it:"Outreach, proposals, reports, invoices",btn:"Book a call",need:"clients pay an agency for a skill they don’t have",tools:["Outreach","Proposals","Client reports","Invoices"],lay:"service"},
 shop:{n:"Shop or café",a:"a shop or café",pg:"Open Thursday to Sunday. Come in and say hello.",art:"m-shop",you:"You run the room and the people in it",it:"Supplier orders, rota, map listing, offers",btn:"Plan a visit",need:"a shop needs someone who enjoys people all day",tools:["Supplier orders","Staff rota","Map listing","Offers"],lay:"service"},
 course:{n:"Course",a:"a course",pg:"Small groups, live, with the recordings to keep.",art:"m-course",you:"You teach",it:"Sign-ups, lessons, reminders, payments",btn:"Join the next class",need:"people come back for a good teacher",tools:["Class pages","Lesson library","Reminders","Payments"],lay:"service"},
 news:{n:"Newsletter",a:"a newsletter",pg:"Free, every Sunday. Leave whenever you like.",art:"m-news",you:"You have something to say every week",it:"Editing, sending, growth, sponsors",btn:"Read the first issue",need:"a newsletter needs a voice people look forward to",tools:["Editor","Sending","Audience growth","Sponsor inbox"],lay:"service"},
 market:{n:"Marketplace",a:"a marketplace",pg:"Everyone here has been checked by a person.",art:"m-market",you:"You win the first sellers one by one",it:"Listings, payments, matching, disputes",btn:"Find one near me",need:"a marketplace needs someone who can bring two groups together",tools:["Listings","Payments","Matching","Disputes"],lay:"service"}
};
const FIT={best:"Best fit",good:"Good fit",hard:"Harder for you"};
const PEOPLE={
 kevin:{name:"Kevin",line:"Founder and marketer",art:"p-kevin",
  say:"My father ran a business, so I grew up around one. I’ve started four companies since 2019. Now I run ads for online brands, and I keep seeing days that look great and still lose money.",
  src:[["file","CV.pdf"],["link","LinkedIn"],["code","GitHub"],["chat","Claude"]],
  found:[["You’ve run more than 1,500 ad campaigns","You can spot a losing ad early"],["You packed over 100 orders for your own brand","You know the small costs between a sale and a profit"],["You studied finance and invest your own money","You judge a business on what is left after costs"],["You built AI chatbots in 2019","You can build the product yourself"]],
  sum:"You know ads, you know margins, and you can build. Together they point to software for online brands.",
  ranks:[["software","best","You’ve lived the problem, and you can build the fix."],["agency","good","You’ve done this before. It grows only as fast as your hours."],["d2c","good","You’ve run one. You’d need a product you care about as much as the numbers."],["shop","hard","It ties you to one street, and your skills travel."]],
  ideas:[["Real Profit","Shows online brands which ads still make money after product, shipping and refunds.","The brands you already run ads for"],["Second Order","Finds the buyers most likely to come back, and writes to them.","Online brands you’ve worked with"],["In Stock","Pauses ads for products that are about to sell out.","Owners you met while running Peach Bucket"]],
  co:{h:"See which ads make money after every cost",p:"Connect your store and your ad account. Real Profit takes off product cost, shipping, fees and refunds, then tells you what is left.",btn:"Connect your store",art:null,tools:["Store connection","Profit engine","Morning brief","Billing"]},
  plan:{buy:["An owner who isn’t sure which ads make money","Decides after checking one real week"],page:"Let them connect their store and see one answer",mail:"Two ads lost money yesterday",fix:"Winning a brand costs $110. Each month leaves $25."},
  week:[["Mon","Ask five brand owners how they work out profit","you"],["Tue","Build the profit page from one real store","it"],["Wed","Write to 40 brands with a free profit check","it"],["Thu","Watch two owners use it","you"],["Fri","Fix what confused them and open sign-ups","it"]]},
 elena:{name:"Elena",line:"Florist, 19 years",art:"p-elena",ex:1,
  say:"I’ve had my flower shop for nineteen years. Weddings are my favourite, and every bride asks me the same thing. How do I keep my bouquet?",
  src:[["photo","Wedding photos"],["file","Order book"],["link","Instagram"]],
  found:[["Every bride asks you how to keep her bouquet","People have wanted this for nineteen years"],["You can dry a flower without losing its colour","It’s hard to learn, and it fits in a box"],["You have 640 brides in your order book","Your first customers already know you"],["You’ve trained four assistants","They can help pack the orders"]],
  sum:"Brides keep asking you for the same thing, you know how to do it, and 640 of them already trust you.",
  ranks:[["d2c","best","You can put what you know in a box and post it anywhere."],["course","good","You’ve trained four assistants. Couples would pay for a Saturday class."],["local","good","You already run one. It stops at the edge of town."],["software","hard","You’d spend your days away from flowers."]],
  ideas:[["Kept Bouquet","A kit that dries and frames your wedding flowers at home.","The 640 brides in your order book"],["First Year","A small framed flower, sent on a first anniversary.","Couples you did flowers for last year"],["Winter Stems","Dried bunches for the home in the months when weddings stop.","Your Instagram followers"]],
  co:{h:"Keep the bouquet you carried",p:"Dry, press and frame your wedding flowers at home, with a florist to help you at every step.",btn:"Buy the kit, $59",art:"l-kept",tools:["Storefront","Stock and suppliers","Ads from your wedding photos","Returns"]},
  plan:{buy:["A bride, the week after her wedding","Decides in a day, before the flowers fade"],find:"Instagram, with a photo of the finished frame",page:"Show the finished frame first, then the price",mail:"How to keep it fresh until the box arrives",team:["Stock and suppliers","Ads from her wedding photos","Returns","Anniversary orders"]},
  week:[["Mon","Call five brides whose flowers you remember","you"],["Tue","Find two suppliers and price the kit","it"],["Wed","Build the store with your own photos","it"],["Thu","Make the first ten kits by hand","you"],["Fri","Open the store and write to your brides","it"]]},
 theo:{name:"Theo",line:"Bike mechanic",art:"p-theo",ex:1,
  say:"I fix bikes. Half of them belong to delivery riders now, and one flat tyre costs them the whole evening. I’ve got three notebooks full of the same faults.",
  src:[["photo","Notebook photos"],["chat","Messages"],["link","YouTube"]],
  found:[["Most of the repairs in your notebooks are the same three faults","One small bag of parts covers them"],["Riders send you other riders","You can fill your first evenings without ads"],["You make your own tyre levers","You can fix a wheel at the kerb"],["You film repairs for your apprentice","Those clips are your first ads"]],
  sum:"You know what breaks, you can fix it anywhere, and riders already listen to you.",
  ranks:[["local","best","Riders need someone close by, at night, who can fix it fast."],["course","good","Your repair clips could teach new mechanics."],["d2c","good","A pocket kit could sell. You’d pay for stock first."],["news","hard","You’d rather show people than write to them."]],
  ideas:[["Night Bench","Bike repairs from eight to midnight, at the places riders wait.","Riders who already come to your shop"],["Fleet Check","A monthly check for restaurants with their own bikes.","Three restaurants near you"],["Winter Check","Brakes, lights and tyres before the wet months.","Riders who work through winter"]],
  co:{h:"Fixed before the food gets cold",p:"Tell us where you’re stuck. We bring the parts that fail most and fix your bike at the kerb.",btn:"Book a repair",art:"l-night",tools:["Booking form","Evening route","Parts stock","Monthly plans"]},
  plan:{lab:"Repairs in one evening",per:22,cost:70,one:"One repair",many:"# repairs",fix:"The van and the evening cost $70. Each repair leaves $22.",buy:["A rider with a flat and a hot order","Decides in ten seconds"],find:"A card where riders wait for orders",page:"One button and one question, where are you stuck?",mail:"I’m four minutes away",watch:"Repairs in one evening",team:["Bookings","Evening route","Parts stock","Monthly plans"]},
  week:[["Mon","Pack one bag with the parts from your notebooks","you"],["Tue","Build the booking page","it"],["Wed","Cut your repair clips into three ads","it"],["Thu","Spend one evening where riders wait","you"],["Fri","Open bookings with what they told you","it"]]}
};
// The visitor’s own path. Plain rules, in the browser. Nothing leaves the page.
const KNOW={
 food:{l:"Restaurants",who:"independent restaurants",pain:"no-shows",product:"small-batch sauces",service:"kitchen deep cleaning",topic:"running a small restaurant",people:"home cooks"},
 health:{l:"Health and fitness",who:"physio clinics",pain:"missed appointments",product:"a home recovery kit",service:"home physio visits",topic:"coming back from a running injury",people:"runners"},
 teach:{l:"Schools",who:"private tutors",pain:"timetables and late payments",product:"maths games for seven-year-olds",service:"tutoring at home",topic:"helping your child enjoy maths",people:"parents"},
 build:{l:"Building and repairs",who:"small builders",pain:"quotes that take all Sunday",product:"a tool belt that fits properly",service:"small home repairs",topic:"doing up an old flat",people:"homeowners"},
 cloth:{l:"Fashion",who:"independent clothing labels",pain:"wrong-size returns",product:"shirts cut for broad shoulders",service:"alterations at home",topic:"dressing well for less",people:"busy shoppers"},
 pets:{l:"Pets",who:"dog groomers",pain:"last-minute cancellations",product:"a chew that lasts a week",service:"dog walking",topic:"raising a calm puppy",people:"dog owners"},
 travel:{l:"Travel",who:"small guesthouses",pain:"empty weeknights",product:"a bag made for long train trips",service:"airport pick-ups with a local",topic:"seeing a country by train",people:"slow travellers"},
 tech:{l:"Tech companies",who:"small software teams",pain:"support questions nobody has time for",product:"a desk stand for two laptops",service:"office moves for small teams",topic:"shipping software with a tiny team",people:"new founders"}
};
const GOOD={
 build:{l:"Building software",p:"You can build",w:{software:6,market:3,lead:2}},
 sell:{l:"Selling",p:"You can sell",w:{agency:5,market:4,lead:2,local:2}},
 make:{l:"Making things by hand",p:"You make things",w:{d2c:6,shop:2,course:2,amazon:2}},
 teach:{l:"Teaching",p:"You’re a good teacher",w:{course:6,news:3,agency:1}},
 write:{l:"Writing",p:"You write well",w:{news:6,lead:2,course:2}},
 people:{l:"Looking after people",p:"You look after people",w:{shop:5,local:5,course:1}},
 ads:{l:"Running ads",p:"You can run ads",w:{lead:6,d2c:4,agency:3}},
 numbers:{l:"Numbers",p:"You’re good with numbers",w:{amazon:6,software:1,lead:2,d2c:1}}
};
const WANT={
 any:{l:"Work from anywhere",w:{software:2,news:2,amazon:2,agency:1,lead:2,shop:-6,local:-6}},
 meet:{l:"Meet customers in person",w:{shop:5,local:4,course:2,market:1,software:-2,amazon:-3}},
 hours:{l:"Keep my job for now",w:{news:2,amazon:2,lead:2,course:1,shop:-6,agency:-2}}
};
const list=a=>a.length<3?a.join(", and "):a.slice(0,-1).join(", ")+", and "+a[a.length-1];
const cap=s=>s[0].toUpperCase()+s.slice(1);
const IDEAS={
 software:d=>[["Smooth Week",`A tool that takes care of ${d.pain} for ${d.who}.`],["Client Desk",`One simple app where ${d.who} talk to their customers.`]],
 d2c:d=>[["The First One",`${cap(d.product)}, sold straight to ${d.people}.`],["Starter Box",`A first box for new ${d.people.replace(/^new /,"")}.`]],
 amazon:d=>[["One Good Search",`${cap(d.product)}, made to win a single search on Amazon.`],["The Bundle",`Three things ${d.people} keep buying separately.`]],
 lead:d=>[["Near You",`One page for each town where ${d.people} can find ${d.service}.`],["Matched",`Sends ${d.who} new customers and charges for each one.`]],
 local:d=>[["Close By",`${cap(d.service)}, booked online, within five miles of you.`],["Every Month",`A monthly plan for ${d.service}.`]],
 agency:d=>[["Only Yours",`Marketing for ${d.who} and nobody else.`],["Sorted",`You fix ${d.pain} for ${d.who}, for a monthly fee.`]],
 shop:d=>[["Saturday Shop",`A small shop for ${d.people}, with a class every Saturday.`],["Shared Counter",`A weekend counter inside a shop that ${d.people} already visit.`]],
 course:d=>[["Four Weeks",`A four-week class on ${d.topic}.`],["The Group",`A paid group for ${d.people}, with one live session a week.`]],
 news:d=>[["The Weekly",`A weekly letter on ${d.topic}.`],["Three Minutes",`Short videos on ${d.topic}, paid for by one sponsor a week.`]],
 market:d=>[["Good Hands",`A place where ${d.people} can book ${d.who} they trust.`],["Used Well",`Second-hand equipment, bought and sold by ${d.who}.`]]
};
const firstOnes=(m,d)=>`${cap(["software","agency","lead","market"].includes(m)?d.who:d.people)} you already know`;
function makeYou(name,know,good,want){
 const d=KNOW[know],s={};for(const m in MODELS)s[m]={v:0,by:null,top:0};
 for(const g of good)for(const m in GOOD[g].w){const v=GOOD[g].w[m];s[m].v+=v;if(v>s[m].top){s[m].top=v;s[m].by=g}}
 for(const m in WANT[want].w)s[m].v+=WANT[want].w[m];
 const o=Object.keys(s).sort((a,b)=>s[b].v-s[a].v),low=o[o.length-1];
 const why=m=>s[m].by?`${GOOD[s[m].by].p}, and ${MODELS[m].need}.`:`${cap(MODELS[m].need)}.`;
 const picks=[...o.slice(0,3),low];
 const hard=want==="any"?"You want to work from anywhere, and this keeps you in one place.":want==="hours"?"This would be hard to run beside your job.":"You’d rarely meet the people you sell to.";
 const best=picks[0],ideas=IDEAS[best](d).map(i=>[...i,firstOnes(best,d)]);
 return {name:name||"there",line:d.l,art:"p-you",you:1,say:"",src:[],
  found:[[`You know ${d.l.toLowerCase()}`,`You’ve seen ${d.pain} up close`],...good.map(g=>[GOOD[g].p,`Most useful in: ${Object.entries(GOOD[g].w).sort((a,b)=>b[1]-a[1]).slice(0,2).map(e=>MODELS[e[0]].n.toLowerCase()).join(", ")}`]),[WANT[want].l,"I put the businesses that allow this first"]],
  sum:list([`You know ${d.l.toLowerCase()}`,...good.map(g=>"y"+GOOD[g].p.slice(1))])+".",
  ranks:picks.map((m,i)=>[m,i===0?"best":i===3?"hard":"good",i===3?hard:why(m)]),d,ideas,
  co:null,week:[["Mon",`Talk to five people about ${d.pain}`,"you"],["Tue","Build the first page","it"],["Wed","Set a price and a first offer","it"],["Thu","Show it to three of the five","you"],["Fri","Change what they didn’t understand and open it","it"]]};
}
// Who decides what, set once
const DIAL=[
 {n:"Leave it with me",d:"You set the budget and the goal. I run the rest and write to you on Sundays.",cap:500,you:[7]},
 {n:"Ask me about the big ones",d:"I run the days. You decide the few things that shape the company.",cap:150,you:[4,5,6,7]},
 {n:"Build it with me",d:"We work side by side, and you see things before customers do.",cap:25,you:[1,2,4,5,6,7]}
];
const CALLS=["Buy the domain and set up email","Write the landing page","Post on social","Answer customers","Change the price","Sign a supplier or partner","Hire a person","Change what we sell"];
const PAGE={
 course:`<div class="lp-row"><span>Next class</span><b>Saturday, 10 to 12</b><b>3 seats left</b></div>`,
 lead:`<div class="lp-form"><i>What do you need?</i><i>Your town</i></div>`,
 local:`<div class="lp-row"><span>Next free time near you</span><b>Tomorrow, 9:30</b><b>Or call us now</b></div>`,
 software:`<div class="lp-form"><i>Paste your own data and see what it finds</i></div>`,
 d2c:`<div class="lp-row"><span>Good to know</span><b>Price on this page</b><b>Free returns</b></div>`,
 amazon:`<div class="lp-row"><span>Compared with the others</span><b>Size</b><b>Material</b><b>Delivery day</b></div>`,
 agency:`<div class="lp-row"><span>One result</span><b>What we changed</b><b>What happened next</b></div>`,
 shop:`<div class="lp-row"><span>Open today</span><b>9 to 5</b><b>See the menu</b><b>Get directions</b></div>`,
 news:`<div class="lp-row"><span>Read before you join</span><b>Last Sunday’s issue</b></div>`,
 market:`<div class="lp-row"><span>Come in as</span><b>Someone who needs help</b><b>Someone who offers it</b></div>`};
function landing(p,model,idea){
 const m=MODELS[model],own=p.co&&p.ranks[0][0]===model&&p.ideas[0][0]===idea[0],c=own?p.co:null;
 const h=c?c.h:idea[1].replace(/\.$/,""),t=c?c.p:m.pg,b=c?c.btn:m.btn,art=c?c.art:m.art;
 const pic=art?`<img src="a/${art}.webp" alt="" loading="lazy">`:profitArt();
 const extra={software:`<div class="lp-row"><span>Works with</span><b>Shopify</b><b>Meta</b><b>Google</b></div>`,store:`<div class="lp-row"><span>What’s inside</span><b>Flower press</b><b>Drying sand</b><b>Oak frame</b></div>`,service:`<div class="lp-form"><i>Your name</i><i>Postcode</i></div>`}[own?m.lay:"none"]||PAGE[model]||"";
 return `<div class="lp lp-${m.lay}"><div class="lp-bar"><b>${idea[0]}</b><span>${b}</span></div><div class="lp-body"><div class="lp-txt"><h4>${h}</h4><p>${t}</p>${extra}<span class="lp-btn">${b}</span></div><div class="lp-pic">${pic}</div></div></div>`;
}
function profitArt(){
 const r=[["Summer video","$1,240","$310",62,1],["Founder story","$860","$205",44,1],["20% off","$1,530","-$90",18,0]];
 return `<div class="pa"><div class="pa-h"><span>Ad</span><span>Sales</span><span>Profit</span></div>${r.map(x=>`<div class="pa-r"><span>${x[0]}</span><span>${x[1]}</span><b class="${x[4]?"up":"dn"}">${x[2]}</b></div>`).join("")}<small>Sample numbers</small></div>`;
}
const ICON={file:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>',chat:'<path d="M4 5h16v11H10l-5 4v-4H4z"/>',photo:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="m4 16 5-5 5 5 2-2 4 4"/>'};
const icon=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
