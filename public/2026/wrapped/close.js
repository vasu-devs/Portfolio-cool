// Close up: one wall of the same building at night, with windows you can look into. The depth is real. Every sheet knows how far behind the glass it stands,
// lamps light the walls, the floor and the people, and people throw shadows. Units: a window is 760 x 640 and a laptop screen is 1600 across. y goes down, z goes in.
const EYE = 1300, REVEAL = 46, LAMPS = 12; // how far away we stand; how thick the wall is; how many windows can light the wall at once
let MIDX = 380, MIDY = 300, GROUND = 646; // for the room being drawn: the point of its window we look at, and where its floor is
const CVS = `#version 300 es
in vec2 q;uniform vec4 uR,uM,uV;uniform vec3 uE;uniform float uZ;uniform vec2 uCam,uS;out vec2 uv,P,w;
void main(){uv=q;vec2 l=(q-.5)*uR.zw;P=uR.xy+uR.zw*.5+vec2(uM.x*l.x+uM.y*l.y,uM.z*l.x+uM.w*l.y);w=uE.xy+(P-uE.xy)*(uE.z/(uE.z+uZ));vec2 c=uV.xy+(w-uCam)*uV.z;gl_Position=vec4(c/uS*vec2(2,-2)+vec2(-1,1),0,1);}`;
const SOFT = `vec3 soft(vec3 c){float m=max(c.r,max(c.g,c.b));return m<.62?c:c*(.62+.46*(1.-exp(-(m-.62)/.46)))/m;}`; // bright things ease off instead of clipping, so no light ends in a hard ring
const CFS = `#version 300 es
precision highp float;in vec2 uv,P,w;out vec4 o;uniform float t;uniform vec3 uE,uAm,uLc[3],uNc[${LAMPS}],uNa;uniform vec4 uL[3],uN[${LAMPS}],uO;uniform float uNk;${NOISE}
${SOFT}
// a lamp's light on something at p that faces n; and the light that windows spill on the outside wall
float fall(int i,vec3 p,vec3 n,float wr){vec3 d=uL[i].xyz-p;float r=uL[i].w;if(r<=0.)return 0.;float q=dot(d,d),f=1./(1.+q/(r*r));return f*f*(wr<0.?1.:clamp((dot(n,d)*inversesqrt(q+1.)+wr)/(1.+wr),0.,1.));}
vec3 spill(vec2 p){vec3 s=uNa;for(int i=0;i<${LAMPS};i++){if(uNc[i].r<=0.)continue;vec2 q=clamp(p,uN[i].xy,uN[i].zw),d=p-q;d.y*=d.y>0.?.86:1.2;float r=length(d)*uNk;s+=uNc[i]*(.62*exp(-r/50.)+.40*exp(-r/200.)+.15*exp(-r/620.));}return s;}
`;
const pRoom = prog(CVS, CFS + `uniform vec4 uX,uTr,uQ;uniform float uB,uQz,uQb,uQa,uFl,uWet;uniform sampler2D T,U,V;uniform vec3 uCs,uCc,uCr;uniform vec4 uSea;
float ripple(vec2 p){vec2 q=mod(p*6.2832,6.2832)-250.,i=q;float c=1.;for(int n=0;n<4;n++){float T=t*.55*(1.-3.5/float(n+1));i=q+vec2(cos(T-i.x)+sin(T+i.y),sin(T-i.y)+cos(T+i.x));c+=1./length(vec2(q.x/(sin(i.x+T)/.005),q.y/(cos(i.y+T)/.005)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}
float shade(vec3 p,int i){vec3 l=uL[i].xyz;float k=(uQz-p.z)/(l.z-p.z);if(uQa<=0.||k<=.004||k>=.996)return 0.;vec2 s=(mix(p,l,k).xy-uQ.xy)/uQ.zw;float b=uQb*k/(1.-k),a=0.;if(s.x<-.2||s.y<-.2||s.x>1.2||s.y>1.2)return 0.;float lod=max(0.,log2(b*.7*float(textureSize(V,0).x)/uQ.z));vec2 e=b*.6/uQ.zw;for(int j=0;j<5;j++){vec2 v=j==4?vec2(0):vec2(j<2?-1.:1.,(j&1)==0?-1.:1.)*e;vec2 c=s+v;if(c.x>0.&&c.y>0.&&c.x<1.&&c.y<1.)a+=textureLod(V,c,lod).a*.2;}return a*uQa;}
void main(){vec2 d=(w-uE.xy)/uE.z;d+=vec2(abs(d.x)<1e-6?1e-6:0.,abs(d.y)<1e-6?1e-6:0.);vec2 g=sign(d),zr=vec2(((d.x>0.?uO.z:uO.x)-w.x)/d.x,((d.y>0.?uO.w:uO.y)-w.y)/d.y);float z=min(zr.x,zr.y);vec3 c=vec3(0),p,n,a;
if(z<${REVEAL}.){p=vec3(w+d*z,z);n=zr.x<zr.y?vec3(-g.x,0,0):vec3(0,-g.y,0);vec3 s=uAm;for(int i=0;i<3;i++)s+=uLc[i]*fall(i,p,n,.7);float e=z/${REVEAL}.;o=vec4(soft(uCr*s*(.50+.62*e*e)),1);return;}
vec2 zw=vec2(((d.x>0.?uX.y:uX.x)-w.x)/d.x,((d.y>0.?uX.w:uX.z)-w.y)/d.y);z=min(min(zw.x,zw.y),uB);p=vec3(w+d*z,z);float gl=0.;
if(z==uB){n=vec3(0,0,-1);a=texture(T,(p.xy-uTr.xy)/uTr.zw).rgb;}else if(zw.x<zw.y){n=vec3(-g.x,0,0);a=uCs*texture(T,vec2(d.x>0.?.992:.008,(p.y-uTr.y)/uTr.w)).rgb;}else if(d.y>0.){n=vec3(0,-1,0);a=texture(U,p.xz/uFl).rgb;gl=1.;}else{n=vec3(0,1,0);a=uCc;}
vec3 m=vec3(min(p.x-uX.x,uX.y-p.x),min(p.y-uX.z,uX.w-p.y),uB-p.z),q=mix(1.-.42*exp(-max(m,0.)/vec3(52)),vec3(1),abs(n));float ao=q.x*q.y*q.z;vec3 s=uAm*ao;for(int i=0;i<3;i++)s+=uLc[i]*fall(i,p,n,.35)*(1.-shade(p,i))*mix(ao,1.,.45);c=a*s;
if(gl>0.&&uWet>0.){vec3 r=vec3(p.x+d.x*(uB-p.z),p.y-d.y*(uB-p.z),uB);vec3 k=vec3(0);for(int i=0;i<3;i++)k+=uLc[i]*fall(i,r,vec3(0,0,-1),.35);vec3 b=textureLod(T,(r.xy-uTr.xy)/uTr.zw,2.).rgb;c+=b*(k+uAm)*uWet*(.35+.65*pow(1.-abs(normalize(vec3(d,1)).y),3.));}
if(uSea.a>0.){vec2 k=abs(n.z)>.5?p.xy:abs(n.y)>.5?p.xz:p.zy;c*=1.+1.7*ripple(k/330.)*(n.y>.5?0.:1.);c=mix(c,uSea.rgb,uSea.a*(.25+.75*p.z/uB));}
o=vec4(soft(c),1);}`);
const pSheet = prog(CVS, CFS + `uniform sampler2D T;uniform vec4 uR,uM;uniform float uZ,uRim,uA,uEm,uIn,uOut,uFw,uRk;uniform vec3 uTi;
void main(){vec4 c=texture(T,uv);float a=c.a,m=1.;if(uIn>0.){vec2 v=w+(w-uE.xy)/uE.z*min(uIn,uZ),e=min(min(v,w)-uO.xy,uO.zw-max(v,w));m=clamp(min(e.x,e.y)/uFw+.5,0.,1.);if(m<=0.)discard;}
vec3 p=vec3(P,uZ),s=uAm,r=vec3(0);if(uOut>0.)s=spill(w)*uOut*(.95+.09*vn(w*.35)*vn(w*.045+9.));else for(int i=0;i<3;i++){float f=fall(i,p,vec3(0),-1.);if(f<=0.)continue;s+=uLc[i]*f;if(uRim>0.){vec2 g=normalize(uL[i].xy-P+1e-3),h=vec2(uM.x*g.x+uM.z*g.y,uM.y*g.x+uM.w*g.y)/uR.zw;float n1=a-min(a,texture(T,uv+h*uRim).a),n2=a-min(a,textureLod(T,uv+h*uRim*3.4,2.6).a);r+=uLc[i]*f*(n1*1.5+n2*.34)*smoothstep(2.,24.,distance(uL[i].xy,P));}}
o=vec4(soft(c.rgb*(s*(1.-uEm)+uEm)*uTi+r*uRk)*m,a*m)*uA;}`);
const pWall = prog(CVS, CFS + `uniform sampler2D T,U;uniform vec3 uCo;uniform float uInk,uDay;
void main(){vec2 s=w/760.;float k=.0034,g=texture(T,s,1.5).r,lo=texture(T,s,4.6).r-.52,hi=texture(T,s,.7).r-texture(T,s,3.2).r;vec2 b=vec2(texture(T,s+vec2(k,0),1.3).r-texture(T,s-vec2(k,0),1.3).r,texture(T,s+vec2(0,k),1.3).r-texture(T,s-vec2(0,k),1.3).r);vec3 l=uNa;
for(int i=0;i<${LAMPS};i++){if(uNc[i].r<=0.)continue;vec2 q=clamp(w,uN[i].xy,uN[i].zw),d=w-q,e=normalize(w-(uN[i].xy+uN[i].zw)*.5);d.y*=d.y>0.?.86:1.2;float r=length(d)*uNk;l+=uNc[i]*(.62*exp(-r/50.)+.40*exp(-r/200.)+.15*exp(-r/620.))*clamp(1.+dot(b,e)*.55,.7,1.35);}
if(uInk>0.){vec4 x=texture(U,uv)*(.93+.10*g);vec3 m=mix(l,vec3(.98,.93,.88)*(.80+.20*min(1.,dot(l,vec3(.5))))+l*.12,max(x.r,x.g)>.45*x.a?.9:.2);o=vec4(x.rgb*m,x.a)*uInk;return;} // words painted on the plaster
o=vec4(uCo*(.985+mix(.16,.07,uDay)*lo+mix(.12,.085,uDay)*hi)*l*(1.+uDay*.13*dot(b,vec2(-.5,-.85))),1);}`); // a fine grain and the faintest stains; any more relief than this and the wall reads as cloth

