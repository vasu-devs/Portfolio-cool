// Built in 2026: the map is the site, and zoom is how you move through it. Far out, each project is a
// star in its constellation. Closer, names appear; closer still, every star opens into a tile of its own
// colour; and the project page is the deepest level of that same zoom. Back, Esc, or scrolling up past the
// top of a page comes back out the same way. The list is a separate sheet, opened on purpose.
if(window.parent!==window)document.documentElement.classList.add('embedded');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const data=JSON.parse($('#data').textContent),inline=!!data[0].inline;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const number=n=>String(n+1).padStart(3,'0');
const stage=$('.stage'),space=$('.space'),svg=$('.world'),cam=$('.camera'),tilesEl=$('.tiles'),intro=$('.intro'),peek=$('.peek'),dock=$('.dock');
const layer=$('.project'),inner=$('.project-inner'),ghost=$('.ghost'),carried=$('.carried'),scroller=$('.project-scroll'),listing=$('.listing'),input=$('#query');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover)').matches;
const slugs=new Map(data.map((p,i)=>[p.slug,i])),title=document.title;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const outCubic=t=>1-Math.pow(1-t,3),inOut=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const groups=['Work','Tools','Simulation','Learning','AI','Creative','Voice'].map(name=>({name,items:data.map((p,i)=>p.field===name?i:-1).filter(i=>i>=0)}));
const home=data.map(p=>groups.findIndex(g=>g.name===p.field));
// The connections recorded between projects: these are the lines of each constellation.
const pairs=data.flatMap((p,a)=>p.connections.map(c=>({...c,a,b:slugs.get(c.project)}))).filter(c=>c.b!==undefined&&c.a<c.b);
const linksFor=i=>data[i].connections.map(c=>slugs.get(c.project)).filter(j=>j!==undefined);
const kind={direct:'Project link',tech:'Shared technology',topic:'Shared topic'};
const leads=new Set($$('.feature').map(el=>+el.dataset.story));

// ---------- Layout: each constellation settles around its own connections ----------
const D=50; // the closest two stars may sit, in map units
// From the nearest point of the line a-b to the point p: the offset and its length.
const gap=(p,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,t=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1));return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t)||.01};
const off=(p,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,t=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1)),x=p.x-a.x-dx*t,y=p.y-a.y-dy*t;return [x,y,Math.hypot(x,y)||.01]};
function settle(g){
 const ids=g.items,n=ids.length,at=new Map(ids.map((id,k)=>[id,k]));
 const springs=pairs.filter(c=>at.has(c.a)&&at.has(c.b)).map(c=>[at.get(c.a),at.get(c.b)]);
 const deg=Array(n).fill(0);for(const [a,b] of springs){deg[a]++;deg[b]++}
 // Most connected in the middle, then out along a spiral; the forces below do the rest.
 const order=[...Array(n).keys()].sort((a,b)=>deg[b]-deg[a]||a-b),P=[];
 order.forEach((k,r)=>{const t=r*2.39996+g.name.length,rad=D*.8*Math.sqrt(r+.25);P[k]={x:Math.cos(t)*rad,y:Math.sin(t)*rad}});
 for(let it=0;it<320;it++){
  const heat=.25+.75*(1-it/320),F=P.map(p=>({x:-p.x*.02,y:-p.y*.02}));
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
   const dx=P[b].x-P[a].x,dy=P[b].y-P[a].y,d=Math.hypot(dx,dy)||.01,reach=D*1.75;
   if(d>=reach)continue;
   const f=(reach-d)/d*.06;F[a].x-=dx*f;F[a].y-=dy*f;F[b].x+=dx*f;F[b].y+=dy*f;
  }
  for(const [a,b] of springs){
   const dx=P[b].x-P[a].x,dy=P[b].y-P[a].y,d=Math.hypot(dx,dy)||.01,f=(d-D*1.3)/d*.12;
   F[a].x+=dx*f;F[a].y+=dy*f;F[b].x-=dx*f;F[b].y-=dy*f;
  }
  // A star keeps clear of lines it is not part of, or it would read as connected.
  for(const [a,b] of springs)for(let c=0;c<n;c++){
   if(c===a||c===b)continue;
   const [qx,qy,d]=off(P[c],P[a],P[b]);if(d>=D*.9)continue;
   const f=(D*.9-d)/d*.1;F[c].x+=qx*f;F[c].y+=qy*f;F[a].x-=qx*f/2;F[a].y-=qy*f/2;F[b].x-=qx*f/2;F[b].y-=qy*f/2;
  }
  P.forEach((p,k)=>{p.x+=F[k].x*heat;p.y+=F[k].y*heat});
 }
 // Untangle: swap two stars' places whenever that leaves fewer crossed or crowded lines.
 const turn=(p,q,r)=>(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x);
 const cost=()=>{
  let c=0;
  springs.forEach(([a,b],k)=>{
   c+=Math.hypot(P[a].x-P[b].x,P[a].y-P[b].y)/D*.4;
   for(let m=k+1;m<springs.length;m++){const [e,f]=springs[m];if(e===a||e===b||f===a||f===b)continue;
    if(turn(P[a],P[b],P[e])*turn(P[a],P[b],P[f])<0&&turn(P[e],P[f],P[a])*turn(P[e],P[f],P[b])<0)c+=10}
   for(let s=0;s<n;s++)if(s!==a&&s!==b&&gap(P[s],P[a],P[b])<D*.5)c+=6;
  });
  return c;
 };
 // Two stars with no lines are interchangeable, so swapping them changes nothing; a round with no swap ends it.
 for(let round=0,best=cost(),swapped=true;round<3&&swapped;round++){
  swapped=false;
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
   if(!deg[a]&&!deg[b])continue;
   [P[a],P[b]]=[P[b],P[a]];const now=cost();
   if(now<best-1e-9){best=now;swapped=true}else [P[a],P[b]]=[P[b],P[a]];
  }
 }
 for(let it=0;it<120;it++){
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
   const dx=P[b].x-P[a].x,dy=P[b].y-P[a].y,d=Math.hypot(dx,dy)||.01;
   if(d<D){const m=(D-d)/d/2;P[a].x-=dx*m;P[a].y-=dy*m;P[b].x+=dx*m;P[b].y+=dy*m}
  }
  for(const [a,b] of springs)for(let c=0;c<n;c++){
   if(c===a||c===b)continue;
   const [qx,qy,d]=off(P[c],P[a],P[b]);
   if(d<D*.56){const m=(D*.56-d)/d;P[c].x+=qx*m;P[c].y+=qy*m}
  }
 }
 const cx=P.reduce((s,p)=>s+p.x,0)/n,cy=P.reduce((s,p)=>s+p.y,0)/n;
 for(const p of P){p.x-=cx;p.y-=cy}
 g.local=P;g.r=Math.max(...P.map(p=>Math.hypot(p.x,p.y)))+D*.95;
}
groups.forEach(settle);
// Where the constellations sit: rough seats for a wide window and an upright one, then packed together.
const seats={
 wide:{Work:[-1.6,-.6],Tools:[-.1,-.75],Simulation:[1.35,-.95],Learning:[-1.6,.85],AI:[-.15,.85],Creative:[1.45,.6],Voice:[.65,-.05],pull:[.0025,.0058]},
 tall:{Work:[-.6,-2.2],Learning:[.75,-2.3],Tools:[-.55,-.7],AI:[.85,-.6],Creative:[.1,1],Simulation:[-.75,2.5],Voice:[.85,2.45],pull:[.008,.0032]}
};
function pack(seat){
 const C=groups.map(g=>({x:seat[g.name][0]*260,y:seat[g.name][1]*260,r:g.r}));
 for(let it=0;it<900;it++){
  for(const c of C){c.x-=c.x*seat.pull[0];c.y-=c.y*seat.pull[1]}
  for(let a=0;a<C.length;a++)for(let b=a+1;b<C.length;b++){
   const dx=C[b].x-C[a].x,dy=C[b].y-C[a].y,d=Math.hypot(dx,dy)||.01,gap=C[a].r+C[b].r;
   if(d<gap){const m=(gap-d)/d/2;C[a].x-=dx*m;C[a].y-=dy*m;C[b].x+=dx*m;C[b].y+=dy*m}
  }
 }
 return C;
}
let spots=[],W=0,H=0,upright=null,nodes=[],links=[],tags=[],widths=[],tagWidths=[];
const shapes={};
function shape(tall){
 const key=tall?'tall':'wide';if(shapes[key])return shapes[key];
 const C=pack(seats[key]),at=[];
 groups.forEach((g,k)=>g.items.forEach((id,j)=>at[id]={u:C[k].x+g.local[j].x,v:C[k].y+g.local[j].y}));
 const left=Math.min(...at.map(p=>p.u))-30,top=Math.min(...at.map(p=>p.v))-30;
 for(const p of at){p.u-=left;p.v-=top}
 return shapes[key]={at,W:Math.max(...at.map(p=>p.u))+30,H:Math.max(...at.map(p=>p.v))+30};
}
function build(tall){
 upright=tall;
 ({at:spots,W,H}=shape(tall));
 groups.forEach(g=>{
  const us=g.items.map(i=>spots[i].u),vs=g.items.map(i=>spots[i].v);
  g.x0=Math.min(...us);g.x1=Math.max(...us);g.y0=Math.min(...vs);g.y1=Math.max(...vs);g.cx=(g.x0+g.x1)/2;g.cy=(g.y0+g.y1)/2;
 });
 // A link between constellations crosses the map, so it takes whichever gentle curve stays clearest of every other star.
 const clear=(a,b,bend)=>{const p=spots[a],q=spots[b],cx=(p.u+q.u)/2+(q.v-p.v)*bend,cy=(p.v+q.v)/2-(q.u-p.u)*bend;let star=Infinity,title=Infinity;
  for(let k=1;k<48;k++){const t=k/48,x=(1-t)*(1-t)*p.u+2*t*(1-t)*cx+t*t*q.u,y=(1-t)*(1-t)*p.v+2*t*(1-t)*cy+t*t*q.v;
   for(let j=0;j<spots.length;j++)if(j!==a&&j!==b)star=Math.min(star,Math.hypot(spots[j].u-x,spots[j].v-y));
   // ...and of the constellation titles, which sit above each group
   for(const g of groups)for(let m=-5;m<=5;m++)title=Math.min(title,Math.hypot(g.cx+m*11-x,g.y0-25-y))}
  return [star,title]};
 // Clear of stars first, then of titles, then as gentle as it can be.
 const arc=(a,b)=>{let best=.1,score=-Infinity;for(let k=-20;k<=20;k++){const bend=k*.02,[star,title]=clear(a,b,bend),c=Math.min(star,18)*2+Math.min(title,18)*1.6-Math.abs(Math.abs(bend)-.1)*30;if(c>score){score=c;best=bend}}return best};
 cam.innerHTML=
  '<g class="links">'+pairs.map(c=>{
   const p=spots[c.a],q=spots[c.b],far=home[c.a]!==home[c.b],bend=c.bend=far?arc(c.a,c.b):0;
   return '<path class="link'+(far?' cross':'')+'" d="M'+p.u.toFixed(1)+' '+p.v.toFixed(1)+'Q'+((p.u+q.u)/2+(q.v-p.v)*bend).toFixed(1)+' '+((p.v+q.v)/2-(q.u-p.u)*bend).toFixed(1)+' '+q.u.toFixed(1)+' '+q.v.toFixed(1)+'"/>';
  }).join('')+'</g>'+
  '<g class="tags">'+groups.map((g,i)=>'<g class="zone" data-z="'+i+'" transform="translate('+g.cx.toFixed(1)+' '+g.y0.toFixed(1)+')" role="button" tabindex="-1" aria-label="'+g.name+', '+g.items.length+' projects"><g class="tag"><text text-anchor="middle">'+g.name.toUpperCase()+' · '+g.items.length+'</text></g></g>').join('')+'</g>'+
  '<g class="nodes">'+data.map((p,i)=>'<g class="node'+(leads.has(i)?' lead':'')+'" data-i="'+i+'" style="--c:'+p.color+'" transform="translate('+spots[i].u.toFixed(1)+' '+spots[i].v.toFixed(1)+')" role="button" tabindex="'+(i===roved?0:-1)+'" aria-label="'+esc(p.name+', '+p.field)+'"><g class="mark"><circle class="ring" r="1.9"/><circle class="dot" r="1"/></g><g class="label"><text class="name" dy=".34em">'+esc(p.name)+'</text></g></g>').join('')+'</g>';
 nodes=$$('.node');links=$$('.link');tags=$$('.zone');shown=[];sided=[];tagUnder.length=0;measureNames();mark();
}
function measureNames(){
 widths=nodes.map((n,i)=>n.querySelector('.name').getComputedTextLength()||data[i].name.length*7.4);
 tagWidths=tags.map((t,i)=>t.querySelector('text').getComputedTextLength()||groups[i].name.length*10+40);
}

