/* Little Universe / app.js (classic script; shares global scope; load order is set in index.html) */
/* ---------- render + events ---------- */
function render(){const m=$("#main");const fn={home,study,curiosity,ai:titiai,sound,snack,note}[tab];const a=document.activeElement,keep=a&&a.id==="ai"?a.value:null;let sel=null;if(a&&a!==document.body&&m.contains(a)){const k=Object.keys(a.dataset)[0];sel=a.id?"#"+a.id:k?`[data-${k.replace(/[A-Z]/g,c=>"-"+c.toLowerCase())}="${CSS.escape(a.dataset[k])}"]`:null}
m.innerHTML=fn();if(keep){$("#ai").value=keep}if(sel){try{const n=m.querySelector(sel);n&&n.focus()}catch(e){}}
const c=$("#chat");if(c)c.scrollTop=c.scrollHeight;
if(tab==="study")paintTimer()}
const M=$("#main");
M.addEventListener("click",e=>{const t=e.target.closest("button,input")||e.target,id=t.id,d=t.dataset; if (id === "retry-ai") {
  ai = undefined;
  aiWhy = "";
  probe().then(() => {
    if (tab === "ai") render();
  });
}

if(d.len){T.len=T.left=+d.len*60;render()}
if(id==="start")startT();if(id==="pause")pauseT();if(id==="reset"){pauseT();finish(false)}
if(d.done){const k=S.tasks.find(x=>x.id==d.done);k.done=t.checked;save();toast(k.done?"Task complete. Nice.":"Task reopened");render()}
if(d.del){delId=+d.del;editId=null;render()}if(d.delno){delId=null;render()}if(d.delyes){S.tasks=S.tasks.filter(x=>x.id!=d.delyes);delId=null;save();toast("Task deleted");render()}if(d.ecancel){editId=null;render()}
if(d.edit){editId=+d.edit;delId=null;render();const ei=$("#ei");ei&&ei.focus()}if(d.esave)saveEdit(+d.esave);
if(d.sub){sub=d.sub;render();if(sub==="ai")probeAI()}
if(id==="rnd"){cur=pick(ALL.filter(x=>x!==cur));render()}
if(d.cat){
  go("ai");
  ask("Teach me about "+d.cat+". Give me an interesting introduction, explain important concepts and suggest fascinating things I can explore next.");
}
if(id==="fav"){const f=curFact();S.favs=S.favs.includes(f.id)?S.favs.filter(x=>x!==f.id):S.favs.concat(f.id);save();toast(S.favs.includes(f.id)?"Saved":"Removed");render()}
if(d.unfav){S.favs=S.favs.filter(x=>x!==d.unfav);save();render()}
if(d.q!==undefined&&qa===null){qa=+d.q;S.quiz.t++;if(qa===qz.a)S.quiz.r++;save();render()}
if(id==="nq"){qz=pick(QUIZ.filter(x=>x!==qz));qa=null;render()}
if(id==="hint"){showHint=!showHint;render()}
if(id==="nc"){chal=pick(CHAL.filter(x=>x!==chal));showHint=false;render()}
if(d.ask){
  go("ai")
  ask(d.ask);
}if(id==="clr"){chat=[];render()}
if(d.mood){mood=d.mood;recPick();render()}if(d.rec){rec=d.rec;render()}
if(id==="again"){let p=rec;while(MOODS[mood].q.length>1&&p===rec)p=pick(MOODS[mood].q);rec=p;render()}
if(id==="rs"){sn=pick(SNACKS);lt=pick(LIGHT);render()}
if(id==="rb"){br=pick(BREAKS);render()}
if(id==="surp"){reveal=!reveal;render()}
if(id==="ne"){editing=true;render();$("#nt")&&$("#nt").focus()}
if(id==="ns"){S.note=$("#nt").value.trim();save();editing=false;toast("Note saved");render()}
if(id==="nx"){editing=false;render()}
if(id==="wipe"){wipeAsk=true;render()}if(id==="wipeno"){wipeAsk=false;render()}if(id==="wipeyes"){wipeAsk=false;chat=[];S={tasks:[],favs:[],seen:[],sessions:[],note:"",quiz:{r:0,t:0}};save();reveal=false;toast("Data reset");render()}});


M.addEventListener("submit",e=>{
  e.preventDefault();

  if(e.target.id==="tf"){
    const v=$("#tt").value.trim();
    const c=($("#tc").value.trim()||"General").slice(0,24);

    if(!v){
      $("#terr").textContent="Please type a task first.";
      return;
    }

    S.tasks.unshift({
      id:Date.now(),
      text:v,
      cat:c,
      done:false
    });

    save();
    toast("Task added");
    render();
    $("#tt").focus();
  }

  if(e.target.id==="af"){
    const i=$("#ai");
    const v=i.value.trim();

    if(v){
      i.value="";
      ask(v);
    }
  }

  if(e.target.id==="cf"){
    const input=$("#cq");
    const v=input.value.trim();

    if(v){
      input.value="";
      go("ai");
      ask(v);
    }
  }
});


M.addEventListener("keydown",e=>{if(e.target.id==="ei"){if(e.key==="Enter"){e.preventDefault();saveEdit(editId)}if(e.key==="Escape"){editId=null;render()}}});
go(location.hash.slice(1)||"home");
