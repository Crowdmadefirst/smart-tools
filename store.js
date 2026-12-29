'use strict';
const $=s=>document.querySelector(s), root=document.documentElement;
const apps=[
 ['Premium Tweaks','Gaming',24,'Apply a gaming preset or tune CPU response, core parking, storage power and pointer settings separately. Preview changes and undo them later.','M13 2 4 14h7l-1 8 10-13h-8z'],
 ['Foundation Bundle','Four apps',19,'Get SecureStart with file scanning, Tune-Up, Home Lab Pack and Incident Notes together with a shared report library.','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
 ['SecureStart','Security',7,'Get real-time folder alerts with SecureStart rules and an optional Windows antivirus check. Compare SHA-256 fingerprints and review PC protection.','M12 2 3 6v5q0 7 9 11 9-4 9-11V6Z M8 12l3 3 5-6'],
 ['Tune-Up','Performance',9,'Record CPU and memory load, compare workloads, review startup entries and estimate storage needs before installing a game.','M2 13h5l3-9 4 16 3-9h5'],
 ['Home Lab Pack','Practice',6,'Filter six fictional event timelines, test your conclusions and save your progress. Plan an isolated practice environment.','M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10'],
 ['Incident Notes','Response',5,'Build a UTC timeline and filter your handoff by next actions, escalations or evidence. Export a readable text copy.','M5 2h10l4 4v16H5z M9 9h6M9 13h6M9 17h4'],
 ['Day Planner','Productivity',0,'Turn a task list into time blocks with breaks. See what fits today and carry unfinished work forward.','M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15l3 3 5-5'],
 ['Scam Checker','Safety',0,'Review redacted messages for pressure tactics and risky payment requests offline. Verify suspicious requests independently.','M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6M10 6v5M10 14v.1']
];
const installers={'Day Planner':'Planner-Setup.exe','Scam Checker':'ScamCheck-Setup.exe'};
function downloadLinks(i){
 const [name,,cost]=apps[i],file=installers[name];
 if(cost||!file)return '<div class="downloads"><a class="btn bright" href="https://discord.gg/gAtYxdbgVq" aria-label="Purchase '+name+' on Discord"><svg><use href="#discord"/></svg>Purchase on Discord</a><span>Private installer and code after payment</span></div>';
 return '<div class="downloads"><a class="btn bright" href="'+file+'" download="'+file+'" aria-label="Download '+name+' setup.exe"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>Download setup</a><span>No activation needed</span></div>';
}
const motion=$('#motion'),media=matchMedia('(prefers-reduced-motion: reduce)');
let full=false,paused=false;
try{const pref=localStorage.getItem('smart-motion-v3');paused=pref==='off';full=pref==='full'}catch{}
function animate(){
 root.classList.toggle('still',paused);root.classList.toggle('gentle',media.matches&&!full);
 motion.setAttribute('aria-pressed',String(!paused));motion.title=paused?'Play full animations':'Pause animations';
}
animate();
motion.onclick=()=>{paused=!paused;full=!paused;animate();try{localStorage.setItem('smart-motion-v3',paused?'off':'full')}catch{}};
media.onchange=()=>{full=false;animate()};
function resumeScene(){
 root.classList.toggle('pause',document.hidden);
 if(!document.hidden)document.querySelectorAll('.idle').forEach(el=>{
  const r=el.getBoundingClientRect();
  if(r.top<innerHeight&&r.bottom>0)el.classList.remove('idle');
 });
}
document.addEventListener('visibilitychange',resumeScene);
window.addEventListener('pageshow',resumeScene);
const currency=$('.currency'), rates={USD:1,EUR:.93,GBP:.8,CAD:1.36,AUD:1.52};
const region=navigator.language.split('-').pop().toUpperCase();
currency.value=({GB:'GBP',CA:'CAD',AU:'AUD'})[region]||('DE FR IE IT AT BE PT ES NL FI GR SI SK HR CY EE LV LT LU MT'.split(' ').includes(region)?'EUR':'USD');
function price(amount){
 if(!amount)return 'Free';
 let unit=currency.value;
 return (unit==='USD'?'':'≈ ')+new Intl.NumberFormat('en-US',{style:'currency',currency:unit,maximumFractionDigits:0}).format(Math.round(amount*rates[unit]));
}
const filters=[...document.querySelectorAll('.filters button')],catalog=$('#catalog'),stage=$('.stage'),shot=$('.shot img'),copy=$('.copy');
let filter=0,index=0;
function preview(i,scroll){
 index=(i+apps.length)%apps.length;
 const [name,category,cost,desc]=apps[index];
 copy.innerHTML='<div class="eyebrow">'+category+' &nbsp; / &nbsp; '+price(cost)+'</div><h3>'+name+'</h3><p>'+desc+'</p>'+downloadLinks(index);
 shot.src=''+index+'.jpg';shot.alt=name+' app screenshot';
 if(!paused&&(!media.matches||full)){[copy,shot].forEach((el,k)=>{el.getAnimations().forEach(a=>a.cancel());el.animate([{opacity:.25,transform:'translateX('+(k?24:-14)+'px)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'})})}
 if(scroll){$('#approach').scrollIntoView();$('.shot').focus({preventScroll:true})}
}
const cardWatch='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const entry of entries)entry.target.classList.toggle('idle',!entry.isIntersecting)
}):null;
function render(){
 cardWatch?.disconnect();
 $('.fine').textContent=(currency.value==='USD'?'One-time prices in USD.':'Estimates in '+currency.value+' using fixed sample rates. Final prices in USD.');
 filters.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===filter)));
 catalog.replaceChildren();
 apps.forEach(([name,category,cost,desc,path],i)=>{
  if(filter===1&&!cost||filter===2&&cost)return;
  const card=document.createElement('article');card.style.setProperty('--delay',(-i*1.63)+'s');
  card.innerHTML='<div class="row"><span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg></span><span class="eyebrow">'+category+'</span></div><h3>'+name+'</h3><p>'+desc+'</p><div class="buy"><strong>'+price(cost)+'</strong><button aria-label="Preview '+name+'">Preview <svg><use href="#arrow"/></svg></button></div>'+downloadLinks(i);
  card.querySelector('button').onclick=()=>preview(i,true);
  catalog.append(card);
  if('IntersectionObserver' in window)cardWatch.observe(card);
  if(!paused&&(!media.matches||full))card.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:520,delay:(catalog.children.length-1)*50,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'});
 });
}
filters.forEach((b,i)=>b.onclick=()=>{filter=i;render()});
currency.onchange=()=>{render();preview(index,false)};
render();preview(0,false);
$('.prev').onclick=()=>preview(index-1,false);$('.next').onclick=()=>preview(index+1,false);
const modal=$('dialog');
$('.shot').onclick=()=>{$('#caption').textContent=apps[index][0];$('dialog img').src=shot.src;$('dialog img').alt=shot.alt;modal.showModal()};
$('dialog button').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
const art=$('.art'),hero=$('.hero');
if(matchMedia('(pointer:fine)').matches&&navigator.hardwareConcurrency>4){
 hero.onpointermove=e=>{if(paused||(media.matches&&!full))return;let r=hero.getBoundingClientRect();art.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*36+'px');art.style.setProperty('--y',((e.clientY-r.top)/r.height-.5)*28+'px')};
 hero.onpointerleave=()=>{art.style.removeProperty('--x');art.style.removeProperty('--y')};
}
if('IntersectionObserver' in window){
 const watch=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(target===art||target.matches('.join'))target.classList.toggle('idle',!isIntersecting);
  else if(isIntersecting){target.classList.add('reveal');watch.unobserve(target)}
 }));
 document.querySelectorAll('.art,.block,.join').forEach(el=>watch.observe(el));
}