// ---------- Camera ----------
const view={x:0,y:0,s:0};
let fit={x:0,y:0,s:1},box={cx:0,cy:0},pending=0,roved=0,opened=-1,hovered=-1,at=-1,phone=false,beside=false,navBox=null;
const tagUnder=[];
let homeH=0,TW=250,TH=140,sTile=5,sMax=6,tileT=0,tileK=0,showAt=[],side=[],shown=[],sided=[];
const R0=()=>phone?3.6:5.2;
const memo=f=>{let k=NaN,v=0;return s=>{const key=s/fit.s+(phone?.5:0);if(key!==k){k=key;v=f(s)}return v}};
const radAt=memo(s=>R0()*Math.pow(s/fit.s,.55)),labelAt=memo(s=>Math.pow(s/fit.s,.2));
const big=i=>leads.has(i)?1.55:1;
const RING=1.9; // the ring's radius, in star radii (the circle's r in the markup)
const toScreen=(u,v)=>[box.cx+(u-view.x)*view.s,box.cy+(v-view.y)*view.s];
// The view that puts a star in the middle of the window, close enough to be a tile.
const centred=i=>({x:spots[i].u-(stage.clientWidth/2-box.cx)/sTile,y:spots[i].v-((stage.clientHeight+56)/2-box.cy)/sTile,s:sTile});
function measure(){
 const w=stage.clientWidth,h=stage.clientHeight;
 const atFit=!view.s||(Math.abs(view.s-fit.s)<1e-6&&view.x===fit.x&&view.y===fit.y);
 phone=w<700;beside=w>=1000&&w>h*.95;
 stage.classList.toggle('beside',beside);
 TW=phone?196:250;TH=phone?120:140;
 tilesEl.style.setProperty('--tw',TW+'px');tilesEl.style.setProperty('--th',TH+'px');layer.style.setProperty('--tw',TW+'px');layer.style.setProperty('--th',TH+'px');
 // Layout boxes, not getBoundingClientRect: the intro's own movement must not move the map.
 const pad=phone?14:40,l=pad,t=(beside?86:intro.offsetTop+intro.offsetHeight)+(phone?26:32),r=beside?w-intro.offsetWidth-pad*2.2:w-pad,b=h-(phone?86:92);
 // Whichever arrangement of the constellations shows them larger in this window.
 const size=k=>Math.min((r-l)/shape(k).W,(b-t)/shape(k).H),tall=!beside&&size(true)>size(false);
 if(tall!==upright)build(tall);
 const s=size(tall),old=fit.s;
 box={cx:(l+r)/2,cy:(t+b)/2};fit={x:W/2,y:H/2,s};
 // Beside the map, the opening words sit level with its middle; a project's introduction opens from the same line.
 homeH=$('.intro-home').offsetHeight||homeH;
 stage.style.setProperty('--top',Math.round(Math.max(96,Math.min(box.cy-homeH/2,h-40-Math.min(520,h*.6))))+'px');showDock();
 // Tiles are full size at the first zoom where no two of them touch.
 sTile=0;
 for(let a=0;a<spots.length;a++)for(let c=a+1;c<spots.length;c++)
  sTile=Math.max(sTile,Math.min((TW+12)/Math.abs(spots[a].u-spots[c].u),(TH+12)/Math.abs(spots[a].v-spots[c].v)));
 sTile=Math.max(sTile,s*2.4);sMax=sTile*1.1;
 seenW=w;seenH=h;
 {const q=$('.nav').getBoundingClientRect(),sb=stage.getBoundingClientRect();navBox=q.width?[q.left-sb.left-8,q.top-sb.top-8,q.right-sb.left+8,q.bottom-sb.top+8]:null}
 if(named)plan();else{showAt=Array(spots.length).fill(Infinity);side=Array(spots.length).fill('')}
 if(atFit)Object.assign(view,fit);else view.s=clamp(view.s*s/old,fit.s,sMax);
 if(opened>=0&&!anim)Object.assign(view,centred(opened));
 for(const el of tileEls)el?.remove();tileEls.length=0;live.clear();warm();
 schedule();if(dive>0)setDive(dive);
}
// The room a star, a zone title and a name take at zoom z, in map units times z.
const hit=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
// A star's box, with room at its sides: a name that ends right beside another star reads as that star's name.
const star=(j,z)=>{const r=radAt(z)*big(j)+2,x=spots[j].u*z,y=spots[j].v*z;return [x-r-9,y-r,x+r+9,y+r]};
const tag=(g,z)=>{const x=groups[g].cx*z,y=groups[g].y0*z-radAt(z)-23,half=tagWidths[g]/2+8;return [x-half,y-14,x+half,y+14]};
// ringed: the star under the pointer wears a ring and swells, so its name starts outside both.
const label=(i,z,place,ringed=false)=>{
 const ls=labelAt(z),r=radAt(z)*big(i)*(ringed?RING*1.6:1),wd=widths[i]*ls,hh=9*ls,x=spots[i].u*z,y=spots[i].v*z,gap=7*ls;
 return place==='flip'?[x-r-gap-wd-2,y-hh,x-r-gap+2,y+hh]:place==='up'?[x-wd/2-2,y-r-gap-hh*2,x+wd/2+2,y-r-gap]:place==='down'?[x-wd/2-2,y+r+gap,x+wd/2+2,y+r+gap+hh*2]:[x+r+gap-2,y-hh,x+r+gap+wd+2,y+hh];
};
// Does a drawn line pass through this box? A name must not sit on a line, its own included.
const inZone=pairs.filter(c=>home[c.a]===home[c.b]);
function cuts(b,z){
 for(const c of inZone){
  const p=spots[c.a],q=spots[c.b],x0=p.u*z,y0=p.v*z,dx=q.u*z-x0,dy=q.v*z-y0;let t0=0,t1=1,ok=true;
  for(const [d,lo,hi] of [[dx,b[0]-x0,b[2]-x0],[dy,b[1]-y0,b[3]-y0]]){
   if(Math.abs(d)<1e-9){if(lo>0||hi<0){ok=false;break}continue}
   const a=lo/d,e=hi/d;t0=Math.max(t0,Math.min(a,e));t1=Math.min(t1,Math.max(a,e));
   if(t0>t1){ok=false;break}
  }
  if(ok)return true;
 }
 return false;
}
// Which names fit at which zoom: a name appears once it clears every star, zone title and earlier name,
// and stays from there on. The featured six come first.
function plan(){
 const n=spots.length,steps=[],top=sTile*.62;
 for(let k=0;k<=24;k++)steps.push(fit.s*Math.pow(top/fit.s,k/24));
 const deg=i=>data[i].connections.length,order=[...Array(n).keys()].sort((a,b)=>leads.has(b)-leads.has(a)||deg(b)-deg(a)||a-b);
 showAt=Array(n).fill(Infinity);side=Array(n).fill('');
 // On the whole map a name must also stay inside the window and clear of the nav, the intro and the dock.
 const ox=box.cx-fit.x*fit.s,oy=box.cy-fit.y*fit.s,sb=stage.getBoundingClientRect();
 const blocks=[beside?[intro.offsetLeft,0,stage.clientWidth,stage.clientHeight]:[intro.offsetLeft,intro.offsetTop,intro.offsetLeft+intro.offsetWidth,intro.offsetTop+intro.offsetHeight],
  ...[$('.nav'),dock].filter(e=>!e.hidden).map(e=>{const q=e.getBoundingClientRect();return [q.left-sb.left-6,q.top-sb.top-6,q.right-sb.left+6,q.bottom-sb.top+6]})];
 const placed=[];
 for(const i of order){
  let best=Infinity,where='';
  for(const place of ['','flip','down','up']){
   let from=Infinity;
   for(let k=steps.length-1;k>=0;k--){
    const z=steps[k],b=label(i,z,place);let clash=false;
    if(!k){const c=[b[0]+ox,b[1]+oy,b[2]+ox,b[3]+oy];clash=c[0]<8||c[2]>stage.clientWidth-8||blocks.some(q=>hit(c,q))}
    for(let j=0;j<n&&!clash;j++)clash=j!==i&&hit(b,star(j,z));
    for(let g=0;g<groups.length&&!clash;g++)clash=hit(b,tag(g,z));
    clash=clash||cuts(b,z);
    for(const j of placed){if(clash)break;clash=showAt[j]<=z&&hit(b,label(j,z,side[j]))}
    if(clash)break;from=z;
   }
   if(from<best){best=from;where=place}
  }
  // The whole map carries no names, only the seven titles: names come with the first step closer, or by pointing.
  showAt[i]=Math.max(best,fit.s*(leads.has(i)?1.12:1.3));side[i]=where;placed.push(i);
 }
}
// Names called up by pointing (the star and the ones it connects to) take whichever side is clearest right now.
let pointed=new Map();
// Does one of the pointed star's links to another constellation run through this box?
function crosses(b,z){
 for(const c of pairs){
  if(!c.bend||(c.a!==hovered&&c.b!==hovered))continue;
  const p=spots[c.a],q=spots[c.b],cx=(p.u+q.u)/2+(q.v-p.v)*c.bend,cy=(p.v+q.v)/2-(q.u-p.u)*c.bend;
  for(let k=1;k<48;k++){const t=k/48,x=((1-t)*(1-t)*p.u+2*t*(1-t)*cx+t*t*q.u)*z,y=((1-t)*(1-t)*p.v+2*t*(1-t)*cy+t*t*q.v)*z;
   if(x>b[0]-3&&x<b[2]+3&&y>b[1]-3&&y<b[3]+3)return true}
 }
 return false;
}
function place(){
 pointed=new Map();stopSide=null;if(hovered<0)return;
 const z=view.s,n=spots.length,ox=box.cx-view.x*z,oy=box.cy-view.y*z,w=stage.clientWidth,taken=[];
 for(let i=0;i<n;i++)if(z>=showAt[i])taken.push(label(i,z,side[i]));
 for(const i of [hovered,...linksFor(hovered)]){
  if(z>=showAt[i])continue;
  let best='',cost=Infinity;
  for(const where of ['','flip','down','up']){
   const b=label(i,z,where,i===hovered||i===at);let c=(b[0]+ox<8||b[2]+ox>w-8||b[1]+oy<70)?50:0;
   for(let j=0;j<n;j++)if(j!==i&&hit(b,star(j,z)))c+=2;
   for(const q of taken)if(hit(b,q))c+=5;
   if(cuts(b,z)||crosses(b,z))c+=3; // on a lit line reads worse than over a dimmed star
   if(c<cost){cost=c;best=where}
  }
  pointed.set(i,best);taken.push(label(i,z,best,i===hovered||i===at));
 }
}
// The tour's stop is named wherever it is in view, on whichever side is clear. It keeps its side while that side stays
// clear, so the name does not hop about as the map is zoomed.
let stopSide=null;
function placeStop(){
 const z=view.s;
 if(at<0||z>=showAt[at]||(hovered>=0&&(hovered===at||linksFor(hovered).includes(at)))){stopSide=null;return}
 const n=spots.length,taken=[];
 for(let i=0;i<n;i++)if(i!==at&&(z>=showAt[i]||pointed.has(i)))taken.push(label(i,z,pointed.get(i)??side[i],i===hovered));
 const costOf=where=>{
  const b=label(at,z,where,true);let c=0;
  for(let j=0;j<n;j++)if(j!==at&&hit(b,star(j,z)))c+=2;
  for(const q of taken)if(hit(b,q))c+=5;
  for(let g=0;g<groups.length;g++)if(hit(b,tag(g,z)))c+=5;
  if(cuts(b,z))c+=3;
  return c;
 };
 if(stopSide!==null&&!costOf(stopSide))return;
 let cost=Infinity;
 for(const where of [side[at],'','flip','down','up']){const c=costOf(where);if(c<cost){cost=c;stopSide=where}}
}
function schedule(){if(!pending)pending=requestAnimationFrame(paint)}
const tileEls=[],live=new Set();
let nameFont=false,named=false,seenW=0,seenH=0;
const ruler=document.createElement('canvas').getContext('2d');
function tileHTML(i){
 const p=data[i];ruler.font='400 100px Tanker';
 const per=nameFont?ruler.measureText(p.name).width/100:p.name.length*.46,size=Math.min(TW*.19,(TW-34)/per);
 return '<small>'+esc(p.field)+' · '+number(i)+'</small><b style="font-size:'+size.toFixed(1)+'px">'+esc(p.name)+'</b><span>'+esc(p.desc)+'</span>';
}
function tileOf(i){
 if(tileEls[i])return tileEls[i];
 const el=document.createElement('div');el.className='tile'+(i===hovered?' hot':'')+(i===at?' at':'');el.style.setProperty('--c',data[i].color);el.innerHTML=tileHTML(i);
 el.style.display='none';tilesEl.append(el);return tileEls[i]=el;
}
// Tiles are made ahead of time, a few per idle moment, so the first zoom in has nothing left to build.
let warming=0;
function warm(){
 cancelAnimationFrame(warming);let i=0;
 const some=()=>{const until=performance.now()+6;while(i<data.length&&performance.now()<until)tileOf(i++);if(i<data.length)warming=requestAnimationFrame(some)};
 warming=requestAnimationFrame(some);
}
function paint(){
 pending=0;
 const s=view.s,r=s/fit.s,w=stage.clientWidth,h=stage.clientHeight;
 cam.setAttribute('transform','translate('+(box.cx-view.x*s).toFixed(2)+' '+(box.cy-view.y*s).toFixed(2)+') scale('+s.toFixed(5)+')');
 // Stars and names are sized in screen pixels and grow as you go in.
 const rad=radAt(s),ls=labelAt(s);
 svg.style.setProperty('--k',(rad/s).toFixed(5));svg.style.setProperty('--u',(ls/s).toFixed(5));svg.style.setProperty('--off',((rad+7*ls)/ls).toFixed(2)+'px');svg.style.setProperty('--offl',((rad*1.55+7*ls)/ls).toFixed(2)+'px');svg.style.setProperty('--ring',(rad*RING/ls).toFixed(2)+'px');
 // Past half way to tile zoom every star opens into its tile; the tile takes over from the name.
 const lo=Math.log(sTile*.5),t=clamp((Math.log(s)-lo)/(Math.log(sTile)-lo)),k0=2*radAt(sTile*.5)/TH;
 tileT=t;tileK=t<=0?0:Math.exp(mix(Math.log(k0),0,t))*Math.max(1,s/sTile);
 svg.style.setProperty('--fade',(1-clamp(t/.3)).toFixed(3));
 const alpha=clamp(t/.3).toFixed(3),seen=[];
 if(t>0)for(let i=0;i<spots.length;i++){
  const [x,y]=toScreen(spots[i].u,spots[i].v),hw=TW*tileK/2,hh=TH*tileK/2;
  if(x<-hw||x>w+hw||y<-hh||y>h+hh)continue;
  const el=tileOf(i);seen.push(i);
  if(!live.has(i)){live.add(i);el.style.display=''}
  el.style.transform='translate('+(x-TW/2).toFixed(1)+'px,'+(y-TH/2).toFixed(1)+'px) scale('+tileK.toFixed(4)+')';el.style.opacity=alpha;
 }
 for(const i of live)if(!seen.includes(i)){live.delete(i);tileEls[i].style.display='none'}
 const near=hovered>=0?linksFor(hovered):[];
 // A title or a name that would sit under the nav or the bar is not drawn at all, rather than cut off by it.
 const ox=box.cx-view.x*s,oy=box.cy-view.y*s,bars=[navBox,dock.hidden||!dock.offsetWidth?null:[dock.offsetLeft-dock.offsetWidth/2-8,dock.offsetTop-8,dock.offsetLeft+dock.offsetWidth/2+8,dock.offsetTop+dock.offsetHeight+8]];
 const covered=b=>bars.some(q=>q&&b[0]+ox<q[2]&&b[2]+ox>q[0]&&b[1]+oy<q[3]&&b[3]+oy>q[1]);
 tags.forEach((el,g)=>{const under=covered(tag(g,s));if(under!==tagUnder[g]){tagUnder[g]=under;el.classList.toggle('under',under)}});
 placeStop();
 nodes.forEach((el,i)=>{
  const where=i===at&&stopSide!==null?stopSide:pointed.get(i)??side[i];
  const on=t<.3&&(i===hovered||i===at||near.includes(i)||s>=showAt[i])&&!covered(label(i,s,where,i===hovered||i===at));
  if(on!==shown[i]){shown[i]=on;el.classList.toggle('named',on)}
  if(where!==sided[i]){sided[i]=where;for(const c of ['flip','up','down'])el.classList.toggle(c,where===c)}
 });
 // The opening words belong to the whole map only. Anywhere else they are gone and the bar is there instead: a switch with
 // a short fade, never a blend by distance, so no place the map can come to rest shows either of them half way.
 const gone=Math.abs(r-1)>.002||Math.hypot(view.x-fit.x,view.y-fit.y)*s>1;
 if(gone!==stage.classList.contains('gone')){stage.classList.toggle('gone',gone);showDock()}
 swell();
}
// One transition at a time. A new command lands the running one first, so nothing is left half way.
let anim=null,halt=null;
function run(ms,frame,after){
 finish();
 if(still||ms<=0){frame(1);after?.();return}
 const t0=performance.now();let id=0;
 anim=()=>{cancelAnimationFrame(id);anim=halt=null;frame(1);after?.()};
 // halt stops a transition where it is, without landing it.
 halt=()=>{cancelAnimationFrame(id);anim=halt=null};
 // A frame's timestamp is when the frame began, which can be just before the press that started this: never run backwards.
 const tick=now=>{const t=Math.max(0,(now-t0)/ms);if(t>=1){anim();return}frame(t);id=requestAnimationFrame(tick)};
 frame(0);id=requestAnimationFrame(tick);
}
function finish(){anim?.()}
function fly(to,ms=520,after){
 chase=null;
 const from={...view},far=Math.hypot(to.x-from.x,to.y-from.y)*Math.min(from.s,to.s)/Math.max(stage.clientWidth,1);
 // A long hop pulls back a little on the way, so you see where you are going.
 const dip=clamp((far-.7)/3,0,.45);
 run(ms+clamp(far*70,0,260),t=>{
  const q=inOut(t);view.x=mix(from.x,to.x,q);view.y=mix(from.y,to.y,q);
  view.s=Math.exp(mix(Math.log(from.s),Math.log(to.s),q)-dip*Math.sin(Math.PI*q));paint();
 },after);
}
// Sound follows the same changes the visitor sees. Offline copies have no listener.
function cue(kind,n=0,pan=0){dispatchEvent(new CustomEvent('journal:cue',{detail:{kind,n,pan}}))}
function goHome(){cue('home');setAt(-1);setHover(-1);fly(fit,560)}
function goZone(k){
 cue('zone',k);
 const g=groups[k],w=stage.clientWidth,h=stage.clientHeight,s=Math.min(sTile*.6,(w-(phone?40:260))/(g.x1-g.x0+20),(h-(phone?250:300))/(g.y1-g.y0+20));
 setHover(-1);fly({x:g.cx-(w/2-box.cx)/s,y:g.cy-((h+40)/2-box.cy)/s,s},560);
}
// The wheel and the trackpad zoom toward a goal a little each frame, about the point under the pointer.
let chase=null,chasing=0;
// The whole map is as far out as it goes. Going out, the last stretch also draws the map toward its home place, so the zoom
// and the place arrive together and the way out always ends on the whole map exactly, never on a smaller or lopsided one.
const NEAR=Math.log(2.2);
const nearness=s=>clamp(Math.log(s/fit.s)/NEAR);
function homeward(was){
 const a=nearness(was),f=a>0?nearness(view.s)/a:0;
 if(view.s<=fit.s*1.0005){Object.assign(view,fit);if(at>=0)setAt(-1);return}
 if(f<1){view.x=fit.x+(view.x-fit.x)*f;view.y=fit.y+(view.y-fit.y)*f}
}
const offHome=()=>Math.hypot(view.x-fit.x,view.y-fit.y)*view.s>1;
function zoomBy(k,p){
 finish();
 const s0=chase?chase.s:view.s,s=clamp(s0*k,fit.s,sMax);
 // Already as far out as it goes, but slid aside: scrolling out again brings the whole map back.
 if(k<1&&!chase&&view.s<=fit.s*1.0005){if(offHome())goHome();return}
 if(s!==s0)cue('zoom',Math.sign(s-s0));
 chase={s,p,u:view.x+(p[0]-box.cx)/view.s,v:view.y+(p[1]-box.cy)/view.s};
 if(still){zoomNow(s);chase=null;return}
 if(!chasing)chasing=requestAnimationFrame(follow);
}
function zoomNow(s){
 const c=chase,was=view.s;view.s=s;view.x=c.u-(c.p[0]-box.cx)/s;view.y=c.v-(c.p[1]-box.cy)/s;
 if(s<was){homeward(was);c.u=view.x+(c.p[0]-box.cx)/view.s;c.v=view.y+(c.p[1]-box.cy)/view.s}
 paint();
}
function follow(){
 chasing=0;if(!chase)return;
 const gap=Math.log(chase.s/view.s);
 if(Math.abs(gap)<.004){zoomNow(chase.s);chase=null;return}
 zoomNow(view.s*Math.exp(gap*.34));chasing=requestAnimationFrame(follow);
}

