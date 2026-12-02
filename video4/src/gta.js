/* «GTA 6 миымызды қалай алдайды?» — 16:9 animated explainer for ЗЕРТТЕУШІ СТИКМЕН (bright style, 2026-12).
   Uses kit/shots/style/moon/caspian helpers (P, G, label, bigT, sfx, kzLabel, explorer, brightBg, sunC, chip, head, r1, vgrad, INK). */
const NE={pink:'#ff3fa4',purple:'#7b2ff7',orange:'#ff8a00',cyan:'#22e6ff',yellow:'#ffe600',red:'#e5302a',green:'#3ccf6e',grey:'#cfd3da',navy:'#1b1440'};
const TF4="Montserrat, 'Arial Black', sans-serif";
const T4=(x,y,t,s,fill='#fff',o={})=>`<text data-k="txt" ${o.c?`class="${o.c}" style="--w:${o.w||0}s"`:''} x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-family="${TF4}" font-weight="900" font-size="${s}" fill="${fill}" stroke="${o.st||INK}" stroke-width="${r1(s*(o.sw||.14))}" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
/* ---------- other people: grey round heads, line limbs, coloured shirt ---------- */
function guy(x,y,s=1,o={}){
  const sh=o.shirt||'#4aa3ff', pose=o.pose||'down', L=(d)=>P(d,{w:10});
  const A={down:'M-46,-290 Q-70,-230 -64,-170 M46,-290 Q70,-230 64,-170',wave:'M-46,-290 Q-70,-230 -64,-170 M46,-290 Q110,-320 120,-400',
    hold:'M-46,-290 Q-60,-220 -20,-200 M46,-290 Q60,-220 20,-200',point:'M-46,-290 Q-70,-230 -64,-170 M46,-290 Q120,-300 180,-312',
    cheer:'M-46,-290 Q-110,-330 -130,-400 M46,-290 Q110,-330 130,-400',scared:'M-46,-290 Q-110,-260 -140,-300 M46,-290 Q110,-260 140,-300',
    read:'M-46,-290 Q-70,-220 -30,-215 M46,-290 Q70,-220 30,-215'}[pose];
  const legs=o.sit?L('M-26,-150 L-90,-150 L-96,-10 M26,-150 L-30,-150 L-36,-10'):(o.run?L('M-24,-150 L-70,-70 L-120,-60 M24,-150 L50,-70 L20,0'):L('M-24,-150 L-34,-6 L-58,-4 M24,-150 L34,-6 L58,-4'));
  const torso=`<path d="M-50,-300 Q-50,-320 -30,-320 H30 Q50,-320 50,-300 L46,-150 H-46Z" fill="${sh}" stroke="${INK}" stroke-width="7"/>`;
  const m=o.mood||'smile', fy=-405;
  const mouth={smile:`M-22,${fy+40} Q0,${fy+58} 22,${fy+40}`,o:'',flat:`M-18,${fy+46} H18`,sad:`M-22,${fy+52} Q0,${fy+36} 22,${fy+52}`}[m];
  const face=`<circle cx="0" cy="${fy}" r="92" fill="${NE.grey}" stroke="${INK}" stroke-width="8"/><ellipse cx="-30" cy="${fy-6}" rx="9" ry="13" fill="${INK}"/><ellipse cx="30" cy="${fy-6}" rx="9" ry="13" fill="${INK}"/>`+
    (m==='o'?`<ellipse cx="0" cy="${fy+44}" rx="14" ry="18" fill="#5a1414" stroke="${INK}" stroke-width="5"/>`:P(mouth,{w:7}))+(o.hat?o.hat:'')+(o.glasses?`<g fill="none" stroke="${INK}" stroke-width="6"><circle cx="-30" cy="${fy-6}" r="24"/><circle cx="30" cy="${fy-6}" r="24"/><path d="M-6,${fy-6} H6"/></g>`:'');
  const extra=o.item||'';
  return `<g data-k="hero">`+G(G(`<ellipse cx="0" cy="4" rx="90" ry="14" fill="#000" opacity=".2"/>`+legs+torso+P(A,{w:10})+face+extra,{c:o.c||'',st:o.st||''}),{t:`translate(${x},${y}) scale(${o.flip?-s:s},${s})`})+`</g>`;
}
const topHat=`<g transform="translate(0,-490)"><rect x="-62" y="-6" width="124" height="16" rx="6" fill="#222" stroke="${INK}" stroke-width="5"/><rect x="-42" y="-110" width="84" height="106" fill="#2b2b2b" stroke="${INK}" stroke-width="6"/><rect x="-42" y="-34" width="84" height="16" fill="#8b1e1e"/></g>`;
const moust=`<path d="M-34,-365 Q-17,-380 0,-366 Q17,-380 34,-365 Q17,-356 0,-362 Q-17,-356 -34,-365Z" fill="${INK}"/>`;
/* ---------- props ---------- */
const gamepad=(x,y,s=1,c='#2b2f3a')=>G(`<path d="M-90,-20 Q-100,-50 -60,-50 H60 Q100,-50 90,-20 L100,40 Q104,70 76,66 L40,30 H-40 L-76,66 Q-104,70 -100,40Z" fill="${c}" stroke="${INK}" stroke-width="6"/><path d="M-58,-12 V12 M-70,0 H-46" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="-12" r="8" fill="${NE.pink}"/><circle cx="66" cy="4" r="8" fill="${NE.cyan}"/><circle cx="34" cy="4" r="8" fill="${NE.yellow}"/><circle cx="50" cy="20" r="8" fill="${NE.green}"/>`,{t:`translate(${x},${y}) scale(${s})`});
const sofa=(x,y,s=1,c='#e5484d')=>G(`<rect x="-260" y="-200" width="520" height="150" rx="40" fill="${c}" stroke="${INK}" stroke-width="7"/><rect x="-300" y="-120" width="600" height="110" rx="30" fill="${c}" stroke="${INK}" stroke-width="7"/><rect x="-320" y="-150" width="80" height="150" rx="30" fill="${c}" stroke="${INK}" stroke-width="7"/><rect x="240" y="-150" width="80" height="150" rx="30" fill="${c}" stroke="${INK}" stroke-width="7"/><path d="M-280,0 v30 M280,0 v30" stroke="${INK}" stroke-width="10"/>`,{t:`translate(${x},${y}) scale(${s})`});
let _cid=0;
function screen(x,y,w,h,content,o={}){const id='scr'+(_cid++);
  return `<g data-k="obj"><rect x="${x-14}" y="${y-14}" width="${w+28}" height="${h+28}" rx="18" fill="#1b1b22" stroke="${INK}" stroke-width="7"/><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></clipPath><g clip-path="url(#${id})">${content}</g>`+
   (o.stand?`<path d="M${x+w/2-40},${y+h+14} L${x+w/2-70},${y+h+80} H${x+w/2+70} L${x+w/2+40},${y+h+14}Z" fill="#33333d" stroke="${INK}" stroke-width="6"/>`:'')+
   `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" opacity=".06" class="glow" style="--d:1.2s"/></g>`;}
