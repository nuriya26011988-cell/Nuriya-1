/* «Каспий екінші Арал бола ма?» — 16:9 animated science documentary for ЗЕРТТЕУШІ СТИКМЕН.
   Uses kit.js / shots.js / style.js / moon.js helpers (P, G, T, label, bigT, sfx, head, hand, arm, legs, vestOutfit, rot, bobA, rain, cloud, stars, grass, hatch, blob, vgrad, vignette). */
const K={sea1:'#1590e8',sea2:'#0d6fc4',seaL:'#7fdcff',sand:'#ffcf6b',sandD:'#e8a93f',salt:'#fff3d6',sky1:'#3fb7ff',sky2:'#c9f2ff',ink:'#161616',red:'#e5483b',gold:'#ffcf3f',green:'#4fa35a',cotton:'#f4f4f4'};

/* v2 bright style: cover-like face — big black eyes with a highlight, bold brows, clear emotion */
const EMO={scared:'shock',worried:'worry',happy:'happy',curious:'calm',focus:'focus',calm:'calm',think:'focus'};
head=function(cx,cy,r,mood='curious',look=[0,0],big=false){
  const e=EMO[mood]||'calm', lx=look[0]*r*.5, ly=look[1]*r*.5, ex=.34*r, ey=cy-.04*r+ly, w=r1(.075*r);
  const er={shock:[.15,.2],worry:[.12,.16],happy:[.12,.15],calm:[.12,.16],focus:[.11,.13]}[e];
  const eye=x=>`<g class="blink"><ellipse cx="${r1(x+lx)}" cy="${r1(ey)}" rx="${r1(er[0]*r)}" ry="${r1(er[1]*r)}" fill="${INK}"/><circle cx="${r1(x+lx-.04*r)}" cy="${r1(ey-.06*r)}" r="${r1(.045*r)}" fill="#fff"/></g>`;
  let br='';
  for(const sd of [-1,1]){const x=cx+sd*ex+lx;let d;
    if(e==='shock') d=`M${r1(x-.17*r)},${r1(ey-.38*r)} Q${r1(x)},${r1(ey-.56*r)} ${r1(x+.17*r)},${r1(ey-.40*r)}`;
    else if(e==='worry') d=`M${r1(x-sd*.2*r)},${r1(ey-.44*r)} Q${r1(x)},${r1(ey-.33*r)} ${r1(x+sd*.16*r)},${r1(ey-.28*r)}`;
    else if(e==='focus') d=sd<0?`M${r1(x-.17*r)},${r1(ey-.3*r)} L${r1(x+.17*r)},${r1(ey-.3*r)}`:`M${r1(x-.16*r)},${r1(ey-.36*r)} Q${r1(x)},${r1(ey-.5*r)} ${r1(x+.17*r)},${r1(ey-.4*r)}`;
    else d=`M${r1(x-.16*r)},${r1(ey-.32*r)} Q${r1(x)},${r1(ey-.43*r)} ${r1(x+.16*r)},${r1(ey-.34*r)}`;
    br+=`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`;}
  const mx=cx+lx*.6, my=cy+.42*r+ly*.4; let m;
  if(e==='shock') m=`<ellipse cx="${r1(mx)}" cy="${r1(my)}" rx="${r1(.17*r)}" ry="${r1(.22*r)}" fill="#5a1414" stroke="${INK}" stroke-width="${w}"/><ellipse cx="${r1(mx)}" cy="${r1(my+.12*r)}" rx="${r1(.1*r)}" ry="${r1(.06*r)}" fill="#ef5b5b"/>`;
  else if(e==='worry') m=`<path d="M${r1(mx-.24*r)},${r1(my)} q${r1(.06*r)},${r1(-.08*r)} ${r1(.12*r)},0 t${r1(.12*r)},0 t${r1(.12*r)},0 t${r1(.12*r)},0" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  else if(e==='happy') m=`<path d="M${r1(mx-.26*r)},${r1(my-.08*r)} Q${r1(mx)},${r1(my-.02*r)} ${r1(mx+.26*r)},${r1(my-.08*r)} Q${r1(mx)},${r1(my+.32*r)} ${r1(mx-.26*r)},${r1(my-.08*r)}Z" fill="#5a1414" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`;
  else if(e==='focus') m=`<path d="M${r1(mx-.14*r)},${r1(my)} H${r1(mx+.14*r)}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`;
  else m=`<path d="M${r1(mx-.18*r)},${r1(my-.04*r)} Q${r1(mx)},${r1(my+.12*r)} ${r1(mx+.18*r)},${r1(my-.04*r)}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`;
  const blush=(e==='happy'||e==='shock')?`<ellipse cx="${r1(cx-.56*r)}" cy="${r1(cy+.24*r)}" rx="${r1(.11*r)}" ry="${r1(.06*r)}" fill="#ff8a8a" opacity=".55"/><ellipse cx="${r1(cx+.56*r)}" cy="${r1(cy+.24*r)}" rx="${r1(.11*r)}" ry="${r1(.06*r)}" fill="#ff8a8a" opacity=".55"/>`:'';
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="${r1(.07*r)}"/>`+blush+br+eye(cx-ex)+eye(cx+ex)+m;
};
/* bright animated backdrop: saturated gradient + slowly turning light rays + floating sparkles */
let _bgN=0;
function brightBg(c1,c2,ray='#fff',op=.14,cx=960,cy=540){const id='bb'+(_bgN++);let d='';
  for(let i=0;i<20;i++){const a=i/20*Math.PI*2,w=.07;d+=`M0,0 L${r1(Math.cos(a-w)*1500)},${r1(Math.sin(a-w)*1500)} L${r1(Math.cos(a+w)*1500)},${r1(Math.sin(a+w)*1500)}Z `}
  let sp='';for(let i=0;i<14;i++){const x=(i*397+120)%1920,y=(i*263+90)%1080,r=4+(i%3)*3;
    sp+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".5"><animate attributeName="cy" values="${y};${y-60};${y}" dur="${5+i%4}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".15;.6;.15" dur="${3+i%3}s" repeatCount="indefinite"/></circle>`}
  return `<defs><radialGradient id="${id}" cx="${r1(cx/19.2)}%" cy="${r1(cy/10.8)}%" r="75%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#${id})"/>`+
    `<g transform="translate(${cx},${cy})"><path d="${d}" fill="${ray}" opacity="${op}"><animateTransform attributeName="transform" type="rotate" values="0;18" dur="40s" repeatCount="indefinite"/></path></g>`+sp;}