// ---------- Pointing at a project: its star lights, its connections show, the panel introduces it ----------
function mark(){
 const near=hovered>=0?linksFor(hovered):[];
 nodes.forEach((el,k)=>{el.classList.toggle('hot',k===hovered);el.classList.toggle('kin',near.includes(k));el.classList.toggle('at',k===at)});
 links.forEach((e,k)=>e.classList.toggle('live',hovered>=0&&(pairs[k].a===hovered||pairs[k].b===hovered)));
 stage.classList.toggle('focusing',hovered>=0);
}
// Pointing at a constellation's title lights the whole constellation and introduces it.
let zoned=-1;
function setZone(g){
 if(g===zoned)return;
 if(g>=0)cue('hover',g);
 zoned=g;stage.classList.toggle('zoning',g>=0);
 const inside=g>=0?new Set(groups[g].items):null;
 nodes.forEach((el,i)=>el.classList.toggle('in',!!inside?.has(i)));
 links.forEach((el,k)=>el.classList.toggle('in',!!inside&&inside.has(pairs[k].a)&&inside.has(pairs[k].b)));
 tags.forEach((el,k)=>el.classList.toggle('on',k===g));
 if(hovered>=0)return;
 const show=g>=0&&beside&&fine&&tileT<.3;
 if(show){
  const items=groups[g].items,joined=pairs.filter(c=>inside.has(c.a)&&inside.has(c.b)).length;
  const first=[...items].sort((a,b)=>leads.has(b)-leads.has(a)||data[b].connections.length-data[a].connections.length||a-b).slice(0,6);
  peek.style.setProperty('--c','#fff');
  peek.innerHTML='<small class="peek-meta"><i></i>Constellation</small><h2>'+esc(groups[g].name)+'</h2><p class="peek-desc">'+items.length+' projects'+(joined?', '+joined+' connection'+(joined>1?'s':'')+' between them':'')+'.</p>'+
   '<ol class="peek-flow">'+first.map(i=>'<li><b>'+esc(data[i].name)+'</b><span>'+esc(data[i].desc)+'</span></li>').join('')+'</ol>'+
   '<p class="peek-go">click to move closer →</p>';
 }
 peek.hidden=!show;$('.intro-home').hidden=show;stage.classList.toggle('pointing',g>=0);
}
function setHover(i){
 if(i===hovered)return;
 if(i>=0&&!opening&&!anim)cue('hover',home[i],2*spots[i].u/W-1);
 tileEls[hovered]?.classList.remove('hot');hovered=i;tileEls[i]?.classList.add('hot');
 mark();place();stage.classList.toggle('pointing',i>=0);
 const show=i>=0&&beside&&fine&&tileT<.3;
 if(show){
  const p=data[i],n=linksFor(i).length;
  peek.style.setProperty('--c',p.color);
  peek.innerHTML='<small class="peek-meta"><i></i>'+esc(p.field)+' / '+number(i)+'</small><h2>'+esc(p.name)+'</h2><p class="peek-desc">'+esc(p.desc)+'</p>'+
   (p.flow.length?'<ol class="peek-flow">'+p.flow.slice(0,6).map(([a,b])=>'<li><b>'+esc(a)+'</b>'+(b?'<span>'+esc(b)+'</span>':'')+'</li>').join('')+'</ol>':'')+
   '<p class="peek-go">'+(n?n+' connected · ':'')+'click to go inside →</p>';
 }
 peek.hidden=!show;$('.intro-home').hidden=show;
 schedule();
}
function setAt(i){
 tileEls[at]?.classList.remove('at','cue');if(i!==at)stopSide=null;at=i;tileEls[i]?.classList.add('at');
 if(nodes.length)mark();showDock();
}
function showDock(){
 const touring=at>=0,home=!stage.classList.contains('gone')&&!touring;
 $('.to-list').hidden=$('.lookup').hidden=!home;$('.whole').hidden=home;
 $('.prev').hidden=$('.next').hidden=!touring;
 $('.where').innerHTML=touring?'<small>'+number(at)+'</small><b>'+esc(data[at].name)+'</b><i>→</i>':'Start the tour<i>→</i>';
 $('.where').setAttribute('aria-label',touring?'Open '+data[at].name:'Start the tour');
}
// The tour is the list order, one tile at a time; inside a project the arrows continue the same order.
function step(i,withSound=true){i=(i+data.length)%data.length;if(withSound)cue('step',home[i]);setHover(-1);setAt(i);roving(i);fly(centred(i),520)}
$('.where').onclick=()=>{if(at>=0)enter(at);else step(0)};
$('.prev').onclick=()=>step(at-1);
$('.next').onclick=()=>step(at+1);
$('.whole').onclick=goHome;
if(!fine)$('.how').textContent='Tap';
// What is under the pointer: a tile once tiles are out, else the nearest star.
function pick(x,y,reach=fine?11:18){
 if(tileT>.4){
  for(const i of live){const [a,b]=toScreen(spots[i].u,spots[i].v);if(Math.abs(x-a)<=TW*tileK/2&&Math.abs(y-b)<=TH*tileK/2)return i}
  return -1;
 }
 let best=-1,bd=Infinity;
 for(let i=0;i<spots.length;i++){const [a,b]=toScreen(spots[i].u,spots[i].v),d=Math.hypot(x-a,y-b)-radAt(view.s)*big(i);if(d<bd){bd=d;best=i}}
 return bd<=reach?best:-1;
}
// What the pointer means: the star it is on, else a constellation's title, else the nearest star within reach.
// Most of the map is space between stars, and the map should answer there too.
// Inside the map there is almost always a star within reach, so the map answers wherever the pointer goes.
const reach=()=>clamp(W*fit.s*.112,58,150);
let mouseAt=null;
function answer(p,target){
 const off=target.closest('button,.intro'),to=off?{i:-1}:aim(...p,target);
 ptr=off?null:p;swell();setHover(to.i);setZone(to.i<0?to.z??-1:-1);
}
function aim(x,y,target){
 const i=pick(x,y);if(i>=0||tileT>.4)return {i};
 const z=target?.closest?.('.zone');if(z)return {i:-1,z:+z.dataset.z};
 return {i:fine?pick(x,y,reach()):-1};
}
// Stars near the pointer swell toward it, in the same frame.
let ptr=null;const swollen=new Set();
function swell(){
 // Not while the camera is moving: the map is already answering, and the stars should not be restyled every frame.
 const on=ptr&&fine&&tileT<.3&&opened<0&&!dragging&&!chase&&!anim;
 if(!on&&!swollen.size)return;
 for(const i of swollen){nodes[i]?.style.removeProperty('--near')}swollen.clear();
 if(!on)return;
 for(let i=0;i<spots.length;i++){
  const [a,b]=toScreen(spots[i].u,spots[i].v),d=Math.hypot(ptr[0]-a,ptr[1]-b);
  if(d<120){nodes[i].style.setProperty('--near',(1+.6*(1-d/120)**2).toFixed(3));swollen.add(i)}
 }
}
function roving(i){roved=i;nodes.forEach((n,k)=>n.tabIndex=k===i?0:-1)}
svg.addEventListener('focusin',e=>{
 const n=e.target.closest?.('.node');if(!n||!n.matches(':focus-visible')||opened>=0)return;
 const i=+n.dataset.i,[x,y]=toScreen(spots[i].u,spots[i].v);roving(i);setHover(i);
 if(x<80||y<120||x>stage.clientWidth-80||y>stage.clientHeight-120)fly({...view,x:spots[i].u-(stage.clientWidth/2-box.cx)/view.s,y:spots[i].v-(stage.clientHeight/2-box.cy)/view.s},380);
});
svg.addEventListener('focusout',e=>{const n=e.target.closest?.('.node');if(n&&hovered===+n.dataset.i)setHover(-1)});
svg.addEventListener('keydown',e=>{
 const z=e.target.closest?.('.zone');
 if(z&&(e.key==='Enter'||e.key===' ')){e.preventDefault();goZone(+z.dataset.z);return}
 const n=e.target.closest?.('.node');if(!n)return;const i=+n.dataset.i;
 if(e.key==='Enter'||e.key===' '){e.preventDefault();enter(i);return}
 if(!e.key.startsWith('Arrow'))return;
 e.preventDefault();e.stopPropagation();
 const [dx,dy]={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],here=spots[i];
 const score=k=>{const a=spots[k].u-here.u,b=spots[k].v-here.v,d=a*dx+b*dy;return d>0?(a*a+b*b)/d:Infinity};
 const next=[...nodes.keys()].reduce((a,b)=>score(a)<score(b)?a:b);
 if(isFinite(score(next)))nodes[next].focus();
});