function neonCity(x,y,w,h,o={}){ // sunset city with palms (generic, our own design)
  const id='nc'+(_cid++);let sk='';
  for(let i=0;i<14;i++){const bw=60+(i*37)%70,bh=120+(i*53)%220,bx=x+i*(w/14);sk+=`<rect x="${r1(bx)}" y="${r1(y+h*.62-bh)}" width="${bw}" height="${bh}" fill="#2a0f4d"/>`;
    for(let k=0;k<4;k++)sk+=`<rect x="${r1(bx+12+(k%2)*24)}" y="${r1(y+h*.62-bh+20+Math.floor(k/2)*40)}" width="12" height="16" fill="${k%3?NE.yellow:NE.cyan}" class="glow" style="--d:${1+k*.4}s"/>`;}
  const palm=(px,ps)=>G(`<path d="M0,0 C10,-120 -10,-240 20,-330" fill="none" stroke="#1a0a2e" stroke-width="22"/>`+[[-150,-40],[-120,40],[140,-50],[120,30],[0,-80]].map(([dx,dy])=>`<path d="M20,-330 Q${20+dx/2},${-380+dy} ${20+dx},${-320+dy}" fill="none" stroke="#1a0a2e" stroke-width="20" stroke-linecap="round"/>`).join(''),{t:`translate(${px},${y+h*.66}) scale(${ps})`,c:'sway',st:'--r:-2deg;--d:3s'});
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b1d8f"/><stop offset=".45" stop-color="#ff3fa4"/><stop offset=".7" stop-color="#ff8a00"/></linearGradient></defs>`+
   `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>`+
   `<g><circle cx="${x+w*.5}" cy="${y+h*.5}" r="${h*.24}" fill="${NE.yellow}" opacity=".95"/>${[0,1,2,3].map(k=>`<rect x="${x+w*.5-h*.26}" y="${r1(y+h*.52+k*h*.045)}" width="${h*.52}" height="${r1(h*.018)}" fill="#ff8a00"/>`).join('')}</g>`+sk+
   `<rect x="${x}" y="${y+h*.62}" width="${w}" height="${h*.38}" fill="#1a0a2e"/>`+
   `<g>${Array.from({length:8},(_,i)=>`<rect x="${x+i*w/8+20}" y="${r1(y+h*.8)}" width="${w/16}" height="10" fill="${NE.yellow}"/>`).join('')}<animateTransform attributeName="transform" type="translate" values="0 0;-${w/8} 0" dur="1s" repeatCount="indefinite"/></g>`+
   (o.palms===false?'':palm(x+w*.08,h/900)+palm(x+w*.88,h/1000));
}
const car=(x,y,s=1,c=NE.pink)=>G(G(`<path d="M-200,-20 L-160,-80 Q-140,-110 -90,-112 L60,-112 Q110,-110 140,-70 L200,-50 Q220,-44 220,-20 V10 H-220 V-10Z" fill="${c}" stroke="${INK}" stroke-width="7"/><path d="M-130,-80 Q-110,-100 -80,-100 H-10 V-60 H-140Z M10,-100 H60 Q90,-98 110,-62 H10Z" fill="#9ff0ff" stroke="${INK}" stroke-width="5"/><circle cx="-130" cy="12" r="38" fill="#222" stroke="${INK}" stroke-width="6"/><circle cx="130" cy="12" r="38" fill="#222" stroke="${INK}" stroke-width="6"/><circle cx="-130" cy="12" r="14" fill="#bbb"/><circle cx="130" cy="12" r="14" fill="#bbb"/>`,{c:'bob',st:'--a:-4px;--d:.4s'}),{t:`translate(${x},${y}) scale(${s})`});
function brain(x,y,s=1,o={}){
  const folds='M-120,-20 Q-80,-60 -40,-30 Q0,-70 40,-30 Q80,-60 120,-20 M-110,30 Q-60,0 -20,30 Q30,0 70,30 Q100,10 120,30 M-40,-90 Q-20,-60 -40,-30 M40,-90 Q20,-60 40,-30 M0,40 Q10,70 -10,95';
  return G(`<path d="M-150,10 C-170,-70 -110,-130 -40,-120 C0,-150 70,-140 100,-110 C160,-100 180,-30 160,20 C175,80 120,130 60,120 C20,150 -50,140 -80,115 C-140,110 -170,60 -150,10Z" fill="#ff9ec7" stroke="${INK}" stroke-width="8"/>`+
    (o.front?`<path d="M-150,10 C-170,-70 -110,-130 -40,-120 C-60,-60 -70,40 -80,115 C-140,110 -170,60 -150,10Z" fill="${NE.orange}" stroke="${INK}" stroke-width="6" class="glow" style="--d:1s"/>`:'')+
    P(folds,{w:6,s:'#c2457f'})+
    (o.spark?`<g class="pop" style="--w:${o.spark}s"><circle cx="0" cy="0" r="60" fill="${NE.yellow}" opacity=".5" class="ripple"/><path d="M0,-50 C6,-12 12,-6 50,0 C12,6 6,12 0,50 C-6,12 -12,6 -50,0 C-12,-6 -6,-12 0,-50Z" fill="#fff36b" stroke="${INK}" stroke-width="5"/></g>`:''),{t:`translate(${x},${y}) scale(${s})`,c:o.c||'',st:o.st||''});
}
const sparkle=(x,y,s=1,dl=0)=>G(`<path d="M0,-40 C5,-10 10,-5 40,0 C10,5 5,10 0,40 C-5,10 -10,5 -40,0 C-10,-5 -5,-10 0,-40Z" fill="#fff36b" stroke="${INK}" stroke-width="4"/>`,{t:`translate(${x},${y}) scale(${s})`,c:'pop',st:`--w:${dl}s`});
function clockF(x,y,r=80,speed=4){return `<g data-k="obj"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="7"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<path d="M${r1(x+Math.cos(a)*r*.78)},${r1(y+Math.sin(a)*r*.78)} L${r1(x+Math.cos(a)*r*.9)},${r1(y+Math.sin(a)*r*.9)}" stroke="${INK}" stroke-width="5"/>`}).join('')}`+
  `<path d="M${x},${y} V${y-r*.7}" stroke="${INK}" stroke-width="7" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0 ${x} ${y};360 ${x} ${y}" dur="${speed}s" repeatCount="indefinite"/></path><path d="M${x},${y} H${x+r*.5}" stroke="${NE.red}" stroke-width="7" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0 ${x} ${y};360 ${x} ${y}" dur="${speed*12}s" repeatCount="indefinite"/></path><circle cx="${x}" cy="${y}" r="9" fill="${INK}"/></g>`;}
const book=(x,y,s=1,c='#c0392b')=>G(`<path d="M-90,-60 L0,-40 L90,-60 V60 L0,80 L-90,60Z" fill="#fff8e6" stroke="${INK}" stroke-width="6"/><path d="M0,-40 V80" stroke="${INK}" stroke-width="5"/><path d="M-70,-30 L-15,-18 M-70,-5 L-15,7 M-70,20 L-15,32 M70,-30 L15,-18 M70,-5 L15,7 M70,20 L15,32" stroke="#999" stroke-width="4"/><path d="M-96,-64 L-96,66 L0,86 L96,66 V-64" fill="none" stroke="${c}" stroke-width="10"/>`,{t:`translate(${x},${y}) scale(${s})`});
const radio=(x,y,s=1)=>G(`<rect x="-110" y="-80" width="220" height="150" rx="26" fill="#b5651d" stroke="${INK}" stroke-width="7"/><circle cx="-40" cy="0" r="44" fill="#f3dcb0" stroke="${INK}" stroke-width="6"/>${P('M-70,-20 H-10 M-74,0 H-6 M-70,20 H-10',{w:4})}<circle cx="55" cy="-20" r="16" fill="#333"/><circle cx="55" cy="30" r="16" fill="#333"/><path d="M-60,-80 L-100,-140" stroke="${INK}" stroke-width="6"/>`,{t:`translate(${x},${y}) scale(${s})`});
const oldTV=(x,y,s=1)=>G(`<rect x="-120" y="-100" width="240" height="190" rx="30" fill="#8d6e63" stroke="${INK}" stroke-width="7"/><rect x="-96" y="-76" width="150" height="130" rx="22" fill="#cfe8e2" stroke="${INK}" stroke-width="6" class="glow" style="--d:.6s"/><circle cx="85" cy="-40" r="12" fill="#333"/><circle cx="85" cy="0" r="12" fill="#333"/><path d="M-40,-100 L-80,-160 M20,-100 L60,-160" stroke="${INK}" stroke-width="6"/><path d="M-90,90 v24 M90,90 v24" stroke="${INK}" stroke-width="8"/>`,{t:`translate(${x},${y}) scale(${s})`});
const projector=(x,y,s=1)=>G(`<rect x="-100" y="-60" width="170" height="110" rx="16" fill="#555" stroke="${INK}" stroke-width="7"/><circle cx="-50" cy="-100" r="50" fill="#777" stroke="${INK}" stroke-width="6" class="orbit"/><circle cx="40" cy="-100" r="50" fill="#777" stroke="${INK}" stroke-width="6" class="orbit"/><path d="M70,-20 L120,-30 V30 L70,20Z" fill="#444" stroke="${INK}" stroke-width="6"/><path d="M120,0 L320,-90 V90Z" fill="#fff6a8" opacity=".55" class="glow"/>`,{t:`translate(${x},${y}) scale(${s})`});
const iconBox=(x,y,w,h,ic,txt,dl,bg='#fff')=>G(`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="28" fill="${bg}" stroke="${INK}" stroke-width="7"/>`+G(ic,{t:`translate(${x},${y-34})`})+kzLabel(x,y+h/2-34,txt,38),{c:'pop',st:`--w:${dl}s`});
const stamp=(x,y,t,c=NE.red,dl=.5,rot=-12,s=60)=>G(`<g transform="rotate(${rot})"><rect x="${-t.length*s*.36-30}" y="${-s*.9}" width="${t.length*s*.72+60}" height="${s*1.6}" rx="12" fill="#fff" fill-opacity=".85" stroke="${c}" stroke-width="10"/><text data-k="txt" x="0" y="${s*.32}" font-family="${TF4}" font-weight="900" font-size="${s}" fill="${c}" text-anchor="middle">${t}</text></g>`,{t:`translate(${x},${y})`,c:'pop',st:`--w:${dl}s`});
const bubble=(x,y,w,h,t,s=44,dl=.4,tail='left')=>G(`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M${tail==='left'?x-w/4:x+w/4},${y+h/2-4} l${tail==='left'?-40:40},60 l${tail==='left'?70:-70},-60" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><rect x="${x-w/2+8}" y="${y+h/2-14}" width="${w-16}" height="12" fill="#fff"/>`+kzLabel(x,y+s*.36,t,s),{c:'pop',st:`--w:${dl}s`});
const floor=(c='#7a4bd6',y=880)=>`<rect y="${y}" width="1920" height="${1080-y}" fill="${c}"/><path d="M0,${y} H1920" stroke="${INK}" stroke-width="7"/>`;
const room4=()=>brightBg('#ffd3ec','#b06cff','#fff',.25)+`<rect x="0" y="0" width="1920" height="880" fill="#000" opacity=".0"/>`+floor('#6a3fc4');
const coin=(x,y,dl,s=1)=>G(`<circle r="34" fill="#ffd23f" stroke="${INK}" stroke-width="6"/><text x="0" y="14" font-family="${TF4}" font-weight="900" font-size="40" text-anchor="middle" fill="#b07a00">$</text>`,{t:`translate(${x},${y}) scale(${s})`,c:'fall',st:`--w:${dl}s;--y:420px;--x:${(x%60)-30}px;--d:1.8s`});