const HF2="Montserrat, 'Arial Black', sans-serif";
const sky=(id='sk3',a=K.sky1,b=K.sky2)=>`<defs>${vgrad(id,a,b)}</defs><rect width="1920" height="1080" fill="url(#${id})"/>`;
const sunC=(x,y,r=80)=>`<g><circle cx="${x}" cy="${y}" r="${r*1.9}" fill="#fff3b0" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f" stroke="${INK}" stroke-width="6"/><g>${P(Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `M${r1(x+Math.cos(a)*(r+18))},${r1(y+Math.sin(a)*(r+18))} L${r1(x+Math.cos(a)*(r+50))},${r1(y+Math.sin(a)*(r+50))}`}).join(' '),{s:'#e0a800',w:8})}${rot(x,y,30,12)}</g></g>`;
const waves=(y,n=3,col='#d7ecfa',w=4,dur=1.6)=>Array.from({length:n},(_,k)=>`<g>${P(Array.from({length:26},(_,i)=>`M${i*80-80+(k%2)*40},${y+k*42} q20,-12 40,0 t40,0`).join(' '),{s:col,w,o:.75})}<animateTransform attributeName="transform" type="translate" values="0 0;-80 0" dur="${dur-k*.2}s" repeatCount="indefinite"/></g>`).join('');
const chip=(t,w=0)=>label(330,120,t,'#fff','#1f5f7a',-2,w);   // fact counter chip, top-left (clear of the brand badge)
/* hero: Зерттеуші Стикмен — explorer vest, white round head, animated limbs (SMIL pivots) */
function explorer(x,y,s=1,o={}){
  const items={lupa:`<g transform="translate(150,-410)"><path d="M-20,30 L-60,90" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><circle r="46" fill="#dfeaf1" fill-opacity=".85" stroke="#4a4a4a" stroke-width="11"/><path d="M-24,-18 q10,-18 30,-20" stroke="#fff" stroke-width="6" fill="none"/></g>`,
    map:`<g transform="translate(-235,-250)"><rect x="-80" y="-70" width="150" height="140" fill="#e6cf9f" stroke="${INK}" stroke-width="6"/><rect x="-92" y="-86" width="174" height="26" rx="13" fill="#d9bd85" stroke="${INK}" stroke-width="6"/><rect x="-92" y="58" width="174" height="26" rx="13" fill="#d9bd85" stroke="${INK}" stroke-width="6"/>${P('M-60,-30 h100 M-60,0 h80 M-60,30 l30,-20 l30,14 l30,-18',{s:'#7a5a2e',w:4})}</g>`,
    ruler:`<g><rect x="96" y="-300" width="26" height="300" fill="#ffd23f" stroke="${INK}" stroke-width="5"/>${P(Array.from({length:10},(_,i)=>`M96,${-30*i} h12`).join(' '),{w:3})}</g>`};
  const A={down:['M-52,-288 Q-80,-230 -70,-170',-70,-166,'M52,-288 Q80,-230 70,-170',70,-166,5,5],
    lupa:['M-52,-288 Q-80,-230 -70,-170',-70,-166,'M52,-288 Q110,-330 120,-345',122,-348,5,8],
    map:['M-52,-288 Q-120,-260 -150,-230',-152,-228,'M52,-288 Q110,-330 120,-345',122,-348,6,8],
    point:['M-52,-288 Q-80,-230 -70,-170',-70,-166,'M52,-288 Q130,-300 190,-312',194,-313,5,10],
    up:['M-52,-288 Q-120,-330 -140,-400',-142,-404,'M52,-288 Q120,-330 140,-400',142,-404,10,10],
    shrug:['M-52,-288 Q-110,-250 -150,-272',-154,-276,'M52,-288 Q110,-250 150,-272',154,-276,8,8],
    think:['M-52,-288 Q-80,-230 -70,-170',-70,-166,'M52,-288 Q60,-240 26,-330',24,-334,4,3]}[o.arms||'down'];
  const walk=o.pose==='walk';
  const legL=`<g>${P('M-24,-128 L-34,-6 L-58,-4',{w:10})}${walk?rot(-24,-128,20,1.1):''}</g>`, legR=`<g>${P('M24,-128 L34,-6 L58,-4',{w:10})}${walk?rot(24,-128,-20,1.1):''}</g>`;
  const armL=`<g>${arm(A[0])}${hand(A[1],A[2])}${o.arms==='map'?items.map:''}${rot(-52,-288,A[6],1.9,.2)}</g>`;
  const armR=`<g>${arm(A[3])}${hand(A[4],A[5])}${(o.arms==='lupa'||o.arms==='map')?items.lupa:''}${o.item==='ruler'?items.ruler:''}${rot(52,-288,-A[7],o.arms==='up'?1.2:1.7,0)}</g>`;
  const headG=`<g>${head(0,-432,128,o.mood||'curious',o.look||[0,0],o.big)}${rot(0,-305,4,2.8,.4)}</g>`;
  const body=`<g>${vestOutfit()}${armL}${armR}${headG}${bobA(walk?-9:-5,walk?.55:2.4)}</g>`;
  return `<g data-k="hero">`+G(G(shadow(0,4,95)+legL+legR+body,{c:o.c||'',st:o.st||''}),{t:`translate(${x},${y}) scale(${o.flip?-s:s},${s})`})+`</g>`;
}
/* the Caspian outline (stylised, north at top, Kazakh coast to the north-east) in a 600x1000 box */
const CASP='M200,80 C260,30 380,20 470,60 C540,90 580,150 540,220 C510,260 470,270 450,320 C440,370 470,410 500,450 C560,470 590,520 540,560 C500,600 480,650 490,720 C500,800 520,860 480,920 C440,970 360,990 300,960 C240,930 230,860 250,800 C270,730 260,660 230,600 C200,540 190,470 220,410 C250,350 260,300 230,250 C200,200 150,160 200,80Z';
function caspMap(x,y,s,o={}){ // o.dry: 0..1 how much of the shallow north is dry (animated if o.anim)
  const id='cm'+Math.round(x+y*7+s*100);
  const dry=o.dry||0, y0=40+dry*330;
  const water=`<rect x="0" y="${r1(y0)}" width="600" height="1000" fill="url(#${id}g)">${o.anim?`<animate attributeName="y" values="40;${r1(40+o.anim*330)}" dur="${o.dur||6}s" fill="freeze"/>`:''}</rect>`;
  return G(`<defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.fresh?'#8fd3f2':K.seaL}"/><stop offset=".35" stop-color="${K.sea1}"/><stop offset="1" stop-color="${K.sea2}"/></linearGradient><clipPath id="${id}c"><path d="${CASP}"/></clipPath></defs>`+
    `<path d="${CASP}" fill="${K.salt}" stroke="${INK}" stroke-width="${r1(7/s)}"/>`+G(water+(o.shelf?`<path d="M150,60 L600,60 L600,330 L150,330Z" fill="#fff" opacity=".18"/>`:''),{clip:id+'c'})+
    `<path d="${CASP}" fill="none" stroke="${INK}" stroke-width="${r1(7/s)}"/>`,{t:`translate(${x},${y}) scale(${s})`});
}
const kzLabel=(x,y,t,s=40,c='#1d2b36')=>`<text data-k="txt" x="${x}" y="${y}" font-family="${HF2}" font-weight="800" font-size="${s}" fill="${c}" text-anchor="middle" stroke="${c==='#fff'?'#0d2630':'#fff'}" stroke-width="${r1(s*.18)}" paint-order="stroke">${t}</text>`;
const landBg=()=>brightBg('#ffe9a3','#ffb547','#fff6d0',.35);
const arrowA=(d,c,w=10,dur=1.2,dl=0)=>P(d,{s:c,w,c:'draw',st:`--d:${dur}s;--w:${dl}s`});
function chart(x,y,w,h,pts,o={}){ // pts [[year,value]] ; y axis inverted (higher value = higher)
  const xs=pts.map(p=>p[0]),vs=pts.map(p=>p[1]),x0=o.x0??Math.min(...xs),x1=o.x1??Math.max(...xs),v0=o.v0??Math.min(...vs),v1=o.v1??Math.max(...vs);
  const X=t=>r1(x+(t-x0)/(x1-x0)*w), Y=v=>r1(y+h-(v-v0)/(v1-v0)*h);
  let g=`<rect x="${x-20}" y="${y-30}" width="${w+60}" height="${h+110}" rx="20" fill="#fff" stroke="${INK}" stroke-width="6"/>`+P(`M${x},${y} V${y+h} H${x+w}`,{w:5});
  (o.ticks||[]).forEach(t=>g+=`<text x="${X(t)}" y="${y+h+50}" font-family="${HF2}" font-weight="800" font-size="34" text-anchor="middle" fill="#333">${t}</text>`);
  g+=P('M'+pts.map(p=>`${X(p[0])},${Y(p[1])}`).join(' L'),{s:o.col||K.sea1,w:12,c:'draw',st:`--d:${o.dur||3}s;--w:${o.dl||.3}s`});
  (o.marks||[]).forEach(([t,v,txt,c,dl])=>g+=`<circle class="pop" style="--w:${dl}s" cx="${X(t)}" cy="${Y(v)}" r="16" fill="${c}" stroke="${INK}" stroke-width="5"/>`+G(kzLabel(X(t),Y(v)+(o.below?70:-34),txt,36,c),{c:'fade',st:`--w:${dl}s`}));
  return g;
}
const ship=(x,y,s=1,rust=false,o='')=>G(`<path d="M-200,0 L200,0 L160,70 L-170,70Z" fill="${rust?'#9a5a32':'#c94a3a'}" stroke="${INK}" stroke-width="7"/><rect x="-120" y="-70" width="170" height="70" fill="${rust?'#b07a4e':'#f4f4f4'}" stroke="${INK}" stroke-width="6"/>`+
  `<rect x="-90" y="-50" width="34" height="26" fill="#7fc4ff" stroke="${INK}" stroke-width="4"/><rect x="-40" y="-50" width="34" height="26" fill="#7fc4ff" stroke="${INK}" stroke-width="4"/>`+P('M0,-70 V-160 M0,-150 L80,-80',{w:7})+(rust?P('M-150,20 l20,30 M60,10 l30,40 M120,20 l-10,30',{s:'#6b3a1c',w:6}):''),{t:`translate(${x},${y}) scale(${s})${o}`});
const fish=(x,y,s=1,dl=0)=>G(G(`<path d="M-50,0 C-30,-30 30,-30 50,0 C30,30 -30,30 -50,0Z" fill="#9bc7e8" stroke="${INK}" stroke-width="5"/><path d="M50,0 L80,-22 L80,22Z" fill="#9bc7e8" stroke="${INK}" stroke-width="5"/><circle cx="-26" cy="-6" r="5" fill="${INK}"/>`,{c:'bob',st:`--d:.9s;--w:${dl}s;--a:-30px`}),{t:`translate(${x},${y}) scale(${s})`});
const crane=(x,y,s=1)=>G(P('M0,0 V-420 M-40,0 L0,-420 L40,0 M0,-400 L260,-400 M0,-400 L-80,-400 M0,-420 L160,-400 M220,-400 V-260',{w:10,s:'#e2a12c'})+`<rect x="196" y="-270" width="50" height="40" fill="#c94a3a" stroke="${INK}" stroke-width="5"/>`,{t:`translate(${x},${y}) scale(${s})`});
const house=(x,y,s=1,c='#e9c46a')=>G(`<rect x="-80" y="-120" width="160" height="120" fill="${c}" stroke="${INK}" stroke-width="6"/><path d="M-100,-120 L0,-200 L100,-120Z" fill="#b5553a" stroke="${INK}" stroke-width="6"/><rect x="-24" y="-70" width="48" height="70" fill="#7a4e2c" stroke="${INK}" stroke-width="5"/>`,{t:`translate(${x},${y}) scale(${s})`});
const iconCard=(x,y,w,h,ic,txt,dl,bg='#fff')=>G(`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="26" fill="${bg}" stroke="${INK}" stroke-width="7"/>`+G(ic,{t:`translate(${x},${y-40})`})+kzLabel(x,y+h/2-40,txt,40),{c:'pop',st:`--w:${dl}s`});
const badge3=`<g transform="translate(1672,40)" opacity=".92"><rect width="218" height="64" rx="32" fill="#0d2630" stroke="#f3c74f" stroke-width="4"/><circle cx="32" cy="32" r="24" fill="#f3c74f"/><g transform="translate(32,34) scale(.2)">${'%H%'}</g><text x="66" y="28" font-family="${HF2}" font-weight="900" font-size="18" fill="#fff">ЗЕРТТЕУШІ</text><text x="66" y="50" font-family="${HF2}" font-weight="900" font-size="19" fill="#f3c74f">СТИКМЕН</text></g>`;

