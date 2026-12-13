/* Static, dependency-free Atlas. All exercise states are illustrative. */
(() => {
  'use strict';
  const {foundations, history, industry, world, patterns, labs} = window.ATLAS_DATA;
  const $ = id => document.getElementById(id);
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const month = iso => iso.length===4 ? iso : new Intl.DateTimeFormat('en', {year:'numeric', month:'short', timeZone:'UTC'}).format(new Date(iso+'-01T00:00:00Z'));
  const source = (href,label='Primary source') => {
    const a = el('a', label+' ↗', 'source');
    a.href = href;
    a.setAttribute('aria-label',label+': '+new URL(href).hostname);
    return a;
  };
  for (const [i, [date, title, description, href]] of foundations.entries()) {
    const row = el('li');
    row.append(el('span', String(i+1).padStart(2,'0')+' / '+month(date),'meta'), el('h3',title), el('p',description),source(href));
    $('foundation-list').append(row);
  }
  const timeline = $('timeline'), category = $('category'), search = $('search'), year = $('year');
  const labels = {engineering:'Engineering',industry:'Industry news',world:'World & culture'};
  const keys = Object.keys(labels);
  const trackButtons = [...document.querySelectorAll('[data-track].track-filter, .track-switches [data-track]')];
  const compiled = [
    ...history.map(([id,date,tag,title,fact,why,limit,href])=>({id,date,tag,title,fact,why,limit,href,track:'engineering'})),
    ...industry.map(([id,date,title,fact,why,limit,href])=>({id,date,title,fact,why,limit,href,track:'industry'})),
    ...world.map(([id,date,title,fact,href])=>({id,date,title,fact,href,track:'world'}))
  ].sort((a,b)=>a.date.localeCompare(b.date));
  const years = [...new Set(compiled.map(x=>x.date.slice(0,4)))];
  const panels = new Map();
  for (const y of years) {
    const option=el('option',y);option.value=y;year.append(option);
    const band=el('section',undefined,'year-group');
    const title=el('h3',y);title.id='year-'+y;band.setAttribute('aria-labelledby',title.id);
    const body=el('div'), legend=el('div',undefined,'lane-grid lane-legend'), caps={}, months=new Map();
    for (const k of keys) {
      const cap=el('span',labels[k],'lane-cap'); cap.dataset.track=k;
      legend.append(cap);caps[k]=cap;
    }
    body.append(legend);
    for(const date of [...new Set(compiled.filter(x=>x.date.startsWith(y)).map(x=>x.date))]){
      const wrap=el('div',undefined,'month-row'), when=el('time',date.length===4?'Year only':month(date),'month-date'), grid=el('div',undefined,'lane-grid'), lanes={};
      when.dateTime=date;wrap.append(when,grid);
      for(const k of keys){
        const lane=el('div',undefined,'lane');lane.dataset.track=k;
        lane.append(el('h4',labels[k]));grid.append(lane);lanes[k]=lane;
      }
      body.append(wrap);months.set(date,{wrap,grid,lanes});
    }
    band.append(title,body);timeline.append(band);panels.set(y,{band,legend,caps,months});
  }
  for (const tag of [...new Set(history.map(r=>r[2]))].sort()) {
    const option=el('option',tag);option.value=tag;category.append(option);
  }
  const exercises={react:0,'function-calling':0,'tau-bench':3,'reflexion':7,'long-running-harness':7,'structured-outputs':5,'hugging-face-incident':5,'agent-evals-2026':3,'infrastructure-noise':8,'a2a':7};
  const rows=compiled.map(({id,date,tag,title,fact,why,limit,href,track})=>{
    const y=date.slice(0,4), panel=panels.get(y), card=el('details',undefined,'event');
    card.id=id;card.dataset.track=track;
    const sum=el('summary'), time=el('time',month(date));
    time.dateTime=date;sum.append(time);
    if(tag)sum.append(el('span',tag,'topic'));
    sum.append(el('strong',title));
    const article=el('article');
    const blocks=track==='engineering'?[['What the source introduced',fact],['Engineering takeaway',why],['What it does not establish',limit]]:
      track==='industry'?[['What was reported',fact],['Why it mattered',why],['What the record does not establish',limit]]:
      [['World context',fact]];
    for(const [heading,body] of blocks)article.append(el('h4',heading),el('p',body));
    article.append(source(href));
    if(id==='hugging-face-incident'){
      const secondary=source('https://huggingface.co/blog/security-incident-july-2026','Hugging Face disclosure');
      secondary.classList.add('related');article.append(secondary);
    }
    if(Object.hasOwn(exercises,id)&&exercises[id]<labs.length){
      const ex=el('a','Practice with a worked example','related');
      ex.href='#lab-'+(exercises[id]+1);article.append(ex);
    }
    const permalink=el('a','Link to this milestone','related');permalink.href='#'+id;article.append(permalink);
    card.append(sum,article);panel.months.get(date).lanes[track].append(card);
    return {card,tag,y,date,track,haystack:[date,labels[track],tag,title,fact,why,limit].filter(Boolean).join(' ').toLocaleLowerCase('en')};
  });
  let track='';
  const filter=()=>{
    const words=search.value.trim().toLocaleLowerCase('en').split(/\s+/).filter(Boolean);
    const counts=new Map(years.map(y=>[y,{engineering:0,industry:0,world:0}]));
    const monthCounts=new Map(compiled.map(x=>[x.date,{engineering:0,industry:0,world:0}]));
    let visible=0;
    for(const entry of rows){
      const show=(!track||entry.track===track)&&(!year.value||entry.y===year.value)&&(!category.value||entry.tag===category.value)&&words.every(w=>entry.haystack.includes(w));
      entry.card.hidden=!show;
      if(show){visible++;counts.get(entry.y)[entry.track]++;monthCounts.get(entry.date)[entry.track]++;}
    }
    for(const [y,{band,legend,caps,months}] of panels){
      const lens=counts.get(y), active=keys.filter(k=>lens[k]>0);
      band.hidden=active.length===0; legend.style.setProperty('--cols',String(active.length||1));
      for(const k of keys)caps[k].hidden=lens[k]===0;
      for(const [date,{wrap,grid,lanes}] of months){
        const countsForMonth=monthCounts.get(date);
        wrap.hidden=!keys.some(k=>countsForMonth[k]>0);
        grid.style.setProperty('--cols',String(active.length||1));
        for(const k of keys){
          lanes[k].hidden=lens[k]===0;
          lanes[k].classList.toggle('empty-lane',countsForMonth[k]===0);
        }
      }
    }
    trackButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.track===track)));
    category.disabled=Boolean(track&&track!=='engineering');
    $('history-status').textContent=visible===0?'No milestones found. Clear filters or try another keyword.':visible+' of '+rows.length+' milestones';
  };
  const clear=()=>{track='';search.value=category.value=year.value='';filter()};
  trackButtons.forEach(button=>button.addEventListener('click',()=>{track=button.dataset.track;if(track!=='engineering')category.value='';filter()}));
  search.addEventListener('input',filter);year.addEventListener('change',filter);
  category.addEventListener('change',()=>{if(category.value)track='engineering';filter()});
  $('clear').addEventListener('click',()=>{clear();search.focus()});
  const resolveLink=()=>{
    const id=location.hash.slice(1);
    if (id.startsWith('lab-')) {
      const i=Number(id.slice(4))-1;
      if(Number.isInteger(i)&&i>=0&&i<labs.length){picker.value=String(i);selectScene();$('labs').scrollIntoView({block:'start'})}
      return;
    }
    const row=rows.find(x=>x.card.id===id);
    if(!row)return;
    if(row.card.hidden)clear();
    row.card.open=true;row.card.scrollIntoView({block:'start'});
  };
  window.addEventListener('hashchange',resolveLink);
  filter();requestAnimationFrame(resolveLink);
  const themes=['system','light','dark'];
  let selectedTheme=document.documentElement.dataset.theme||'system';
  const themeButton=$('theme');
  const setTheme=()=>{
    if(selectedTheme==='system')delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme=selectedTheme;
    try{localStorage.setItem('agentic-atlas-theme',selectedTheme)}catch{}
    themeButton.textContent='Theme: '+selectedTheme[0].toUpperCase()+selectedTheme.slice(1);
    themeButton.setAttribute('aria-label',themeButton.textContent+'. Switch theme');
  };
  themeButton.addEventListener('click',()=>{selectedTheme=themes[(themes.indexOf(selectedTheme)+1)%themes.length];setTheme()});
  setTheme();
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
    $('step-count').textContent=(step+1)+' / '+current().length;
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
  const selectScene=()=>{stop();scene=Number(picker.value);step=0;render()};
  picker.addEventListener('change',selectScene);
  const motion=()=>{if(reduced.matches)stop();play.hidden=reduced.matches;$('motion-note').hidden=!reduced.matches};
  reduced.addEventListener('change',motion);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{if(!entry.isIntersecting&&playing)stop()}).observe($('lab-stage'));
  render();motion();
})();