/* ---------- scenes ---------- */
const S4={};
S4.calendar=()=>brightBg('#ffe36b','#ff8a00','#fff',.3)+
  G(`<rect x="660" y="190" width="600" height="640" rx="40" fill="#fff" stroke="${INK}" stroke-width="9"/><rect x="660" y="190" width="600" height="170" rx="40" fill="${NE.red}" stroke="${INK}" stroke-width="9"/><rect x="660" y="300" width="600" height="60" fill="${NE.red}"/>`+
    `<circle cx="780" cy="190" r="22" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="1140" cy="190" r="22" fill="#fff" stroke="${INK}" stroke-width="7"/>`,{c:'popb',st:'--w:.1s'})+
  T4(960,320,'ҚАРАША',96,'#fff',{c:'pop',w:.3})+T4(960,700,'19',340,NE.red,{c:'pop',w:.5,sw:.06})+
  G(`<path d="M660,360 H1260 V420 Q960,470 660,420Z" fill="#f1f1f1" stroke="${INK}" stroke-width="5"/>`,{c:'fall',st:'--w:1.6s;--y:700px;--x:-200px;--d:1.4s'})+sparkle(560,260,1.2,.8)+sparkle(1380,300,1,1)+sparkle(1400,760,.8,1.2);
S4.sick=(o={})=>room4()+
  `<g data-k="obj"><rect x="520" y="640" width="900" height="200" rx="30" fill="#fff" stroke="${INK}" stroke-width="8"/><rect x="460" y="560" width="80" height="300" rx="20" fill="#8b5a2b" stroke="${INK}" stroke-width="7"/><rect x="1400" y="600" width="70" height="260" rx="20" fill="#8b5a2b" stroke="${INK}" stroke-width="7"/></g>`+
  `<g transform="translate(700,560)"><circle cx="0" cy="-70" r="92" fill="${NE.grey}" stroke="${INK}" stroke-width="8"/><ellipse cx="-30" cy="-80" rx="9" ry="13" fill="${INK}"/><path d="M10,-86 q20,-12 40,0" stroke="${INK}" stroke-width="8" fill="none"/>${P('M-26,-30 Q0,-14 26,-34',{w:7})}<path d="M40,-40 L130,-80" stroke="${INK}" stroke-width="9"/><rect x="120" y="-92" width="34" height="18" rx="9" fill="${NE.red}" stroke="${INK}" stroke-width="4"/></g>`+
  G(`<path d="M560,620 Q900,520 1380,620 L1380,760 H560Z" fill="#6fb7ff" stroke="${INK}" stroke-width="8"/>${P('M640,660 l40,40 l40,-40 l40,40 l40,-40 M980,640 l40,40 l40,-40 l40,40 l40,-40',{s:'#fff',w:6})}`,{c:'bob',st:'--a:-6px;--d:2.4s'})+
  G(gamepad(1180,600,.8),{c:'shiver',st:''})+
  (o.z?'':bubble(1100,300,520,130,'АУЫРЫП ҚАЛДЫМ...',46,.6,'left')+sfx(420,330,'ҚЫҢҚ!',{size:84,w:1.2,fill:'#fff6b0'}));
S4.sickZ=()=>S4.sick({z:1});
S4.office=()=>brightBg('#dff4ff','#7fcfff','#fff',.35)+floor('#9aa6b2')+
  [380,960,1540].map((x,i)=>`<g data-k="obj"><rect x="${x-200}" y="640" width="400" height="30" fill="#c98b57" stroke="${INK}" stroke-width="6"/><path d="M${x-180},670 V870 M${x+180},670 V870" stroke="${INK}" stroke-width="10"/>`+
    `<rect x="${x-110}" y="470" width="220" height="150" rx="12" fill="#2b2f3a" stroke="${INK}" stroke-width="6"/><path d="M${x},620 V640" stroke="${INK}" stroke-width="10"/>`+
    G(`<path d="M-50,0 H50 V-110 H-50Z M-60,0 H60 M0,0 V90 M-50,90 H50" fill="#555" stroke="${INK}" stroke-width="7"/>`,{t:`translate(${x+40},780)`})+`</g>`).join('')+
  G(`<rect x="-40" y="-20" width="80" height="60" fill="#fff" stroke="${INK}" stroke-width="5"/>`,{t:'translate(700,300)',c:'drift',st:'--a:400px;--d:6s'})+
  clockF(1700,240,80,3)+label(960,200,'БОС ОФИС','#fff',NE.purple,-2,.4);
S4.street=()=>brightBg('#bdf0ff','#3fb7ff','#fff',.3)+
  `<rect y="700" width="1920" height="380" fill="#555b66"/><path d="M0,700 H1920" stroke="${INK}" stroke-width="7"/>`+
  `<g>${Array.from({length:12},(_,i)=>`<rect x="${i*180}" y="870" width="100" height="18" fill="#fff"/>`).join('')}</g>`+
  [[200,280],[560,360],[1300,320],[1680,250]].map(([x,h])=>`<rect x="${x-110}" y="${700-h}" width="220" height="${h}" fill="#ffd9a0" stroke="${INK}" stroke-width="7"/>`+Array.from({length:4},(_,k)=>`<rect x="${x-70+(k%2)*80}" y="${740-h+Math.floor(k/2)*90}" width="60" height="50" fill="#9ff0ff" stroke="${INK}" stroke-width="5"/>`).join('')).join('')+
  `<g data-k="obj"><rect x="920" y="380" width="70" height="200" rx="20" fill="#333" stroke="${INK}" stroke-width="7"/><path d="M955,580 V700" stroke="${INK}" stroke-width="14"/><circle cx="955" cy="420" r="22" fill="#552"/><circle cx="955" cy="480" r="22" fill="${NE.yellow}" class="glow" style="--d:.8s"/><circle cx="955" cy="540" r="22" fill="#252"/></g>`+
  G(G(`<circle r="60" fill="none" stroke="#b5884a" stroke-width="10"/>${P('M-50,-20 L50,20 M-40,30 L40,-30 M0,-55 L0,55',{s:'#b5884a',w:8})}`,{c:'orbit'}),{t:'translate(300,820)',c:'drift',st:'--a:1300px;--d:7s'})+
  label(1400,200,'КӨШЕЛЕР ТЫНЫШ','#fff',NE.purple,-2,.4);
S4.econ=()=>brightBg('#e3f6ff','#7fcfff','#fff',.35)+
  `<g data-k="obj"><rect x="300" y="200" width="900" height="600" rx="24" fill="#fff" stroke="${INK}" stroke-width="8"/>${P('M360,260 V740 H1150',{w:6})}</g>`+
  P('M380,330 L560,380 L700,350 L860,560 L1000,620 L1120,720',{s:NE.red,w:16,c:'draw',st:'--d:2.4s;--w:.3s'})+
  G(`<path d="M0,0 L-70,-10 L-40,-40Z" fill="${NE.red}"/>`,{t:'translate(1130,730) rotate(-130)',c:'pop',st:'--w:2.6s'})+
  [1350,1450,1560,1660,1400,1520,1620].map((x,i)=>coin(x,150+(i%3)*30,.2+i*.25)).join('')+
  label(1500,700,'≈ 1 МЛРД $ ШЫҒЫН','#fff',NE.red,-3,1.4)+kzLabel(1500,800,'(болжам)',40,'#1d2b36');
S4.wait=()=>brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)+
  `<g data-k="obj"><rect x="260" y="500" width="1400" height="80" rx="40" fill="#2a1466" stroke="#fff" stroke-width="7"/></g>`+
  `<rect x="276" y="516" width="0" height="48" rx="24" fill="${NE.pink}"><animate attributeName="width" values="0;1368" dur="4s" fill="freeze"/></rect>`+
  T4(260,440,'2013',90,'#fff',{a:'start'})+T4(1660,440,'2026',90,NE.yellow,{a:'end',c:'pop',w:3.4})+
  T4(960,760,'13 ЖЫЛ КҮТУ',110,'#fff',{c:'pop',w:1})+clockF(960,260,100,1.5);