const S3={};
/* 1. hook — aerial survey finds a new island */
S3.aerial=(o={})=>`<defs><radialGradient id="aer" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#3f9ad6"/><stop offset="1" stop-color="#14507f"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#aer)"/>`+
  Array.from({length:7},(_,k)=>`<g>${P(Array.from({length:22},(_,i)=>`M${i*100-100},${120+k*140} q25,-10 50,0 t50,0`).join(' '),{s:'#9fd4f5',w:3,o:.5})}<animateTransform attributeName="transform" type="translate" values="0 0;-100 0" dur="${3+k*.3}s" repeatCount="indefinite"/></g>`).join('')+
  G(`<ellipse cx="0" cy="0" rx="260" ry="90" fill="#7fc0e6" opacity=".6"/><path d="${blob(0,0,210,62,9)}" fill="${K.sand}" stroke="${INK}" stroke-width="6"/><path d="${blob(-30,-6,140,34,4)}" fill="#efd9a8"/>`,{t:'translate(1040,600)',c:'popb',st:'--w:1.2s'})+
  `<g opacity=".95" fill="none" stroke="#fff" stroke-width="6"><path d="M560,280 h-120 v100 M1360,280 h120 v100 M560,880 h-120 v-100 M1360,880 h120 v-100"/><circle cx="960" cy="580" r="18"/></g>`+
  `<text x="460" y="250" font-family="${HF2}" font-weight="800" font-size="36" fill="#fff">REC ●</text>`+(o.nodate?'':label(1100,330,'2026 · ТАМЫЗ','#fff',K.red,-2,.4))+(o.isl?label(1040,440,'ЖАҢА АРАЛ','#000',K.gold,-3,.5):'');
S3.island=()=>S3.aerial({isl:1});
S3.aerialZ=()=>S3.aerial({nodate:1});
S3.islands=()=>landBg()+caspMap(420,30,1.02,{dry:.18,shelf:1})+[[640,250,.6],[720,300,1],[820,260,1.4],[580,330,1.8]].map(([x,y,dl])=>`<path class="popb" style="--w:${dl}s" d="${blob(x,y,34,14,x)}" fill="${K.sand}" stroke="${INK}" stroke-width="5"/>`).join('')+
  label(1450,360,'5 ЖЫЛДА — БІРНЕШЕ АРАЛ','#fff','#1f5f7a',-2,.4)+label(1450,480,'≈ 1 КМ','#000',K.gold,2,1.6)+kzLabel(740,150,'Құлалы аралы',34)+kzLabel(1450,640,'ҚАЗАҚСТАН',44,'#7a4a1e');
S3.port=()=>sky()+`<rect y="640" width="1920" height="440" fill="${K.sea1}"/>`+waves(700,3)+
  `<g><rect x="0" y="560" width="1920" height="40" fill="${K.sea1}"/><animate attributeName="y" values="560;620" dur="6s" fill="freeze"/></g>`+
  `<path d="M0,600 H760 V1080 H0Z" fill="#9aa3ad" stroke="${INK}" stroke-width="7"/>`+P('M0,640 H760 M0,700 H760',{s:'#7c858f',w:5})+
  `<g>${P('M760,600 V1080',{s:'#6b7480',w:14})}${Array.from({length:6},(_,i)=>`<rect x="760" y="${620+i*70}" width="22" height="10" fill="${i<2?'#5a8f4f':'#2a5a2a'}"/>`).join('')}</g>`+
  crane(250,600,1)+crane(520,600,.8)+G(ship(1150,680,1.25,false),{c:'bob',st:'--d:3s;--a:-6px'})+
  `<path d="M1000,690 H1440" stroke="#fff" stroke-width="5" stroke-dasharray="16 12"/>`+kzLabel(1600,740,'бұрынғы су деңгейі',30,'#fff')+
  label(400,180,'АҚТАУ ПОРТЫ','#fff','#1f5f7a',-2,.3)+label(1250,380,'ЖҮК ТОЛЫҚ ЕМЕС','#fff',K.red,2,1.6)+sunC(1700,180,60);
S3.shore=()=>sky()+`<rect y="560" width="1920" height="520" fill="${K.sand}"/>`+hatch(40,0,1920,600,1080,K.sandD,5)+
  `<g><path d="M900,560 C1100,600 1300,640 1920,620 V1080 H900Z" fill="${K.sea1}"/><animateTransform attributeName="transform" type="translate" values="0 0;420 0" dur="7s" fill="freeze"/></g>`+
  P('M700,1080 C760,900 820,700 900,560',{s:'#b38f55',w:8,st:'stroke-dasharray:18 14'})+kzLabel(760,640,'бұрынғы жағалау',34,'#7a4a1e')+
  explorer(420,960,.75,{arms:'point',mood:'worried',look:[.2,0]})+arrowA('M1150,880 L1600,880',K.red,10,1.4,1)+`<path d="M1600,880 l-30,-18 v36Z" fill="${K.red}" class="fade" style="--w:2.2s"/>`;
S3.aralShips=(o={})=>`<defs>${vgrad('ds','#f2c48a','#fbe8c8')}</defs><rect width="1920" height="1080" fill="url(#ds)"/><circle cx="1500" cy="250" r="110" fill="#fff1c4" opacity=".7"/>`+
  `<path d="M0,620 C600,600 1300,640 1920,610 V1080 H0Z" fill="${K.sand}" stroke="${INK}" stroke-width="6"/>`+hatch(40,0,1920,640,1080,K.sandD,8)+
  ship(620,700,1.1,true,' rotate(-6)')+ship(1260,760,.8,true,' rotate(5)')+ship(1650,690,.5,true,' rotate(-3)')+
  P('M200,900 c40,-20 80,-10 100,10 M1400,960 c30,-20 70,-12 90,6',{s:K.sandD,w:6})+(o.bare?'':kzLabel(960,180,'АРАЛ ТЕҢІЗІНІҢ ТҮБІ',56,'#7a4a1e'));
S3.title=()=>`${brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)}`+caspMap(220,90,.92)+
  G(`<path d="${blob(0,0,130,90,12)}" fill="${K.salt}" stroke="${INK}" stroke-width="6"/><path d="${blob(10,-10,60,40,13)}" fill="${K.sea1}"/>`,{t:'translate(1000,230) scale(.7)'})+
  bigT(1380,520,'КАСПИЙ',150,'#fff',.2)+bigT(1380,680,'ЕКІНШІ АРАЛ',120,K.gold,.6)+bigT(1380,850,'БОЛА МА?',150,'#fff',1)+kzLabel(1000,330,'Арал',36,'#fff');
S3.start=()=>`<defs>${vgrad('st3','#f6e7c8','#e6cfa2')}</defs><rect width="1920" height="1080" fill="url(#st3)"/>`+
  `<rect x="980" y="160" width="760" height="560" rx="16" fill="#efe0bd" stroke="${INK}" stroke-width="7"/>`+G(caspMap(0,0,.5),{t:'translate(1210,190)'})+P('M1080,240 l60,30 M1600,600 l-40,-30',{s:'#b07a3a',w:4})+
  `<rect x="0" y="880" width="1920" height="200" fill="#a57447"/>`+explorer(560,900,1.05,{arms:'map',mood:'focus',look:[.2,0]})+
  G(`<g transform="rotate(-12)"><rect x="-330" y="-70" width="660" height="140" rx="12" fill="none" stroke="${K.red}" stroke-width="12"/><text x="0" y="30" font-family="${HF2}" font-weight="900" font-size="70" fill="${K.red}" text-anchor="middle">ТЕРГЕУ БАСТАЛДЫ</text></g>`,{t:'translate(1300,780)',c:'pop',st:'--w:2.2s'});
S3.lake=()=>landBg()+caspMap(660,40,1)+chip('ДЕРЕК №1',.2)+label(1450,360,'ТЕҢІЗ ЕМЕС — КӨЛ!','#fff',K.red,2,.8)+kzLabel(1450,500,'әлемдегі ең үлкен көл',44)+kzLabel(960,560,'КАСПИЙ',60,'#fff');
S3.area=()=>landBg()+caspMap(660,40,1)+G(`<path d="M0,0 L120,-60 L250,-20 L300,120 L240,300 L60,320 L-20,180Z" fill="#f4a261" fill-opacity=".55" stroke="${INK}" stroke-width="6" stroke-dasharray="14 10"/>`,{t:'translate(1380,520)',c:'pop',st:'--w:1.4s'})+
  label(1460,300,'371 000 км²','#000',K.gold,-2,.3)+kzLabel(1560,880,'Германия ≈ 357 000 км²',38,'#8a3a10')+kzLabel(960,560,'КАСПИЙ',60,'#fff');
S3.below=()=>sky('bs3')+`<rect y="300" width="1920" height="40" fill="${K.sea2}"/>`+P('M0,300 H1920',{s:'#fff',w:4,st:'stroke-dasharray:20 14'})+kzLabel(1350,270,'МҰХИТ ДЕҢГЕЙІ: 0 м',38,K.sea2)+
  `<path d="M0,340 H600 C700,420 760,560 800,660 H1920 V1080 H0Z" fill="#c9a87a" stroke="${INK}" stroke-width="6"/>`+`<rect x="800" y="660" width="1120" height="420" fill="${K.sea1}"/>`+waves(700,2)+
  P('M760,300 V660',{s:K.red,w:8,c:'draw',st:'--d:1.2s;--w:.4s'})+`<path d="M760,660 l-16,-28 h32Z M760,300 l-16,28 h32Z" fill="${K.red}"/>`+label(560,500,'−29 м','#fff',K.red,-2,1.2)+
  G(Array.from({length:9},(_,i)=>`<rect x="0" y="${-40*(i+1)}" width="120" height="40" fill="${i%2?'#e9c46a':'#f4d58d'}" stroke="${INK}" stroke-width="4"/><rect x="20" y="${-40*(i+1)+10}" width="24" height="20" fill="#7fc4ff"/><rect x="76" y="${-40*(i+1)+10}" width="24" height="20" fill="#7fc4ff"/>`).join(''),{t:'translate(1000,660)',c:'popb',st:'--w:2s'})+
  explorer(880,660,.48,{arms:'up',mood:'scared',big:1})+kzLabel(1300,500,'9 қабатты үй',40);