// ---------- Drag, wheel, pinch, click ----------
const touches=new Map();let dragging=false,moved=false,origin=null,lastWheel=0,swallow=false,deep=false;
const point=e=>{const b=stage.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
// Wheel momentum from the gesture that just opened or closed a page must not carry into the next thing.
function momentum(e){
 const now=e.timeStamp,gap=now-lastWheel;lastWheel=now; // when the wheel turned, not when we got round to it
 if(swallow){if(gap<200){e.preventDefault();return true}swallow=false}
 return false;
}
stage.addEventListener('wheel',e=>{
 if(e.target.closest('.dock'))return;
 e.preventDefault();if(opening)finish();
 const gap=e.timeStamp-lastWheel;
 if(momentum(e)||opened>=0)return;
 const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?stage.clientHeight:1),p=point(e);
 // Zooming stops at the tiles. Only a new gesture, begun at full zoom, pushes one open.
 if(gap>220)deep=tileT>=1&&!chase&&view.s>=sMax*.985;
 // At full zoom, going further in opens the tile under the pointer: the page is the next level down.
 if(scrub){nudge(push(e,scrub.inward),scrub.i);return}
 if(delta<0&&deep){
  const i=pick(...p);
  if(i>=0){chase=null;nudge(push(e,true),i,true);return}
 }
 setHover(-1);zoomBy(Math.exp(-delta*(e.ctrlKey?.01:.0019)),p);
},{passive:false});
let landed=-1e9;$('.intro a').addEventListener('click',e=>{if(e.timeStamp-landed<700)e.preventDefault()});
stage.addEventListener('pointerdown',e=>{
 if(opening){finish();cue('home');landed=e.timeStamp;return} // a press that lands the opening does nothing else
 if(e.button||opened>=0||e.target.closest('button,.intro a'))return;
 if(!touches.size){moved=false;origin=point(e)}
 touches.set(e.pointerId,point(e));stage.setPointerCapture(e.pointerId);
});
const centre=()=>{const [a,b]=touches.values();return b?{x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,d:Math.hypot(a[0]-b[0],a[1]-b[1])}:{x:a[0],y:a[1],d:0}};
stage.addEventListener('pointermove',e=>{
 const p=point(e);
 if(!touches.has(e.pointerId)){
  if(e.pointerType==='mouse'){mouseAt=[e.clientX,e.clientY,p];if(!anim&&opened<0&&!scrub)answer(p,e.target)}
  return;
 }
 if(!moved&&touches.size<2&&Math.hypot(p[0]-origin[0],p[1]-origin[1])<6)return;
 if(!moved){cue('pan');moved=dragging=true;stage.classList.add('dragging');setHover(-1);setZone(-1);ptr=null;swell();finish();chase=null}
 const a=centre();touches.set(e.pointerId,p);const b=centre();
 view.x-=(b.x-a.x)/view.s;view.y-=(b.y-a.y)/view.s;
 if(a.d&&b.d){if(b.d!==a.d)cue('zoom',Math.sign(b.d-a.d));const was=view.s,u=view.x+(b.x-box.cx)/was,v=view.y+(b.y-box.cy)/was,s=clamp(was*b.d/a.d,fit.s,sMax);view.x=u-(b.x-box.cx)/s;view.y=v-(b.y-box.cy)/s;view.s=s;if(s<was)homeward(was)}
 // The map never leaves the window entirely.
 view.x=clamp(view.x,-W*.1,W*1.1);view.y=clamp(view.y,-H*.1,H*1.1);
 paint();
});
const release=e=>{
 if(!touches.delete(e.pointerId))return;
 if(!touches.size){dragging=false;stage.classList.remove('dragging')}
 if(e.type!=='pointerup'||moved||touches.size)return;
 const spot=point(e),to=aim(...spot,document.elementFromPoint(e.clientX,e.clientY));
 // A click opens the star that is lit. If the nearest one was never lit (the pointer has not moved yet), the click lights it first.
 if(to.i>=0&&fine&&to.i!==hovered&&pick(...spot)<0){ptr=spot;swell();setHover(to.i);setZone(-1);return}
 if(to.i>=0){enter(to.i);return}
 if(to.z>=0){setZone(-1);goZone(to.z)}
};
stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',release);
stage.addEventListener('pointerleave',()=>{mouseAt=null;if(!touches.size){setHover(-1);setZone(-1);ptr=null;swell()}});