// thousands of small squares in one go, for dust and for dots. Each is four numbers: x, y, how wide, and its colour as one number
const pDots = prog(`#version 300 es
in vec4 q;uniform vec4 uV;uniform vec3 uE,uTo;uniform float uZ,uPx;uniform vec2 uCam,uS,uAt;flat out vec3 k;flat out float s;out vec2 w;${SOFT}
void main(){vec2 P=uTo.xy+(uAt+q.xy-uTo.xy)*uTo.z;w=uE.xy+(P-uE.xy)*(uE.z/(uE.z+uZ));vec2 c=uV.xy+(w-uCam)*uV.z;gl_Position=vec4(c/uS*vec2(2,-2)+vec2(-1,1),0,1);s=q.z*uPx;gl_PointSize=s+1.;k=soft(vec3(floor(q.w/65536.),mod(floor(q.w/256.),256.),mod(q.w,256.))/255.);}`, `#version 300 es
precision highp float;flat in vec3 k;flat in float s;in vec2 w;out vec4 o;uniform vec4 uO;uniform vec3 uE;uniform float uIn,uZ,uPx;
void main(){vec2 d=(gl_PointCoord-.5)*(s+1.),e=clamp(s*.5+.5-abs(d),0.,min(1.,s));float a=e.x*e.y;if(uIn>0.){vec2 g=w+d/uPx,v=g+(g-uE.xy)/uE.z*min(uIn,uZ),h=min(min(v,g)-uO.xy,uO.zw-max(v,g));a*=clamp(min(h.x,h.y)*uPx+.5,0.,1.);}o=vec4(k*a,a);}`);
const dvao = gl.createVertexArray(), dbuf = gl.createBuffer(); gl.bindVertexArray(dvao); gl.bindBuffer(gl.ARRAY_BUFFER, dbuf); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.bindVertexArray(vao);
const ink = c => { const [r, g, b] = hex(c); return r * 65536 + g * 256 + b; };