S3.noOut=()=>landBg()+caspMap(660,40,1)+chip('ДЕРЕК №2',.2)+
  [['M520,120 C600,130 680,160 760,150',0],['M1500,520 C1420,560 1300,600 1210,640',.4],['M520,800 C600,820 700,840 860,860',.8]].map(([d,dl])=>arrowA(d,'#1f6fb5',12,1,dl)).join('')+
  G(P('M1520,300 L1600,300 M1580,280 l20,20 l-20,20',{s:K.red,w:10})+`<circle cx="1560" cy="300" r="70" fill="none" stroke="${K.red}" stroke-width="10"/>`+P('M1515,255 L1605,345',{s:K.red,w:10}),{c:'pop',st:'--w:1.6s'})+
  kzLabel(1560,430,'шығатын өзен жоқ',36,K.red)+kzLabel(960,560,'КАСПИЙ',60,'#fff');
S3.evap=()=>sky()+sunC(1500,200,90)+`<rect y="640" width="1920" height="440" fill="${K.sea1}"/>`+waves(680,3)+
  Array.from({length:14},(_,i)=>`<path class="rise" style="--d:${r1(2.4+(i%4)*.4)}s;--w:${r1(i*.25)}s;--x:${(i%2?1:-1)*20}px" d="M${200+i*120},640 c-14,-24 14,-44 0,-68 c-14,-24 14,-44 0,-68" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".9"/>`).join('')+
  label(600,260,'СУ → БУ','#fff','#1f5f7a',-2,.6)+explorer(300,640,.6,{arms:'point',mood:'curious',look:[.2,-.2]});
S3.salt=()=>`<rect width="1920" height="1080" fill="#0f3b5c"/>`+`<rect y="560" width="1920" height="520" fill="${K.sea1}"/>`+waves(600,2)+
  Array.from({length:18},(_,i)=>{const x=150+i*95,y=760+(i%3)*80;return `<g class="rise" style="--d:3s;--w:${r1(i*.18)}s;--x:0px"><circle cx="${x}" cy="${y}" r="22" fill="#9fdcff" stroke="#fff" stroke-width="4"/><text x="${x}" y="${y+8}" font-family="${HF2}" font-weight="900" font-size="18" text-anchor="middle" fill="#0f3b5c">H₂O</text></g>`}).join('')+
  Array.from({length:10},(_,i)=>`<rect x="${200+i*160}" y="${880+(i%2)*60}" width="34" height="34" fill="#fff" stroke="${INK}" stroke-width="4" transform="rotate(${i*13} ${217+i*160} ${897+(i%2)*60})"/>`).join('')+
  label(560,200,'СУ ҰШАДЫ','#fff','#1f5f7a',-2,.4)+label(1380,200,'ТҰЗ ҚАЛАДЫ','#000',K.gold,2,1.4);
S3.salinity=()=>`${brightBg('#e3f6ff','#7fcfff','#fff',.35)}`+kzLabel(960,160,'ТҰЗДЫЛЫҚ',70)+
  [[620,'МҰХИТ',600,'#1b5d97',.3],[1300,'КАСПИЙ',200,K.sea1,.9]].map(([x,t,h,c,dl])=>G(`<rect x="${x-130}" y="${800-h}" width="260" height="${h}" rx="14" fill="${c}" stroke="${INK}" stroke-width="7"/>`,{c:'popb',st:`--w:${dl}s`})+kzLabel(x,870,t,50)).join('')+
  label(1300,480,'≈ 3 ЕСЕ ТҰЩЫ','#000',K.gold,-2,1.6);
S3.fresh=()=>landBg()+caspMap(660,40,1,{fresh:1})+G(`<path d="M120,0 C200,30 260,90 290,150" fill="none" stroke="#1f6fb5" stroke-width="22"/>`,{t:'translate(420,40)'})+kzLabel(500,120,'ЕДІЛ',44,'#1f6fb5')+label(1220,700,'СОЛТҮСТІГІ — ТҰЩЫҒА ЖАҚЫН','#000',K.gold,-2,.6)+kzLabel(960,560,'КАСПИЙ',60,'#fff');
function bathtub(o={}){
  return `${brightBg('#e3f6ff','#7fcfff','#fff',.35)}`+P(Array.from({length:18},(_,i)=>`M${i*120},0 V1080`).join(' ')+' '+Array.from({length:10},(_,i)=>`M0,${i*120} H1920`).join(' '),{s:'#d5e6f2',w:3})+
   `<path d="M380,500 H1540 V760 C1540,880 1440,920 1340,920 H580 C480,920 380,880 380,760Z" fill="#fff" stroke="${INK}" stroke-width="9"/>`+
   `<clipPath id="tub"><path d="M392,510 H1528 V760 C1528,870 1440,908 1340,908 H580 C480,908 392,870 392,760Z"/></clipPath>`+
   G(`<rect x="380" y="${o.lvl||600}" width="1160" height="420" fill="${K.sea1}">${o.drop?`<animate attributeName="y" values="${o.lvl||600};${(o.lvl||600)+o.drop}" dur="6s" fill="freeze"/>`:''}</rect>`+waves((o.lvl||600)+10,1,'#cfe8f8',3),{clip:'tub'})+
   `<path d="M560,300 V380 Q560,420 600,420 H660" fill="none" stroke="#9aa3ad" stroke-width="40"/><rect x="520" y="270" width="80" height="40" rx="10" fill="#c9cfd6" stroke="${INK}" stroke-width="6"/>`+
   `<rect class="${o.tapOff?'':'flow'}" x="638" y="420" width="${o.tapOff?0:26}" height="${o.tapOff?0:200}" fill="#7fc4ff"/>`+
   Array.from({length:8},(_,i)=>`<path class="rise" style="--d:${r1(2.2+(i%3)*.4)}s;--w:${r1(i*.3)}s;--x:${(i%2?1:-1)*14}px" d="M${700+i*100},${(o.lvl||600)-10} c-12,-20 12,-36 0,-56 c-12,-20 12,-36 0,-56" fill="none" stroke="#9fb6c8" stroke-width="7" stroke-linecap="round"/>`).join('')+
   kzLabel(560,240,'ӨЗЕНДЕР + ЖАҢБЫР',40,'#1f6fb5')+kzLabel(1220,420,'БУЛАНУ',44,'#5a6f80');
}
S3.bath=()=>bathtub();
S3.scale=(tilt=0)=>`${brightBg('#e3f6ff','#7fcfff','#fff',.35)}`+G(`<rect x="-14" y="0" width="28" height="420" fill="#8a5a32" stroke="${INK}" stroke-width="6"/><path d="M-120,420 H120 L80,380 H-80Z" fill="#6b4a2e" stroke="${INK}" stroke-width="6"/>`+
  `<g>${P('M-500,0 H500',{w:14,s:'#6b4a2e'})}<g transform="translate(-460,0)">${P('M0,0 V150',{w:5})}<path d="M-130,150 H130 Q100,220 0,220 Q-100,220 -130,150Z" fill="#7fc4ff" stroke="${INK}" stroke-width="6"/></g><g transform="translate(460,0)">${P('M0,0 V150',{w:5})}<path d="M-130,150 H130 Q100,220 0,220 Q-100,220 -130,150Z" fill="#ffd9a0" stroke="${INK}" stroke-width="6"/></g>${tilt?`<animateTransform attributeName="transform" type="rotate" values="0;${tilt}" dur="3s" begin=".6s" fill="freeze"/>`:''}</g>`,{t:'translate(960,320)'})+
  kzLabel(500,820,'ҚҰЙЫЛАТЫН СУ',48,'#1f6fb5')+kzLabel(1420,820,'БУЛАНАТЫН СУ',48,'#b5551a');
S3.volga=()=>landBg()+caspMap(980,60,.95)+G(`<path d="M-420,-60 C-300,40 -200,60 -140,160 C-80,260 20,260 90,330" fill="none" stroke="#1f6fb5" stroke-width="30" class="draw" pathLength="1" style="--d:2s;--w:.3s"/>`,{t:'translate(1080,0)'})+kzLabel(760,140,'ЕДІЛ',56,'#1f6fb5')+
  G(`<circle r="150" fill="#dfe7ee" stroke="${INK}" stroke-width="7"/><path d="M0,0 L0,-150 A150,150 0 1 1 -142.7,-46.4Z" fill="#1f6fb5" stroke="${INK}" stroke-width="6"/>`,{t:'translate(400,600)',c:'pop',st:'--w:1.6s'})+label(400,380,'≈ 4/5 ЕДІЛДЕН','#fff','#1f6fb5',-2,2)+kzLabel(1270,560,'КАСПИЙ',50,'#fff');