// ---------- Inside a project: the deepest level of the zoom ----------
let dive=0,diving=-1,scrub=null;
let staged=[],watching=false;
const rising=new IntersectionObserver(seen=>{for(const s of seen)if(s.isIntersecting){s.target.classList.add('seen');rising.unobserve(s.target)}},{root:scroller,rootMargin:'0px 0px -6% 0px'});
function fill(i){
 const p=data[i];
 layer.style.setProperty('--field',p.color);
 $('#text').innerHTML=p.content;
 const field=document.createElement('span');
 field.textContent=p.field+' · ';
 $('.crumb').replaceChildren(field,number(i)+' of '+data.length);
 const direct=$('a.direct');direct.href=p.html;direct.hidden=inline;
 for(const link of $$('#text a[href^="#"]'))link.onclick=e=>{e.preventDefault();$('#text #'+CSS.escape(link.hash.slice(1)))?.scrollIntoView({behavior:still?'auto':'smooth'})};
 $('#text [data-map]')?.remove(); // the bar above already leads back to the map
 if(!still){
  rising.disconnect();watching=false;
  for(const el of $$('#text .case-sec,#text section,.neighbours')){el.classList.remove('seen');el.classList.add('rise')}
  $$('#text .pipe-node').forEach((el,k)=>el.style.setProperty('--n',k));
 }
 // The first screen's parts, and how far into the way in each one starts to arrive.
 staged=[['.case-back',.3],['.case-line',.46],['.case-status',.54],['.case-links',.6],['.case-facts',.68]].map(([s,from])=>[$('#text '+s),from]).filter(([el])=>el);
 const cases=$$('#text .case'),choices=$('#text .buttons');
 if(choices)for(const item of cases){
  const b=document.createElement('button');b.textContent=item.querySelector('b').textContent;choices.append(b);
  b.onclick=()=>cases.forEach((c,k)=>{c.hidden=c!==item;c.querySelector('b').hidden=true;choices.children[k].setAttribute('aria-pressed',c===item)});
 }
 $('#text .buttons button')?.click();
 const near=p.connections.filter(c=>slugs.has(c.project));
 $('.neighbours').innerHTML=near.length?'<h3>Connected on the map<sup>'+near.length+'</sup></h3><div>'+near.map(c=>{const j=slugs.get(c.project);
  return '<button data-to="'+j+'" style="--c:'+data[j].color+'"><small>'+kind[c.kind]+' · '+esc(data[j].field)+'</small><strong>'+esc(data[j].name)+'</strong><span>'+esc(c.reason)+'</span><i>→</i></button>'}).join('')+'</div>':'';
}
// p runs from 0 (the tile, or the star, on the map) to 1 (the page fills the window). One surface in the
// project's colour grows between the two; the tile's words grow with it and give way to the page's own.
// Where the page's own title sits, so the tile's name can travel to exactly that spot and become it.
let seat=null;
function findSeat(i){
 seat=null;inner.style.transform='';
 const h=$('#text .case-title'),b=ghost.querySelector('b');
 if(h)h.style.visibility='';
 if(!h||!b)return;
 const r=h.getBoundingClientRect(),cs=getComputedStyle(h),size=parseFloat(cs.fontSize),lh=(parseFloat(cs.lineHeight)||size*.86)/size;
 // Only when the title is one line and on screen; otherwise the tile's words simply fade.
 if(r.height>size*1.3||r.bottom<0||r.top>innerHeight)return;
 seat={h,x:r.left,y:r.top,size,lh,tx:b.offsetLeft,ty:b.offsetTop,ts:parseFloat(b.style.fontSize)};
 carried.textContent=data[i].name;carried.style.fontSize=size+'px';carried.style.lineHeight=lh;
}
function setDive(p){
 const was=dive;dive=p;
 // The first screen arrives in order on the same movement; what lies below waits until the page has landed.
 for(const [el,from] of staged){const on=p>0&&p<1;el.style.opacity=on?clamp((p-from)*7).toFixed(3):'';el.style.translate=on?'0 '+((1-clamp((p-from)*4))*26).toFixed(1)+'px':''}
 if(p>=1&&!watching){watching=true;for(const el of $$('.project .rise:not(.seen)'))rising.observe(el)}
 if(p<=0){
  if(was>0){layer.hidden=true;layer.style.clipPath='';inner.style.transform=inner.style.opacity='';space.style.transform='';tileEls[diving]?.style.setProperty('visibility','');document.body.classList.remove('inside');if(seat)seat.h.style.visibility='';seat=null}
  diving=-1;return;
 }
 const i=diving,w=innerWidth,h=innerHeight,[x,y]=toScreen(spots[i].u,spots[i].v),rad=radAt(view.s)*big(i);
 if(was<=0){layer.hidden=false;scroller.scrollTop=0;ghost.innerHTML=tileHTML(i)}
 if(p<1&&(was<=0||was>=1||!ghost.firstChild)){if(!ghost.firstChild)ghost.innerHTML=tileHTML(i);findSeat(i)}
 tileEls[i]?.style.setProperty('visibility','hidden');
 const hw=Math.max(rad,TW*tileK/2),hh=Math.max(rad,TH*tileK/2),round=mix(rad,14*tileK,tileT);
 const l=mix(x-hw,0,p),t=mix(y-hh,0,p),r=mix(x+hw,w,p),b=mix(y+hh,h,p);
 if(p>=1){layer.style.clipPath='';inner.style.transform=inner.style.opacity='';ghost.style.opacity=0;space.style.transform='';carried.style.opacity=0;if(seat)seat.h.style.visibility='';seat=null}
 else{
  const formed=clamp(tileT/.3);
  if(seat){
   // The name keeps its full strength the whole way: from its place on the tile to its place on the page.
   const x0=x-TW*tileK/2+seat.tx*tileK,y0=y-TH*tileK/2+(seat.ty-(.04+(seat.lh-1)/2)*seat.ts)*tileK,s0=seat.ts*tileK/seat.size;
   carried.style.transform='translate('+mix(x0,seat.x,p).toFixed(1)+'px,'+mix(y0,seat.y,p).toFixed(1)+'px) scale('+mix(s0,1,p).toFixed(4)+')';
   carried.style.opacity=Math.max(formed,clamp(p/.25)).toFixed(3);seat.h.style.visibility='hidden';
  }else carried.style.opacity=0;
  ghost.classList.toggle('lone',!seat);
  layer.style.clipPath='inset('+t.toFixed(1)+'px '+(w-r).toFixed(1)+'px '+(h-b).toFixed(1)+'px '+l.toFixed(1)+'px round '+mix(round,0,p).toFixed(1)+'px)';
  inner.style.transform='translate('+l.toFixed(1)+'px,'+t.toFixed(1)+'px) scale('+((r-l)/w).toFixed(4)+')';
  inner.style.opacity=clamp((p-.12)/.45).toFixed(3);
  ghost.style.transform='translate('+l.toFixed(1)+'px,'+t.toFixed(1)+'px) scale('+((r-l)/TW).toFixed(4)+')';
  ghost.style.opacity=(formed*clamp(1-p/.2)).toFixed(3);
  // The map rushes past as you go in.
  const z=1+p*1.5;space.style.transform='translate('+(x*(1-z)).toFixed(1)+'px,'+(y*(1-z)).toFixed(1)+'px) scale('+z.toFixed(4)+')';
 }
 document.body.classList.toggle('inside',p>.5);
}
function arrive(i,push){
 if(push)dispatchEvent(new Event('journal:open'));
 $('.nav').inert=stage.inert=true;
 opened=i;diving=i;chase=null;Object.assign(view,centred(i));paint();setDive(1);
 setAt(i);roving(i);document.title=data[i].name+' · Built in 2026';
 if(push&&location.hash!=='#'+data[i].slug)history.pushState({slug:data[i].slug},'','#'+data[i].slug);
 swallow=true;$('.back').focus({preventScroll:true});
}
function depart(i,push){
 if(push)dispatchEvent(new Event('journal:close'));
 $('.nav').inert=stage.inert=false;
 opened=-1;setDive(0);document.title=title;
 if(push&&location.hash)history.pushState({},'',location.pathname+location.search);
 swallow=true;nodes[i].focus({preventScroll:true});
}
function enter(i,push=true){
 finish();
 if(opened===i)return;
 closeList(false);
 if(opened>=0){if(push)cue('step',home[i]);swap(i,push);return}
 if(push)cue('enter',home[i]);
 setHover(-1);chase=null;diving=i;fill(i);
 const from={...view},to=centred(i),zoom=Math.abs(Math.log(to.s/from.s)),far=Math.hypot(to.x-from.x,to.y-from.y)*from.s/stage.clientWidth;
 // From far out the camera closes in first and the star opens on the way; from a tile it opens at once.
 const hold=clamp(zoom*.2,0,.3);
 run(430+clamp(zoom*90+far*60,0,250),t=>{
  const q=outCubic(t);view.x=mix(from.x,to.x,q);view.y=mix(from.y,to.y,q);view.s=Math.exp(mix(Math.log(from.s),Math.log(to.s),q));paint();
  setDive(Math.max(.0001,inOut(clamp((t-hold)/(1-hold)))));
 },()=>arrive(i,push));
}
function leave(push=true){
 finish();
 if(opened<0)return;
 if(push)cue('leave');
 const i=opened;diving=i;
 run(360,t=>setDive(Math.max(.0001,1-inOut(t))),()=>depart(i,push));
}
// From one project to the next without going back out: the page steps aside and the next one steps in.
function swap(i,push){
 const dir=i===(opened+1)%data.length?1:i===(opened+data.length-1)%data.length?-1:1,shift=Math.min(90,innerWidth*.08);
 run(130,t=>{inner.style.opacity=(1-t).toFixed(3);inner.style.transform='translateX('+(-dir*shift*t*t).toFixed(1)+'px)'},()=>{
  tileEls[opened]?.style.setProperty('visibility','');
  fill(i);scroller.scrollTop=0;opened=i;diving=i;Object.assign(view,centred(i));paint();ghost.innerHTML='';seat=null;
  setAt(i);roving(i);document.title=data[i].name+' · Built in 2026';
  if(push)history.pushState({slug:data[i].slug},'','#'+data[i].slug);
  run(260,t=>{const q=outCubic(t);inner.style.opacity=q.toFixed(3);inner.style.transform='translateX('+(dir*shift*(1-q)).toFixed(1)+'px)'},()=>{inner.style.opacity=inner.style.transform='';tileEls[i]?.style.setProperty('visibility','hidden')});
 });
}
// The wheel can push a tile open or pull a page shut; letting go finishes whichever is nearer.
// A wheel going in pushes the tile open; scrolling up past the top of a page, or pinching out, pulls it shut.
const push=(e,inward)=>{const d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);return e.ctrlKey?-d*.008:inward?-d*.0016:d*.0011};
function nudge(dp,i,inward=false){
 finish();
 const first=!scrub&&opened<0;
 if(!scrub){scrub={i,inward};if(first){setHover(-1);fill(i)}diving=i}
 const p=dive+dp;
 clearTimeout(scrub.timer);
 // Pushed or pulled all the way: it is done now, and the rest of the gesture is ignored.
 if(p>=.985||p<=.015){const inside=opened>=0;scrub=null;if(p>=.985){setDive(.9999);arrive(i,true)}else{setDive(.0001);depart(i,inside)}return}
 setDive(p);
 // The gesture has ended when no wheel event follows for a moment. On a slow machine a frame can outlast that moment
 // with events still waiting, so let the next frame deliver them before deciding.
 const beat=scrub.beat=(scrub.beat||0)+1;
 scrub.timer=setTimeout(()=>requestAnimationFrame(()=>setTimeout(()=>{if(scrub&&scrub.beat===beat)land()})),150);
}
function land(){
 const i=scrub.i,from=dive,inside=opened>=0,go=inside?from>.6:from>.28;scrub=null;swallow=true;
 run(240,t=>setDive(clamp(mix(from,go?1:0,outCubic(t)),.0001,1)),()=>go?arrive(i,true):depart(i,inside));
}
let fresh=false;
scroller.addEventListener('wheel',e=>{
 const gap=e.timeStamp-lastWheel;
 if(momentum(e))return;
 // Only a new gesture that starts at the very top can pull the page shut.
 if(gap>220)fresh=scroller.scrollTop<=0;
 const out=e.ctrlKey?e.deltaY>0:e.deltaY<0;
 if(scrub){e.preventDefault();nudge(push(e,scrub.inward),scrub.i);return}
 if(fresh&&out&&scroller.scrollTop<=0&&!anim&&opened>=0){e.preventDefault();nudge(push(e,false),opened)}
},{passive:false});
$('.back').onclick=()=>leave();
$('#prior').onclick=()=>enter((opened+data.length-1)%data.length);
$('#forward').onclick=()=>enter((opened+1)%data.length);
$('.neighbours').onclick=e=>{const b=e.target.closest('[data-to]');if(b)enter(+b.dataset.to)};

