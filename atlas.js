/* Static, dependency-free Atlas. All exercise states are illustrative. */
(() => {
  'use strict';
  const {foundations, history, patterns, labs} = window.ATLAS_DATA;
  const $ = id => document.getElementById(id);
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const month = iso => new Intl.DateTimeFormat('en', {year:'numeric', month:'short', timeZone:'UTC'}).format(new Date(iso+'-01T00:00:00Z'));
  const source = href => {
    const a = el('a', 'Primary source ↗', 'source');
    a.href = href;
    a.setAttribute('aria-label','Primary source: '+new URL(href).hostname);
    return a;
  };
  for (const [i, [date, title, description, href]] of foundations.entries()) {
    const row = el('li');
    row.append(el('span', String(i+1).padStart(2,'0')+' / '+month(date),'meta'), el('h3',title), el('p',description),source(href));
    $('foundation-list').append(row);
  }
  const timeline = $('timeline');
  const category = $('category'), search = $('search');
  for (const key of [...new Set(history.map(row=>row[2]))].sort()) {
    const option = el('option',key); option.value=key; category.append(option);
  }
  const rows = history.map(([id, date, tag, title, facts, practice, limits, href]) => {
    const card = el('details',undefined,'event');
    card.id = id;
    const sum = el('summary');
    const time = el('time',month(date)); time.dateTime=date;
    sum.append(time, el('span',tag,'topic'), el('strong',title));
    const article = el('article');
    for (const [heading, body] of [['What the source introduced',facts],['Engineering takeaway',practice],['What it does not establish',limits]]) {
      article.append(el('h3',heading),el('p',body));
    }
    const permalink = el('a','Link to this milestone');
    permalink.href='#'+id;
    permalink.style.marginInlineStart='.8rem';
    article.append(source(href),permalink);
    card.append(sum,article);
    timeline.append(card);
    return {card,tag,haystack:[date,tag,title,facts,practice,limits].join(' ').toLocaleLowerCase('en')};
  });
  const filter = () => {
    const tokens=search.value.trim().toLocaleLowerCase('en').split(/\s+/).filter(Boolean);
    let visible=0;
    for(const {card,tag,haystack} of rows){
      card.hidden=(!tokens.every(t=>haystack.includes(t)) || Boolean(category.value && category.value!==tag));
      if(!card.hidden)visible++;
    }
    $('history-status').textContent=visible===0?'No milestones found. Clear filters or try another keyword.':visible+' of '+rows.length+' milestones';
  };
  search.addEventListener('input',filter);
  category.addEventListener('change',filter);
  const clear=()=>{search.value=category.value='';filter()};
  $('clear').addEventListener('click',()=>{clear();search.focus()});
  const resolveLink=()=>{
    const id=location.hash.slice(1);
    const row=rows.find(x=>x.card.id===id);
    if(!row)return;
    if(row.card.hidden)clear();
    row.card.open=true;
    row.card.scrollIntoView({block:'start',behavior:'instant'});
  };
  window.addEventListener('hashchange',resolveLink);
  filter(); requestAnimationFrame(resolveLink);
  for (const [num,title,practice,test] of patterns) {
    const card=el('article',undefined,'pattern');
    const check=el('p'), heading=el('b','Test: ');
    check.append(heading,document.createTextNode(test));
    card.append(el('span',num,'overline'),el('h3',title),el('p',practice),check);
    $('patterns').append(card);
  }
  let scene=0, step=0, timer, playing=false;
  const picker=$('lab-picker'), play=$('play');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  for(const [i,[name]] of labs.entries()){const option=el('option',name);option.value=String(i);picker.append(option)}
  const current=()=>labs[scene][1];
  const updateLabel=()=>{play.textContent=playing?'Pause':step===current().length-1?'Replay':'Play'};
  const stop=()=>{clearTimeout(timer);timer=undefined;playing=false;updateLabel()};
  const render=()=>{
    const [heading,state,note]=current()[step];
    $('phase').textContent='Step '+(step+1)+' of '+current().length;
    $('lab-heading').textContent=heading;
    $('lab-state').textContent=state;
    $('lab-note').textContent=note;
    $('progress').max=current().length;
    $('progress').value=step+1;
    $('previous').disabled=step===0;
    $('next').disabled=step===current().length-1;
    updateLabel();
  };
  const schedule=()=>{
    timer=setTimeout(()=>{
      if(!playing||document.hidden){stop();return}
      step++;render();
      if(step===current().length-1)stop();else schedule();
    },3500);
  };
  play.addEventListener('click',()=>{
    if(playing){stop();return}
    if(reduced.matches)return;
    if(step===current().length-1)step=0;
    playing=true;render();schedule();
  });
  $('previous').addEventListener('click',()=>{stop();if(step>0)step--;render()});
  $('next').addEventListener('click',()=>{stop();if(step<current().length-1)step++;render()});
  $('reset').addEventListener('click',()=>{stop();step=0;render()});
  picker.addEventListener('change',()=>{stop();scene=Number(picker.value);step=0;render()});
  const motion=()=>{if(reduced.matches)stop();play.hidden=reduced.matches;$('motion-note').hidden=!reduced.matches};
  reduced.addEventListener('change',motion);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{if(!entry.isIntersecting&&playing)stop()}).observe($('lab-stage'));
  render();motion();
})();