// ---------- sheets of drawing, and where they stand ----------
const stand = () => [C.open, MIDX, MIDY, GROUND], standAt = a => { [C.open, MIDX, MIDY, GROUND] = a; };
const sheet = (w, h, q, f, mip = true) => { // drawn when it's first looked at, or in a spare moment before that, as if from where we stood when it was asked for
  const here = stand(), S = { w, h, q }; return Object.defineProperty(S, 'T', { get: lazy(BY, () => { const now = stand(); standAt(here); const g = canvas(w, h, q); f(g); const T = tex(0, 0, g.canvas, mip); if (S.tiled) tiled(T); spent(g.canvas); standAt(now); return T; }) });
}, tiled = T => { gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, T); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.REPEAT); }, pen = S => S.g || (S.g = canvas(S.w, S.h, S.q)); // a sheet keeps no canvas of its own; one that is drawn again and again asks for a pen
function outline(g, k, x, y, h, fill, flip) { // a traced person or animal, feet (or lowest point) at y, x at the middle
  const [W, H, d] = OUTLINE[k], s = h / H; g.save(); g.translate(x, y - h); g.scale(flip ? -s : s, s); g.translate(-W / 2, 0); g.translate(0, H); g.scale(.1, -.1); g.fillStyle = fill; g.fill(OUTLINE[k].path || (OUTLINE[k].path = new Path2D(d))); g.restore();
}
const deep = z => (EYE + z) / EYE; // things are placed by where they look to be through the window, then pushed back to their real spot
const back = (x, y, z) => [MIDX + (x - MIDX) * deep(z), MIDY + (y - MIDY) * deep(z)], seen = (x, y, z) => [MIDX + (x - MIDX) / deep(z), MIDY + (y - MIDY) / deep(z)], foot = z => seen(0, GROUND, z)[1];

