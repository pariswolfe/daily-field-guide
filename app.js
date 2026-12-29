const KEY="daily-field-guide-v1";
const defaults={
 areas:[
 {id:"business",name:"Wolfe & Woman",color:"#1F3A31",icon:"✧",tasks:["Advance RECLAIM or curriculum development","Complete a launch or platform milestone","Review business operations or administration"]},
 {id:"content",name:"Content & Visibility",color:"#555b49",icon:"◈",tasks:["Create or draft a piece of content","Publish or distribute content","Engage with the audience on Instagram or Gist"]},
 {id:"personal",name:"Personal Life",color:"#8a6d55",icon:"⌂",tasks:["Make time for family and parenting","Complete a personal fitness or wellness activity","Handle a household or personal responsibility"]},
 {id:"education",name:"Professional Development",color:"#566276",icon:"✎",tasks:["Study or complete professional education","Research a topic relevant to coaching","Apply something learned to professional practice"]}
 ],
 goals:[
 {area:"Home & lifestyle",title:"The Wolfe Homestead",detail:"20–40 acres near Missoula, Montana; family homes, shop gym, animals, gardens, and mountain views."},
 {area:"Physical capability",title:"Athletic evolution",detail:"HYROX doubles, amateur strongman, and a return to Spartan races and Trifectas."},
 {area:"Professional purpose",title:"Build Wolfe & Woman",detail:"Create a sustainable, community-first business that teaches women fitness literacy."},
 {area:"Family & experiences",title:"A family-centered life",detail:"Protect family time, build traditions, and make room for shared adventures."}
 ],
 milestones:[
 {id:"bf1",section:"Business Foundations",title:"Finalize offer, pricing, and membership boundaries",done:false,due:"",priority:"High"},
 {id:"bf2",section:"Business Foundations",title:"Finish platform setup and test the member experience",done:false,due:"",priority:"High"},
 {id:"bf3",section:"Business Foundations",title:"Finalize policies, onboarding, and member-facing FAQs",done:false,due:"",priority:"Medium"},
 {id:"rc1",section:"RECLAIM Curriculum",title:"Review and refine the 30-day RECLAIM curriculum",done:false,due:"",priority:"High"},
 {id:"rc2",section:"RECLAIM Curriculum",title:"Finalize and test the Starting Line Assessment",done:false,due:"",priority:"High"},
 {id:"rc3",section:"RECLAIM Curriculum",title:"Test the end-of-RECLAIM reflection and continuation pathway",done:false,due:"",priority:"Medium"},
 {id:"ml1",section:"Marketing & Launch",title:"Build the January Instagram and Gist content calendar",done:false,due:"",priority:"High"},
 {id:"ml2",section:"Marketing & Launch",title:"Create the waitlist and landing page",done:false,due:"",priority:"High"},
 {id:"ml3",section:"Marketing & Launch",title:"Prepare founding announcement, FAQs, and enrollment messaging",done:false,due:"",priority:"High"},
 {id:"mo1",section:"Member Operations",title:"Configure member spaces, welcome flow, and support expectations",done:false,due:"",priority:"High"},
 {id:"mo2",section:"Member Operations",title:"Test automations, reminders, and retention touchpoints",done:false,due:"",priority:"Medium"},
 {id:"mo3",section:"Member Operations",title:"Run an end-to-end member onboarding test",done:false,due:"",priority:"High"}
 ],
 logs:{}, energy:"Moderate",notes:"",available:3,visionImage:"",plan:[],weeklyPlan:[],
 timeBlocks:[
  {id:"morning",name:"Morning",window:"Flexible morning window",frequency:"Most days",detail:"Light planning, content, or a focused task when the morning allows."},
  {id:"nap",name:"Nap time",window:"1:00–3:00 PM",frequency:"Most weekdays",detail:"Primary focused-work block. Protect it for the work that needs your attention."},
  {id:"evening",name:"Evening",window:"1–2 evenings per week",frequency:"Optional",detail:"A bonus block for deeper work, study, or catch-up—not a daily expectation."},
  {id:"flex",name:"Flex time",window:"As available",frequency:"Variable",detail:"Errands, household tasks, family logistics, and overflow."}
 ]
};
let state=load();
if(!state.milestones)state.milestones=clone(defaults.milestones);if(!state.timeBlocks)state.timeBlocks=clone(defaults.timeBlocks);
let selectedDay=todayKey();
let pendingAction=null;
function clone(x){return JSON.parse(JSON.stringify(x))}
function load(){try{return {...clone(defaults),...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){return clone(defaults)}}
function save(){localStorage.setItem(KEY,JSON.stringify(state));render()}
function todayKey(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")}
function dayLog(k=selectedDay){return state.logs[k]||{checks:{},hours:{},energy:"Moderate",notes:"",available:3}}
function setLog(patch){state.logs[selectedDay]={...dayLog(),...patch};save()}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function totals(log){let done=0,hours=0,spaces=0;state.areas.forEach(a=>{let c=log.checks?.[a.id]||[];done+=c.length;hours+=Number(log.hours?.[a.id]||0);if(c.length||Number(log.hours?.[a.id]||0))spaces++});return{done,hours,spaces}}
function render(){renderBriefing();renderTimeBlocks();renderToday();renderVision();renderWeek();renderGoals();renderSettings();document.getElementById("todayLabel").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"});}

function renderBriefing(){
 const host=document.getElementById("briefingItems");
 if(!host)return;
 const open=(state.milestones||[]).filter(m=>!m.done);
 const rank={High:0,Medium:1,Low:2};
 const today=todayKey();
 const sorted=open.slice().sort((a,b)=>{
  const ad=a.due||"9999-12-31",bd=b.due||"9999-12-31";
  const aOver=ad<today?0:1,bOver=bd<today?0:1;
  return (rank[a.priority]??3)-(rank[b.priority]??3) || aOver-bOver || ad.localeCompare(bd);
 });
 const items=[];
 const first=sorted[0];
 if(first){
  const due=first.due?(first.due<today?"Overdue":first.due===today?"Due today":"Due "+new Date(first.due+"T12:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric"})):"";
  items.push({tier:"Must move",task:first.title,area:"W&W · "+first.section,block:blockFor("business"),reason:first.priority+" priority"+(due?" · "+due:"")});
 }
 const second=sorted.find(m=>m.id!==first?.id);
 if(second)items.push({tier:"Should move",task:second.title,area:"W&W · "+second.section,block:blockFor("business"),reason:second.priority+" priority"+(second.due?" · Target "+second.due:"")});
 const saved=(state.plan||[]).filter(p=>p.task && !items.some(x=>x.task===p.task));
 if(items.length<3 && saved.length){
  const p=saved[0];
  const block=p.block?{name:p.block,window:p.window||"As available"}:blockFor("content");
  items.push({tier:items.length===0?"Must move":"Could move",task:p.task,area:p.area,block,reason:p.reason||"From your adaptive plan"});
 }
 const defaultsFor=[
  {tier:"Should move",task:"Create or draft one useful piece of content",area:"Content & Visibility",block:blockFor("content"),reason:"Keep the discovery-to-community pathway moving"},
  {tier:"Could move",task:"Make space for one personal or family priority",area:"Personal Life",block:blockFor("personal"),reason:"A meaningful day includes more than work"}
 ];
 for(const candidate of defaultsFor){
  if(items.length>=3)break;
  if(!items.some(x=>x.area===candidate.area))items.push(candidate);
 }
 const final=items.slice(0,3);
 host.innerHTML=final.map(x=>`<article class="briefing-item"><span class="tier">${esc(x.tier)}</span><b>${esc(x.task)}</b><small>${esc(x.area)}${x.block?" · "+esc(x.block.name)+" ("+esc(x.block.window||"")+")":""}</small><small>${esc(x.reason)}</small></article>`).join("");
 const message=document.getElementById("briefingMessage");
 if(message)message.textContent=final.length?"Three levels of focus: move one important thing, make progress where you can, and leave room for real life.":"No urgent priorities are waiting. Choose one meaningful next step—or enjoy the breathing room.";
 const postpone=document.getElementById("briefingPostpone");
 if(postpone)postpone.textContent=sorted.some(m=>m.priority==="Low")?"Lower-priority milestones can stay parked until the important work is moving.":"You don't need to turn every open task into today's responsibility.";
 const count=document.getElementById("briefingCount");
 if(count)count.textContent=final.length+" focus "+(final.length===1?"item":"items");
}

function renderTimeBlocks(){
 const blocks=Array.isArray(state.timeBlocks)?state.timeBlocks:clone(defaults.timeBlocks);
 const el=document.getElementById("timeBlockCards");
 if(el)el.innerHTML=blocks.map(b=>`<article class="goal"><b>${esc(b.name)}</b><small style="display:block;margin:3px 0 5px">${esc(b.window)} · ${esc(b.frequency)}</small><small>${esc(b.detail)}</small></article>`).join("");
 const edit=document.getElementById("editTimeBlocks");
 if(edit)edit.innerHTML=blocks.map(b=>`<div style="border-top:1px solid var(--line);padding:12px 0"><b>${esc(b.name)}</b><small style="display:block;color:var(--muted)">${esc(b.window)} · ${esc(b.frequency)}</small><button class="btn" data-edittime="${esc(b.id)}" style="margin-top:7px">Edit block</button></div>`).join("");
 document.querySelectorAll("[data-edittime]").forEach(btn=>btn.onclick=()=>editTimeBlock(btn.dataset.edittime));
}
function blockFor(area){const id=({business:"nap",content:"morning",personal:"flex",education:"evening"})[area]||"flex";return (state.timeBlocks||[]).find(b=>b.id===id)||state.timeBlocks?.[0]}
function editTimeBlock(id){let b=state.timeBlocks.find(x=>x.id===id);if(!b)return;openModal("Edit time block",`<label>Block name</label><input id="tbName" value="${esc(b.name)}"><label>Time window</label><input id="tbWindow" value="${esc(b.window)}"><label>Frequency</label><input id="tbFrequency" value="${esc(b.frequency)}"><label>What belongs here?</label><textarea id="tbDetail">${esc(b.detail)}</textarea>`,()=>{b.name=document.getElementById("tbName").value.trim()||b.name;b.window=document.getElementById("tbWindow").value.trim();b.frequency=document.getElementById("tbFrequency").value.trim();b.detail=document.getElementById("tbDetail").value.trim();save();closeModal()})}
function renderToday(){let l=dayLog(),t=totals(l);document.getElementById("statDone").textContent=t.done;document.getElementById("statHours").textContent=t.hours.toFixed(1).replace(".0","")+"h";document.getElementById("statAreas").textContent=t.spaces+" / 4";document.getElementById("statStreak").textContent=Object.keys(state.logs).filter(k=>weekKeys().includes(k)).length;
document.getElementById("areaCards").innerHTML=state.areas.map(a=>{let checked=l.checks?.[a.id]||[];return `<article class="area-card"><div class="area-title"><div class="area-icon" style="background:${esc(a.color)}">${esc(a.icon)}</div><div><h4>${esc(a.name)}</h4><small>${checked.length} of ${a.tasks.length} activities completed</small></div></div>${a.tasks.map((task,i)=>`<label class="task ${checked.includes(task)?"done":""}"><input type="checkbox" data-area="${a.id}" data-task="${i}" ${checked.includes(task)?"checked":""}><span>${esc(task)}</span></label>`).join("")}<div class="card-foot"><label>Time invested</label><select data-hours="${a.id}">${[0,.25,.5,1,1.5,2,3,4].map(v=>`<option value="${v}" ${Number(l.hours?.[a.id]||0)===v?"selected":""}>${v===0?"No time":v===.25?"15 min":v===.5?"30 min":v+" hr"+(v===1?"":"s")}</option>`).join("")}</select></div></article>`}).join("");
document.querySelectorAll("[data-area]").forEach(el=>el.addEventListener("change",e=>{let a=e.target.dataset.area,i=Number(e.target.dataset.task),tasks=state.areas.find(x=>x.id===a).tasks,arr=[...(dayLog().checks?.[a]||[])],task=tasks[i];if(e.target.checked&&!arr.includes(task))arr.push(task);if(!e.target.checked)arr=arr.filter(x=>x!==task);let checks={...dayLog().checks,[a]:arr};setLog({checks})}));
document.querySelectorAll("[data-hours]").forEach(el=>el.addEventListener("change",e=>setLog({hours:{...dayLog().hours,[e.target.dataset.hours]:Number(e.target.value)}})));
document.getElementById("energyChoices").querySelectorAll("button").forEach(b=>{b.classList.toggle("active",b.dataset.energy===(l.energy||"Moderate"));b.onclick=()=>setLog({energy:b.dataset.energy})});
let notes=document.getElementById("dayNotes");if(document.activeElement!==notes)notes.value=l.notes||"";notes.onchange=()=>setLog({notes:notes.value});
let avail=document.getElementById("tomorrowHours");avail.value=String(l.available??3);avail.onchange=()=>setLog({available:Number(avail.value)});
document.getElementById("recommendations").innerHTML=state.plan.length?state.plan.map((p,i)=>`<div class="rec"><div class="num">${i+1}</div><div><b>${esc(p.task)}</b><small>${esc(p.area)} · ${esc(p.reason)}${p.block?" · "+esc(p.block)+" ("+esc(p.window||"")+")":""}</small></div></div>`).join(""):`<div class="empty">Complete a check-in, then recalculate to see your next steps.</div>`;
}
function recalc(){let l=dayLog(),unfinished=[];state.areas.forEach(a=>{let done=l.checks?.[a.id]||[];a.tasks.forEach(task=>{if(!done.includes(task))unfinished.push({area:a.name,task,id:a.id})})});let neglected=state.areas.filter(a=>!(l.checks?.[a.id]?.length)&&!Number(l.hours?.[a.id]||0));unfinished.sort((x,y)=>{let ix=neglected.findIndex(a=>a.id===x.id),iy=neglected.findIndex(a=>a.id===y.id);return (ix<0?99:ix)-(iy<0?99:iy)});let count=Math.max(1,Math.min(unfinished.length,Number(l.available||3)+(l.energy==="High"?1:0)));let p=unfinished.slice(0,count).map(x=>({area:x.area,task:x.task,reason:"Carry forward or schedule",block:blockFor(x.id)?.name||"Flex time",window:blockFor(x.id)?.window||"As available"}));if(l.energy==="Low")p.unshift({area:"Recovery",task:"Protect a lighter day and avoid adding unnecessary commitments.",reason:"Energy adjustment",block:"Flex time",window:"As available"});let total=totals(l);if(total.hours>Number(l.available||3))p.push({area:"Capacity",task:"Recorded work time is greater than tomorrow's available focused time. Defer or remove lower-priority work.",reason:"Capacity check"});let openHigh=(state.milestones||[]).filter(m=>!m.done&&m.priority==="High").sort((a,b)=>(a.due||"9999").localeCompare(b.due||"9999"))[0];
if(openHigh&&p.length<Number(l.available||3)+(l.energy==="High"?1:0))p.push({area:"W&W · "+openHigh.section,task:openHigh.title,reason:"High-priority launch milestone",block:blockFor("business")?.name||"Nap time",window:blockFor("business")?.window||"1:00–3:00 PM"});
if(!p.length)p.push({area:"Momentum",task:"All starter activities are complete. Choose one meaningful project milestone or enjoy the breathing room.",reason:"Next step"});state.plan=p;save();}
function weekKeys(){let now=new Date(),day=(now.getDay()+6)%7,monday=new Date(now);monday.setDate(now.getDate()-day);return Array.from({length:7},(_,i)=>{let d=new Date(monday);d.setDate(monday.getDate()+i);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")})}
function renderWeek(){let keys=weekKeys(),logs=keys.map(k=>state.logs[k]).filter(Boolean),sum={done:0,hours:0,spaces:0};let per={};state.areas.forEach(a=>per[a.id]=0);logs.forEach(l=>{let t=totals(l);sum.done+=t.done;sum.hours+=t.hours;state.areas.forEach(a=>{per[a.id]+=(l.checks?.[a.id]||[]).length})});let touched=state.areas.filter(a=>per[a.id]>0).length;document.getElementById("weekDays").textContent=logs.length+" / 7";document.getElementById("weekTasks").textContent=sum.done;document.getElementById("weekHours").textContent=sum.hours.toFixed(1).replace(".0","")+"h";document.getElementById("weekSpaces").textContent=touched+" / 4";document.getElementById("weeklyBars").innerHTML=state.areas.map(a=>`<div style="margin:12px 0"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px"><b>${esc(a.name)}</b><span>${per[a.id]} activities</span></div><div class="progress"><span style="width:${Math.min(100,per[a.id]*12)}%;background:${esc(a.color)}"></span></div></div>`).join("");document.getElementById("weeklyPlan").innerHTML=state.weeklyPlan.length?state.weeklyPlan.map((p,i)=>`<div class="rec"><div class="num">${i+1}</div><div><b>${esc(p.task)}</b><small>${esc(p.area)} · ${esc(p.reason)}${p.block?" · "+esc(p.block)+" ("+esc(p.window||"")+")":""}</small></div></div>`).join(""):`<div class="empty">Your weekly suggestions will appear after you recalculate.</div>`}
function weeklyRecalc(){let keys=weekKeys(),logs=keys.map(k=>state.logs[k]).filter(Boolean),scores={};state.areas.forEach(a=>scores[a.id]=0);logs.forEach(l=>state.areas.forEach(a=>scores[a.id]+=(l.checks?.[a.id]||[]).length));let ranked=[...state.areas].sort((a,b)=>scores[a.id]-scores[b.id]);let p=ranked.slice(0,2).map(a=>({area:a.name,task:`Give ${a.name} a deliberate, realistic place in next week's plan.`,reason:"Balance opportunity"}));
let openMilestones=(state.milestones||[]).filter(m=>!m.done).sort((a,b)=>({High:0,Medium:1,Low:2}[a.priority]-({High:0,Medium:1,Low:2}[b.priority])));
if(openMilestones.length){let m=openMilestones[0];p.push({area:"W&W · "+m.section,task:m.title,reason:"Highest-priority open launch milestone"});}
p.push({area:"Capacity",task:"Choose a weekly focused-work budget that fits around family commitments and recovery.",reason:"Sustainable planning"});p.push({area:"Vision",task:"Choose one concrete action connected to a long-term vision goal.",reason:"Alignment"});state.weeklyPlan=p;save();}
function renderVision(){let el=document.getElementById("visionImage");el.innerHTML=state.visionImage?`<img alt="Your personal vision board" src="${state.visionImage}">`:`<div class="placeholder">Your vision board<br><small style="font:12px system-ui">Add your own image to make this space yours.</small></div>`;document.getElementById("alignmentPrompts").innerHTML=["Did my priorities move me toward the life I want?","What did I do this week that supports that future?","What am I sacrificing unnecessarily?","What's one meaningful next step?"].map(q=>`<div class="task"><span>◇</span><span>${q}</span></div>`).join("")}
function renderGoals(){
document.getElementById("goalsList").innerHTML=state.goals.map((g,i)=>`<article class="area-card"><div class="eyebrow">${esc(g.area)}</div><h4 style="font:21px Georgia,serif;color:var(--forest);margin:6px 0">${esc(g.title)}</h4><p style="font-size:13px;color:var(--muted)">${esc(g.detail)}</p><div class="card-foot"><button class="btn" data-editgoal="${i}">Edit</button><button class="btn danger" data-delgoal="${i}">Remove</button></div></article>`).join("")||'<div class="empty">Add your first goal.</div>';
document.querySelectorAll("[data-editgoal]").forEach(b=>b.onclick=()=>editGoal(Number(b.dataset.editgoal)));
document.querySelectorAll("[data-delgoal]").forEach(b=>b.onclick=()=>{state.goals.splice(Number(b.dataset.delgoal),1);save()});
renderMilestones();
}
function renderMilestones(){
const groups=["Business Foundations","RECLAIM Curriculum","Marketing & Launch","Member Operations"];
const all=state.milestones||[];
document.getElementById("launchTracker").innerHTML=groups.map(group=>{
 const items=all.filter(m=>m.section===group),done=items.filter(m=>m.done).length;
 return `<div style="padding:12px 0;border-top:1px solid var(--line)"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b style="font:17px Georgia,serif;color:var(--forest)">${esc(group)}</b><small style="color:var(--muted)">${done}/${items.length} complete</small></div><div class="progress" style="margin:8px 0 10px"><span style="width:${items.length?done/items.length*100:0}%"></span></div>${items.map(m=>`<div class="task ${m.done?"done":""}" style="align-items:center"><input type="checkbox" data-milestone="${esc(m.id)}" ${m.done?"checked":""}><span style="flex:1">${esc(m.title)}${m.due?`<small style="display:block;color:var(--muted)">Target: ${esc(m.due)}</small>`:""}</span><button class="btn" data-editmilestone="${esc(m.id)}">Edit</button></div>`).join("")||'<div class="empty">No milestones in this workstream.</div>'}</div>`;
}).join("");
document.querySelectorAll("[data-milestone]").forEach(el=>el.onchange=()=>{let m=all.find(x=>x.id===el.dataset.milestone);if(m)m.done=el.checked;save()});
document.querySelectorAll("[data-editmilestone]").forEach(el=>el.onclick=()=>editMilestone(el.dataset.editmilestone));
}
function editMilestone(id=null){
 let m=id?state.milestones.find(x=>x.id===id):{id:"m"+Date.now(),section:"Business Foundations",title:"",done:false,due:"",priority:"Medium"};
 const sections=["Business Foundations","RECLAIM Curriculum","Marketing & Launch","Member Operations"];
 openModal(id?"Edit milestone":"Add milestone",`<label>Workstream</label><select id="mSection">${sections.map(s=>`<option ${s===m.section?"selected":""}>${s}</option>`).join("")}</select><label>Milestone</label><input id="mTitle" value="${esc(m.title)}"><label>Target date (optional)</label><input id="mDue" type="date" value="${esc(m.due||"")}"><label>Priority</label><select id="mPriority"><option ${m.priority==="High"?"selected":""}>High</option><option ${m.priority==="Medium"?"selected":""}>Medium</option><option ${m.priority==="Low"?"selected":""}>Low</option></select><label><input id="mDone" type="checkbox" ${m.done?"checked":""} style="width:auto"> Mark complete</label>`,()=>{m.section=document.getElementById("mSection").value;m.title=document.getElementById("mTitle").value.trim();m.due=document.getElementById("mDue").value;m.priority=document.getElementById("mPriority").value;m.done=document.getElementById("mDone").checked;if(!m.title)return alert("Please enter a milestone.");if(!id)state.milestones.push(m);save();closeModal()});
}
function renderSettings(){document.getElementById("editAreas").innerHTML=state.areas.map((a,i)=>`<div style="border-top:1px solid var(--line);padding:12px 0"><b>${esc(a.name)}</b> <button class="btn" data-editarea="${i}" style="float:right">Edit space</button><div style="font-size:11px;color:var(--muted)">${a.tasks.length} activities</div></div>`).join("");document.querySelectorAll("[data-editarea]").forEach(b=>b.onclick=()=>editArea(Number(b.dataset.editarea)))}
function openModal(title,body,saveFn){document.getElementById("modalTitle").textContent=title;document.getElementById("modalBody").innerHTML=body;pendingAction=saveFn;document.getElementById("modal").classList.add("open")}
function closeModal(){document.getElementById("modal").classList.remove("open");pendingAction=null}
function editArea(i){let a=state.areas[i];openModal("Edit "+a.name,`<label>Space name</label><input id="mName" value="${esc(a.name)}"><label>Activities (one per line)</label><textarea id="mTasks">${esc(a.tasks.join("\n"))}</textarea><label>Accent color (hex)</label><input id="mColor" value="${esc(a.color)}">`,()=>{a.name=document.getElementById("mName").value.trim()||a.name;a.tasks=document.getElementById("mTasks").value.split("\n").map(x=>x.trim()).filter(Boolean);a.color=document.getElementById("mColor").value.trim()||a.color;save();closeModal()})}
function editGoal(i){let g=i===null?{area:"Personal",title:"",detail:""}:state.goals[i];openModal(i===null?"Add a goal":"Edit goal",`<label>Category</label><input id="gArea" value="${esc(g.area)}"><label>Goal</label><input id="gTitle" value="${esc(g.title)}"><label>What does this mean?</label><textarea id="gDetail">${esc(g.detail)}</textarea>`,()=>{let next={area:document.getElementById("gArea").value,title:document.getElementById("gTitle").value,detail:document.getElementById("gDetail").value};if(i===null)state.goals.push(next);else state.goals[i]=next;save();closeModal()})}
function exportData(){let blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="daily-field-guide-backup-"+todayKey()+".json";a.click();URL.revokeObjectURL(url)}
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tabs button").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+b.dataset.view))});
document.getElementById("recalcBtn").onclick=recalc;document.getElementById("weeklyRecalc").onclick=weeklyRecalc;document.getElementById("addGoalBtn").onclick=()=>editGoal(null);
document.getElementById("addMilestoneBtn").onclick=()=>editMilestone(null);
document.getElementById("settingsBtn").onclick=()=>document.querySelector('[data-view="settings"]').click();
document.getElementById("exportBtn").onclick=exportData;document.getElementById("exportBtn2").onclick=exportData;
document.getElementById("modalCancel").onclick=closeModal;document.getElementById("modalSave").onclick=()=>pendingAction?.();
document.getElementById("clearDayBtn").onclick=()=>{if(confirm("Start a fresh check-in for today? Your previous saved days will remain.")){state.logs[selectedDay]={checks:{},hours:{},energy:"Moderate",notes:"",available:3};state.plan=[];save()}};
document.getElementById("visionUpload").onchange=e=>{let f=e.target.files[0];if(!f)return;if(f.size>4*1024*1024){alert("Please choose an image under 4 MB.");return}let reader=new FileReader();reader.onload=()=>{state.visionImage=reader.result;save()};reader.readAsDataURL(f)};
document.getElementById("removeVision").onclick=()=>{state.visionImage="";save()};
document.getElementById("eraseBtn").onclick=()=>{if(confirm("Erase all Daily Field Guide data from this browser? Export a backup first if you may need it.")){localStorage.removeItem(KEY);state=clone(defaults);save()}};
document.getElementById("importFile").onchange=e=>{let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{try{let incoming=JSON.parse(r.result);if(!incoming.areas||!incoming.logs)throw Error();state={...clone(defaults),...incoming};save();alert("Backup imported.")}catch(err){alert("That file doesn't look like a Daily Field Guide backup.")}};r.readAsText(f)};
render();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
let deferredPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;let b=document.getElementById("installBtn");b.hidden=false;b.onclick=async()=>{deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;b.hidden=true}});
