"use strict";
const root = document.querySelector("#app");
const KEY = "forkproof.practice.v1";
let data = {history:{}, notes:[]};
let storageWarning = "";
try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  if (saved && saved.history && Array.isArray(saved.notes)) data = saved;
} catch { storageWarning = "Storage is unavailable. This session still works."; }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(data)); }
  catch { storageWarning = "Changes will last for this visit only."; }
}
const today = () => {
  const now = new Date();
  return Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
};
function escapeText(value) {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
const h = escapeText;
const bank = window.BANK;
const historyFor = id => data.history[id];
function dueItems() {
  return bank.filter(item => historyFor(item.id)?.due <= today()).sort((a,b) => {
    const priority = item => {
      const stat = historyFor(item.id);
      return today()-stat.due + (stat.missed+1)/(stat.tries+2);
    };
    return priority(b)-priority(a);
  });
}
function daily() { return dueItems()[0] || bank.find(item=>!historyFor(item.id)) || [...bank].sort((a,b)=>historyFor(a.id).due-historyFor(b.id).due)[0]; }
function show(html) {
  root.innerHTML = html;
  if(storageWarning){const p=document.createElement("p");p.textContent=storageWarning;root.append(p);}
  root.querySelector("h1")?.setAttribute("tabindex","-1");
  root.querySelector("h1")?.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function pageMarkup(body){return '<section class="sheet">'+body+'</section>';}
let run = null;
function renderPage() {
  run = null;
  const page = location.hash.slice(1) || "today";
  document.querySelectorAll("nav [data-page]").forEach(b => {if(b.dataset.page===page)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});
  if(page==="today") {
    root.replaceChildren(document.querySelector("#landing").content.cloneNode(true));
    const due=root.querySelector('[data-role="due"]'), next=root.querySelector('[data-role="next"]');
    if(due) due.textContent = dueItems().length ? dueItems().length+" ready to revisit" : "No reviews due";
    if(next)next.textContent=daily().title;
  } else if(page==="book") {
    show(pageMarkup('<h1>Your workbook.</h1><p>Open any pair, or revisit a rule you missed.</p><div class="list">'+bank.map(item=>{
      const stat=historyFor(item.id);
      const status=!stat?"Unopened":stat.due<=today()?"Review ready":"Review in "+(stat.due-today())+"d";
      return '<button class="row" data-pair="'+h(item.id)+'"><small>'+h(item.subject)+'</small> <strong>'+h(item.title)+'</strong> <span>'+status+'</span></button>';
    }).join("")+'</div><h2>Your examples</h2>'+(!data.notes.length?'<p>Save a question that caught you out in class.</p>':data.notes.map((n,i)=>'<details class="row"><summary>'+h(n.q)+'</summary><p>'+h(n.rule)+'</p><button class="quiet" data-pair="'+h(n.id)+'">Practice the related pair</button></details>').join(""))+'<button class="quiet" data-page="add">Add an example</button>'));
  } else if(page==="add") {
    show(pageMarkup('<h1>Keep the one you missed.</h1><p>Link a real homework or exam mistake to a distinction you want to practise.</p><form><label>Your question or mistaken step<textarea name="question" required maxlength="800"></textarea></label><label>What detail changes the method?<input name="rule" required maxlength="400"></label><label>Related practice<select name="topic">'+bank.map(i=>'<option value="'+h(i.id)+'">'+h(i.title)+'</option>').join("")+'</select></label><button class="primary">Save to workbook</button><p role="status"></p></form>'));
    root.querySelector("form").onsubmit=e=>{
      e.preventDefault();const form=e.currentTarget,fields=new FormData(form);
      const note={q:fields.get("question").trim(),rule:fields.get("rule").trim(),id:fields.get("topic")};
      if(!note.q||!note.rule){form.querySelector('[role=status]').textContent="Write a question and the detail that mattered.";return;}
      data.notes.unshift(note);save();location.hash="book";
    };
  } else if(page==="evidence") {
    show(pageMarkup('<h1>Behind the pairs.</h1><h2>Picking a method is a skill.</h2><p>A worksheet headed “product rule” has already made one decision for you. A mixed exam asks you to make it yourself. These pairs isolate a condition that changes the answer or method.</p><h2>Why return?</h2><p>Fresh practice starts with two cases. The next visit tests a third case before showing the explanation. Misses come back sooner. Repeated attempts on the same day cannot push a review further away.</p><h2>Reading</h2><ul><li><a href="https://tipsforteachers.co.uk/ssdd-problems/">Craig Barton’s Same Surface, Different Deep problems</a></li><li><a href="https://pubmed.ncbi.nlm.nih.gov/21707204/">Rawson &amp; Dunlosky on relearning across sessions</a></li><li><a href="https://pubmed.ncbi.nlm.nih.gov/27648988/">Metcalfe on learning from corrected errors</a></li></ul><p>The schedule is a prototype design choice. Student retention and exam outcomes have yet to be measured. Progress stays on this device.</p>'));
  } else {location.hash="today";}
}
function begin(item){
  const review=Boolean(historyFor(item.id));
  run={item, steps:review?["transfer"]:["a","b"],index:0,answers:[],choice:null};
  question();
}
function question(){
  const {item,steps,index,choice}=run, part=item[steps[index]];
  const revealed=choice!==null;
  const tag=steps.length===1?"Return test":"Case "+(index===0?"A":"B")+" / 2";
  show(pageMarkup('<p class="progress">'+h(item.subject)+' · '+tag+'</p><h1>'+h(part.q)+'</h1><div class="options">'+part.options.map((o,i)=>'<button class="choice" data-answer="'+i+'" '+(revealed?'disabled':'')+'>'+String.fromCharCode(65+i)+'. '+h(o)+'</button>').join("")+'</div>'+(revealed?'<div class="feedback" role="status"><h2>'+(choice===part.answer?'Correct.':'Take another look.')+'</h2><p><strong>'+h(part.options[part.answer])+'</strong></p><p>'+h(part.why)+'</p><button class="primary" data-continue>'+ (index+1<steps.length?'Try the other case':'See the deciding detail')+'</button></div>':'')));
}
function reflect(){
  show(pageMarkup('<p class="progress">Before the reveal</p><h1>What changed your mind?</h1><p>In one sentence, name the detail that decides which rule applies.</p><form><label>Your explanation<textarea name="reason" maxlength="400"></textarea></label><button class="primary">Reveal the distinction</button></form>'));
  root.querySelector("form").onsubmit = e => {
    e.preventDefault();
    run.reason = e.currentTarget.elements.reason.value.trim();
    finish();
  };
}
function finish(){
  const {item,answers,reason}=run;
  const correct=answers.every(Boolean);
  const prior=historyFor(item.id);
  if(!prior||prior.day!==today()){
    const interval=correct&&prior?Math.min(21,2*prior.interval):1;
    data.history[item.id]={day:today(),due:today()+interval,interval,tries:(prior?.tries||0)+1,missed:(prior?.missed||0)+(correct?0:1)};
    save();
  }
  if(reason){historyFor(item.id).reason=reason;save();} const remaining=historyFor(item.id).due-today();
  show(pageMarkup('<p class="progress">'+h(item.title)+'</p><h1>The deciding detail.</h1><div class="problem"><p>'+h(item.clue)+'</p></div>'+(reason?'<p><strong>Your explanation</strong> '+h(reason)+'</p>':'')+'<p>'+answers.filter(Boolean).length+' of '+answers.length+' correct on your first selection. Your next scheduled review is '+(remaining===1?'tomorrow':'in '+remaining+' days')+'.</p><button class="primary" data-page="book">Open workbook</button> <button class="quiet" data-page="add">Keep my own example</button>'));
  run=null;
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.page){if(location.hash==="#"+b.dataset.page)renderPage();else location.hash=b.dataset.page;return;}
  if(b.dataset.start){begin(daily());return;}
  if(b.dataset.pair){const item=bank.find(i=>i.id===b.dataset.pair);if(item)begin(item);return;}
  if(b.hasAttribute("data-answer")&&run&&run.choice===null){
    run.choice=Number(b.dataset.answer);run.answers.push(run.choice===run.item[run.steps[run.index]].answer);question();return;
  }
  if(b.hasAttribute("data-continue")&&run&&run.choice!==null){
    run.index++;run.choice=null;if(run.index===run.steps.length)reflect();else question();
  }
});
window.addEventListener("hashchange",renderPage);
renderPage();