S3.uses=()=>landBg()+`<path d="M0,520 C400,480 800,560 1200,520 C1500,490 1700,540 1920,520" fill="none" stroke="#1f6fb5" stroke-width="40"/>`+
  G(`<rect x="-30" y="-120" width="60" height="240" fill="#9aa3ad" stroke="${INK}" stroke-width="6"/>`,{t:'translate(500,510)',c:'popb',st:'--w:.4s'})+kzLabel(500,350,'бөгет',38)+
  iconCard(960,750,300,240,P('M-80,30 l40,-60 l40,60 l40,-60 l40,60',{s:K.green,w:12}),'ЕГІСТІК',1)+iconCard(1340,750,300,240,`<rect x="-70" y="-40" width="140" height="80" fill="#c9cfd6" stroke="${INK}" stroke-width="6"/>`+P('M-40,-40 V-90 M20,-40 V-80',{w:14,s:'#6b7480'}),'ЗАУЫТ',1.5)+
  iconCard(1720,750,300,240,house(0,40,.6,'#e9c46a'),'ҚАЛА',2)+P('M960,630 L960,560 M1340,630 L1340,560 M1720,630 L1720,560',{s:'#1f6fb5',w:10,c:'draw',st:'--w:2.4s'});
S3.heat=()=>bathtub({lvl:600,drop:80})+`<rect width="1920" height="1080" fill="#ffb347" opacity=".18"/>`+sunC(1540,200,110)+
  G(`<rect x="-26" y="-260" width="52" height="300" rx="26" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="-12" y="-230" width="24" height="250" rx="12" fill="${K.red}"><animate attributeName="y" values="-120;-230" dur="3s" fill="freeze"/><animate attributeName="height" values="140;250" dur="3s" fill="freeze"/></rect><circle cy="40" r="40" fill="${K.red}" stroke="${INK}" stroke-width="6"/>`,{t:'translate(1760,760)'})+label(1300,300,'ЖАЗ ЫСТЫҒЫРАҚ','#fff',K.red,2,.6);
S3.tilt=()=>S3.scale(-14)+label(960,180,'ТАРАЗЫ ТЕҢІЗГЕ ҚАРСЫ АУДЫ','#fff',K.red,-1,2.6);
S3.rate=()=>`${brightBg('#e3f6ff','#7fcfff','#fff',.35)}`+chart(360,220,1200,520,[[2020,-28.0],[2021,-28.3],[2022,-28.6],[2023,-28.8],[2024,-29.0],[2025,-29.27],[2026,-29.42]],{ticks:[2020,2022,2024,2026],v0:-29.6,v1:-27.8,col:K.red,marks:[[2026,-29.42,'−29,42 м',K.red,3.2]],below:1})+label(1380,200,'жылына −30 см-ге дейін','#fff',K.red,2,1.4);
S3.exp=(res=false)=>`<defs>${vgrad('ex3','#fff3dc','#ffe0a8')}</defs><rect width="1920" height="1080" fill="url(#ex3)"/>`+sunC(1600,180,80)+`<rect x="300" y="760" width="1320" height="40" fill="#a57447" stroke="${INK}" stroke-width="6"/>`+
  `<path d="M660,560 L700,760 H860 L900,560Z" fill="#dff1fb" stroke="${INK}" stroke-width="7"/><rect x="${res?672:668}" y="${res?640:600}" width="${res?216:224}" height="${res?110:156}" fill="#7fc4ff" opacity=".85"/>`+
  `<ellipse cx="1200" cy="750" rx="230" ry="34" fill="#fff" stroke="${INK}" stroke-width="7"/>${res?'':`<ellipse cx="1200" cy="742" rx="180" ry="18" fill="#7fc4ff"><animate attributeName="rx" values="180;180" dur="1s"/></ellipse>`}`+
  explorer(330,760,.8,{arms:'point',mood:res?'happy':'focus',look:[.2,0]})+
  G(`<circle r="70" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M0,0 V-50 M0,0 L36,20" stroke="${INK}" stroke-width="8" stroke-linecap="round">${res?'':`<animateTransform attributeName="transform" type="rotate" values="0;720" dur="5s" repeatCount="indefinite"/>`}</path>`,{t:'translate(960,300)'})+
  label(960,160,res?'1 КҮННЕН КЕЙІН':'ТӘЖІРИБЕ','#fff',res?K.red:'#1f5f7a',-2,.3)+(res?kzLabel(780,850,'әлі бар',40,'#1f6fb5')+kzLabel(1200,850,'құрғады!',40,K.red):'');
S3.surface=()=>`${brightBg('#e3f6ff','#7fcfff','#fff',.35)}`+kzLabel(960,160,'СУ ТЕК БЕТІНЕН БУЛАНАДЫ',56)+
  `<rect x="420" y="420" width="200" height="360" fill="#7fc4ff" stroke="${INK}" stroke-width="7"/>`+`<rect x="900" y="660" width="700" height="120" fill="#7fc4ff" stroke="${INK}" stroke-width="7"/>`+
  Array.from({length:2},(_,i)=>`<path class="rise" style="--d:2.4s;--w:${i*.6}s" d="M${490+i*60},410 c-10,-18 10,-32 0,-50" fill="none" stroke="#5a6f80" stroke-width="7"/>`).join('')+
  Array.from({length:9},(_,i)=>`<path class="rise" style="--d:2.4s;--w:${r1(i*.25)}s" d="M${940+i*76},650 c-10,-18 10,-32 0,-50" fill="none" stroke="#5a6f80" stroke-width="7"/>`).join('')+
  kzLabel(520,860,'тар бет — баяу',40)+kzLabel(1250,860,'кең бет — жылдам',40,K.red);
S3.plateMap=()=>landBg()+caspMap(660,40,1,{shelf:1})+G(`<ellipse cx="0" cy="0" rx="230" ry="110" fill="none" stroke="${K.red}" stroke-width="10" stroke-dasharray="20 14"/>`,{t:'translate(1010,220)',c:'pop',st:'--w:.6s'})+label(1350,240,'ДӘЛ СОЛ ТӘРЕЛКЕ','#000',K.gold,2,1)+kzLabel(960,560,'КАСПИЙ',60,'#fff');
S3.knee=()=>sky()+`<rect y="760" width="1920" height="320" fill="${K.sand}"/>`+`<rect y="840" width="1920" height="240" fill="${K.sea1}" opacity=".85"/>`+explorer(760,980,1.1,{arms:'down',mood:'curious',item:'ruler',look:[.15,.1]})+label(1300,420,'30 см','#000',K.gold,-2,.6)+kzLabel(1300,540,'тізеден төмен ғана',44);
S3.slope=()=>`${brightBg('#e3f6ff','#7fcfff','#fff',.35)}`+kzLabel(960,140,'ТАЯЗ ӘРІ ЖАЛПАҚ ТҮБІ',56)+
  `<path d="M0,700 L1920,560 V1080 H0Z" fill="#c9a87a" stroke="${INK}" stroke-width="7"/>`+
  `<clipPath id="slc"><path d="M0,0 H1920 V560 L0,700Z"/></clipPath>`+G(`<rect x="0" y="440" width="1920" height="400" fill="${K.sea1}" opacity=".85"><animate attributeName="y" values="440;520" dur="4s" begin=".8s" fill="freeze"/></rect>`,{clip:'slc'})+
  P('M1700,440 V520',{s:K.red,w:8})+kzLabel(1780,480,'аз',38,K.red)+arrowA('M400,760 L1400,760',K.red,12,2.4,1.2)+kzLabel(900,840,'ЖАҒАЛАУ ШАҚЫРЫМДАП ШЕГІНЕДІ',44,K.red);
S3.saltflat=()=>sky('sf3','#d7e9f5','#fdf6e8')+`<rect y="560" width="1920" height="520" fill="${K.salt}"/>`+P(Array.from({length:30},(_,i)=>`M${(i*137)%1920},${600+(i*61)%460} l40,20 l-20,30 l50,10`).join(' '),{s:'#d6cfbd',w:4})+
  explorer(980,960,.9,{arms:'shrug',mood:'worried'})+kzLabel(960,300,'КЕШЕ — ТЕҢІЗ',64,K.sea2)+kzLabel(960,400,'БҮГІН — ТҰЗДЫ ШӨЛ',64,'#7a4a1e');
S3.gauge=()=>sky()+`<rect y="640" width="1920" height="440" fill="${K.sea1}"/>`+waves(690,3)+`<rect x="760" y="300" width="60" height="700" fill="#f4f4f4" stroke="${INK}" stroke-width="6"/>`+
  P(Array.from({length:14},(_,i)=>`M760,${320+i*48} h${i%2?20:36}`).join(' '),{w:5})+`<rect x="700" y="220" width="180" height="90" rx="10" fill="#c9cfd6" stroke="${INK}" stroke-width="6"/>`+P('M790,220 V160 M790,160 l30,-30 M790,160 l-30,-30',{w:6})+
  label(1200,300,'БЕКЕТ','#fff','#1f5f7a',-2,.4)+kzLabel(1200,420,'күн сайын өлшейді',44)+explorer(1650,640,.55,{arms:'lupa',mood:'focus',look:[-.2,0]});
S3.sat=()=>`<rect width="1920" height="1080" fill="#05070f"/>`+stars(120,5)+`<path d="M0,820 C600,780 1300,800 1920,780 V1080 H0Z" fill="${K.sea1}"/>`+waves(840,2)+
  G(`<rect x="-60" y="-40" width="120" height="80" fill="#c9cfd6" stroke="${INK}" stroke-width="6"/><rect x="-260" y="-24" width="180" height="48" fill="#2f5aa0" stroke="${INK}" stroke-width="5"/><rect x="80" y="-24" width="180" height="48" fill="#2f5aa0" stroke="${INK}" stroke-width="5"/>`,{t:'translate(960,220)',c:'bob',st:'--d:3s;--a:-8px'})+
  `<path d="M960,270 V800" stroke="#ffcf3f" stroke-width="8" stroke-dasharray="26 20"><animate attributeName="stroke-dashoffset" values="0;-92" dur=".6s" repeatCount="indefinite"/></path>`+
  label(1320,420,'РАДИО ТОЛҚЫН','#000',K.gold,2,.6)+label(1320,560,'САНТИМЕТРГЕ ДЕЙІН ДӘЛ','#fff','#1f5f7a',-2,1.2);