S4.launch=()=>`<rect width="1920" height="1080" fill="#14082e"/>`+
  screen(260,120,1400,720,neonCity(260,120,1400,720)+T4(960,420,'GTA 6',240,'#fff',{st:NE.pink,sw:.08,c:'pop',w:.4}),{stand:true})+
  [[200,960],[1720,960]].map(([x,y],i)=>G(`<path d="M0,0 L-30,-120 L30,-120Z" fill="${NE.yellow}" opacity=".6"/>`,{t:`translate(${x},${y}) rotate(${i?20:-20})`,c:'glow'})).join('')+
  sparkle(180,200,1.2,.6)+sparkle(1760,180,1,.9)+sparkle(1780,760,.8,1.2);
S4.justGame=()=>brightBg('#ffe9a3','#ffb547','#fff6d0',.35)+
  G(gamepad(0,0,2.6),{t:'translate(640,520)',c:'bob',st:'--a:-14px;--d:1.6s'})+
  explorer(1350,960,.95,{arms:'shrug',mood:'calm'})+label(640,200,'ЖАЙ ҒАНА ОЙЫН?','#fff',NE.purple,-3,.4);
S4.question=()=>brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)+
  explorer(620,980,1.05,{arms:'lupa',mood:'focus',look:[.2,-.1]})+
  T4(1320,640,'?',520,NE.yellow,{c:'pop',w:.4,sw:.05})+sparkle(1080,260,1,.9)+sparkle(1620,300,.8,1.1);
S4.pixels=()=>brightBg('#e3f6ff','#7fcfff','#fff',.3)+
  screen(180,180,760,560,`<rect x="180" y="180" width="760" height="560" fill="#0c1a12"/>`+Array.from({length:12},(_,i)=>`<g><text x="${210+i*62}" y="180" font-family="monospace" font-size="34" fill="#3ccf6e">${'01'.repeat(9).split('').join('\n')}</text><animateTransform attributeName="transform" type="translate" values="0 ${-200+i*30};0 ${600+i*30}" dur="${2+i%4*.5}s" repeatCount="indefinite"/></g>`).join('')+
    Array.from({length:30},(_,i)=>`<rect x="${200+(i*97)%700}" y="${200+(i*61)%500}" width="40" height="40" fill="${[NE.pink,NE.cyan,NE.yellow,NE.green][i%4]}" class="pop" style="--w:${(i%10)*.15}s"/>`).join(''),{stand:true})+
  G(brain(0,0,1.3),{t:'translate(1460,520)',c:'drift',st:'--a:-120px;--d:3s'})+
  P('M960,460 Q1100,400 1240,470 M960,560 Q1100,560 1240,560 M960,660 Q1100,720 1240,650',{s:NE.pink,w:10,c:'draw',st:'--d:1s;--w:.5s'})+
  label(1460,260,'МИДЫ БАУРАЙДЫ','#fff',NE.pink,-2,1);
S4.realLife=()=>room4()+
  sofa(760,880,1.1,'#3f8cff')+guy(760,885,.9,{shirt:'#ffb02e',sit:1,pose:'hold',mood:'o',item:gamepad(0,-210,.5)})+
  screen(1240,260,520,320,neonCity(1240,260,520,320,{palms:false}),{stand:true})+
  G(`<path d="M0,0 C-30,-60 -10,-110 30,-120 M30,-120 C60,-130 70,-160 50,-180" fill="none" stroke="#5a8f3c" stroke-width="10"/><ellipse cx="50" cy="-180" rx="26" ry="14" fill="#b8a46a"/>`,{t:'translate(240,880)',c:'dying'})+
  `<path d="M120,120 L320,120 L220,260Z M120,120 L220,180 L320,120 M220,120 V260" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>`+clockF(420,300,70,1)+
  label(760,180,'НАҚТЫ ӨМІР?','#fff',NE.red,-3,.8);
S4.three=()=>brightBg('#ffe9a3','#ffb547','#fff6d0',.35)+
  iconBox(420,520,380,340,brain(0,0,.55),'БИОЛОГИЯ',.2)+
  iconBox(960,520,380,340,`<circle r="70" fill="${NE.grey}" stroke="${INK}" stroke-width="7"/><path d="M-20,-20 Q0,-40 20,-20 Q30,10 0,20 V40" fill="none" stroke="${NE.purple}" stroke-width="10" stroke-linecap="round"/>`,'ПСИХОЛОГИЯ',.9)+
  iconBox(1500,520,380,340,`<rect x="-80" y="-60" width="160" height="120" rx="14" fill="#f3dcb0" stroke="${INK}" stroke-width="6"/><rect x="-96" y="-76" width="30" height="152" rx="15" fill="#d9bd85" stroke="${INK}" stroke-width="6"/><rect x="66" y="-76" width="30" height="152" rx="15" fill="#d9bd85" stroke="${INK}" stroke-width="6"/>${P('M-50,-30 H50 M-50,0 H40 M-50,30 H30',{w:5})}`,'ТАРИХ',1.6)+
  label(960,180,'ҮШ ТЕРГЕУ','#fff',NE.purple,-2,0);
S4.bio=()=>brightBg('#ffd3ec','#ff6fb5','#fff',.25)+
  G(brain(0,0,2.1),{t:'translate(1180,520)',c:'bob',st:'--a:-10px;--d:2.2s'})+
  explorer(460,980,1,{arms:'lupa',mood:'curious',look:[.25,-.1]})+chip('1. БИОЛОГИЯ');
S4.brain50k=()=>brightBg('#ffe9a3','#ffb547','#fff6d0',.35)+
  guy(420,900,.85,{shirt:'#c9782f',pose:'down',mood:'smile'})+guy(1500,900,.85,{shirt:'#4aa3ff',pose:'down',mood:'smile',item:gamepad(80,-210,.4)})+
  G(brain(0,0,.7,{spark:.6}),{t:'translate(420,240)'})+G(brain(0,0,.7,{spark:1.2}),{t:'translate(1500,240)'})+
  T4(960,280,'=',220,'#fff',{c:'pop',w:1.6})+label(960,600,'50 000 ЖЫЛ','#fff',NE.purple,-2,2)+
  arrowA('M620,700 H1300',NE.purple,12,1.4,1.8);
S4.hunter=()=>brightBg('#d9ffd0','#5fd16a','#fff',.3)+floor('#4f9a3c',860)+
  [[260,1],[1700,1.2],[1400,.8]].map(([x,s])=>G(`<path d="M0,0 V-260" stroke="#7a4a1e" stroke-width="40"/><circle cx="0" cy="-330" r="140" fill="#3caa4c" stroke="${INK}" stroke-width="8"/><circle cx="-60" cy="-300" r="16" fill="${NE.red}" stroke="${INK}" stroke-width="4"/><circle cx="50" cy="-360" r="16" fill="${NE.red}" stroke="${INK}" stroke-width="4"/>`,{t:`translate(${x},860) scale(${s})`,c:'sway',st:'--r:-1.5deg;--d:3s'})).join('')+
  guy(860,880,.9,{shirt:'#c9782f',pose:'point',mood:'o',c:'bob',st:'--a:-6px;--d:.9s',item:`<path d="M170,-150 L196,-500" stroke="#7a4a1e" stroke-width="10"/><path d="M196,-500 l-16,42 h30Z" fill="#999" stroke="${INK}" stroke-width="4"/>`})+
  label(960,170,'АҢШЫ-ТЕРУШІ','#fff','#2e7d32',-2,.4);
S4.rule=()=>brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)+
  T4(960,420,'ЖАҢА НӘРСЕ',150,'#fff',{c:'pop',w:.1})+arrowA('M960,470 V600',NE.yellow,16,.5,.6)+
  T4(960,800,'МАРАПАТ!',190,NE.yellow,{c:'pop',w:.9})+sparkle(300,560,1.2,1.1)+sparkle(1620,560,1.2,1.2);
S4.dopamine=()=>brightBg('#ffd3ec','#ff6fb5','#fff',.25)+
  G(brain(0,0,2.2,{spark:.6}),{t:'translate(820,560)'})+
  Array.from({length:12},(_,i)=>G(`<circle r="${12+(i%3)*6}" fill="${NE.yellow}" stroke="${INK}" stroke-width="4"/>`,{t:`translate(${720+(i*53)%240},${520+(i*37)%120})`,c:'rise',st:`--d:${2+(i%4)*.4}s;--w:${i*.2}s;--x:${(i%2?1:-1)*(40+i*12)}px`})).join('')+
  label(1460,440,'ДОФАМИН','#000',NE.yellow,-3,1)+kzLabel(1460,560,'«марапат» заты',44,'#1d2b36');
S4.fruit=()=>brightBg('#d9ffd0','#5fd16a','#fff',.3)+floor('#4f9a3c',860)+
  G(`<path d="M0,0 V-320" stroke="#7a4a1e" stroke-width="50"/><circle cx="0" cy="-430" r="200" fill="#3caa4c" stroke="${INK}" stroke-width="8"/>`,{t:'translate(1260,860)',c:'sway',st:'--r:-1deg;--d:3s'})+
  G(`<circle r="34" fill="${NE.red}" stroke="${INK}" stroke-width="6"/><path d="M0,-34 q8,-20 24,-24" stroke="#2e7d32" stroke-width="6" fill="none"/>`,{t:'translate(1120,520)',c:'pop',st:'--w:.3s'})+
  guy(900,880,.95,{shirt:'#c9782f',pose:'wave',mood:'smile'})+G(brain(0,0,.45,{spark:.9}),{t:'translate(900,280)'})+
  label(500,220,'ЖАҢА ЖЕМІС!','#fff',NE.red,-3,.8);