// ---------- the wall ----------
let C;
function closeSetup() {
  const U = L.big ? Math.min(L.H / 900, L.W / 1600) : Math.min(L.W / 696, L.H / 1185), H = L.H / U, W = L.W / U, d = Z * U * L.d; // U: screen units for one unit of wall
  C = { U, H, W, d, step: Math.max(1000, H + 100) + (L.big ? 0 : 60), open: L.big ? [0, 0, 760, 640] : [70, 0, 690, 640], rooms: [], paint: [], frames: {} };
  C.home = L.big ? [L.W * .5 + 322 * U, L.H * .5 - 22 * U] : [L.W * .5, Math.max(378 * U, L.H * .335)]; // where the big window sits on the screen
  BY = LIT0 - 1.5; const bare = sheet(1, 1, 1, g => box(g, 0, 0, 1, 1, '#858585'), false); C.plaster = picture('plaster', PLASTER, BY, () => bare.T, false, tiled); // until the grain has come, the wall is plain
  C.ledge = sheet(400, 64, d * .7, g => { box(g, 0, 0, 400, 5, '#e2d6f0'); box(g, 0, 5, 400, 27, '#a396c6'); box(g, 0, 32, 400, 5, '#6c6094'); g.fillStyle = grad(g, 0, 37, 0, 64, 'rgba(12,6,36,.55)', 'rgba(12,6,36,0)'); g.fillRect(0, 37, 400, 27); });
  C.air = sheet(256, 256, 1, g => { const q = g.createRadialGradient(128, 128, 0, 128, 128, 128); for (let i = 0; i <= 24; i++) { const x = i / 24; q.addColorStop(x, `rgba(255,255,255,${(Math.exp(-x * x * 5.2) * (1 - x * x)).toFixed(4)})`); } g.fillStyle = q; g.fillRect(0, 0, 256, 256); });
  C.gecko = sheet(60, 130, d, g => { g.translate(30, 0); outline(g, 'gecko', 0, 124, 112, '#2a1c3c'); });
}
function frame(w, h) { // the plaster band, the sill, the hood and the steel frame for a window w by h
  const k = w + 'x' + h, d = C.d; if (C.frames[k]) return C.frames[k];
  return C.frames[k] = {
    band: sheet(w + 100, h + 120, d, g => { g.translate(50, 60); const b = 30, f = (a, ...p) => poly(g, a, ...p); g.save(); g.beginPath(); g.rect(-60, -70, w + 120, h + 140); g.rect(0, 0, w, h); g.clip('evenodd'); box(g, -b, -b, w + b * 2, h + b, '#b9aed6'); f('#d9cff0', -b, -b, w + b, -b, w + b - 7, -b + 7, -b + 7, -b + 7); f('#cfc4e8', -b, -b, -b + 7, -b + 7, -b + 7, h, -b, h); f('#8f83b4', w + b, -b, w + b, h, w + b - 7, h, w + b - 7, -b + 7); f('#e9dcef', -5, -5, w + 5, -5, w, 0, 0, 0); f('#d7c8e2', -5, -5, 0, 0, 0, h, -5, h); f('#d7c8e2', w + 5, -5, w, 0, w, h, w + 5, h); g.restore(); }),
    sill: sheet(w + 150, 60, d, g => { g.translate(75, 6); const a = 58; poly(g, '#f3e6ef', -a + 9, 0, w + a - 9, 0, w + a, 11, -a, 11); box(g, -a, 11, w + a * 2, 24, '#a99cc8'); box(g, -a, 11, w + a * 2, 2.5, '#dfd3ee'); box(g, -a, 32, w + a * 2, 3, '#6f6496'); }),
    hood: sheet(w + 210, 86, d, g => { g.translate(105, 0); const a = 50; box(g, -a - 9, 8, w + a * 2 + 18, 30, '#7f74a8'); box(g, -a - 9, 8, w + a * 2 + 18, 3, '#b6abda'); poly(g, '#cdbfe0', -a - 9, 38, w + a + 9, 38, w + a - 6, 66, -a + 6, 66); box(g, -a - 9, 36, w + a * 2 + 18, 3, '#e6d8ea'); }),
    shade: sheet(w + 260, 150, .5, g => { g.translate(130, 0); g.fillStyle = grad(g, 0, 0, 0, 120, 'rgba(14,8,40,.62)', 'rgba(14,8,40,0)'); g.beginPath(); g.moveTo(-46, 0); g.lineTo(w + 46, 0); g.lineTo(w + 72, 120); g.lineTo(-20, 120); g.fill(); }), // it starts behind the hood
    casing: sheet(w, h, d, g => { const b = 13; g.save(); g.beginPath(); g.rect(0, 0, w, h); g.rect(b, b, w - b * 2, h - b * 2 + 6); g.clip('evenodd'); box(g, 0, 0, w, h, '#3f3a4e'); g.restore(); })
  };
}
// words painted on the plaster: rows of [text, size, colour?]
function lettering(rows, w, side = 'left') {
  const h = rows.reduce((a, [, z]) => a + z * 1.18, 0) + 30;
  return sheet(w, h, C.d, g => { g.textBaseline = 'alphabetic'; g.textAlign = side; const x = side === 'left' ? 6 : w / 2; let y = 0; for (const [text, z, c] of rows) { g.font = `400 ${z}px Gambarino`; const k = Math.min(1, (w - 14) / g.measureText(text).width); g.font = `400 ${z * k}px Gambarino`; g.fillStyle = c || '#fff3dc'; g.fillText(text, x, y + z * .86); y += z * 1.18; } });
}
function halves(text, z, wide) { // breaks a line in two where the halves come out most even
  const g = pen(C.air); g.save(); g.font = `400 ${z}px Gambarino`; const v = text.split(' '), len = q => g.measureText(q).width; let rows = [text]; if (len(text) > wide) { let best = 1e9; for (let i = 1; i < v.length; i++) { const two = [v.slice(0, i).join(' '), v.slice(i).join(' ')], m = Math.max(...two.map(len)); if (m < best) { best = m; rows = two; } } } g.restore(); return rows;
}
const paint = (S, x, y, a) => C.paint.push({ S, x, y, a }); // a(T): how far these words have come up, if they weren't there all along
// puts a window on the wall. x, y: its top left corner; open: [left, top, right, bottom] of the hole; mid: the point of it we look straight at
function hang(kind, x, y, open, mid, o = {}) {
  const R = ROOM[kind], [x0, y0, x1, y1] = open, r = { kind, R, x, y, open, mid, floor: y1 + 6, lamps: [], a: 1, s: 0, hood: true, sill: true, ...o }; C.open = open; [MIDX, MIDY] = mid; GROUND = r.floor; r.art = R.build(C.d, r); r.frame = frame(x1 - x0, y1 - y0); C.rooms.push(r); return r;
}