S3.archive=()=>`<rect width="1920" height="1080" fill="#3a2b20"/>`+`<rect x="0" y="0" width="1920" height="1080" fill="#ffcf8a" opacity=".12"/>`+
  `<rect x="980" y="520" width="600" height="360" fill="#b07a4e" stroke="${INK}" stroke-width="7"/>`+[0,1,2].map(i=>G(`<rect x="-180" y="-120" width="360" height="240" fill="#efe3c6" stroke="${INK}" stroke-width="5"/>`+P('M-150,-80 h300 M-150,-40 h260 M-150,0 h280 M-150,40 h220',{s:'#8a7a5a',w:5})+`<text x="0" y="-150" font-family="${HF2}" font-weight="900" font-size="34" text-anchor="middle" fill="#fff">${['1929','1977','1995'][i]}</text>`,{t:`translate(${1100+i*190},${440-i*40}) rotate(${-8+i*8})`,c:'popb',st:`--w:${.5+i*.4}s`})).join('')+
  explorer(560,940,1,{arms:'lupa',mood:'focus',look:[.25,-.1]});
S3.history=(phase)=>`${brightBg('#e3f6ff','#7fcfff','#fff',.35)}`+chart(300,220,1320,560,[[1929,-26.0],[1940,-27.4],[1950,-27.6],[1960,-28.0],[1970,-28.4],[1977,-29.0],...(phase>0?[[1985,-28.0],[1995,-26.5]]:[])],
  {x0:1925,x1:1998,v0:-29.4,v1:-25.8,ticks:[1930,1950,1970,1990],dur:phase>0?2:3,dl:phase>0?0:.3,marks:phase>0?[[1977,-29.0,'1977',K.red,0],[1995,-26.5,'+2,5 м!','#1f9a4a',2]]:[[1977,-29.0,'1977 · ЕҢ ТӨМЕН',K.red,3]]})+(phase>0?label(1300,200,'КҮТПЕГЕН КӨТЕРІЛУ','#fff','#1f9a4a',-2,2.2):'');
S3.flood=()=>sky('fl3','#9fb7c9','#dbe6ee')+`<rect y="700" width="1920" height="380" fill="#8fbf6a"/>`+house(500,800,1)+house(900,820,.9,'#f4a261')+house(1400,800,1.1,'#bcd4e6')+
  G(`<rect x="0" y="0" width="1920" height="400" fill="${K.sea1}" opacity=".88"/>${waves(10,2)}`,{t:'translate(0,640)',c:'floodx'})+label(1350,300,'400 000+ га СУ АСТЫНДА','#fff',K.red,-2,1.6);
S3.rainBasin=()=>landBg()+caspMap(1100,120,.85)+G(`<path d="M-500,-100 C-380,0 -260,40 -180,140 C-100,240 0,240 80,320" fill="none" stroke="#1f6fb5" stroke-width="40"/>`,{t:'translate(1180,60)'})+
  cloud(560,200,1.6,'#9aa4ad','drift','--a:40px;--d:6s')+cloud(860,260,1.2,'#a8b1ba','drift','--a:-30px;--d:7s')+G(rain(120,{op:.7,d:.6,col:'#5b7083',W:900}),{t:'translate(250,0)',clip:'rbc'})+`<clipPath id="rbc"><rect x="250" y="260" width="900" height="600"/></clipPath>`+
  label(560,560,'ЕДІЛ АЛАБЫ','#fff','#1f6fb5',-2,.4)+kzLabel(560,680,'жауын-шашын көбейді',42);
S3.breathe=()=>`${brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)}`+G(G(caspMap(-300,-500,1),{c:'breath'}),{t:'translate(960,540)'})+label(960,140,'КАСПИЙ ТЫНЫС АЛАДЫ','#000',K.gold,-1,.6);
function aralMap(scale=1,o={}){ // o.shrink: animate the water down to 10 %
  return `${brightBg('#ffe9a3','#ffb547','#fff6d0',.35)}`+hatch(30,0,1920,0,1080,'#d6c49e',33)+
   `<path d="${blob(960,560,420,300,21)}" fill="${K.salt}" stroke="${INK}" stroke-width="7"/>`+
   G(G(`<path d="${blob(960,560,420,300,21)}" fill="${K.sea1}"/>`,{c:o.shrink?'aralShrink':''}),{})+
   (o.north?`<path d="${blob(760,330,150,90,22)}" fill="${K.sea1}" stroke="${INK}" stroke-width="6" class="pop" style="--w:.4s"/>`:'')+
   `<path d="${blob(960,560,420,300,21)}" fill="none" stroke="${INK}" stroke-width="7"/>`;
}
S3.aral1960=()=>aralMap()+label(960,220,'АРАЛ · 1960','#fff','#1f5f7a',-2,.3)+label(1550,760,'68 000 км²','#000',K.gold,2,1)+kzLabel(960,560,'4-ші ЕҢ ҮЛКЕН КӨЛ',52,'#fff');
S3.divert=()=>aralMap()+arrowA('M1700,1000 C1500,900 1400,820 1300,760',K.sea2,26,1.4,.2)+arrowA('M300,960 C420,860 520,780 640,720',K.sea2,26,1.4,.2)+
  G(Array.from({length:24},(_,i)=>`<circle cx="${1500+(i%6)*60}" cy="${300+Math.floor(i/6)*60}" r="20" fill="${K.cotton}" stroke="${INK}" stroke-width="3"/>`).join(''),{c:'fade',st:'--w:1.2s'})+
  arrowA('M1700,1000 C1760,800 1760,600 1640,520',K.red,18,1.4,1.6)+arrowA('M300,960 C200,700 220,480 340,360',K.red,18,1.4,1.8)+
  kzLabel(1650,240,'МАҚТА',46,'#7a4a1e')+kzLabel(330,300,'КҮРІШ',46,'#7a4a1e')+kzLabel(1560,860,'Әмудария',36,K.sea2)+kzLabel(420,860,'Сырдария',36,K.sea2);
S3.tap=()=>bathtub({tapOff:1,lvl:620,drop:160})+label(960,160,'ШҮМЕК ЖАБЫЛДЫ','#fff',K.red,-2,.4);
S3.shrink=()=>aralMap(1,{shrink:1})+G(`<text x="960" y="160" font-family="${HF2}" font-weight="900" font-size="80" text-anchor="middle" fill="#1d2b36" stroke="#fff" stroke-width="12" paint-order="stroke">1960<animate attributeName="opacity" values="1;1;0" keyTimes="0;.45;.5" dur="6s" fill="freeze"/></text><text x="960" y="160" font-family="${HF2}" font-weight="900" font-size="80" text-anchor="middle" fill="${K.red}" stroke="#fff" stroke-width="12" paint-order="stroke" opacity="0">2007<animate attributeName="opacity" values="0;0;1" keyTimes="0;.5;.55" dur="6s" fill="freeze"/></text>`,{})+label(1550,800,'тек 1/10 қалды','#fff',K.red,2,4.4);
S3.ships=()=>S3.aralShips({bare:1})+G(`<path d="M0,0 C200,-60 400,40 700,-20" fill="none" stroke="#e8d6b0" stroke-width="30" opacity=".6"/>`,{c:'drift',st:'--a:200px;--d:5s',t:'translate(100,560)'});
S3.dust=(o={})=>`<defs>${vgrad('du3','#c9a87a','#efdcb8')}</defs><rect width="1920" height="1080" fill="url(#du3)"/>`+`<path d="M0,760 C600,740 1300,770 1920,750 V1080 H0Z" fill="${K.salt}" stroke="${INK}" stroke-width="6"/>`+
  Array.from({length:6},(_,i)=>G(`<path d="${blob(0,0,260,90,40+i)}" fill="#f3ead6" opacity=".55"/>`,{c:'drift',st:`--a:${300+i*40}px;--d:${4+i}s`,t:`translate(${200+i*300},${420+(i%3)*90})`})).join('')+
  (o.bare?'':label(960,200,'АРАЛҚҰМ','#000',K.gold,-2,.4)+kzLabel(960,320,'тұзды шаң',48));
S3.aralsk=()=>sky()+`<rect y="620" width="1920" height="460" fill="${K.sand}"/>`+house(300,640,1)+house(520,650,.8,'#f4a261')+crane(760,640,.7)+P('M900,640 H1100',{s:'#6b7480',w:12})+
  ship(1080,700,.6,true)+`<path d="M1700,640 C1800,650 1880,640 1920,640 V700 H1700Z" fill="${K.sea1}"/>`+arrowA('M1100,600 L1680,600',K.red,10,1.6,.8)+kzLabel(1400,560,'ОНДАҒАН ШАҚЫРЫМ',44,K.red)+label(400,200,'АРАЛ ҚАЛАСЫ · ПОРТ','#fff','#1f5f7a',-2,.3);
S3.toxic=()=>S3.dust({bare:1})+
  iconCard(560,330,330,260,`<rect x="-30" y="-50" width="60" height="100" fill="#fff" stroke="${INK}" stroke-width="5"/>`+P('M-20,-20 h40 M-20,10 h40',{w:4}),'ТҰЗ',.4)+iconCard(960,330,330,260,`<path d="M-30,40 L-10,-50 H10 L30,40Z" fill="#8bc34a" stroke="${INK}" stroke-width="5"/>`,'ХИМИЯ',.9)+iconCard(1360,330,330,260,`<path d="M0,40 C-80,-20 -40,-80 0,-40 C40,-80 80,-20 0,40Z" fill="${K.red}" stroke="${INK}" stroke-width="5"/>`,'ДЕНСАУЛЫҚ',1.4);