S4.vice=()=>neonCity(0,0,1920,1080)+
  `<g><animateTransform attributeName="transform" type="translate" values="-300 0;0 0" dur="2.5s" fill="freeze"/>${car(900,900,1.2,NE.cyan)}<circle cx="960" cy="800" r="30" fill="${NE.grey}" stroke="${INK}" stroke-width="5"/><circle cx="972" cy="795" r="5" fill="${INK}"/>${G(brain(0,0,.4,{spark:1.4}),{t:'translate(960,680)'})}</g>`+label(1500,200,'VICE CITY','#fff',NE.pink,-3,.4);
S4.same=()=>brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)+
  `<g data-k="obj"><rect x="120" y="260" width="760" height="560" rx="30" fill="#5fd16a" stroke="${INK}" stroke-width="8"/><rect x="1040" y="260" width="760" height="560" rx="30" fill="#ff3fa4" stroke="${INK}" stroke-width="8"/></g>`+
  guy(500,800,.7,{shirt:'#c9782f',pose:'wave',mood:'smile'})+G(car(0,0,.8,NE.cyan),{t:'translate(1420,760)'})+
  G(brain(0,0,.4,{spark:.4}),{t:'translate(500,400)'})+G(brain(0,0,.4,{spark:.6}),{t:'translate(1420,420)'})+
  P('M560,360 Q960,60 1360,380',{s:NE.yellow,w:10,c:'draw',st:'--d:1.2s;--w:.8s'})+label(960,880,'СОЛ БІР РЕАКЦИЯ','#000',NE.yellow,-2,1.6);
S4.devs=()=>brightBg('#e3f6ff','#7fcfff','#fff',.3)+floor('#9aa6b2',880)+
  guy(330,880,.75,{shirt:'#7b2ff7',pose:'hold',mood:'smile',glasses:1})+guy(640,880,.75,{shirt:'#3ccf6e',pose:'point',mood:'smile'})+
  `<g data-k="obj"><circle cx="1320" cy="500" r="300" fill="#fff" stroke="${INK}" stroke-width="9"/><circle cx="1320" cy="500" r="200" fill="${NE.red}" stroke="${INK}" stroke-width="7"/><circle cx="1320" cy="500" r="100" fill="#fff" stroke="${INK}" stroke-width="7"/></g>`+
  G(brain(0,0,.7),{t:'translate(1320,500)'})+
  G(`<path d="M0,0 L-220,-120" stroke="${INK}" stroke-width="12"/><path d="M-220,-120 l-40,-6 l20,-30Z" fill="${NE.yellow}" stroke="${INK}" stroke-width="5"/><path d="M0,0 l-30,-8 l18,-20Z" fill="#888"/>`,{t:'translate(1340,470)',c:'pop',st:'--w:1s'})+
  label(1320,150,'ОСАЛ ТҰС','#fff',NE.red,-3,1.2);
S4.stairs=()=>brightBg('#e3f6ff','#7fcfff','#fff',.3)+
  `<g data-k="obj">${Array.from({length:8},(_,i)=>`<rect x="${300+i*160}" y="${880-i*80}" width="160" height="${200+i*80}" fill="#ffcf6b" stroke="${INK}" stroke-width="6"/>`).join('')}</g>`+
  G(`<path d="M0,0 V-120" stroke="${INK}" stroke-width="8"/><path d="M0,-120 L80,-100 L0,-80Z" fill="${NE.red}" stroke="${INK}" stroke-width="5"/>`,{t:'translate(1580,320)',c:'sway',st:'--r:-4deg;--d:1s'})+
  guy(480,820,.6,{shirt:'#4aa3ff',pose:'down',mood:'flat',c:'bob',st:'--a:-8px;--d:.7s'})+
  [0,1,2].map(i=>G(`<rect x="-50" y="-60" width="100" height="120" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-50" y="-60" width="100" height="30" fill="${NE.red}" stroke="${INK}" stroke-width="5"/>`,{t:`translate(${300+i*120},${260})`,c:'fall',st:`--w:${i*.5}s;--y:500px;--x:-60px;--d:2.4s`})).join('')+
  label(1260,180,'АЙЛАП, ЖЫЛДАП','#fff',NE.purple,-2,.6);
S4.rewards=()=>neonCity(0,0,1920,1080,{palms:false})+`<rect width="1920" height="1080" fill="#14082e" opacity=".35"/>`+
  `<g data-k="obj"><circle cx="420" cy="500" r="190" fill="#14082e" stroke="#fff" stroke-width="10"/></g>`+
  `<circle cx="420" cy="500" r="160" fill="none" stroke="${NE.yellow}" stroke-width="26" stroke-dasharray="1005" stroke-dashoffset="0" transform="rotate(-90 420 500)"><animate attributeName="stroke-dashoffset" values="0;1005" dur="5s" fill="freeze"/></circle>`+
  T4(420,530,'30',120,'#fff',{sw:.08})+kzLabel(420,600,'секунд',38,'#fff')+
  iconBox(960,500,300,300,`<path d="M0,-70 L20,-22 L70,-20 L30,12 L44,62 L0,34 L-44,62 L-30,12 L-70,-20 L-20,-22Z" fill="${NE.yellow}" stroke="${INK}" stroke-width="6"/>`,'ОҚИҒА',.3)+
  iconBox(1300,500,300,300,`<path d="M0,-70 L70,60 H-70Z" fill="${NE.red}" stroke="${INK}" stroke-width="6"/><path d="M0,-20 V20" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="0" cy="42" r="7" fill="#fff"/>`,'ҚАУІП',1.6)+
  iconBox(1640,500,300,300,`<rect x="-60" y="-30" width="120" height="90" fill="${NE.pink}" stroke="${INK}" stroke-width="6"/><rect x="-70" y="-60" width="140" height="34" fill="${NE.pink}" stroke="${INK}" stroke-width="6"/><path d="M0,-60 V60" stroke="${NE.yellow}" stroke-width="14"/>`,'СЫЙЛЫҚ',3.2);
S4.pleasure=()=>brightBg('#ffd3ec','#ff6fb5','#fff',.25)+
  G(brain(0,0,1.8,{spark:.3}),{t:'translate(960,520)',c:'bob',st:'--a:-12px;--d:1.2s'})+
  Array.from({length:10},(_,i)=>sparkle(560+(i*131)%800,220+(i*89)%560,.6+(i%3)*.2,.2+i*.15)).join('')+
  label(960,860,'ШЕКСІЗ ЛӘЗЗАТ','#000',NE.yellow,-2,.8);
S4.psy=()=>brightBg('#e3f6ff','#7fcfff','#fff',.3)+
  explorer(560,980,1,{arms:'think',mood:'focus',look:[.2,-.1]})+
  G(`<circle r="160" fill="${NE.grey}" stroke="${INK}" stroke-width="9"/><text x="0" y="80" font-family="${TF4}" font-weight="900" font-size="240" fill="${NE.purple}" text-anchor="middle" stroke="${INK}" stroke-width="10" paint-order="stroke">?</text>`,{t:'translate(1300,460)',c:'pop',st:'--w:.4s'})+chip('2. ПСИХОЛОГИЯ');
