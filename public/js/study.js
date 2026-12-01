/* Little Universe / study.js (classic script; shares global scope; load order is set in index.html) */
/* ---------- Study ---------- */
let T={len:25*60,left:25*60,end:0,run:false,h:null,spent:0,msg:""};
let editId=null,delId=null,wipeAsk=false;
function saveEdit(id){const v=$("#ei").value.trim();if(!v){toast("A task needs some text");return}const k=S.tasks.find(x=>x.id===id);if(k){k.text=v.slice(0,120);save()}editId=null;toast("Task updated");render()}
const fmt=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
function tick(){const l=Math.max(0,Math.round((T.end-Date.now())/1000));T.left=l;if(l<=0){finish(true);return}paintTimer()}
const CIRC=339.3;
function paintTimer(){const e=$("#tm");if(!e)return;e.textContent=fmt(T.left);const r=$("#ring");if(r)r.style.strokeDashoffset=CIRC*(1-(T.len-T.left)/T.len);document.title=T.run?fmt(T.left)+" · Little Universe":"Little Universe"}
function startT(){if(T.run)return;T.end=Date.now()+T.left*1000;T.run=true;T.h=setInterval(tick,500);T.msg="";render()}
function pauseT(){if(!T.run)return;tick();clearInterval(T.h);T.run=false;render()}
function logSession(sec){if(sec>=60){S.sessions.push({at:Date.now(),min:Math.round(sec/60)});save()}}
function finish(done){clearInterval(T.h);T.run=false;const sec=T.len-T.left;if(done){logSession(T.len);T.msg=pick(BETWEEN)}else{logSession(sec);T.msg=sec>=60?"Session saved. Welcome back whenever you’re ready.":""}T.left=T.len;document.title="Little Universe";if(tab==="study")render();else if(done)toast("Focus session complete. Time for a break!")}
function study(){
const ses=S.sessions,mins=ses.reduce((a,x)=>a+x.min,0),started=T.left<T.len,total=S.tasks.length,done=S.tasks.filter(t=>t.done).length;
const cats=[...new Set(["Maths","Programming","Physics","General",...S.tasks.map(t=>t.cat)])];
const cc=c=>"c"+([...c].reduce((a,x)=>a+x.charCodeAt(0),0)%4);
const off=CIRC*(1-(T.len-T.left)/T.len);
return `${hd("study","Study Corner","Plan your tasks, then focus.",scStudy())}
<div class="split"><section class="card"><h3>Focus timer</h3><div class="seg" role="group" aria-label="Session length">${[15,25,45].map(m=>`<button data-len="${m}" aria-pressed="${T.len===m*60}" ${T.run||started?"disabled":""}>${m} min</button>`).join("")}</div>
<div class="ringwrap"><svg class="ringsvg" viewBox="0 0 120 120" aria-hidden="true"><circle class="rtrack" cx="60" cy="60" r="54"/><circle id="ring" class="rprog" cx="60" cy="60" r="54" style="stroke-dasharray:${CIRC};stroke-dashoffset:${off}"/></svg><div class="rtxt"><div class="timer" id="tm" role="timer">${fmt(T.left)}</div><span class="mute">${T.run?"Focusing":started?"Paused":"Ready"}</span></div></div>
<div class="row center">${T.run?`<button class="btn" id="pause">${ic("pause",18)} Pause</button>`:`<button class="btn" id="start">${ic("play",18)} ${started?"Resume":"Start"}</button>`}<button class="btn ghost" id="reset" ${started||T.run?"":"disabled"}>Reset</button></div>${T.msg?`<p class="note-msg">${esc(T.msg)}</p>`:""}</section>
<section class="card"><h3>Session summary</h3>${ses.length?`<div class="stats"><div><b>${ses.length}</b><span>sessions</span></div><div><b>${mins}</b><span>minutes</span></div><div><b>${done}</b><span>tasks done</span></div></div><p class="mute">Only time you actually timed is counted. Sessions under a minute are ignored.</p>`:`<div class="empty">${ic("clock",30)}<p>No sessions yet. Start the timer to log your first one.</p></div>`}</section></div>
<section class="card"><div class="row sb"><h3>Tasks</h3><span class="chip c0">${done} of ${total} done</span></div>${total?`<div class="bar"><i style="width:${100*done/total}%"></i></div>`:""}
<form id="tf" class="row" autocomplete="off"><input id="tt" maxlength="120" placeholder="What are you working on?" aria-label="Task" style="flex:2;min-width:180px"><input id="tc" list="cats" maxlength="24" placeholder="Subject" aria-label="Subject" style="flex:1;min-width:110px"><datalist id="cats">${cats.map(c=>`<option value="${esc(c)}">`).join("")}</datalist><button class="btn">Add</button></form><p id="terr" class="mute" role="alert"></p>
${total?S.tasks.map(t=>`<div class="task ${t.done?"done":""}"><input type="checkbox" class="ck" data-done="${t.id}" ${t.done?"checked":""} aria-label="Complete ${esc(t.text)}">${editId===t.id?`<input class="t" id="ei" value="${esc(t.text)}" maxlength="120" aria-label="Edit task text"><button class="icon" data-esave="${t.id}">Save</button><button class="icon" data-ecancel="1">Cancel</button>`:`<span class="t">${esc(t.text)}</span><span class="chip ${cc(t.cat)}">${esc(t.cat)}</span>${delId===t.id?`<span class="mute small">Delete?</span><button class="icon" data-delyes="${t.id}">Yes</button><button class="icon" data-delno="1">No</button>`:`<button class="icon" data-edit="${t.id}" aria-label="Edit ${esc(t.text)}">${ic("edit",18)}</button><button class="icon" data-del="${t.id}" aria-label="Delete ${esc(t.text)}">${ic("trash",18)}</button>`}`}</div>`).join(""):`<div class="empty">${ic("study",30)}<p>Your task list is empty. Add your first one above.</p></div>`}</section>`}
