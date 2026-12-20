if(document.querySelector('article')){
const sections=[...document.querySelectorAll('article section')];
const links=[...document.querySelectorAll('.rail a[href^="#"]')];
function track(){
 const active=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.32).pop()||sections[0];
 for(const a of links)a.setAttribute('aria-current',a.hash==='#'+active.id);
 document.querySelector('.progress').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')';
}
addEventListener('scroll',track,{passive:true});addEventListener('resize',track);track();
const lab=document.querySelector('.lab');
if(lab){
 const cases=[...lab.querySelectorAll('.case')],choices=lab.querySelector('.buttons');
 const buttons=cases.map(item=>{
 const b=document.createElement('button');b.textContent=item.querySelector('b').textContent;choices.append(b);
 b.onclick=()=>cases.forEach((c,i)=>{c.hidden=c!==item;buttons[i].setAttribute('aria-pressed',c===item);c.querySelector('b').hidden=true});
 return b;
 });
 buttons[0].click();
}
}
const $=s=>document.querySelector(s),panel=$('aside'),list=$('#results'),rows=[...list.children],input=$('input'),sort=$('#sort'),filters=[...document.querySelectorAll('.filters button')];
let selected='all',az=false;
function apply(){
 const terms=input.value.toLowerCase().trim().split(/\s+/);
 let count=0;
 for(const row of rows){
  row.hidden=!(row.dataset.tags.split(' ').includes(selected)&&terms.every(q=>(row.textContent.toLowerCase()+' '+row.dataset.keywords).includes(q)));
  if(!row.hidden)count++;
 }
 filters.forEach(b=>b.setAttribute('aria-pressed',b.value===selected));
 $('#count').textContent=count+' project'+(count===1?'':'s');
 $('.empty').hidden=count!==0;
 sort.textContent=az?'Original order':'Sort A–Z ↓';
}
function reorder(){
 list.append(...(az?[...rows].sort((a,b)=>(a.dataset.name||a.lastChild.textContent).localeCompare(b.dataset.name||b.lastChild.textContent)):rows));apply()
}
function remember(){
 try{sessionStorage.setItem('journal.browse',JSON.stringify({selected,az,q:input.value,top:list.scrollTop}))}catch{}
}
function restore(){
 let state;
 try{state=JSON.parse(sessionStorage.getItem('journal.browse'));sessionStorage.removeItem('journal.browse')}catch{}
 if(state){selected=state.selected;input.value=state.q;az=state.az}
 reorder();
 list.scrollTop=state?.top||0;
 const current=$('.row[aria-current]');
 if(current&&!current.hidden&&list.clientHeight&&(current.offsetTop-list.offsetTop<list.scrollTop||current.offsetTop-list.offsetTop+current.offsetHeight>list.scrollTop+list.clientHeight))list.scrollTop=current.offsetTop-list.offsetTop-list.clientHeight/2;
}
for(const b of filters)b.onclick=()=>{selected=b.value;apply();list.scrollTop=0};
input.oninput=()=>{apply();list.scrollTop=0};
sort.onclick=()=>{az=!az;reorder();list.scrollTop=0};
$('.empty button').onclick=()=>{selected='all';input.value='';apply();input.focus()};
function closeList(){if(!panel)return;panel.classList.remove('open');if(location.hash==='#projects')history.replaceState(null,'',location.pathname+location.search);$('.menu').focus()}
if(panel)$('.menu').onclick=e=>{e.preventDefault();panel.classList.add('open');input.focus()};
if(panel)$('.close').onclick=e=>{e.preventDefault();closeList()};
document.addEventListener('click',e=>{
 if(e.target.closest('.row'))remember();
 if(panel&&panel.classList.contains('open')&&!panel.contains(e.target)&&!e.target.closest('.menu')){e.preventDefault();closeList()}
});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='Escape'){if(input.value){input.value='';apply()}else{input.blur();closeList()}return}
 if(e.key==='/'&&document.activeElement!==input){e.preventDefault();if(!panel)$('#projects').scrollIntoView();if(panel)panel.classList.add('open');input.focus();input.select();return}
 if(document.activeElement===input&&e.key==='Enter')$('.row:not([hidden])')?.click();
 if((document.activeElement===input||document.activeElement.matches('.row'))&&['ArrowUp','ArrowDown'].includes(e.key)){
  e.preventDefault();const visible=[...list.querySelectorAll('.row:not([hidden])')];
  (visible[visible.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)]||input).focus();
 }
});
document.querySelectorAll('.enhanced').forEach(el=>el.hidden=false);
restore();

const screenLink=$('.screen');
if(screenLink){
 const viewer=document.createElement('dialog');
 viewer.innerHTML='<button aria-label="Close image">×</button>';
 viewer.append(screenLink.querySelector('img').cloneNode());
 document.body.append(viewer);
 screenLink.onclick=e=>{e.preventDefault();viewer.showModal()};
 viewer.onclick=()=>viewer.close();
}