S3.southDry=()=>aralMap(1,{shrink:1}).replace('class="aralShrink"','class="aralShrink" style="animation-duration:.01s"')+G(`<path d="${blob(1080,700,160,120,23)}" fill="${K.salt}"/>`,{c:'fade',st:'--w:.3s'})+label(1200,860,'ОҢТҮСТІК АРАЛ · ҚҰРҒАП ЖАТЫР','#fff','#7a4a1e',2,.6);
S3.northAral=()=>aralMap(1,{north:1}).replace('<path d="M',`<path d="M`)+label(760,140,'СОЛТҮСТІК АРАЛ · ТІРІЛДІ','#000','#9fe3ff',-2,.8);
S3.sandDam=()=>sky()+`<rect y="640" width="1920" height="440" fill="${K.sand}"/>`+`<rect x="0" y="640" width="900" height="440" fill="${K.sea1}"/>`+waves(680,2)+
  G(`<path d="M860,640 L940,640 L980,1080 L820,1080Z" fill="${K.sandD}" stroke="${INK}" stroke-width="6"/>`,{c:'washdam'})+label(960,260,'ҚҰМ БӨГЕТ','#fff','#7a4a1e',-2,.3)+sfx(1300,460,'ШАЙЫЛЫП КЕТТІ',{size:70,w:2.6});
S3.dam=()=>sky()+`<rect y="640" width="1920" height="440" fill="${K.sand}"/>`+`<g><rect x="0" y="700" width="900" height="380" fill="${K.sea1}"><animate attributeName="y" values="760;640" dur="5s" fill="freeze"/></rect></g>`+
  `<path d="M880,600 L1000,600 L1060,1080 L820,1080Z" fill="#9aa3ad" stroke="${INK}" stroke-width="7"/>`+P('M860,700 h170 M850,800 h190 M840,900 h210',{s:'#7c858f',w:5})+
  label(960,310,'КӨКАРАЛ БӨГЕТІ · 2005','#fff','#1f5f7a',-2,.3)+kzLabel(960,500,'≈ 12 км',48)+kzLabel(420,580,'Кіші Арал',44,K.sea2)+kzLabel(1460,580,'Оңтүстік',44,'#7a4a1e')+explorer(1500,1010,.7,{arms:'up',mood:'happy'});
S3.fishBack=()=>`<rect width="1920" height="1080" fill="${K.sea1}"/>`+waves(160,3,'#cfe8f8')+fish(500,620,1.2,0)+fish(900,700,1,.3)+fish(1300,600,1.3,.6)+fish(700,880,.8,.9)+fish(1500,860,.9,.2)+
  G(`<rect x="-40" y="-200" width="80" height="260" rx="40" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="-24" y="-160" width="48" height="200" rx="24" fill="#f4a261"><animate attributeName="height" values="200;60" dur="3s" begin=".5s" fill="freeze"/><animate attributeName="y" values="-160;-20" dur="3s" begin=".5s" fill="freeze"/></rect>`,{t:'translate(1720,560)'})+kzLabel(1720,700,'ТҰЗ',38,'#fff')+
  label(700,200,'БАЛЫҚ ОРАЛДЫ','#000',K.gold,-2,.6)+label(700,330,'АУЛАУ БІРНЕШЕ ЕСЕ ӨСТІ','#fff','#1f9a4a',2,1.8);
S3.lesson=()=>`${brightBg('#e3f6ff','#7fcfff','#fff',.35)}`+iconCard(560,540,640,560,`<path d="M-120,40 L120,40 L80,-60 H-80Z" fill="${K.salt}" stroke="${INK}" stroke-width="6"/>`+P('M-60,-20 l20,20 M40,-30 l20,30',{w:6}),'ҚҰРТА АЛАДЫ',.4,'#fde3dd')+
  iconCard(1360,540,640,560,`<path d="M-120,40 L120,40 L80,-60 H-80Z" fill="${K.sea1}" stroke="${INK}" stroke-width="6"/>`+fish(0,-10,.6),'ҚҰТҚАРА АЛАДЫ',1.4,'#dff3e4')+kzLabel(960,150,'АДАМ ТЕҢІЗДІ...',60);
S3.future=()=>landBg()+caspMap(660,40,1,{anim:.85,dur:7,shelf:1})+G(`<text x="1500" y="300" font-family="${HF2}" font-weight="900" font-size="90" text-anchor="middle" fill="#1d2b36" stroke="#fff" stroke-width="12" paint-order="stroke">2026<animate attributeName="opacity" values="1;1;0" keyTimes="0;.5;.55" dur="7s" fill="freeze"/></text><text x="1500" y="300" font-family="${HF2}" font-weight="900" font-size="90" text-anchor="middle" fill="${K.red}" stroke="#fff" stroke-width="12" paint-order="stroke" opacity="0">2100?<animate attributeName="opacity" values="0;0;1" keyTimes="0;.55;.6" dur="7s" fill="freeze"/></text>`,{})+
  label(1500,460,'−9 … −18 м','#fff',K.red,2,4.2)+kzLabel(1500,580,'болжам',40);
S3.northLand=()=>landBg()+caspMap(660,40,1,{dry:.85,shelf:1})+label(1340,300,'СОЛТҮСТІГІ — ҚҰРЛЫҚ?','#fff',K.red,-2,.6)+kzLabel(1340,420,'Қазақстан жағалауы',42,'#7a4a1e');
S3.cons=()=>`${brightBg('#e3f6ff','#7fcfff','#fff',.35)}`+kzLabel(960,140,'НЕ ҚАУІП ТӨНЕДІ?',60)+
  [['ПОРТ',ship(0,20,.35,false),.3],['АУЫЗ СУ',`<path d="M0,-60 C30,-20 46,10 46,30 C46,60 24,76 0,76 C-24,76 -46,60 -46,30 C-46,10 -30,-20 0,-60Z" fill="#7fc4ff" stroke="${INK}" stroke-width="6"/>`,.8],['БАЛЫҚШЫЛАР',fish(0,0,.9),1.3],['ТАБИҒАТ',P('M0,60 V-20 M0,20 C-40,10 -60,-20 -50,-50 C-20,-40 -5,-10 0,20',{w:8,s:K.green}),1.8]]
  .map(([t,ic,dl],i)=>iconCard(330+i*420,560,360,380,ic,t,dl)).join('');
S3.saltStorm=()=>S3.dust({bare:1})+label(960,200,'ТҰЗДЫ ДАУЫЛ ҚАУПІ','#fff',K.red,-2,.4)+explorer(1500,980,.7,{arms:'up',mood:'scared',big:1});
S3.question=()=>`${brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)}`+caspMap(160,60,.95)+explorer(1300,980,1.1,{arms:'think',mood:'curious',look:[-.2,-.1]})+bigT(1300,260,'ЕКІНШІ АРАЛ?',110,K.gold,.4);
S3.deep=()=>`${brightBg('#e3f6ff','#7fcfff','#fff',.35)}`+`<path d="M0,300 H1920 V1080 H0Z" fill="${K.sea1}"/>`+waves(330,1)+
  `<path d="M0,300 C200,320 500,340 700,380 C900,700 1100,1000 1300,1040 C1500,1000 1700,800 1920,500 V1080 H0Z" fill="#c9a87a" stroke="${INK}" stroke-width="7"/>`+
  P('M1300,300 V1030',{s:K.red,w:8,c:'draw',st:'--d:1.4s;--w:.4s'})+label(1560,700,'1000+ м','#fff',K.red,2,1.4)+kzLabel(360,250,'солтүстік · таяз',40)+kzLabel(1300,250,'оңтүстік · терең',40);
S3.five=()=>landBg()+caspMap(660,40,1)+[['ҚАЗАҚСТАН',1450,250],['РЕСЕЙ',470,200],['ӘЗЕРБАЙЖАН',420,620],['ИРАН',1730,980],['ТҮРІКМЕНСТАН',1480,820]].map(([t,x,y],i)=>G(kzLabel(x,y,t,44,'#1d2b36'),{c:'pop',st:`--w:${r1(.3+i*.35)}s`})).join('')+
  label(960,560,'5 МЕМЛЕКЕТ','#000',K.gold,-2,2.2);
S3.solutions=()=>`${brightBg('#e3f6ff','#7fcfff','#fff',.35)}`+kzLabel(960,140,'НЕ ІСТЕУГЕ БОЛАДЫ?',60)+
  [['ҮНЕМДІ СУАРУ',P('M-80,20 H80',{w:10,s:'#6b7480'})+Array.from({length:4},(_,i)=>`<path class="fall" style="--w:${i*.3}s;--y:60px" d="M${-60+i*40},30 q-8,14 0,18 q8,-4 0,-18Z" fill="#7fc4ff"/>`).join(''),.3],
   ['СУДЫ ҮНЕМДЕУ',`<rect x="-30" y="-60" width="60" height="40" fill="#c9cfd6" stroke="${INK}" stroke-width="5"/>`+P('M0,-20 V20',{w:8,s:'#7fc4ff'}),.9],
   ['БІРГЕ БАҚЫЛАУ',`<circle r="50" fill="#fff" stroke="${INK}" stroke-width="6"/>`+P('M-30,0 l20,20 l40,-40',{w:10,s:'#1f9a4a'}),1.5]].map(([t,ic,dl],i)=>iconCard(480+i*480,580,400,420,ic,t,dl)).join('');