S4.graphics=()=>brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)+
  screen(140,260,760,480,`<rect x="140" y="260" width="760" height="480" fill="#7fd7ff"/><rect x="140" y="600" width="760" height="140" fill="#3ccf6e"/>`+
    `<g transform="translate(520,560)">${[[-120,-40,240,60,NE.red],[-80,-90,140,50,NE.red],[-100,20,40,40,'#222'],[60,20,40,40,'#222']].map(([x,y,w,h,c])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${INK}" stroke-width="4"/>`).join('')}</g>`)+
  screen(1020,260,760,480,neonCity(1020,260,760,480,{palms:true})+G(car(0,0,.8,NE.cyan),{t:'translate(1400,680)'}))+
  label(520,180,'БҰРЫН','#fff','#555',-2,.3)+label(1400,180,'ҚАЗІР','#000',NE.yellow,-2,.9)+arrowA('M920,500 H1000',NE.yellow,14,.5,.6);
S4.mirror=()=>brightBg('#ffe9a3','#ffb547','#fff6d0',.35)+
  iconBox(560,540,640,560,'','ИДЕНТИФИКАЦИЯ',.2)+guy(470,700,.55,{shirt:'#4aa3ff',pose:'down',mood:'smile'})+
  `<g data-k="obj"><rect x="560" y="320" width="200" height="300" rx="10" fill="#14082e" stroke="${INK}" stroke-width="6"/></g>`+guy(660,600,.45,{shirt:NE.pink,pose:'down',mood:'smile'})+arrowA('M520,420 Q560,380 600,420',NE.purple,8,.6,.8)+
  iconBox(1360,540,640,560,'','АЙНА НЕЙРОНДАРЫ',1.6)+
  guy(1220,700,.55,{shirt:'#4aa3ff',pose:'wave',mood:'smile',c:'pop',st:'--w:1.8s'})+guy(1500,700,.55,{shirt:'#3ccf6e',pose:'wave',mood:'smile',flip:1,c:'pop',st:'--w:2.4s'})+
  P('M1360,340 V760',{s:'#9aa6b2',w:6})+sparkle(1360,320,.6,2.6);
S4.cortex=(lab=false)=>brightBg('#ffd3ec','#ff6fb5','#fff',.25)+
  G(brain(0,0,2.1,{front:1}),{t:'translate(1000,540)'})+
  (lab?label(980,180,'ПРЕФРОНТАЛЬДЫ КОРТЕКС','#fff',NE.orange,-2,.2)+arrowA('M600,280 Q520,360 640,470',NE.orange,12,.6,.4):kzLabel(620,220,'мидың алдыңғы бөлігі',48,'#1d2b36'))+
  explorer(1640,980,.75,{arms:'point',mood:'curious',flip:1,look:[-.2,0]});
S4.cortexL=()=>S4.cortex(true);
S4.realVsGame=()=>brightBg('#e3f6ff','#7fcfff','#fff',.3)+
  `<g data-k="obj"><rect x="140" y="260" width="740" height="520" rx="30" fill="#bfe9ff" stroke="${INK}" stroke-width="8"/><rect x="1040" y="260" width="740" height="520" rx="30" fill="#ff7cc0" stroke="${INK}" stroke-width="8"/></g>`+
  guy(510,740,.7,{shirt:'#ffb02e',pose:'down',mood:'smile'})+G(neonCity(1060,280,700,480,{palms:false}),{c:'shiver'})+
  label(510,200,'ШЫНДЫҚ','#fff','#1f6fb5',-2,.2)+label(1410,200,'ОЙЫН','#fff',NE.pink,-2,.6)+
  T4(960,600,'?',260,NE.yellow,{c:'pop',w:1.2,sw:.06});
S4.avatar=()=>room4()+
  sofa(560,880,1,'#3f8cff')+guy(560,888,.85,{shirt:'#ffb02e',sit:1,pose:'hold',mood:'o',item:gamepad(0,-210,.5)})+
  screen(1000,180,820,560,neonCity(1000,180,820,560,{palms:false})+guy(1300,700,.55,{shirt:'#2b2f3a',pose:'run',run:1,mood:'flat'})+guy(1560,700,.55,{shirt:NE.pink,pose:'run',run:1,mood:'flat'}))+
  kzLabel(1300,800,'Джейсон',40,'#fff')+kzLabel(1560,800,'Люсия',40,'#fff')+
  P('M700,420 Q850,300 1180,440',{s:NE.yellow,w:8,c:'draw',st:'--d:1s;--w:.8s'})+label(560,180,'ӨЗІҢІЗДІ ҚОЯСЫЗ','#fff',NE.purple,-3,1.4);
S4.together=()=>brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)+
  iconBox(380,520,440,520,`<g transform="translate(0,60) scale(.5)">${head(0,0,150,'scared')}</g>`,'ҚОРҚАСЫЗ',.1)+
  iconBox(960,520,440,520,`<g transform="translate(0,190) scale(.42)">${guy(0,0,1,{shirt:'#2b2f3a',run:1,pose:'run',mood:'o'}).replace('data-k="hero"','')}</g>`,'ҚАШАСЫЗ',1.6)+
  iconBox(1540,520,440,520,`<g><rect x="-120" y="-30" width="100" height="170" rx="10" fill="#7a4a1e" stroke="${INK}" stroke-width="6"/><rect x="20" y="-30" width="100" height="170" rx="10" fill="#7a4a1e" stroke="${INK}" stroke-width="6"/><circle cx="-36" cy="60" r="8" fill="${NE.yellow}"/><circle cx="36" cy="60" r="8" fill="${NE.yellow}"/></g>`,'ШЕШЕСІЗ',3);
S4.adrenaline=()=>brightBg('#ffd3ec','#ff6fb5','#fff',.25)+
  `<g data-k="obj"><path d="M560,640 A400,400 0 0 1 1360,640" fill="#fff" stroke="${INK}" stroke-width="10"/><path d="M600,640 A360,360 0 0 1 760,340" fill="none" stroke="${NE.green}" stroke-width="40"/><path d="M760,340 A360,360 0 0 1 1160,340" fill="none" stroke="${NE.yellow}" stroke-width="40"/><path d="M1160,340 A360,360 0 0 1 1320,640" fill="none" stroke="${NE.red}" stroke-width="40"/></g>`+
  `<path d="M960,640 L960,330" stroke="${INK}" stroke-width="16" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="-70 960 640;60 960 640;50 960 640;62 960 640" keyTimes="0;.5;.75;1" dur="2.4s" fill="freeze"/></path><circle cx="960" cy="640" r="30" fill="${INK}"/>`+
  P('M200,860 H600 L640,800 L680,940 L720,760 L760,880 L800,860 H1720',{s:NE.red,w:10,c:'draw',st:'--d:1.6s;--w:.2s'})+
  label(960,180,'АДРЕНАЛИН','#fff',NE.red,-2,.6);
S4.shield=()=>room4()+sofa(960,880,1.1,'#3f8cff')+guy(960,885,.9,{shirt:'#ffb02e',sit:1,pose:'hold',mood:'smile',item:gamepad(0,-210,.5)})+
  G(`<path d="M0,-260 L220,-180 V0 Q220,180 0,260 Q-220,180 -220,0 V-180Z" fill="${NE.cyan}" fill-opacity=".25" stroke="${NE.cyan}" stroke-width="12"/>`,{t:'translate(960,560) scale(1.6)',c:'pop',st:'--w:.5s'})+
  label(960,170,'ҚАТЕР ЖОҚ','#fff','#1f6fb5',-2,1);
S4.safeRisk=()=>brightBg('#ffe9a3','#ffb547','#fff6d0',.35)+
  explorer(1500,980,1,{arms:'up',mood:'happy'})+
  G(`<rect x="-480" y="-160" width="960" height="320" rx="40" fill="#fff" stroke="${INK}" stroke-width="9"/>`,{t:'translate(700,520)',c:'pop',st:'--w:.2s'})+
  T4(700,480,'ҚАУІПСІЗ',110,NE.green,{c:'pop',w:.5,sw:.1})+T4(700,630,'ТӘУЕКЕЛ',110,NE.red,{c:'pop',w:.8,sw:.1});
S4.shadow=()=>room4()+
  G(`<g opacity=".35">${guy(0,0,2.2,{shirt:'#000',pose:'cheer',run:1}).replace('data-k="hero"','')}</g>`,{t:'translate(1300,900)',c:'bob',st:'--a:-30px;--d:1s'})+
  sofa(760,880,1.1,'#e5484d')+guy(760,885,.9,{shirt:'#ffb02e',sit:1,pose:'hold',mood:'o',item:gamepad(0,-210,.5)})+
  `<g data-k="obj"><path d="M260,880 V420" stroke="${INK}" stroke-width="12"/><path d="M180,420 H340 L300,330 H220Z" fill="${NE.yellow}" stroke="${INK}" stroke-width="7"/></g>`+
  sfx(1500,300,'ГҮРС!',{size:110,w:.8,fill:'#fff6b0'})+label(760,180,'ШЫТЫРМАН ОҚИҒА','#fff',NE.purple,-3,1.2);
S4.history=()=>brightBg('#ffe9a3','#ffb547','#fff6d0',.35)+
  explorer(1300,980,1,{arms:'map',mood:'curious'})+
  G(`<path d="M-70,-110 H70 L20,0 L70,110 H-70 L-20,0Z" fill="#fff6d0" stroke="${INK}" stroke-width="8"/><path d="M-40,-90 H40 L0,-10Z" fill="#e3c48a"><animate attributeName="opacity" values="1;0" dur="4s" fill="freeze"/></path><path d="M-40,100 H40 L0,40Z" fill="#e3c48a"/><rect x="-90" y="-130" width="180" height="22" rx="10" fill="#8b5a2b" stroke="${INK}" stroke-width="6"/><rect x="-90" y="108" width="180" height="22" rx="10" fill="#8b5a2b" stroke="${INK}" stroke-width="6"/>`,{t:'translate(560,560) scale(1.6)',c:'pop',st:'--w:.3s'})+chip('3. ТАРИХ');
S4.doctors=()=>brightBg('#e3f6ff','#7fcfff','#fff',.3)+floor('#9aa6b2',880)+
  guy(560,880,.85,{shirt:'#fff',pose:'point',mood:'sad'})+guy(980,880,.85,{shirt:'#fff',pose:'scared',mood:'o',glasses:1})+
  G(`<path d="M0,0 L120,-50 V50Z" fill="${NE.red}" stroke="${INK}" stroke-width="6"/><rect x="-30" y="-20" width="40" height="40" fill="#888" stroke="${INK}" stroke-width="5"/>`,{t:'translate(700,520)',c:'shiver'})+
  G(`<circle r="60" fill="${NE.red}" stroke="${INK}" stroke-width="7" class="glow" style="--d:.4s"/><rect x="-70" y="40" width="140" height="30" fill="#555" stroke="${INK}" stroke-width="5"/>`,{t:'translate(1500,320)'})+
  bubble(1380,640,560,140,'ОЙЫН — ЗИЯН!',56,.6,'left');
S4.tunnel=()=>`<rect width="1920" height="1080" fill="#1e0d5c"/>`+
  `<g transform="translate(960,540)"><g class="orbit">${Array.from({length:9},(_,i)=>`<circle r="${80+i*90}" fill="none" stroke="${i%2?NE.pink:NE.cyan}" stroke-width="16" stroke-dasharray="60 40" opacity="${1-i*.08}"/>`).join('')}</g></g>`+
  clockF(960,540,120,.8)+label(960,180,'ТАРИХҚА ҚАРАЙЫҚ','#fff',NE.purple,-2,.3);
S4.press=()=>brightBg('#f6e7c8','#d9a85f','#fff6d0',.3)+floor('#8b5a2b',880)+
  `<g data-k="obj"><rect x="300" y="380" width="420" height="500" fill="#6d4c2f" stroke="${INK}" stroke-width="8"/><rect x="340" y="560" width="340" height="40" fill="#999" stroke="${INK}" stroke-width="6"/></g>`+
  G(`<rect x="340" y="420" width="340" height="40" fill="#555" stroke="${INK}" stroke-width="6"/>`,{c:'bob',st:'--a:60px;--d:.8s'})+
  [0,1,2,3,4].map(i=>G(book(0,0,.7,['#c0392b','#1f6fb5','#2e7d32','#8e44ad','#d35400'][i]),{t:`translate(${900+i*180},${700-i*40})`,c:'pop',st:`--w:${.3+i*.35}s`})).join('')+
  label(1300,200,'XVIII–XIX ҒАСЫР','#fff','#6d4c2f',-2,.3)+kzLabel(1300,320,'Еуропа',52,'#3a2b20');
S4.newspaper=()=>brightBg('#f6e7c8','#d9a85f','#fff6d0',.3)+
  G(`<rect x="-520" y="-340" width="1040" height="680" fill="#f3e9d2" stroke="${INK}" stroke-width="9"/>`+
    `<path d="M-480,-140 H480" stroke="${INK}" stroke-width="6"/>${Array.from({length:6},(_,i)=>`<path d="M-480,${r1(-80+i*60)} H${i%2?120:-20} M180,${r1(-80+i*60)} H480" stroke="#9c8f74" stroke-width="10"/>`).join('')}`,{t:'translate(960,560) rotate(-3)',c:'pop',st:'--w:.1s'})+
  T4(960,330,'ОҚУ ІНДЕТІ!',130,NE.red,{c:'pop',w:.6,sw:.08})+stamp(1240,760,'ҚАУІП!',NE.red,1.4,-14,64);
S4.reader=()=>`<rect width="1920" height="1080" fill="#3a2b20"/>`+brightBg('#ffe2a8','#b5763a','#fff3c0',.25,700,500)+floor('#6d4c2f',880)+
  `<g data-k="obj"><rect x="500" y="745" width="260" height="30" fill="#8b5a2b" stroke="${INK}" stroke-width="6"/><path d="M520,775 V880 M740,775 V880 M520,600 V745" stroke="${INK}" stroke-width="10"/></g>`+
  guy(640,877,.85,{shirt:'#2e7d32',sit:1,pose:'read',mood:'o',item:G(book(0,0,.45,'#c0392b'),{t:'translate(0,-230)'})})+
  Array.from({length:6},(_,i)=>G(`<path d="M0,0 c20,-30 40,-30 60,0 s40,30 60,0" fill="none" stroke="${NE.yellow}" stroke-width="6"/>`,{t:`translate(${600+i*20},${560-i*10})`,c:'rise',st:`--d:2.4s;--w:${i*.35}s;--x:-30px`})).join('')+
  guy(1300,880,.8,{shirt:'#222',pose:'point',flip:1,mood:'flat',hat:topHat,item:moust})+guy(1600,880,.8,{shirt:'#222',pose:'point',flip:1,mood:'flat',hat:topHat,item:moust})+
  bubble(1430,240,620,140,'МИЫ УЛАНАДЫ!',58,.8,'left');
S4.media=()=>brightBg('#e3f6ff','#7fcfff','#fff',.3)+
  G(book(0,0,1.2),{t:'translate(300,540)',c:'pop',st:'--w:0s'})+G(radio(0,0,1.1),{t:'translate(740,560)',c:'pop',st:'--w:.3s'})+
  G(oldTV(0,0,1.1),{t:'translate(1180,560)',c:'pop',st:'--w:2.6s'})+G(projector(0,0,.9),{t:'translate(1580,580)',c:'pop',st:'--w:3.9s'})+
  [[300,.1],[740,.6],[1180,2.9],[1600,4.2]].map(([x,d])=>stamp(x,800,'ҚАУІП!',NE.red,d+.3,-12,44)).join('')+
  arrowA('M160,960 H1760',NE.purple,12,4.4,.2);
S4.notNew=()=>brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)+
  explorer(560,980,1.05,{arms:'think',mood:'focus'})+
  G(`<rect x="-420" y="-140" width="840" height="280" rx="40" fill="#fff" stroke="${INK}" stroke-width="9"/>`,{t:'translate(1260,520)',c:'pop',st:'--w:.8s'})+
  T4(1260,490,'ЖАҢА ДЕРТ',90,NE.red,{c:'pop',w:1})+T4(1260,620,'ЕМЕС',90,NE.green,{c:'pop',w:1.3});
S4.campfire=()=>`<rect width="1920" height="1080" fill="#1e0d5c"/>`+stars(70)+floor('#2a1466',820)+
  `<g transform="translate(960,800)"><path d="M-80,20 L80,-10 M-80,-10 L80,20" stroke="#7a4a1e" stroke-width="22" stroke-linecap="round"/><g class="flick"><path d="M-60,0 C-70,-80 -20,-120 0,-200 C20,-120 70,-80 60,0Z" fill="${NE.orange}" stroke="${INK}" stroke-width="6"/><path d="M-30,0 C-36,-50 -10,-80 0,-120 C10,-80 36,-50 30,0Z" fill="${NE.yellow}"/></g></g>`+
  `<defs><radialGradient id="fireG"><stop offset="0" stop-color="${NE.orange}" stop-opacity=".55"/><stop offset="1" stop-color="${NE.orange}" stop-opacity="0"/></radialGradient></defs><circle cx="960" cy="720" r="460" fill="url(#fireG)" class="glow"/>`+
  guy(560,860,.7,{shirt:'#c9782f',sit:1,pose:'down',mood:'smile'})+guy(1360,860,.7,{shirt:'#c9782f',sit:1,pose:'wave',mood:'o',flip:1})+guy(760,880,.62,{shirt:'#a0522d',sit:1,pose:'down',mood:'smile'})+
  label(960,180,'ЕЖЕЛГІ ТӘСІЛ','#000',NE.yellow,-2,.4)+kzLabel(960,300,'әңгіме, ертегі, қиял',46,'#fff');
S4.then=()=>brightBg('#ffe9a3','#ffb547','#fff6d0',.35)+
  `<g data-k="obj"><rect x="100" y="240" width="820" height="620" rx="30" fill="#f6e7c8" stroke="${INK}" stroke-width="8"/><rect x="1000" y="240" width="820" height="620" rx="30" fill="#14082e" stroke="${INK}" stroke-width="8"/></g>`+
  `<g data-k="obj"><rect x="450" y="712" width="150" height="30" rx="10" fill="#8b5a2b" stroke="${INK}" stroke-width="6"/><path d="M470,742 V850 M580,742 V850" stroke="${INK}" stroke-width="9"/></g>`+guy(510,824,.75,{shirt:'#2e7d32',sit:1,pose:'read',mood:'smile',item:G(book(0,0,.45),{t:'translate(0,-230)'})})+
  screen(1080,300,660,380,neonCity(1080,300,660,380))+T4(1700,820,'4K',90,NE.yellow,{a:'end',c:'pop',w:2.6})+
  label(510,180,'БҰРЫН','#fff','#6d4c2f',-2,.2)+label(1410,180,'ҚАЗІР','#fff',NE.pink,-2,2.2);
S4.lab=()=>brightBg('#e3f6ff','#7fcfff','#fff',.3)+
  G(`<path d="M-90,-300 H90 M-60,-300 V-80 L-200,180 Q-210,220 -170,220 H170 Q210,220 200,180 L60,-80 V-300" fill="#bdf0ff" fill-opacity=".6" stroke="${INK}" stroke-width="9"/><path d="M-150,100 L150,100 L190,180 Q200,210 170,210 H-170 Q-200,210 -190,180Z" fill="${NE.pink}" opacity=".5"/>`,{t:'translate(1260,600)'})+
  G(brain(0,0,.9,{spark:.6}),{t:'translate(1260,640)',c:'bob',st:'--a:-14px;--d:1.4s'})+
  Array.from({length:6},(_,i)=>G(`<circle r="${10+i%3*6}" fill="#fff" stroke="${INK}" stroke-width="3"/>`,{t:`translate(${1200+i*24},${720})`,c:'rise',st:`--d:2s;--w:${i*.3}s;--x:${(i%2?20:-20)}px`})).join('')+
  explorer(480,980,1,{arms:'point',mood:'happy'})+label(1100,170,'ПСИХОЛОГИЯЛЫҚ ЗЕРТХАНА','#fff',NE.purple,-2,.8);
S4.needs=()=>brightBg('#ffe9a3','#ffb547','#fff6d0',.35)+
  iconBox(620,520,520,440,`<path d="M0,-80 L24,-26 L84,-24 L36,14 L52,74 L0,40 L-52,74 L-36,14 L-84,-24 L-24,-26Z" fill="${NE.yellow}" stroke="${INK}" stroke-width="7"/>`,'ЖАҢАЛЫҚ',.2)+
  iconBox(1300,520,520,440,`<path d="M0,-90 L80,-60 V0 Q80,70 0,100 Q-80,70 -80,0 V-60Z" fill="${NE.cyan}" stroke="${INK}" stroke-width="7"/>`,'ҚАУІПСІЗ ТӘУЕКЕЛ',2.4)+
  stamp(840,330,'✓'.replace('✓','ИӘ'),NE.green,1.2,-10,56)+stamp(1520,330,'ИӘ',NE.green,3.4,-10,56);
S4.mainHero=()=>brightBg('#ffe9a3','#ffb547','#fff6d0',.35)+sunC(1640,220,90)+floor('#5fd16a',880)+
  screen(140,260,620,420,neonCity(140,260,620,420,{palms:false}),{stand:true})+
  explorer(1180,960,1.05,{arms:'up',mood:'happy',pose:'walk'})+
  label(1180,170,'БАСТЫ КЕЙІПКЕР — СІЗ','#fff',NE.red,-2,1.2)+arrowA('M780,500 Q900,420 1000,500',NE.purple,12,.8,.4);
S4.verdict=()=>brightBg('#5b2bd6','#1e0d5c','#b79cff',.16)+
  iconBox(560,540,620,520,brain(0,30,.9,{spark:.4}),'ДАМЫТА МА?',.2,'#d9ffd0')+
  iconBox(1360,540,620,520,`<g transform="translate(0,30)">${clockF(0,0,110,2).replace('data-k="obj"','')}<path d="M90,-40 C140,-60 180,-20 160,20" fill="none" stroke="${INK}" stroke-width="10"/><circle cx="160" cy="20" r="26" fill="#fff" stroke="${INK}" stroke-width="7"/></g>`,'УАҚЫТ ҰРЛАЙ МА?',2,'#ffd3dc')+
  T4(960,560,'?',160,NE.yellow,{c:'pop',w:3.2,sw:.06});
S4.subscribe=()=>brightBg('#ffd3ec','#ff6fb5','#fff',.25)+
  explorer(520,980,1.05,{arms:'up',mood:'happy'})+
  bubble(1260,300,700,150,'ПІКІР ЖАЗЫҢЫЗ',58,.3,'left')+
  G(`<rect x="-300" y="-70" width="600" height="140" rx="70" fill="${NE.red}" stroke="${INK}" stroke-width="9"/>`,{t:'translate(1260,640)',c:'pop',st:'--w:1.2s'})+T4(1260,665,'ЖАЗЫЛЫҢЫЗ',70,'#fff',{c:'pop',w:1.3,sw:.1})+
  G(`<path d="M-40,30 Q-40,-50 0,-56 Q40,-50 40,30 L54,46 H-54Z" fill="${NE.yellow}" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="60" r="12" fill="${NE.yellow}" stroke="${INK}" stroke-width="5"/>`,{t:'translate(1640,640)',c:'gest',st:'--r:-18deg;--d:.3s'});

/* shots: [first words of the phrase, scene, camera from [x,y,w], camera to [x,y,w]] */
const SHOTS4=[
 ['19 қараша.','calendar',[60,34,1800],[0,0,1920]],
 ['Әлемде миллиондаған ересек','sick',[0,0,1920],[120,60,1700]],
 ['жұмысқа шықпай қалды.','sickZ',[300,320,1260],[340,340,1180]],
 ['Офистер бос,','office',[0,0,1920],[80,40,1760]],
 ['көшелер тыныш.','street',[80,40,1760],[0,0,1920]],
 ['Экономистер бұл күнді','econ',[0,0,1920],[60,34,1800]],
 ['Себебі —','wait',[60,34,1800],[0,0,1920]],
 ['GTA 6 ойыны жарыққа','launch',[200,110,1500],[0,0,1920]],
 ['Әрине, бұл жай','justGame',[0,0,1920],[60,34,1800]],
 ['Бірақ Зерттеуші Стикменді','question',[60,34,1800],[0,0,1920]],
 ['экрандағы жансыз пиксельдер','pixels',[0,0,1920],[60,34,1800]],
 ['Неге ақыл-есі дұрыс','realLife',[60,34,1800],[0,0,1920]],
 ['Бүгін біз мұны','three',[0,0,1920],[40,22,1840]],
 ['Алдымен биологияға үңілейік.','bio',[0,0,1920],[60,34,1800]],
 ['Біздің миымыз соңғы','brain50k',[60,34,1800],[0,0,1920]],
 ['Ол әлі күнге','hunter',[0,0,1920],[80,40,1760]],
 ['«жаңа нәрсе көрсең','rule',[60,34,1800],[0,0,1920]],
 ['Бұл марапат мида','dopamine',[0,0,1920],[60,34,1800]],
 ['Ежелгі ата-бабамыз орманнан','fruit',[0,0,1920],[60,34,1800]],
 ['сіз Vice City','vice',[0,0,1920],[80,40,1760]],
 ['жаңа миссия бастағанда','same',[0,0,1920],[40,22,1840]],
 ['Ойын жасаушылар мидың','devs',[0,0,1920],[60,34,1800]],
 ['Нақты өмірде жетістікке','stairs',[0,0,1920],[60,34,1800]],
 ['Ал GTA әлемінде','rewards',[0,0,1920],[40,22,1840]],
 ['Ми үшін бұл','pleasure',[60,34,1800],[0,0,1920]],
 ['Енді психологияға көшейік.','psy',[0,0,1920],[60,34,1800]],
 ['Неге GTA 6-ның','graphics',[0,0,1920],[40,22,1840]],
 ['Психологияда «Идентификация» және','mirror',[0,0,1920],[40,22,1840]],
 ['Графика шынайы өмірге','cortex',[0,0,1920],[60,34,1800]],
 ['префронтальды кортекс —','cortexL',[60,34,1800],[0,0,1920]],
 ['қайсысы шындық,','realVsGame',[0,0,1920],[60,34,1800]],
 ['Сіз кейіпкерлер Джейсон','avatar',[0,0,1920],[60,34,1800]],
 ['Олармен бірге қорқасыз,','together',[0,0,1920],[40,22,1840]],
 ['Бұл адам миына','adrenaline',[0,0,1920],[60,34,1800]],
 ['өміріне қатер төндірмей-ақ','shield',[60,34,1800],[0,0,1920]],
 ['Ғалымдар мұны «қауіпсіз','safeRisk',[0,0,1920],[60,34,1800]],
 ['Яғни, жұмсақ диванда','shadow',[0,0,1920],[60,34,1800]],
 ['Бірақ ең қызығы','history',[0,0,1920],[60,34,1800]],
 ['Бүгін дәрігерлер мен','doctors',[0,0,1920],[60,34,1800]],
 ['Алайда тарихқа қарасақ,','tunnel',[200,110,1500],[0,0,1920]],
 ['18-19 ғасырларда Еуропада','press',[0,0,1920],[60,34,1800]],
 ['сол кездегі ғалымдар','newspaper',[60,34,1800],[0,0,1920]],
 ['Олар «адамдар кітап','reader',[0,0,1920],[60,34,1800]],
 ['Кейін дәл осындай','media',[0,0,1920],[40,22,1840]],
 ['Демек, виртуалды әлемге','notNew',[0,0,1920],[60,34,1800]],
 ['Бұл — адамзат тарихымен','campfire',[60,34,1800],[0,0,1920]],
 ['Тек бұрын адамдар','then',[0,0,1920],[40,22,1840]],
 ['Сонымен, GTA 6','lab',[0,0,1920],[60,34,1800]],
 ['Ол біздің жаңалыққа','needs',[0,0,1920],[40,22,1840]],
 ['Ең бастысы —','mainHero',[0,0,1920],[60,34,1800]],
 ['Ал сіз қалай','verdict',[0,0,1920],[40,22,1840]],
 ['Пікірге жазыңыз және','subscribe',[60,34,1800],[0,0,1920]],
];
