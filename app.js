const STORAGE_KEY = "skillswap-professional-v1";

const iconPaths = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  wallet:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 10h5v5h-5a2.5 2.5 0 0 1 0-5Z"/><path d="M6 6V5a2 2 0 0 1 2-2h10v3"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
  chevrons:'<path d="m9 18 6-6-6-6"/>', reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  download:'<path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>',
  trending:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>', arrowdown:'<path d="M12 4v16m0 0 6-6m-6 6-6-6"/>',
  star:'<path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9Z"/>'
};

function icons(){document.querySelectorAll("[data-icon]").forEach(el=>{const name=el.dataset.icon;el.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]||""}</svg>`})}

function addDays(days,hours=0,minutes=0){
  const d=new Date(); d.setDate(d.getDate()+days); d.setHours(d.getHours()+hours,d.getMinutes()+minutes,0,0); return d.toISOString();
}
function isoAt(day,hour,minute=0){
  const d=new Date(); d.setDate(d.getDate()+day); d.setHours(hour,minute,0,0); return d.toISOString();
}
function uid(prefix){return `${prefix}-${Math.random().toString(36).slice(2,8).toUpper}${Date.now().toString(36)}`}

function seedState(){
  const members=[
    {id:"m1",name:"Aarav Rao",initials:"AR"},
    {id:"m2",name:"Meera Shah",initials:"MS"},
    {id:"m3",name:"Kabir Nair",initials:"KN"},
    {id:"m4",name:"Isha Kapoor",initials:"IK"},
    {id:"m5",name:"Rohan Verma",initials:"RV"}
  ];
  const offers=[
    ["Python Basics","Technology","Beginner",60,3,"m1"],
    ["Conversational Spanish","Languages","Beginner",30,2,"m2"],
    ["Figma UX Essentials","Design","Intermediate",60,4,"m4"],
    ["Guitar for Beginners","Music","Beginner",60,3,"m3"],
    ["Calculus Crash Course","Academic","Advanced",60,5,"m5"],
    ["JavaScript in Practice","Technology","Intermediate",60,4,"m1"],
    ["French Pronunciation","Languages","Intermediate",30,2,"m2"],
    ["Illustrator Portraits","Design","Advanced",60,5,"m4"],
    ["Tabla Foundations","Music","Beginner",60,3,"m3"],
    ["Physics Problem Solving","Academic","Intermediate",60,4,"m5"],
    ["Public Speaking","Business","Beginner",30,2,"m2"],
    ["React State Patterns","Technology","Advanced",60,5,"m1"]
  ].map((o,i)=>{
    const slotCount=i===11?1:3;
    const slots=Array.from({length:slotCount},(_,j)=>({id:`sl-${i}-${j}`,start:i===11?addDays(1,j+8):addDays(i%5+1,j*5+9,0),sessionId:i===11?"blocked-slot":null}));
    return {id:`o${i+1}`,title:o[0],category:o[1],level:o[2],duration:o[3],cost:o[4],mentorId:o[5],slots,ratings:i===11?[]:[{value:[5,4,5,4,3][i%5]},{value:[4,5,4,5,4][i%5]}]};
  });
  offers[11].slots[0].sessionId="blocked-slot";

  const past=new Date();past.setHours(past.getHours()-3,0,0,0);
  const future=new Date();future.setHours(future.getHours()+26,0,0,0);
  offers[0].slots[0].start=past.toISOString();offers[0].slots[0].sessionId="demo-complete";
  offers[5].slots[0].start=future.toISOString();offers[5].slots[0].sessionId="demo-complete";

  const ledgers=[];
  members.forEach(m=>ledgers.push({id:uid("tx"),memberId:m.id,type:"Starting credits",amount:10,date:new Date().toISOString(),sessionId:null,description:"Welcome credit"}));
  ledgers.push({id:uid("tx"),memberId:"m1",type:"Earning",amount:4,date:new Date(Date.now()-86400000).toISOString(),sessionId:"old-1",description:"Figma UX Essentials"});
  ledgers.push({id:uid("tx"),memberId:"m1",type:"Booking",amount:-4,date:new Date(Date.now()-172800000).toISOString(),sessionId:"old-1",description:"Figma UX Essentials"});
  ledgers.push({id:uid("tx"),memberId:"m2",type:"Booking",amount:-3,date:new Date(Date.now()-3600000).toISOString(),sessionId:"demo-complete",description:"Python Basics"});

  const sessions=[
    {id:"old-1",offerId:"o3",learnerId:"m1",mentorId:"m4",slotId:"oldslot",start:addDays(-2),credits:4,status:"Completed",rated:true,rating:5},
    {id:"demo-complete",offerId:"o1",learnerId:"m2",mentorId:"m1",slotId:"sl-0-0",start:past.toISOString(),credits:3,status:"Booked",rated:false,rating:null}
  ];
  return {members,currentMemberId:"m1",offers,sessions,ledgers};
}

let state=loadState();
let sessionFilter="all";

function loadState(){
  try{const raw=localStorage.getItem(STORAGE_KEY);if(raw)return JSON.parse(raw)}catch(e){}
  return seedState();
}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}
function member(id){return state.members.find(m=>m.id===id)}
function offer(id){return state.offers.find(o=>o.id===id)}
function balance(id){return state.ledgers.filter(l=>l.memberId===id).reduce((sum,l)=>sum+Number(l.amount),0)}
function openSlots(o){return o.slots.filter(s=>!s.sessionId&&new Date(s.start)>new Date())}
function averageRating(o){if(!o.ratings?.length)return 0;return o.ratings.reduce((n,r)=>n+r.value,0)/o.ratings.length}

function toast(message,type="success"){
  const el=document.createElement("div");el.className=`toast ${type}`;el.textContent=message;document.getElementById("toastContainer").appendChild(el);setTimeout(()=>el.remove(),4200);
}
function formatDate(value){return new Intl.DateTimeFormat("en-IN",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}).format(new Date(value))}
function formatShortDate(value){return new Intl.DateTimeFormat("en-IN",{day:"2-digit",month:"short",year:"numeric"}).format(new Date(value))}
function formatTime(value){return new Intl.DateTimeFormat("en-IN",{hour:"2-digit",minute:"2-digit"}).format(new Date(value))}

function renderMember(){
  const m=member(state.currentMemberId);document.getElementById("memberSelect").innerHTML=state.members.map(x=>`<option value="${x.id}" ${x.id===m.id?"selected":""}>${x.name}</option>`).join("");
  document.getElementById("sideName").textContent=m.name;document.getElementById("sideAvatar").textContent=m.initials;
  document.getElementById("navBalance").textContent=`${balance(m.id)} cr`;
  document.getElementById("sessionCount").textContent=state.sessions.filter(s=>s.learnerId===m.id&&s.status==="Booked").length;
}

function renderMarketplace(){
  const q=(document.getElementById("searchInput").value||"").toLowerCase().trim();
  const category=document.getElementById("categoryFilter").value;
  const level=document.getElementById("levelFilter").value;
  const sort=document.getElementById("sortSelect").value;
  let rows=[...state.offers].filter(o=>(!q||o.title.toLowerCase().includes(q)||member(o.mentorId).name.toLowerCase().includes(q))&&(category==="all"||o.category===category)&&(level==="all"||o.level===level));
  rows.sort((a,b)=>sort==="costAsc"?a.cost-b.cost:sort==="costDesc"?b.cost-a.cost:averageRating(b)-averageRating(a));
  document.getElementById("offerCount").textContent=rows.length;
  document.getElementById("offerGrid").innerHTML=rows.length?rows.map(o=>{
    const mentor=member(o.mentorId),slots=openSlots(o).length,rating=averageRating(o);
    return `<article class="offer-card"><div class="offer-top"><div class="mentor"><span class="avatar">${mentor.initials}</span><div class="mentor-info"><strong>${mentor.name}</strong><small>${o.category} mentor</small></div></div><div class="rating"><span data-icon="star"></span>${rating.toFixed(1)} <small>(${o.ratings?.length||0})</small></div></div><h3>${escapeHtml(o.title)}</h3><div class="tag-row"><span class="tag">${o.category}</span><span class="tag level">${o.level}</span><span class="tag">${o.duration} min</span></div><div class="offer-bottom"><div class="offer-price"><strong>${o.cost} credits</strong><small>${slots?`${slots} open slot${slots===1?"":"s"}`:"Fully Booked"}</small></div><button class="book-button" data-book="${o.id}" ${!slots?"disabled":""}>${slots?"View slots":"Fully Booked"}</button></div></article>`;
  }).join(""):`<div class="empty-state"><div><span data-icon="search"></span><h3>No matching skills</h3><p>Try clearing a filter or searching another topic.</p></div></div>`;
  icons();
}

function renderWallet(){
  const id=state.currentMemberId,b=balance(id),ledger=state.ledgers.filter(l=>l.memberId===id).sort((a,b)=>new Date(b.date)-new Date(a.date));
  document.getElementById("walletBalance").textContent=b;document.getElementById("navBalance").textContent=`${b} cr`;
  document.getElementById("totalEarned").textContent=`${ledger.filter(l=>l.amount>0).reduce((n,l)=>n+l.amount,0)} cr`;
  document.getElementById("totalSpent").textContent=`${Math.abs(ledger.filter(l=>l.amount<0).reduce((n,l)=>n+l.amount,0))} cr`;
  document.getElementById("ledgerCount").textContent=`${ledger.length} transaction${ledger.length===1?"":"s"}`;
  document.getElementById("ledgerTable").innerHTML=ledger.length?ledger.map(l=>`<div class="ledger-row"><div class="ledger-main"><span class="ledger-icon" data-icon="${l.amount>=0?"trending":"arrowdown"}"></span><div><strong>${escapeHtml(l.type)}</strong><small>${escapeHtml(l.description||l.sessionId||"—")}</small></div></div><span>${formatShortDate(l.date)}</span><span>${l.sessionId?l.sessionId.slice(0,12):"Welcome credit"}</span><strong class="ledger-amount ${l.amount>0?"positive":""}">${l.amount>0?"+":""}${l.amount} cr</strong></div>`).join(""):`<div class="empty-state"><p>No transactions yet.</p></div>`;
  icons();
}

function renderSessions(){
  const id=state.currentMemberId,rows=state.sessions.filter(s=>s.learnerId===id&&(sessionFilter==="all"||s.status===sessionFilter)).sort((a,b)=>new Date(a.start)-new Date(b.start));
  document.getElementById("sessionList").innerHTML=rows.length?rows.map(s=>{
    const o=offer(s.offerId);if(!o)return "";
    const mentor=member(s.mentorId);
    let actions="";
    if(s.status==="Booked")actions=`<button class="small-button danger" data-cancel="${s.id}">Cancel</button>`;
    if(s.status==="Completed"&&!s.rated)actions=`<button class="small-button" data-rate="${s.id}">Leave rating</button>`;
    return `<article class="session-card"><div class="session-main"><span class="avatar">${mentor.initials}</span><div><strong>${escapeHtml(o.title)}</strong><small>with ${mentor.name}</small></div></div><div class="session-detail"><strong>${formatDate(s.start)}</strong>${o.duration} minutes · ${s.credits} credits</div><span class="status ${s.status}">${s.status}</span><div class="session-actions">${actions||s.rated?`<small>${s.rated?"Rated "+s.rating+"/5":""}</small>`:""}</div></article>`;
  }).join(""):`<div class="empty-state"><div><span data-icon="calendar"></span><h3>No sessions here</h3><p>Browse the marketplace to book your next skill session.</p></div></div>`;
  icons();
}

function renderMentor(){
  const id=state.currentMemberId,offers=state.offers.filter(o=>o.mentorId===id),sessions=state.sessions.filter(s=>s.mentorId===id).sort((a,b)=>new Date(a.start)-new Date(b.start));
  const completed=sessions.filter(s=>s.status==="Completed").length,earnings=state.ledgers.filter(l=>l.memberId===id&&l.type==="Earning").reduce((n,l)=>n+l.amount,0);
  document.getElementById("mentorStats").innerHTML=`<div class="mentor-stat"><small>Active offers</small><strong>${offers.length}</strong></div><div class="mentor-stat"><small>Total bookings</small><strong>${sessions.length}</strong></div><div class="mentor-stat"><small>Completed sessions</small><strong>${completed}</strong></div>`;
  document.getElementById("mentorBookingCount").textContent=`${sessions.length} booking${sessions.length===1?"":"s"}`;
  document.getElementById("mentorBookings").innerHTML=sessions.length?sessions.map(s=>{
    const o=offer(s.offerId),learner=member(s.learnerId);
    const canComplete=s.status==="Booked"&&new Date(s.start)<=new Date();
    return `<div class="booking-row"><div><strong>${escapeHtml(o.title)}</strong><br><span>with ${learner.name}</span></div><span>${formatDate(s.start)}</span><span class="status ${s.status}">${s.status}</span><button class="small-button" data-complete="${s.id}" ${canComplete?"":"disabled"}>${canComplete?"Mark complete":"${s.status === 'Cancelled' ? 'Cancelled' : 'After start time'}"}</button></div>`;
  }).join(""):`<div class="empty-state"><p>You have no bookings yet.</p></div>`;
}

function openBookingModal(offerId){
  const o=offer(offerId),mentor=member(o.mentorId),slots=openSlots(o);
  document.getElementById("bookingModalContent").innerHTML=`<div class="modal-heading"><p class="eyebrow">Book a session</p><h2>${escapeHtml(o.title)}</h2></div><div class="booking-summary"><span class="avatar">${mentor.initials}</span><div><strong>${mentor.name}</strong><br><small>${o.duration} min · ${o.cost} credits</small></div></div><div class="slot-list">${slots.map(s=>`<button class="slot-button" data-slot="${s.id}" data-offer="${o.id}"><strong>${formatDate(s.start)}</strong><span>Available</span></button>`).join("")}</div>`;
  document.getElementById("bookingModal").classList.add("open");
}

function bookSession(offerId,slotId){
  const o=offer(offerId),learner=member(state.currentMemberId),slot=o?.slots.find(s=>s.id===slotId);
  if(!o||!slot)return toast("This offer or slot no longer exists.","error");
  if(o.mentorId===learner.id)return toast("You cannot book your own offer.","error");
  if(balance(learner.id)<o.cost)return toast("Not enough credits.","error");
  if(slot.sessionId||new Date(slot.start)<=new Date())return toast("Slot unavailable. It is taken or in the past.","error");
  const active=state.sessions.filter(s=>s.learnerId===learner.id&&s.status==="Booked");
  if(active.length>=3)return toast("Booking limit reached. You can have 3 active bookings maximum.","error");
  const start=new Date(slot.start),end=new Date(start.getTime()+o.duration*60000);
  if(active.some(s=>{const so=offer(s.offerId),otherStart=new Date(s.start),otherEnd=new Date(otherStart.getTime()+so.duration*60000);return start<otherEnd&&end>otherStart}))return toast("This session overlaps another active booking.","error");
  const id=uid("BK");
  slot.sessionId=id;
  state.sessions.push({id,offerId:o.id,learnerId:learner.id,mentorId:o.mentorId,slotId:slot.id,start:slot.start,credits:o.cost,status:"Booked",rated:false,rating:null});
  state.ledgers.push({id:uid("tx"),memberId:learner.id,type:"Booking",amount:-o.cost,date:new Date().toISOString(),sessionId:id,description:o.title});
  saveState();closeModals();renderAll();toast(`Booking confirmed: ${id}`);
}

function cancelSession(sessionId){
  const s=state.sessions.find(x=>x.id===sessionId);if(!s)return;
  if(s.status==="Completed")return toast("Completed sessions cannot be cancelled.","error");
  if(s.status==="Cancelled")return toast("This session is already cancelled.","error");
  const o=offer(s.offerId),hours=(new Date(s.start)-new Date())/36e5;
  const refund=hours>=2?o.cost:Math.floor(o.cost/2);
  s.status="Cancelled";
  const so=o.slots.find(sl=>sl.id===s.slotId);if(so)so.sessionId=null;
  state.ledgers.push({id:uid("tx"),memberId:s.learnerId,type:"Refund",amount:refund,date:new Date().toISOString(),sessionId:s.id,description:o.title});
  saveState();renderAll();toast(`${refund} credit${refund===1?"":"s"} refunded. Slot released.`);
}

function completeSession(sessionId){
  const s=state.sessions.find(x=>x.id===sessionId);if(!s)return;
  if(s.mentorId!==state.currentMemberId)return toast("Only the mentor can complete this session.","error");
  if(s.status==="Cancelled")return toast("Cancelled sessions cannot be completed.","error");
  if(s.status==="Completed")return toast("This session is already completed.","error");
  if(new Date(s.start)>new Date())return toast("You can complete a session only after its start time.","error");
  s.status="Completed";
  state.ledgers.push({id:uid("tx"),memberId:s.mentorId,type:"Earning",amount:s.credits,date:new Date().toISOString(),sessionId:s.id,description:offer(s.offerId).title});
  saveState();renderAll();toast(`${s.credits} credits added to your wallet.`);
}

function rateSession(sessionId,rating){
  const s=state.sessions.find(x=>x.id===sessionId);if(!s)return;
  if(s.status!=="Completed")return toast("Only completed sessions can be rated.","error");
  if(s.rated)return toast("This session has already been rated.","error");
  s.rated=true;s.rating=rating;
  const o=offer(s.offerId);o.ratings=o.ratings||[];o.ratings.push({sessionId,value:rating});
  saveState();renderAll();toast(`Thanks! You rated this session ${rating}/5.`);
}

function openRatingModal(sessionId){
  document.getElementById("bookingModalContent").innerHTML=`<div class="modal-heading"><p class="eyebrow">Your review</p><h2>How was the session?</h2></div><div class="slot-list">${[1,2,3,4,5].map(n=>`<button class="slot-button" data-rating="${n}" data-session="${sessionId}"><strong>${"★".repeat(n)}</strong><span>${n} star${n===1?"":"s"}</span></button>`).join("")}</div>`;
  document.getElementById("bookingModal").classList.add("open");
}

function createOffer(form){
  const data=Object.fromEntries(new FormData(form));
  const cost=Number(data.cost),duration=Number(data.duration);
  if(!data.title.trim()||!data.category||!data.level||!Number.isInteger(cost)||cost<1||cost>5)return "Enter a valid title, category, level and credit cost from 1 to 5.";
  if(duration!==30&&duration!==60)return "Duration must be 30 or 60 minutes.";
  const lines=data.slots.split(/\n|,/).map(s=>s.trim()).filter(Boolean),slots=[];
  for(const line of lines){const d=new Date(line.replace(" ","T"));if(Number.isNaN(d.getTime())||d<=new Date())return "Each slot must be a valid future date in YYYY-MM-DD HH:MM format.";slots.push({id:uid("sl"),start:d.toISOString(),sessionId:null})}
  if(!slots.length)return "Add at least one time slot.";
  const unique=[...new Map(slots.map(s=>[s.start,s])).values()];
  state.offers.push({id:uid("o"),title:data.title.trim(),category:data.category,level:data.level,duration,cost,mentorId:state.currentMemberId,slots:unique,ratings:[]});
  saveState();closeModals();populateFilters();renderAll();toast("Your skill offer is live.");
}

function populateFilters(){
  const cat=document.getElementById("categoryFilter"),value=cat.value||"all";
  cat.innerHTML=`<option value="all">All categories</option>`+ [...new Set(state.offers.map(o=>o.category))].sort().map(c=>`<option ${value===c?"selected":""}>${c}</option>`).join("");
  if(![...cat.options].some(o=>o.value===value))cat.value="all";
}
function closeModals(){document.querySelectorAll(".modal-backdrop").forEach(m=>m.classList.remove("open"))}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}

function switchView(view){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.view===view));
  document.getElementById(`${view}View`).classList.add("active");document.getElementById("sidebar").classList.remove("open");
  if(view==="wallet")renderWallet();if(view==="sessions")renderSessions();if(view==="mentor")renderMentor();
}
function renderAll(){renderMember();renderMarketplace();renderWallet();renderSessions();renderMentor()}

document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.view)));
document.querySelector("[data-open-mentor]").addEventListener("click",()=>switchView("mentor"));
document.getElementById("memberSelect").addEventListener("change",e=>{state.currentMemberId=e.target.value;saveState();renderAll();toast(`Switched to ${member(e.target.value).name}`)});
document.getElementById("profileCard").addEventListener("click",()=>document.getElementById("memberSelect").focus());
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("themeToggle").addEventListener("click",()=>document.body.classList.toggle("dark"));
document.getElementById("searchInput").addEventListener("input",renderMarketplace);
document.getElementById("categoryFilter").addEventListener("change",renderMarketplace);
document.getElementById("levelFilter").addEventListener("change",renderMarketplace);
document.getElementById("sortSelect").addEventListener("change",renderMarketplace);
document.getElementById("clearFilters").addEventListener("click",()=>{document.getElementById("searchInput").value="";document.getElementById("categoryFilter").value="all";document.getElementById("levelFilter").value="all";document.getElementById("sortSelect").value="rating";renderMarketplace});
document.getElementById("openOfferModal").addEventListener("click",()=>document.getElementById("offerModal").classList.add("open"));
document.querySelectorAll("[data-close-modal]").forEach(b=>b.addEventListener("click",closeModals));
document.querySelectorAll(".modal-backdrop").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModals()}));
document.getElementById("offerForm").addEventListener("submit",e=>{e.preventEventDefault});

document.addEventListener("click",e=>{
  const book=e.target.closest("[data-book]");if(book)openBookingModal(book.dataset.book);
  const slot=e.target.closest("[data-slot]");if(slot)bookSession(slot.dataset.offer,slot.dataset.slot);
  const cancel=e.target.closest("[data-cancel]");if(cancel&&confirm("Cancel this session? The refund depends on the 2-hour rule."))cancelSession(cancel.dataset.cancel);
  const complete=e.target.closest("[data-complete]");if(complete)completeSession(complete.dataset.complete);
  const rate=e.target.closest("[data-rate]");if(rate)openRatingModal(rate.dataset.rate);
  const rating=e.target.closest("[data-rating]");if(rating){rateSession(rating.dataset.session,Number(rating.dataset.rating));closeModals()}
});

document.getElementById("sessionTabs").addEventListener("click",e=>{const b=e.target.closest("[data-session-filter]");if(!b)return;sessionFilter=b.dataset.sessionFilter;document.querySelectorAll("[data-session-filter]").forEach(x=>x.classList.toggle("active",x===b));renderSessions()});
document.getElementById("resetDemo").addEventListener("click",()=>{if(confirm("Reset all demo data?")){localStorage.removeItem(STORAGE_KEY);state=seedState();saveState();populateFilters();renderAll();switchView("marketplace");toast("Demo data restored.")}});
document.getElementById("exportLedger").addEventListener("click",()=>{const id=state.currentMemberId,rows=state.ledgers.filter(l=>l.memberId===id);const csv=["Date,Type,Amount,Session,Description",...rows.map(l=>`"${l.date}","${l.type}",${l.amount},"${l.sessionId||""}","${(l.description||"").replace(/"/g,'""')}"`)].join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download=`skillswap-ledger-${member(id).name.replace(/\s/g,"-").toLower()} .csv`;a.click();URL.revokeObjectURL(a.href)});

// Correct submit handler
document.getElementById("offerForm").removeEventListener("submit",()=>{});
document.getElementById("offerForm").addEventListener("submit",e=>{
  e.preventDefault();const error=document.getElementById("offerError");error.textContent="";
  const message=createOffer(e.currentTarget);if(message){error.textContent=message;toast(message,"error")}
});

populateFilters();icons();renderAll();