S3.sunset=()=>`<defs>${vgrad('ss3','#ff9a62','#ffe2a8')}</defs><rect width="1920" height="1080" fill="url(#ss3)"/><circle cx="1300" cy="600" r="160" fill="#fff1c4"/>`+
  `<g><rect y="620" width="1920" height="460" fill="#2f6f9f"/><animateTransform attributeName="transform" type="translate" values="0 0;0 -20;0 0" dur="5s" repeatCount="indefinite"/></g>`+waves(660,3,'#ffd9a8')+
  `<path d="M0,820 C400,800 700,840 900,1080 H0Z" fill="${K.sand}" stroke="${INK}" stroke-width="6"/>`+explorer(420,920,.95,{arms:'down',mood:'calm',look:[.25,-.05]});
S3.exam=()=>`${brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)}`+iconCard(600,540,560,420,`<path d="${blob(0,0,110,70,12)}" fill="${K.salt}" stroke="${INK}" stroke-width="6"/>`,'АРАЛ · САБАҚ',.3,'#fdf3df')+
  iconCard(1320,540,560,420,G(`<path d="${CASP}" fill="${K.sea1}" stroke="${INK}" stroke-width="12"/>`,{t:'scale(.16) translate(-300,-500)'}),'КАСПИЙ · ЕМТИХАН',1.3,'#dfefff');
S3.feet=()=>sky()+`<rect y="620" width="1920" height="460" fill="${K.sand}"/>`+`<g><path d="M760,620 C1000,700 1300,760 1920,740 V1080 H760Z" fill="${K.sea1}" opacity=".9"/><animateTransform attributeName="transform" type="translate" values="0 0;260 0" dur="8s" fill="freeze"/></g>`+
  explorer(560,960,1.1,{arms:'down',mood:'worried',look:[.25,.15]});
S3.paratethys=()=>`${brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)}`+G(`<path d="M-700,-200 C-400,-320 0,-300 300,-220 C600,-140 760,-40 700,120 C640,260 300,300 0,260 C-300,220 -600,160 -760,40 C-860,-40 -840,-140 -700,-200Z" fill="#2f86c9" opacity=".55" stroke="#9fd4f5" stroke-width="6" stroke-dasharray="20 14"/>`,{t:'translate(960,560)',c:'fade'})+
  G(caspMap(0,0,.32),{t:'translate(1180,460)'})+label(960,180,'ЕЖЕЛГІ АЛЫП ТЕҢІЗ','#000',K.gold,-2,.6)+kzLabel(960,820,'?',120,'#fff');
S3.next=()=>`${brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)}`+stars(60,3)+bigT(960,420,'КЕЛЕСІ ЗЕРТТЕУДЕ',110,K.gold,.3)+bigT(960,560,'КАСПИЙ ҚАЙДАН ПАЙДА БОЛДЫ?',70,'#fff',.8)+explorer(960,1040,.7,{arms:'lupa',mood:'happy'});

/* timeline: [phrase, scene, camFrom, camTo] — every shot starts on its first word */
const SHOTS3=[
 ['2026 жылдың тамызы','aerial',[0,0,1920],[160,90,1600]],
 ['бұрын картада жоқ','aerialZ',[560,330,820],[640,380,700]],
 ['Жаңа арал','island',[300,170,1300],[420,240,1100]],
 ['Ал теңіз','aerial',[200,110,1500],[0,0,1920]],
 ['Бұл жалғыз арал','islands',[0,0,1920],[40,22,1840]],
 ['Ақтау портында','port',[0,0,1920],[100,56,1720]],
 ['Бұрын толқын шайып','shore',[0,0,1920],[60,34,1800]],
 ['Каспийдің көршісі Арал','aralShips',[0,0,1920],[160,90,1600]],
 ['Сонда сұрақ туады','title',[0,0,1920],[60,34,1800]],
 ['Мұны анықтау үшін','start',[0,0,1920],[100,56,1720]],
 ['Алғашқы дерек','lake',[0,0,1920],[60,34,1800]],
 ['Ауданы үш жүз','area',[0,0,1920],[60,34,1800]],
 ['Тағы бір таңғаларлық','below',[0,0,1920],[60,34,1800]],
 ['Яғни Ақтаудың жағасында','below',[300,150,1500],[340,170,1420]],
 ['Екінші дерек','noOut',[0,0,1920],[60,34,1800]],
 ['Онда су қайда','evap',[0,0,1920],[100,56,1720]],
 ['Бу ұшады','salt',[0,0,1920],[60,34,1800]],
 ['Бірақ мұхиттан шамамен','salinity',[0,0,1920],[40,22,1840]],
 ['Еділ құятын солтүстік','fresh',[0,0,1920],[160,0,1600]],
 ['Каспийді үлкен ванна','bath',[0,0,1920],[100,56,1720]],
 ['Құйылған су буланғаннан','scale',[0,0,1920],[60,34,1800]],
 ['Бүкіл жұмбақ осы','bath',[200,120,1600],[260,160,1480]],
 ['Енді шүмекке қарайық','volga',[0,0,1920],[60,34,1800]],
 ['Яғни Каспийдің тағдыры','volga',[0,250,1000],[40,270,940]],
 ['Ал Еділ бойында','uses',[0,0,1920],[60,34,1800]],
 ['Енді ваннаның бетіне','heat',[0,0,1920],[100,56,1720]],
 ['Ғалымдар деңгей түсуінің','tilt',[0,0,1920],[60,34,1800]],
 ['2020 жылдан бері','rate',[0,0,1920],[40,22,1840]],
 ['Мұны Зерттеуші Стикмен қарапайым','exp',[0,0,1920],[100,56,1720]],
 ['Бір күннен кейін','expRes',[0,0,1920],[100,56,1720]],
 ['Себебі су тек','surface',[0,0,1920],[40,22,1840]],
 ['Каспийдің солтүстігі —','plateMap',[0,0,1920],[160,0,1600]],
 ['Отыз сантиметр','knee',[0,0,1920],[160,90,1600]],
 ['Себебі Каспийдің солтүстігі','slope',[0,0,1920],[60,34,1800]],
 ['Кеше теңіз болған','saltflat',[0,0,1920],[100,56,1720]],
 ['Бұл сандарды қайдан','gauge',[0,0,1920],[100,56,1720]],
 ['Ал ғарыштағы спутниктер','sat',[0,0,1920],[60,34,1800]],
 ['Осылай олар деңгейді','sat',[500,100,1300],[540,120,1240]],
 ['Бірақ асықпайық','archive',[0,0,1920],[100,56,1720]],
 ['1977 жылы ол','hist0',[0,0,1920],[40,22,1840]],
 ['Ал кейін','hist1',[0,0,1920],[40,22,1840]],
 ['Су жағалауды басып','flood',[0,0,1920],[100,56,1720]],
 ['Неге Ғалымдар','rainBasin',[0,0,1920],[60,34,1800]],
 ['Бұл бізге маңызды','rainBasin',[0,60,1500],[40,80,1420]],
 ['Демек, Каспий тыныс','breathe',[0,0,1920],[60,34,1800]],
 ['Жауапты Аралдан','aral1960',[160,90,1600],[0,0,1920]],
 ['Арал теңізі бір','aral1960',[0,0,1920],[60,34,1800]],
 ['1960 жылдары оған','divert',[0,0,1920],[40,22,1840]],
 ['Шүмек жабылды','tap',[0,0,1920],[100,56,1720]],
 ['Нәтижесі ауыр болды','shrink',[0,0,1920],[60,34,1800]],
 ['Балықшылардың кемелері','ships',[0,0,1920],[160,90,1600]],
 ['Теңіз түбінен','dust',[0,0,1920],[100,56,1720]],
 ['Арал қаласы бір','aralsk',[0,0,1920],[60,34,1800]],
 ['Желмен көтерілген','toxic',[0,0,1920],[40,22,1840]],
 ['Бақытсыздығына қарай','southDry',[0,0,1920],[60,34,1800]],
 ['Бақытына қарай','northAral',[0,0,1920],[160,60,1600]],
 ['Алғашында жергілікті','sandDam',[0,0,1920],[100,56,1720]],
 ['Ал 2005 жылы','dam',[0,0,1920],[60,34,1800]],
 ['Сырдарияның суы енді','dam',[0,400,1240],[40,420,1180]],
 ['Су деңгейі көтерілді','fishBack',[0,0,1920],[100,56,1720]],
 ['Бұл бізге екі','lesson',[0,0,1920],[40,22,1840]],
 ['Енді Каспийге оралайық','future',[0,0,1920],[60,34,1800]],
 ['Климат жылына берсе','future',[820,100,1100],[900,140,1000]],
 ['Солтүстігі таяз болғандықтан','northLand',[0,0,1920],[160,0,1600]],
 ['Бұл тек су','cons',[0,0,1920],[40,22,1840]],
 ['Ашылған түбінен','saltStorm',[0,0,1920],[100,56,1720]],
 ['Сонымен, Каспий екінші','question',[0,0,1920],[100,56,1720]],
 ['Каспий Аралдан әлдеқайда','deep',[0,0,1920],[60,34,1800]],
 ['Бір айырмашылығы бар','five',[0,0,1920],[60,34,1800]],
 ['Не істеуге болады','solutions',[0,0,1920],[40,22,1840]],
 ['Аралдың солтүстігі бір','dam',[200,200,1600],[240,220,1500]],
 ['Теңіздер де тыныс','sunset',[0,0,1920],[160,90,1600]],
 ['Арал бізге сабақ','exam',[0,0,1920],[40,22,1840]],
 ['Келесі жолы Каспий','feet',[0,0,1920],[160,90,1600]],
 ['Ал Каспийдің өзі','paratethys',[0,0,1920],[60,34,1800]],
 ['Ол туралы','next',[0,0,1920],[40,22,1840]]
];
S3.expRes=()=>S3.exp(true); S3.hist0=()=>S3.history(0); S3.hist1=()=>S3.history(1);