// ---------- The list, opened on purpose ----------
let filter='';
function search(){
 const terms=input.value.toLowerCase().trim().split(/\s+/);let found=0;
 $$('.row').forEach((row,i)=>{row.hidden=!!(filter==='try'?!data[i].open:filter&&data[i].field!==filter)||!terms.every(t=>row.textContent.toLowerCase().includes(t));if(!row.hidden)found++});
 $('.empty').hidden=!!found;$$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.value===filter));
}
$('.filters').innerHTML='<button value="">All</button><button value="try">Try now <sup>'+data.filter(p=>p.open).length+'</sup></button>'+groups.map(g=>'<button value="'+g.name+'">'+g.name+'</button>').join('');
$$('.filters button').forEach(b=>b.onclick=()=>{filter=b.value;search()});
input.oninput=search;input.onkeydown=e=>{if(e.key==='Enter')$('.row:not([hidden])')?.click()};
$('.empty button').onclick=()=>{filter='';input.value='';search();input.focus()};
const isOpen=()=>listing.classList.contains('open');
function openList(focus=false,push=true){
 setHover(-1);
 if(push)cue('index',focus?1:0);
 if(!isOpen()){listing.scrollTop=0;listing.classList.add('open');document.body.classList.add('listing-open');stage.inert=true}
 $('.to-list').setAttribute('aria-pressed','true');$('.to-map').setAttribute('aria-pressed','false');
 if(push&&location.hash!=='#list')history.pushState({list:1},'','#list');
 if(focus){listing.scrollTop=$('#projects').offsetTop;input.focus({preventScroll:true})}else $('.to-map').focus({preventScroll:true});
}
function closeList(push=true){
 if(!isOpen())return;
 if(push)cue('home');
 listing.classList.remove('open');document.body.classList.remove('listing-open');stage.inert=false;input.blur();if(push) $('.to-list').focus({preventScroll:true});
 $('.to-list').setAttribute('aria-pressed','false');$('.to-map').setAttribute('aria-pressed','true');
 if(push)history.pushState({},'',location.pathname+location.search);
}
$('.to-list').onclick=()=>{if(opened>=0){finish();leave(false);finish()}openList()};
$('.lookup').onclick=()=>{if(opened>=0){finish();leave(false);finish()}openList(true)};
$('.to-map').onclick=$('#exit').onclick=()=>{if(opened>=0)leave();else closeList()};
const fromList=(e,i)=>{if(!inline&&(e.ctrlKey||e.metaKey||e.shiftKey))return;e.preventDefault();enter(i)};
$$('.row').forEach((row,i)=>row.onclick=e=>fromList(e,i));
$$('.feature').forEach(el=>el.onclick=e=>fromList(e,+el.dataset.story));