// q: t; cam, the point of the wall in the middle of the screen; eye, the point we stand in front of; zoom; on(room) 0..1 is its light; run(room) is how many seconds since we reached it
function wall(F, q) {
  const { t, cam, eye = cam, zoom = 1 } = q, z = C.U * zoom, mid = [L.W / 2, L.H / 2], hw = L.W / z / 2, hh = L.H / z / 2, night = q.sky || [.25, .23, .60];
  const near = C.rooms.filter(r => { const [x0, y0, x1, y1] = r.open; return r.x + x1 > cam[0] - hw - 420 && r.x + x0 < cam[0] + hw + 420 && r.y + y1 > cam[1] - hh - 420 && r.y + y0 < cam[1] + hh + 420; }).slice(0, LAMPS), seenRooms = near.filter(r => { const [x0, y0, x1, y1] = r.open; return r.x + x1 > cam[0] - hw - 8 && r.x + x0 < cam[0] + hw + 8 && r.y + y1 > cam[1] - hh - 8 && r.y + y0 < cam[1] + hh + 8 && (REC || q.run(r) > -15); }); // at the start of the dive the shops are in view for a moment, far below and all but invisible: live, they aren't worth the wait
  VIEW = { set: 'wall', cam, zoom: z }; C.eye = eye; for (const r of near) { r.s = q.run(r); r.a = r.R.on ? r.R.on(r) : q.on(r); }
  gl.bindVertexArray(vao); onto(F.F, W2, H2); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const nr = [], nc = []; for (let i = 0; i < LAMPS; i++) { const r = near[i]; if (r) { const [x0, y0, x1, y1] = r.open, k = r.glow ?? 1; nr.push(r.x + x0, r.y + y0, r.x + x1, r.y + y1); nc.push(...(r.R.spill?.call ? r.R.spill(r.s) : r.R.spill || [1, .7, .4]).map(v => v * r.a * k)); } else { nr.push(0, 0, 0, 0); nc.push(0, 0, 0); } }
  const ready = new Set(), start = p => { use(p); if (!ready.has(p)) { ready.add(p); gl.uniform1f(p.l('t'), t); gl.uniform3f(p.l('uE'), eye[0], eye[1], EYE); gl.uniform4f(p.l('uV'), mid[0], mid[1], z, 0); gl.uniform2f(p.l('uCam'), cam[0], cam[1]); gl.uniform2f(p.l('uS'), L.W, L.H); gl.uniform3f(p.l('uNa'), ...night); gl.uniform1f(p.l('uNk'), q.tight || 1); gl.uniform4fv(p.l('uN'), nr); gl.uniform3fv(p.l('uNc'), nc); } gl.uniform4f(p.l('uM'), 1, 0, 0, 1); return p; };
  const quad = (p, x, y, w, h, d) => { gl.uniform4f(p.l('uR'), x, y, w, h); gl.uniform1f(p.l('uZ'), d); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  { const p = start(pWall); bind(p, 'T', C.plaster(), 0); bind(p, 'U', C.air.T, 1); gl.uniform1f(p.l('uInk'), 0); gl.uniform1f(p.l('uDay'), q.sky ? 1 : 0); gl.uniform3f(p.l('uCo'), ...(q.paint || [.66, .55, .56])); quad(p, cam[0] - hw - 20, cam[1] - hh - 20, hw * 2 + 40, hh * 2 + 40, 0); for (const { S, x, y, a } of C.paint) { if (y > cam[1] + hh || y + S.h < cam[1] - hh) continue; const v = (a ? a(q.at ?? 1e9) : 1) * (q.words ?? 1); if (v < .004) continue; bind(p, 'U', S.T, 1); gl.uniform1f(p.l('uInk'), v); quad(p, x, y, S.w, S.h, 0); } }
  // a sheet of drawing. In a room x, y is where it looks to be through the window; outside it is where it is
  const dots = (r, S, d) => { // x, y are where each one looks to be through the window; at the glass or in front of it, where it is
    const p = start(pDots), [x0, y0, x1, y1] = r.open; gl.uniform3f(p.l('uTo'), r.x + MIDX, r.y + MIDY, d > 0 ? deep(d) : 1); gl.uniform1f(p.l('uZ'), d); gl.uniform1f(p.l('uPx'), z * W2 / L.W); gl.uniform4f(p.l('uO'), r.x + x0, r.y + y0, r.x + x1, r.y + y1); gl.uniform1f(p.l('uIn'), d > 0 ? REVEAL : 0); gl.uniform2f(p.l('uAt'), r.x, r.y);
    gl.bindVertexArray(dvao); gl.bindBuffer(gl.ARRAY_BUFFER, dbuf); gl.bufferData(gl.ARRAY_BUFFER, S.dots.subarray(0, S.n * 4), gl.STREAM_DRAW); gl.drawArrays(gl.POINTS, 0, S.n); gl.bindVertexArray(vao);
  };
  const put = (r, S, x, y, d, o = {}) => {
    if (S.dots) { if (S.n) dots(r, S, d); return; }
    const p = start(pSheet), out = (d <= 0 || o.out) && !o.lit, k = out || o.lit ? 1 : deep(d), [X, Y] = out || o.lit ? [x, y] : back(x, y, d), sx = (o.sx ?? 1) * (o.flip ? -1 : 1), sy = o.sy ?? 1, c = Math.cos(o.turn || 0), s = Math.sin(o.turn || 0), M = [c * sx, -s * sy, s * sx, c * sy], px = (o.px ?? S.w / 2) * k, py = (o.py ?? S.h / 2) * k, dx = S.w * k / 2 - px, dy = S.h * k / 2 - py, cx = X + px + M[0] * dx + M[1] * dy, cy = Y + py + M[2] * dx + M[3] * dy;
    bind(p, 'T', S.T, 0); gl.uniform4f(p.l('uM'), ...M); { const [x0, y0, x1, y1] = r.open || [0, 0, 0, 0]; gl.uniform4f(p.l('uO'), r.x + x0, r.y + y0, r.x + x1, r.y + y1); } gl.uniform1f(p.l('uA'), o.a ?? 1); gl.uniform1f(p.l('uEm'), o.em || 0); gl.uniform1f(p.l('uRim'), (o.rim || 0) * k); gl.uniform1f(p.l('uRk'), o.rk ?? 1); gl.uniform1f(p.l('uIn'), out || o.lit ? 0 : REVEAL); gl.uniform1f(p.l('uOut'), out ? (o.out || 1) : 0); gl.uniform1f(p.l('uFw'), 1 / (z * Z * L.d)); gl.uniform3f(p.l('uTi'), ...(o.tint || ONE)); if (!out) light(p, r);
    if (o.add) gl.blendFunc(gl.ONE, gl.ONE); quad(p, r.x + cx - S.w * k / 2, r.y + cy - S.h * k / 2, S.w * k, S.h * k, d); if (o.add) gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  };
  const light = (p, r) => { const l = [], c = []; for (let i = 0; i < 3; i++) { const q = r.lamps[i]; if (q) { const [X, Y] = back(q[0], q[1], q[2]); l.push(r.x + X, r.y + Y, q[2], q[3]); c.push(...q[4].map(v => v * (q[5] ?? r.a))); } else { l.push(0, 0, 0, 0); c.push(0, 0, 0); } } gl.uniform4fv(p.l('uL'), l); gl.uniform3fv(p.l('uLc'), c); const m = r.R.amb || [.16, .14, .24]; gl.uniform3f(p.l('uAm'), ...m.map((v, i) => lerp([.030, .028, .075][i], v, r.a))); };
  for (const r of seenRooms) {
    const A = r.art, R = r.R, [x0, y0, x1, y1] = r.open; C.open = r.open; [MIDX, MIDY] = r.mid; GROUND = r.floor; r.lamps = R.lamps(r.s, t, r); // the room itself
    const p = start(pRoom), B = R.deep || 520, wide = r.pad ?? 40, X0 = r.x + x0 - wide, X1 = r.x + x1 + wide, Y0 = r.y + y0 - 10, Y1 = r.y + r.floor; light(p, r); bind(p, 'T', A.back.T, 0); bind(p, 'U', A.floor.T, 1); bind(p, 'V', (A.cast || A.back).T, 2); gl.uniform4f(p.l('uO'), r.x + x0, r.y + y0, r.x + x1, r.y + y1); gl.uniform4f(p.l('uX'), X0, X1, Y0, Y1); gl.uniform1f(p.l('uB'), B); { const k = deep(B), [ax] = back(A.back.at ?? MIDX - A.back.w / 2, 0, B); if (A.back.fit) gl.uniform4f(p.l('uTr'), X0, Y0, X1 - X0, Y1 - Y0); else gl.uniform4f(p.l('uTr'), r.x + ax, Y0, A.back.w * k, Y1 - Y0); }
    if (A.cast) { const c = A.castAt, k = deep(c[2]), [cx, cy] = back(c[0], c[1], c[2]); gl.uniform4f(p.l('uQ'), r.x + cx, r.y + cy, A.cast.w * k, A.cast.h * k); gl.uniform1f(p.l('uQz'), c[2]); } gl.uniform1f(p.l('uQa'), A.cast ? (R.dark ?? .8) * (r.cast ?? 1) : 0); gl.uniform1f(p.l('uQb'), R.soft || 16); gl.uniform1f(p.l('uFl'), A.floor.size || 300); gl.uniform1f(p.l('uWet'), R.wet ?? .16); gl.uniform3f(p.l('uCs'), ...(R.side || [.82, .82, .86])); gl.uniform3f(p.l('uCc'), ...(R.ceil || [.72, .66, .66])); gl.uniform3f(p.l('uCr'), ...(R.jamb || [.86, .74, .80]));
    gl.uniform4f(p.l('uSea'), ...(R.sea || [0, 0, 0, 0]).map((v, i) => i < 3 ? v * lerp(.15, 1, r.a) : v)); quad(p, r.x + x0 - 1, r.y + y0 - 1, x1 - x0 + 2, y1 - y0 + 2, 0);
    R.draw((S, x, y, d, o) => put(r, S, x, y, d, o), r, r.s, t); if (r.casing !== false) { const [cx, cy] = seen(x0, y0, 40); put(r, r.frame.casing, cx, cy, 40, { sx: 1 / deep(40), sy: 1 / deep(40), px: 0, py: 0, rim: 3, rk: .8 }); }
  }
  for (const e of C.ledges || []) { const [y, k = 1] = [].concat(e); if (Math.abs(y - cam[1]) < hh + 70) put({ x: 0, y }, C.ledge, cam[0] - hw - 30, 0, 0, { out: 1, sx: (hw * 2 + 60) / 400, px: 0, sy: k, py: 0 }); } // a ledge is a height on the wall, or a height and how thick it is
  for (const r of seenRooms) { const [x0, y0, x1, y1] = r.open, f = r.frame; C.open = r.open; [MIDX, MIDY] = r.mid; GROUND = r.floor; if (r.hood) put(r, f.shade, x0 - 130, y0 - 40, 0, { out: 1, a: .8 }); if (r.band !== false) put(r, f.band, x0 - 50, y0 - 60, 0, { out: .66 }); if (r.hood) put(r, f.hood, x0 - 105, y0 - 98, 0, { out: .62 }); if (r.sill) put(r, f.sill, x0 - 75, y1 - 6, 0, { out: .80 }); if (r.R.outside) r.R.outside((S, x, y, o) => put(r, S, x, y, 0, { lit: 1, ...o }), r, r.s, t); }
  if (q.after) q.after((S, x, y, o) => put({ x: 0, y: 0 }, S, x, y, 0, { out: 1, ...o }));
}