// ---------- Keys and history ----------
document.addEventListener('keydown',e=>{
 if(opening)finish();
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='Escape'){
  e.preventDefault();
  if(opened>=0)leave();
  else if(isOpen()){if(input.value||filter){input.value='';filter='';search()}else closeList()}
  else if(at>=0||stage.classList.contains('gone'))goHome();
  return;
 }
 if(opened>=0){
  if(e.target.tagName!=='INPUT'&&!e.target.closest('#text .buttons')&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();(e.key==='ArrowRight'?$('#forward'):$('#prior')).click()}
  return;
 }
 if(e.target===input)return;
 if(e.key==='/'){e.preventDefault();openList(true);return}
 if(isOpen())return;
 const mid=[stage.clientWidth/2,stage.clientHeight/2];
 if(e.key==='+'||e.key==='='){e.preventDefault();zoomBy(1.7,mid)}
 else if(e.key==='-'){e.preventDefault();zoomBy(1/1.7,mid)}
 else if(e.key==='0'){e.preventDefault();goHome()}
 else if(e.key.startsWith('Arrow')&&!e.target.closest('.node,.dock,input')){e.preventDefault();nodes[roved].focus()}
});
// #slug opens a project, #map-slug shows where it sits on the map, #list opens the list.
function route(){
 const key=decodeURIComponent(location.hash.slice(1));
 if(key.startsWith('map-')&&slugs.has(key.slice(4))){closeList(false);if(opened>=0){leave(false);finish()}step(slugs.get(key.slice(4)),false);return}
 if(key==='list'||key==='projects'){if(opened>=0){leave(false);finish()}openList(false,false);return}
 closeList(false);
 if(slugs.has(key))enter(slugs.get(key),false);
 else if(opened>=0)leave(false);
}
// Back and Forward are the visitor's too: the idle showing ends before the address is followed.
addEventListener('popstate',()=>{quit();route()});
measure();paint();showDock();
// Re-fit when the window changes size, and once the fonts are in (names and the intro are measured).
new ResizeObserver(()=>{if(stage.clientWidth===seenW&&stage.clientHeight===seenH)return;measureNames();measure()}).observe(stage);
// Nothing is shown until the fonts are in and the map is fitted, so the first thing you see is the finished page.
// ---------- The opening: the year plays back. Stars light in the order of each project's first recorded commit, ----------
// a line reaches from the earlier project to the later one, and the projects with no known date arrive together at the end.
// It is one transition like any other: any input lands it at once.
const backOut=t=>1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2);
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
let opening=false;
function open(){
 const n=spots.length,dated=[],undated=[];data.forEach((p,i)=>(p.born?dated:undated).push(i));
 dated.sort((a,b)=>data[a].born[1]-data[b].born[1]);
 // Mostly one after another, with a share of real calendar time so a busy month still feels busy.
 const RUN0=160,RUN=dated.length?1800:0,WAVE0=RUN0+RUN+(dated.length?90:0),WAVE=undated.length?300:0,END=WAVE0+WAVE;
 // Projects first recorded on the same day share a rank, so they light in the same frame: nothing orders them.
 const first=Array(13).fill(-1),last=Array(13).fill(0);let top=1;
 for(const i of dated){const [m,r]=data[i].born;if(first[m]<0)first[m]=r;last[m]=r;top=Math.max(top,r)}
 const born=Array(n).fill(0);
 for(const i of dated){const [m,r]=data[i].born,cal=(m-1+(r-first[m])/(last[m]-first[m]+1))/12;born[i]=RUN0+RUN*(.75*r/top+.25*cal)}
 // No date, no place in the order: these sweep in across the map in one beat.
 const along=i=>upright?spots[i].v:spots[i].u,lo=Math.min(...undated.map(along)),hi=Math.max(...undated.map(along));
 for(const i of undated)born[i]=WAVE0+WAVE*(hi>lo?(along(i)-lo)/(hi-lo):0)*.7;
 const zoneAt=groups.map(g=>Math.max(0,Math.min(...g.items.map(i=>born[i]))-70));
 const [line1,line2]=$$('.intro-title span'),count=$('.intro-title sup'),say=$('.intro-sub .say'),when=$('.intro-sub .when'),total=count.textContent;
 const base=links.length?+getComputedStyle(links.find((el,k)=>home[pairs[k].a]===home[pairs[k].b])||links[0]).opacity:1;
 const part=(ms,from,len)=>clamp((ms-from)/len),T=END+510;
 let said='',dk=0,lastLit=0,beat=-1;
 opening=true;
 run(T,t=>{
  const ms=t*T;let lit=0;
  nodes.forEach((el,i)=>{const e=part(ms,born[i],230);if(e>0)lit++;el.style.setProperty('--pop',backOut(e).toFixed(3))});
  links.forEach((el,k)=>{
   const {a,b}=pairs[k];if(home[a]!==home[b])return;
   if(data[a].born&&data[b].born&&born[a]!==born[b]){
    // Both dates known and different: the line leaves the earlier project and lands as the later one appears.
    const from=born[a]<=born[b]?a:b,to=from===a?b:a,e=outCubic(part(ms,Math.max(born[from]+40,born[to]-170),200));
    el.style.transform='translate('+spots[from].u+'px,'+spots[from].v+'px) scale('+e.toFixed(4)+') translate('+-spots[from].u+'px,'+-spots[from].v+'px)';
   }else el.style.opacity=(base*part(ms,Math.max(born[a],born[b])+60,220)).toFixed(3); // otherwise it has no direction to claim
  });
  tags.forEach((el,g)=>{el.firstChild.style.opacity=part(ms,zoneAt[g],150).toFixed(3)});
  // Sample new stars in short groups. A skipped opening never plays the missed notes.
  const nextBeat=Math.floor(Math.max(0,ms-RUN0)/210);
  if(t<1&&lit>lastLit&&nextBeat!==beat){
   beat=nextBeat;
   const i=dated[lit-1]??undated[lit-dated.length-1];
   cue('birth',beat,2*spots[i].u/W-1);
  }
  lastLit=lit;
  count.textContent=String(lit);
  line1.style.clipPath='inset(-20% '+((1-outCubic(part(ms,120,380)))*100).toFixed(2)+'% -20% 0)';
  line2.style.clipPath='inset(-20% '+((1-outCubic(part(ms,260,380)))*100).toFixed(2)+'% -20% 0)';
  // Under the title the calendar runs, then gives its place to the sentence.
  while(dk<dated.length&&born[dated[dk]]<=ms)dk++;
  const text=ms>=WAVE0&&undated.length?'and '+undated.length+' more':dated.length?MONTHS[data[dated[Math.max(0,dk-1)]].born[0]-1]:'';
  if(text!==said)when.textContent=said=text;
  when.style.opacity=(part(ms,RUN0-80,140)*(1-part(ms,END+20,150))).toFixed(3);
  const s=outCubic(part(ms,END+180,260));say.style.opacity=s.toFixed(3);say.style.visibility=s?'':'hidden';say.style.translate='0 '+((1-s)*14).toFixed(1)+'px';
  {const g=part(ms,END+200,300);dock.style.opacity=g>0?1:0;dock.style.scale=backOut(g).toFixed(3)}
  // The whole map settles back a little as it lights.
  space.style.transformOrigin=box.cx+'px '+box.cy+'px';space.style.scale=(1+.06*(1-outCubic(t))).toFixed(4);
 },()=>{
  opening=false;count.textContent=total;when.textContent='';
  nodes.forEach(el=>el.style.setProperty('--pop',''));links.forEach(el=>el.style.transform=el.style.opacity='');tags.forEach(el=>el.firstChild.style.opacity='');
  line1.style.clipPath=line2.style.clipPath=say.style.opacity=say.style.visibility=say.style.translate=when.style.opacity=space.style.transformOrigin=space.style.scale='';
  dock.style.opacity=dock.style.scale='';
  greet();nap(idle);
 });
}
// A pointer already resting on the map is answered as soon as the map has come to rest.
function greet(){
 if(!mouseAt||opened>=0||anim||scrub)return;
 const under=document.elementFromPoint(mouseAt[0],mouseAt[1]);if(under&&stage.contains(under))answer(mouseAt[2],under);
}
let begun=false;
const show=()=>{if(begun)return;begun=true;requestAnimationFrame(()=>{if(!location.hash&&opened<0&&!isOpen())open();stage.classList.add('ready')})};
document.fonts.ready.then(()=>{nameFont=named=true;measureNames();measure();show()});
setTimeout(()=>{if(!named){named=true;measure();show()}},900);
search();
route();
// For the checks: read the state, or hold a transition at any point.
// ---------- Left alone, the map shows what it does: it glides to a project, waits there, and comes back ----------
// It is the tour playing itself, up to three projects per quiet spell, and it gives way the moment the visitor stirs.
// It touches nothing else: no address, no history, no focus. It never runs under reduced motion, nor for an automated
// browser, whose screenshot must not catch the map mid-flight.
const featured=data.map((p,i)=>p.featured?i:-1).filter(i=>i>=0);
let idle=still||navigator.webdriver||!featured.length?0:5000,demo=false,ending=false,leg=0,napping=0,shownNow=0,lastXY=null,queue=[];
const atHome=()=>opened<0&&at<0&&!opening&&!isOpen()&&!location.hash&&Math.abs(view.s-fit.s)<fit.s*.005&&Math.hypot(view.x-fit.x,view.y-fit.y)*fit.s<2;
const quiet=()=>document.visibilityState==='visible'&&!anim&&!chase&&!scrub&&!dragging&&!touches.size&&!document.activeElement?.matches?.('input');
// Enabling sound on the overview can replay the formation without moving a visitor out of a project.
addEventListener('journal:replay',()=>{
 if(still||!stage.classList.contains('ready')||isOpen()||opened>=0||location.hash)return;
 if(opening)finish();
 if(atHome()&&quiet()){setHover(-1);setZone(-1);open()}
});
function nap(ms){clearTimeout(napping);napping=0;if(idle&&ms>0)napping=setTimeout(wake,ms)}
function wake(){
 napping=0;
 if(!atHome()||!quiet()){nap(idle*2.4);return}
 if(shownNow>=3)return;
 if(!queue.length){queue=[...featured];for(let k=queue.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[queue[k],queue[j]]=[queue[j],queue[k]]}}
 const i=queue.pop(),my=++leg;demo=true;shownNow++;
 setHover(-1);setZone(-1);ptr=null;swell();
 fly(centred(i),1500,()=>{
  if(my!==leg)return;
  setAt(i);const tile=tileOf(i);tile.dataset.cue=fine?'Click to open':'Tap to open';tile.classList.add('cue');
  if(ending){rest();return}
  napping=setTimeout(()=>{
   if(my!==leg)return;
   setAt(-1);fly(fit,1200,()=>{if(my!==leg)return;if(ending)rest();else{demo=false;greet();nap(1800)}});
  },3400);
 });
}
// The visitor stirred. A press, a key or a scroll takes the camera over in the same frame, wherever it is. A mouse that only
// moved lets the move in progress arrive, so the map never rests half way: at the project, which then stays, or back home.
function rest(){demo=ending=false;shownNow=0;greet();nap(idle*2.4)}
function quit(soft=false){
 if(soft&&demo&&anim){ending=true;return}
 const was=demo;leg++;demo=ending=false;shownNow=0;clearTimeout(napping);napping=0;
 if(was&&halt)halt();
 nap(idle*2.4);
}
for(const type of ['pointerdown','wheel','keydown','touchstart'])addEventListener(type,()=>quit(),{capture:true,passive:true});
// A still pointer can be sent a move when the map slides under it; only a real change of place counts.
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return;
 const was=lastXY;lastXY=[e.clientX,e.clientY];
 if(!was||Math.hypot(was[0]-e.clientX,was[1]-e.clientY)<2)return;
 quit(true);
},{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>quit());
window.atlas={idle(ms){idle=still?0:Math.max(0,+ms||0);quit()},view,get state(){return {demo,opening,zoned,opened,dive,at,hovered,tileT,tileK,sTile,sMax,fit:{...fit},box:{...box},W,H,busy:!!anim||!!scrub||!!chase}},spots:()=>spots,names:()=>showAt.map((z,i)=>[z/fit.s,side[i]]),toScreen,centred,
 hold(i,p){finish();if(opened<0&&diving!==i)fill(i);diving=i;setDive(p)},finish};
