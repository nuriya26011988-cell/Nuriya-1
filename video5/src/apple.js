/* «Apple: өзі құрған компаниядан кеткен адам қалай әлемді өзгертті?» — bright animated documentary (2026-12).
   Real people are drawn as plain grey-head stickmen (channel rule); no company logos are drawn — a plain red apple fruit stands for Apple.
   Uses helpers from kit/shots/style/moon/caspian (label, kzLabel, explorer, brightBg, chip, arrowA, sunC, head) and gta.js (NE, T4, guy, screen, sparkle, clockF, iconBox, stamp, bubble, floor, coin). */
const BG={sun:['#ffe9a3','#ffb547','#fff6d0',.35],sky:['#e3f6ff','#7fcfff','#fff',.32],pink:['#ffd3ec','#ff6fb5','#fff',.25],
  night:['#5b2bd6','#1e0d5c','#b79cff',.16],green:['#d9ffd0','#5fd16a','#fff',.3],sepia:['#f6e7c8','#d9a85f','#fff6d0',.3],dusk:['#ff9ec7','#7b2ff7','#ffd3ec',.2]};
const bg=k=>brightBg(...BG[k]);
/* people (grey heads) */
const beard=`<path d="M-66,-392 Q-74,-318 0,-300 Q74,-318 66,-392 Q36,-356 0,-358 Q-36,-356 -66,-392Z" fill="#6b4a2b" stroke="${INK}" stroke-width="5"/>`;
const tie=`<path d="M0,-318 l-14,22 l14,90 l14,-90Z" fill="#c0392b" stroke="${INK}" stroke-width="4"/>`;
const JOBS=(x,y,s,o={})=>guy(x,y,s,{shirt:'#1f1f24',glasses:1,mood:'smile',...o});
const WOZ=(x,y,s,o={})=>guy(x,y,s,{shirt:'#3f7ad6',mood:'smile',item:beard+(o.item||''),...o,item:beard+(o.item||'')});
const SCULLEY=(x,y,s,o={})=>guy(x,y,s,{shirt:'#2b3a55',mood:'flat',...o,item:tie+(o.item||'')});
const nameTag=(x,y,t,c='#1d2b36')=>kzLabel(x,y,t,42,c);
/* props */
const fruit=(x,y,s=1,o={})=>G(`<path d="M0,-70 C-40,-100 -110,-80 -110,0 C-110,70 -60,120 -20,110 C-8,106 8,106 20,110 C60,120 110,70 110,0 C110,-80 40,-100 0,-70Z" fill="${o.c||'#e5302a'}" stroke="${INK}" stroke-width="8"/><path d="M0,-70 C0,-100 10,-120 20,-130" stroke="#6b3a14" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M10,-110 C40,-140 80,-120 70,-100 C50,-90 24,-96 10,-110Z" fill="#3ccf6e" stroke="${INK}" stroke-width="6"/><ellipse cx="-50" cy="-30" rx="18" ry="28" fill="#fff" opacity=".45"/>`+(o.crack?`<path d="M-20,-60 L10,-20 L-10,10 L20,50" stroke="${INK}" stroke-width="7" fill="none"/>`:''),{t:`translate(${x},${y}) scale(${s})`,c:o.c2||'',st:o.st||''});
const board=(x,y,s=1)=>G(`<rect x="-170" y="-110" width="340" height="220" rx="12" fill="#1f8a4c" stroke="${INK}" stroke-width="7"/>`+[[-120,-60],[-40,-60],[40,-60],[120,-60],[-120,20],[-40,20],[40,20]].map(([cx,cy])=>`<rect x="${cx-30}" y="${cy-18}" width="60" height="36" fill="#222" stroke="${INK}" stroke-width="3"/>`).join('')+P('M-160,80 H160 M-160,95 H160 M100,0 V100',{s:'#e9c46a',w:4}),{t:`translate(${x},${y}) scale(${s})`});
const apple2=(x,y,s=1)=>G(`<rect x="-210" y="-60" width="420" height="140" rx="14" fill="#e8dcc2" stroke="${INK}" stroke-width="7"/><path d="M-190,10 H190 M-190,40 H190" stroke="#b9ab8c" stroke-width="10" stroke-dasharray="22 8"/>`+
  `<rect x="-160" y="-320" width="320" height="240" rx="20" fill="#e8dcc2" stroke="${INK}" stroke-width="7"/><rect x="-130" y="-295" width="260" height="180" rx="10" fill="#111" stroke="${INK}" stroke-width="5"/>`+
  ['#e5302a','#ff8a00','#ffe600','#3ccf6e','#22b8ff','#7b2ff7'].map((c,i)=>`<rect x="-110" y="${-280+i*26}" width="220" height="20" fill="${c}" class="pop" style="--w:${.2+i*.15}s"/>`).join(''),{t:`translate(${x},${y}) scale(${s})`});
const mac=(x,y,s=1,ui=true)=>G(`<rect x="-150" y="-330" width="300" height="360" rx="26" fill="#efe6d2" stroke="${INK}" stroke-width="8"/><rect x="-115" y="-300" width="230" height="180" rx="10" fill="${ui?'#f4f4f4':'#111'}" stroke="${INK}" stroke-width="6"/>`+
  (ui?`<rect x="-115" y="-300" width="230" height="22" fill="#ddd"/><rect x="-90" y="-260" width="120" height="80" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="-90" y="-260" width="120" height="16" fill="#9aa6b2"/>`+[[60,-250],[60,-200],[60,-150]].map(([a,b])=>`<rect x="${a}" y="${b}" width="30" height="26" rx="4" fill="#4aa3ff" stroke="${INK}" stroke-width="3"/>`).join(''):'')+
  `<rect x="-60" y="-80" width="120" height="14" rx="6" fill="#b9ab8c"/><rect x="-110" y="30" width="220" height="24" rx="8" fill="#d8ccb0" stroke="${INK}" stroke-width="6"/>`,{t:`translate(${x},${y}) scale(${s})`});
const mouse=(x,y,s=1)=>G(`<rect x="-40" y="-60" width="80" height="120" rx="36" fill="#efe6d2" stroke="${INK}" stroke-width="6"/><path d="M-40,-14 H40 M0,-60 V-14" stroke="${INK}" stroke-width="5"/><path d="M0,-60 C0,-100 40,-110 60,-140" fill="none" stroke="${INK}" stroke-width="5"/>`,{t:`translate(${x},${y}) scale(${s})`});
const cube=(x,y,s=1)=>G(`<path d="M-140,-140 L0,-200 L140,-140 L140,60 L0,120 L-140,60Z" fill="#1b1b22" stroke="${INK}" stroke-width="8"/><path d="M-140,-140 L0,-80 L140,-140 M0,-80 V120" stroke="#3a3a48" stroke-width="7" fill="none"/>`+T4(-70,-10,'NeXT',44,'#fff',{sw:.06}).replace('data-k="txt"',''),{t:`translate(${x},${y}) scale(${s})`});
const imac=(x,y,s=1,c='#22b8ff')=>G(`<path d="M-160,-300 Q-170,-330 -130,-330 H130 Q170,-330 160,-300 L180,-40 Q184,0 140,10 H-140 Q-184,0 -180,-40Z" fill="${c}" fill-opacity=".55" stroke="${INK}" stroke-width="8"/><rect x="-120" y="-290" width="240" height="190" rx="12" fill="#e9f7ff" stroke="${INK}" stroke-width="5"/><path d="M-60,10 L-80,60 H80 L60,10" fill="${c}" fill-opacity=".55" stroke="${INK}" stroke-width="6"/>`,{t:`translate(${x},${y}) scale(${s})`});
const ipod=(x,y,s=1)=>G(`<rect x="-90" y="-150" width="180" height="300" rx="26" fill="#f7f7f7" stroke="${INK}" stroke-width="8"/><rect x="-66" y="-124" width="132" height="100" rx="8" fill="#bfe3ff" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="60" r="62" fill="#e6e6e6" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="60" r="22" fill="#fff" stroke="${INK}" stroke-width="5"/>`,{t:`translate(${x},${y}) scale(${s})`});
const phone=(x,y,s=1,o={})=>G(`<rect x="-110" y="-220" width="220" height="440" rx="36" fill="#1b1b22" stroke="${INK}" stroke-width="8"/><rect x="-92" y="-180" width="184" height="340" rx="10" fill="${o.screen||'#2b6bff'}"/>`+
  Array.from({length:12},(_,i)=>`<rect x="${-76+(i%3)*56}" y="${-160+Math.floor(i/3)*70}" width="40" height="40" rx="10" fill="${['#ffe600','#3ccf6e','#ff3fa4','#22e6ff','#ff8a00','#fff'][i%6]}" stroke="${INK}" stroke-width="3" class="pop" style="--w:${(o.dl||0)+i*.08}s"/>`).join('')+`<circle cx="0" cy="192" r="14" fill="none" stroke="#666" stroke-width="4"/>`,{t:`translate(${x},${y}) scale(${s})`,c:o.c||'',st:o.st||''});
const oldPhone=(x,y,s=1)=>G(`<rect x="-70" y="-160" width="140" height="300" rx="20" fill="#5c6670" stroke="${INK}" stroke-width="7"/><rect x="-50" y="-130" width="100" height="70" fill="#a8c29a" stroke="${INK}" stroke-width="5"/>`+Array.from({length:12},(_,i)=>`<rect x="${-48+(i%3)*34}" y="${-40+Math.floor(i/3)*40}" width="26" height="26" rx="5" fill="#ddd" stroke="${INK}" stroke-width="3"/>`).join(''),{t:`translate(${x},${y}) scale(${s})`});
const cd=(x,y,s=1)=>G(`<circle r="70" fill="#d9e2ec" stroke="${INK}" stroke-width="6"/><circle r="70" fill="url(#cdg)" opacity=".5"/><circle r="16" fill="#fff" stroke="${INK}" stroke-width="5"/>`,{t:`translate(${x},${y}) scale(${s})`});
const cdDefs=`<defs><linearGradient id="cdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3fa4"/><stop offset=".5" stop-color="#22e6ff"/><stop offset="1" stop-color="#ffe600"/></linearGradient></defs>`;
const mnote=(x,y,s=1,dl=0)=>G(`<path d="M0,0 V-70 L50,-84 V-14" fill="none" stroke="${INK}" stroke-width="9"/><ellipse cx="-12" cy="2" rx="20" ry="14" fill="${INK}"/><ellipse cx="38" cy="-12" rx="20" ry="14" fill="${INK}"/>`,{t:`translate(${x},${y}) scale(${s})`,c:'rise',st:`--d:2.6s;--w:${dl}s;--x:30px`});
const bulb=(x,y,s=1,dl=0)=>G(`<circle cx="0" cy="-40" r="60" fill="#fff36b" stroke="${INK}" stroke-width="7"/><rect x="-26" y="14" width="52" height="40" rx="8" fill="#9aa6b2" stroke="${INK}" stroke-width="6"/>`+P('M-90,-40 h-30 M90,-40 h30 M0,-130 v-30 M-64,-104 l-20,-20 M64,-104 l20,-20',{s:NE.yellow,w:8}),{t:`translate(${x},${y}) scale(${s})`,c:'pop',st:`--w:${dl}s`});
const building=(x,y,w,h,c,sign)=>`<g data-k="obj"><rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" fill="${c}" stroke="${INK}" stroke-width="7"/>`+Array.from({length:Math.floor(h/110)*3},(_,i)=>`<rect x="${x-w/2+30+(i%3)*(w-60)/3}" y="${y-h+30+Math.floor(i/3)*110}" width="${(w-60)/3-24}" height="60" fill="#bfe9ff" stroke="${INK}" stroke-width="4"/>`).join('')+
  (sign?`<rect x="${x-sign.length*15-30}" y="${y-h-80}" width="${sign.length*30+60}" height="70" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/><text x="${x}" y="${y-h-30}" font-family="${TF4}" font-weight="900" font-size="40" text-anchor="middle" fill="${INK}">${sign}</text>`:'')+`</g>`;
const garage=(x,y,s=1,night=false)=>G(`<path d="M-300,0 V-300 L0,-440 L300,-300 V0Z" fill="#e3c48a" stroke="${INK}" stroke-width="8"/><rect x="-220" y="-260" width="440" height="260" fill="${night?'#ffe9a3':'#9aa6b2'}" stroke="${INK}" stroke-width="7"/>`+(night?'':Array.from({length:5},(_,i)=>`<path d="M-220,${-210+i*50} H220" stroke="#7d8790" stroke-width="5"/>`).join('')),{t:`translate(${x},${y}) scale(${s})`});
const minibus=(x,y,s=1)=>G(`<path d="M-200,0 V-200 Q-200,-240 -160,-240 H170 Q210,-240 210,-200 V0Z" fill="#7fd3ff" stroke="${INK}" stroke-width="7"/><path d="M-200,-110 H210 V0 H-200Z" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="-170" y="-210" width="90" height="70" rx="10" fill="#e9f7ff" stroke="${INK}" stroke-width="5"/><rect x="-60" y="-210" width="90" height="70" rx="10" fill="#e9f7ff" stroke="${INK}" stroke-width="5"/><rect x="50" y="-210" width="120" height="70" rx="10" fill="#e9f7ff" stroke="${INK}" stroke-width="5"/><circle cx="-120" cy="10" r="40" fill="#222" stroke="${INK}" stroke-width="6"/><circle cx="130" cy="10" r="40" fill="#222" stroke="${INK}" stroke-width="6"/>`,{t:`translate(${x},${y}) scale(${s})`});
const calc=(x,y,s=1)=>G(`<rect x="-70" y="-120" width="140" height="240" rx="16" fill="#3a3a48" stroke="${INK}" stroke-width="7"/><rect x="-50" y="-100" width="100" height="50" fill="#d33" stroke="${INK}" stroke-width="4"/>`+Array.from({length:12},(_,i)=>`<rect x="${-48+(i%3)*34}" y="${-30+Math.floor(i/3)*36}" width="26" height="24" rx="4" fill="#ddd"/>`).join(''),{t:`translate(${x},${y}) scale(${s})`});
const stage5=(c1='#7b2ff7')=>`<rect width="1920" height="1080" fill="#14082e"/><path d="M0,760 H1920 V1080 H0Z" fill="#2a1466"/><path d="M0,760 H1920" stroke="#fff" stroke-width="6" opacity=".4"/>`+
  `<path d="M760,0 L560,760 H1360 L1160,0Z" fill="#fff6c4" opacity=".14" class="glow" style="--d:2s"/>`+
  Array.from({length:16},(_,i)=>`<circle cx="${60+i*120}" cy="${1010+(i%2)*20}" r="56" fill="#0b0518" stroke="#3b2a6e" stroke-width="5"/>`).join('');
const bigScreen=(content)=>screen(560,90,800,450,`<rect x="560" y="90" width="800" height="450" fill="#0b0518"/>`+content);
const people=(n,x0,y,dx,s=.5)=>Array.from({length:n},(_,i)=>guy(x0+i*dx,y,s,{shirt:['#4aa3ff','#ffb02e','#3ccf6e','#ff3fa4','#7b2ff7'][i%5],mood:i%2?'o':'smile',pose:i%3?'down':'cheer',c:'bob',st:`--a:-6px;--d:${.8+i%3*.2}s`})).join('');
function yearCard(y,sub,b='sun',extra=''){
  return bg(b)+extra+T4(960,560,y,y.length>6?180:300,'#fff',{c:'pop',w:.1,sw:.09})+(sub?label(960,780,sub,'#000',NE.yellow,-2,.7):'')+sparkle(420,300,1.1,.5)+sparkle(1500,320,1,.8)+sparkle(1540,760,.8,1.1);
}
function cards(b,title,items,y=540,w=440,h=420){ // items: [svg, label, delay]
  const n=items.length, gap=(1920-n*w)/(n+1);
  return bg(b)+(title?label(960,215,title,'#fff',NE.purple,-2,0):'')+items.map(([ic,lb,dl],i)=>iconBox(gap+w/2+i*(w+gap),y,w,h,ic,lb,dl)).join('');
}
function fact(b,l1,l2,c1=NE.red,c2=NE.green,hero='',boxX=1200){
  return bg(b)+hero+G(`<rect x="-520" y="-160" width="1040" height="320" rx="44" fill="#fff" stroke="${INK}" stroke-width="9"/>`,{t:`translate(${boxX},520)`,c:'pop',st:'--w:.2s'})+
    T4(boxX,490,l1,l2?84:96,c1,{c:'pop',w:.4,sw:.1})+(l2?T4(boxX,610,l2,84,c2,{c:'pop',w:.8,sw:.1}):'');
}
const xmark=(x,y,s=1,dl=.6)=>G(`<path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="${NE.red}" stroke-width="26" stroke-linecap="round"/>`,{t:`translate(${x},${y}) scale(${s})`,c:'pop',st:`--w:${dl}s`});
const check=(x,y,s=1,dl=.6)=>G(`<path d="M-70,0 L-20,50 L80,-60" stroke="${NE.green}" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{t:`translate(${x},${y}) scale(${s})`,c:'pop',st:`--w:${dl}s`});
const upChart=(x,y,w,h,down=false,c=NE.green,dl=.3)=>`<g data-k="obj"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="#fff" stroke="${INK}" stroke-width="7"/></g>`+P(`M${x+40},${y+h-40} `+Array.from({length:7},(_,i)=>`L${x+40+(i+1)*(w-80)/7},${down?y+60+i*(h-120)/7+(i%2?30:-10):y+h-60-i*(h-120)/7+(i%2?30:-10)}`).join(' '),{s:c,w:14,c:'draw',st:`--d:2s;--w:${dl}s`});
const S5={};
const def=(k,f)=>{S5[k]=f};

/* ---------- intro ---------- */
def('y1985',()=>yearCard('1985','КАЛИФОРНИЯ','dusk'));
def('leaving',()=>bg('dusk')+floor('#4b2a8c',880)+building(1400,880,560,560,'#efe6d2','')+fruit(1400,180,.55)+
  `<g><animateTransform attributeName="transform" type="translate" values="0 0;-260 0" dur="6s" fill="freeze"/>${JOBS(900,880,.9,{pose:'hold',mood:'sad',item:`<rect x="-70" y="-250" width="140" height="90" fill="#c98b57" stroke="${INK}" stroke-width="6"/>`})}</g>`+label(560,215,'КЕТУГЕ МӘЖБҮР','#fff',NE.red,-3,.8));
def('ideas',()=>bg('sun')+JOBS(520,900,.95,{pose:'point',mood:'smile'})+bulb(520,240,1,.3)+apple2(1250,800,.9)+people(5,1000,1030,160,.32)+label(1250,215,'ЖАҢА ИДЕЯЛАР','#fff',NE.purple,-2,.6));
def('cantLead',()=>bg('sky')+floor('#9aa6b2',880)+`<g data-k="obj"><rect x="1000" y="300" width="380" height="580" fill="#8b5a2b" stroke="${INK}" stroke-width="8"/><rect x="1060" y="360" width="260" height="70" fill="#fff" stroke="${INK}" stroke-width="5"/></g>`+kzLabel(1190,410,'БАСШЫ',44)+xmark(1190,395,.7,.8)+JOBS(640,880,.9,{mood:'sad'}));
def('nameJobs',()=>stage5()+JOBS(760,760,1.15,{pose:'wave',mood:'smile'})+label(1380,420,'СТИВ ДЖОБС','#fff',NE.red,-2,.4));
def('age30',()=>yearCard('30 ЖАС','','pink',`<g transform="translate(960,860)"><rect x="-260" y="-60" width="520" height="120" rx="20" fill="#fff" stroke="${INK}" stroke-width="7"/>${[-160,-60,40,140].map(x=>`<rect x="${x}" y="-140" width="20" height="80" fill="${NE.cyan}" stroke="${INK}" stroke-width="4"/><path d="M${x+10},-140 q-14,-24 0,-44 q14,20 0,44Z" fill="${NE.orange}" class="flick"/>`).join('')}</g>`));
def('twist',()=>bg('night')+explorer(560,980,1.05,{arms:'lupa',mood:'scared'})+T4(1300,620,'?!',360,NE.yellow,{c:'pop',w:.3,sw:.05}));
def('paths',()=>cards('sun','',[[`<g transform="scale(.9)"><rect x="-90" y="-50" width="180" height="120" rx="10" fill="#333" stroke="${INK}" stroke-width="6"/><path d="M-90,-50 L-70,-100 H110 L90,-50" fill="#fff" stroke="${INK}" stroke-width="6"/></g>`,'КИНО',.2],[cube(0,40,.45),'ЖАҢА КОМПАНИЯ',3.2],[fruit(0,10,.6),'12 ЖЫЛДАН СОҢ',5.6]]));
def('hardTimes',()=>bg('dusk')+fruit(700,560,1.6,{c:'#b5652a',crack:1})+upChart(1080,300,640,440,true,NE.red,.4)+`<g class="drift" style="--a:-40px;--d:3s"><ellipse cx="700" cy="220" rx="260" ry="80" fill="#5c5470" stroke="${INK}" stroke-width="6"/></g>`+label(1300,215,'ҚИЫН КЕЗЕҢ','#fff',NE.red,-2,.6));
def('comeback',()=>bg('sun')+`<g data-k="obj"><rect x="760" y="200" width="400" height="680" fill="#fff6c4" stroke="${INK}" stroke-width="8" class="glow"/></g>`+floor('#e8a93f',880)+JOBS(960,880,.95,{pose:'cheer',mood:'smile',c:'popb',st:'--w:.4s'})+sparkle(700,300,1,.8)+sparkle(1220,320,1.2,1)+label(960,215,'ҚАЙТА ОРАЛУ','#fff',NE.green,-2,.6));
def('today',()=>bg('pink')+phone(560,560,1.1)+G(`<circle r="120" fill="none" stroke="${INK}" stroke-width="14"/><circle cx="-110" cy="40" r="40" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="110" cy="40" r="40" fill="#fff" stroke="${INK}" stroke-width="7"/>`,{t:'translate(1000,520)'})+mnote(1000,380,1,.2)+mnote(1080,420,.8,.9)+G(`<rect x="-200" y="-140" width="400" height="260" rx="16" fill="#d9e2ec" stroke="${INK}" stroke-width="7"/><path d="M-260,120 H260 L230,160 H-230Z" fill="#b9c4cf" stroke="${INK}" stroke-width="7"/>`,{t:'translate(1480,600)'}));
def('questions',()=>bg('night')+explorer(330,980,.95,{arms:'think',mood:'focus'})+[['ҚАЛАЙ ПАЙДА БОЛДЫ?',.3],['НЕГЕ КЕТТІ?',1.8],['ҚАЛАЙ ҚҰТЫЛДЫ?',3.4]].map(([t,d],i)=>label(1180,320+i*200,t,'#000',NE.yellow,i%2?2:-2,d)).join(''));
def('rewind',()=>`<rect width="1920" height="1080" fill="#1e0d5c"/><g transform="translate(960,540)"><g class="counter">${Array.from({length:9},(_,i)=>`<circle r="${80+i*90}" fill="none" stroke="${i%2?NE.pink:NE.cyan}" stroke-width="16" stroke-dasharray="60 40" opacity="${1-i*.08}"/>`).join('')}</g></g>`+clockF(960,540,120,.6)+label(960,215,'БАСЫНАН БАСТАЙЫҚ','#fff',NE.purple,-2,.3));
/* ---------- 1970s ---------- */
def('y1970s',()=>yearCard('1970-ЖЫЛДАР','КРЕМНИЙ АЛҚАБЫ','green',`<path d="M0,820 C400,700 700,860 1000,760 C1300,660 1600,820 1920,740 V1080 H0Z" fill="#4f9a3c" stroke="${INK}" stroke-width="7"/>`));
def('mainframe',()=>bg('sky')+floor('#9aa6b2',880)+[300,620,940,1260,1580].map((x,i)=>`<g data-k="obj"><rect x="${x-130}" y="260" width="260" height="620" fill="#d8dde3" stroke="${INK}" stroke-width="7"/>`+(i%2?`<circle cx="${x-50}" cy="380" r="50" fill="#fff" stroke="${INK}" stroke-width="6" class="orbit"/><circle cx="${x+50}" cy="380" r="50" fill="#fff" stroke="${INK}" stroke-width="6" class="orbit"/>`:Array.from({length:12},(_,k)=>`<circle cx="${x-70+(k%4)*46}" cy="${340+Math.floor(k/4)*50}" r="12" fill="${k%3?NE.red:NE.yellow}" class="glow" style="--d:${.5+k%4*.3}s"/>`).join(''))+`</g>`).join('')+guy(940,880,.45,{shirt:'#fff',glasses:1,mood:'flat'})+label(960,215,'ҮЛКЕН ЖӘНЕ ҚЫМБАТ','#fff',NE.purple,-2,.6));
def('noHome',()=>bg('sun')+floor('#e8a93f',880)+`<g data-k="obj"><path d="M760,880 V500 L1060,300 L1360,500 V880Z" fill="#fff" stroke="${INK}" stroke-width="8"/><rect x="1000" y="640" width="120" height="240" fill="#8b5a2b" stroke="${INK}" stroke-width="6"/></g>`+guy(560,880,.85,{shirt:'#3ccf6e',pose:'scared',mood:'o'})+T4(1060,520,'?',200,NE.purple,{c:'pop',w:.5,sw:.06})+label(1060,215,'ҮЙДЕ КОМПЬЮТЕР ЖОҚ','#fff',NE.red,-2,.8));
def('twoGuys',()=>bg('dusk')+sunC(960,620,180)+`<path d="M0,760 C500,700 1400,700 1920,760 V1080 H0Z" fill="#2a1466"/>`+JOBS(760,900,.85,{mood:'smile',pose:'point'})+WOZ(1160,900,.85,{mood:'smile'})+label(960,215,'ЕКІ ЖАС ЖІГІТ','#fff',NE.purple,-2,.6));
def('jobsCard',()=>bg('pink')+JOBS(620,940,1.05,{pose:'wave',mood:'smile'})+bulb(1280,420,1.3,.4)+label(1280,820,'СТИВ ДЖОБС','#fff',NE.red,-2,.2));
def('wozCard',()=>bg('sky')+WOZ(620,940,1.05,{pose:'hold',item:''})+board(1300,480,1.2)+label(1300,820,'СТИВ ВОЗНЯК','#fff','#1f6fb5',-2,.2));
def('skills',()=>bg('sun')+`<g data-k="obj"><rect x="100" y="230" width="820" height="640" rx="30" fill="#e3f6ff" stroke="${INK}" stroke-width="8"/><rect x="1000" y="230" width="820" height="640" rx="30" fill="#ffe3f1" stroke="${INK}" stroke-width="8"/></g>`+
  WOZ(330,840,.7,{pose:'hold'})+board(680,600,.7)+JOBS(1230,840,.7,{pose:'point'})+people(3,1480,840,120,.4)+label(510,215,'ТЕХНОЛОГИЯ','#fff','#1f6fb5',-2,.3)+label(1300,215,'АДАМДАРҒА ЖЕТКІЗУ','#fff',NE.pink,-2,1.4));
def('partner',()=>bg('sun')+JOBS(780,900,.95,{pose:'point',mood:'smile'})+WOZ(1140,900,.95,{pose:'point',flip:1,mood:'smile'})+sparkle(960,560,1.4,.5)+label(960,215,'СЕРІКТЕСТІК','#000',NE.yellow,-2,.8));
/* ---------- Apple I ---------- */
def('apple1',()=>bg('green')+`<g data-k="obj"><rect x="300" y="700" width="1320" height="40" fill="#c98b57" stroke="${INK}" stroke-width="7"/></g>`+board(1100,600,1.4)+WOZ(520,900,.9,{pose:'hold'})+
  Array.from({length:4},(_,i)=>G(`<path d="M0,0 c-14,-20 14,-40 0,-60" fill="none" stroke="#fff" stroke-width="6" opacity=".8"/>`,{t:`translate(${900+i*40},500)`,c:'rise',st:`--d:2s;--w:${i*.4}s;--x:10px`})).join('')+label(1100,215,'APPLE I · 1975','#fff','#1f8a4c',-2,.4));
def('hobby',()=>bg('sky')+board(960,520,1.3)+people(4,500,980,300,.55)+label(960,215,'ӘУЕСҚОЙЛАРҒА АРНАЛҒАН','#fff',NE.purple,-2,.4));
def('chance',()=>bg('sun')+JOBS(560,940,1,{pose:'cheer',mood:'smile'})+bulb(560,250,.9,.2)+P('M900,800 L1150,600 L1300,680 L1650,320',{s:NE.green,w:22,c:'draw',st:'--d:1.4s;--w:.4s'})+label(1300,215,'ҮЛКЕН МҮМКІНДІК','#fff',NE.green,-2,1));
def('shop',()=>bg('sky')+floor('#9aa6b2',880)+building(1350,880,700,500,'#ffe9a3','КОМПЬЮТЕР ДҮКЕНІ')+guy(1350,880,.75,{shirt:'#ff8a00',pose:'down',mood:'o'})+JOBS(640,880,.8,{pose:'hold',item:G(board(0,0,.3),{t:'translate(0,-220)'})})+kzLabel(1640,520,'Пол Террелл',40));
def('order50',()=>bg('sun')+T4(560,600,'50',360,NE.red,{c:'pop',w:.2,sw:.06})+Array.from({length:6},(_,i)=>G(board(0,0,.6),{t:`translate(1300,${780-i*90})`,c:'pop',st:`--w:${.4+i*.25}s`})).join('')+label(560,820,'ТАПСЫРЫС','#fff',NE.purple,-2,.6));
def('sell',()=>bg('pink')+minibus(560,800,1.1)+calc(1400,620,1.3)+stamp(560,480,'САТЫЛДЫ',NE.red,1,-12,56)+stamp(1400,380,'САТЫЛДЫ',NE.red,2.2,10,46));
def('garage',()=>`<rect width="1920" height="1080" fill="#1e0d5c"/>`+stars(60)+floor('#2a1466',900)+garage(960,900,1.4,true)+`<g data-k="obj"><rect x="660" y="700" width="600" height="30" fill="#8b5a2b" stroke="${INK}" stroke-width="6"/></g>`+
  JOBS(720,900,.55,{pose:'hold'})+WOZ(1200,900,.55,{pose:'hold'})+Array.from({length:5},(_,i)=>G(board(0,0,.22),{t:`translate(${800+i*80},680)`,c:'pop',st:`--w:${.3+i*.5}s`})).join('')+label(960,215,'ГАРАЖДА','#fff',NE.purple,-2,.3));
def('decide',()=>bg('sun')+JOBS(760,900,.9,{pose:'cheer'})+WOZ(1160,900,.9,{pose:'cheer'})+fruit(960,300,.9,{c2:'pop',st:'--w:.6s'})+label(960,215,'РЕСМИ КОМПАНИЯ','#fff',NE.green,-2,1.2));
def('y1976',()=>bg('sun')+`<g data-k="obj"><rect x="560" y="560" width="800" height="300" rx="16" fill="#fff8e6" stroke="${INK}" stroke-width="8"/></g>`+P('M620,640 H1300 M620,700 H1240 M620,760 H1180',{s:'#b9ab8c',w:8})+
  JOBS(400,900,.7,{pose:'point'})+WOZ(1500,900,.7,{pose:'point',flip:1})+guy(1760,900,.6,{shirt:'#9aa6b2',mood:'flat'})+label(960,215,'1 СӘУІР 1976','#fff',NE.red,-2,.2)+kzLabel(960,330,'Джобс · Возняк · Уэйн',50,'#1d2b36'));
def('wayne',()=>bg('sky')+`<g><animateTransform attributeName="transform" type="translate" values="0 0;380 0" dur="5s" fill="freeze"/>${guy(1100,900,.95,{shirt:'#9aa6b2',mood:'sad'})}</g>`+label(600,300,'11 КҮН','#fff',NE.red,-2,.3)+kzLabel(600,430,'Рональд Уэйн',50)+stamp(600,640,'ҮЛЕСІН ҚАЙТАРДЫ',NE.red,1.2,-8,50));
def('fear',()=>bg('night')+guy(720,920,1,{shirt:'#9aa6b2',pose:'scared',mood:'o'})+T4(1300,620,'$?',300,NE.yellow,{c:'pop',w:.4,sw:.06}));
def('missed',()=>bg('sun')+Array.from({length:14},(_,i)=>coin(1200+(i%5)*90,200+Math.floor(i/5)*40,.2+i*.18,1.3)).join('')+`<g data-k="obj"><path d="M1000,880 L1100,560 H1500 L1600,880Z" fill="#ffd23f" stroke="${INK}" stroke-width="8"/></g>`+guy(500,880,.75,{shirt:'#9aa6b2',mood:'sad'})+label(800,215,'ЖІБЕРІП АЛҒАН МҮМКІНДІК','#fff',NE.red,-2,1.2));
def('unknown',()=>bg('night')+G(`<circle r="230" fill="#bfe3ff" fill-opacity=".5" stroke="#fff" stroke-width="10"/><path d="M-160,240 H160 L120,300 H-120Z" fill="#8b5a2b" stroke="${INK}" stroke-width="7"/>`,{t:'translate(960,540)'})+T4(960,620,'?',260,'#fff',{c:'pop',w:.5,sw:.06})+label(960,215,'БОЛАШАҚ БЕЛГІСІЗ','#fff',NE.purple,-2,.3));
/* ---------- Apple II, IPO ---------- */
def('y1977',()=>bg('sun')+apple2(1300,820,1.2)+T4(560,560,'1977',220,'#fff',{c:'pop',w:.1,sw:.09})+label(560,760,'APPLE II','#000',NE.yellow,-2,.6));
def('better',()=>bg('sky')+G(board(0,0,.8),{t:'translate(460,540)'})+arrowA('M720,540 H1000',NE.purple,16,.6,.4)+apple2(1400,800,1.2)+label(960,215,'ӘЛДЕҚАЙДА ЖЕТІЛДІРІЛГЕН','#fff',NE.purple,-2,.8));
def('features',()=>cards('sun','',[[`<rect x="-110" y="-40" width="220" height="90" rx="10" fill="#e8dcc2" stroke="${INK}" stroke-width="6"/><path d="M-90,-10 H90 M-90,20 H90" stroke="#b9ab8c" stroke-width="10" stroke-dasharray="18 6"/>`,'ПЕРНЕТАҚТА',.2],[`<rect x="-100" y="-80" width="200" height="150" rx="16" fill="#e8dcc2" stroke="${INK}" stroke-width="6"/>`,'КОРПУС',1.2],[['#e5302a','#ffe600','#3ccf6e','#22b8ff'].map((c,i)=>`<rect x="-100" y="${-80+i*36}" width="200" height="30" fill="${c}" stroke="${INK}" stroke-width="3"/>`).join(''),'ТҮРЛІ-ТҮСТІ ГРАФИКА',2.4]]));
def('ready',()=>bg('pink')+apple2(1150,820,1.1)+guy(560,880,.9,{shirt:'#3ccf6e',pose:'cheer',mood:'o'})+label(960,215,'БІРДЕН ПАЙДАЛАНУҒА БОЛАДЫ','#fff',NE.green,-2,.6));
def('boost',()=>bg('green')+upChart(560,250,800,560,false,NE.green,.2)+G(`<path d="M0,0 L60,-120 L120,0 Z" fill="${NE.orange}" stroke="${INK}" stroke-width="6"/>`,{t:'translate(1500,520)',c:'bob',st:'--a:-30px;--d:.8s'})+label(960,215,'ҮЛКЕН СЕРПІН','#fff',NE.green,-2,.6));
def('investors',()=>bg('sky')+floor('#9aa6b2',880)+[0,1,2].map(i=>SCULLEY(560+i*400,880,.75,{mood:'smile',pose:'hold',item:`<path d="M-40,-200 Q-60,-120 0,-110 Q60,-120 40,-200 Q20,-220 0,-210 Q-20,-220 -40,-200Z" fill="#c9a466" stroke="${INK}" stroke-width="5"/><text x="0" y="-140" font-family="${TF4}" font-weight="900" font-size="40" text-anchor="middle">$</text>`,c:'popb',st:`--w:${.3+i*.5}s`})).join('')+label(960,215,'ИНВЕСТОРЛАР','#fff',NE.purple,-2,.3));
def('ipo',()=>`<rect width="1920" height="1080" fill="#0d1f3a"/>`+`<g data-k="obj"><rect x="200" y="260" width="1520" height="560" rx="20" fill="#05101f" stroke="#22e6ff" stroke-width="8"/></g>`+
  `<g>${Array.from({length:10},(_,i)=>`<text x="${260+i*300}" y="330" font-family="monospace" font-size="44" fill="${i%2?NE.green:NE.yellow}">AAPL ▲</text>`).join('')}<animateTransform attributeName="transform" type="translate" values="0 0;-900 0" dur="6s" repeatCount="indefinite"/></g>`+
  P('M260,760 L460,700 L640,720 L860,600 L1060,620 L1300,460 L1660,380',{s:NE.green,w:16,c:'draw',st:'--d:2.4s;--w:.4s'})+label(960,215,'ЖЕЛТОҚСАН 1980 · ҚОР НАРЫҒЫ','#fff','#1f6fb5',-2,.3));
def('millions',()=>bg('sun')+JOBS(760,900,.9,{pose:'cheer',mood:'smile'})+WOZ(1160,900,.9,{pose:'cheer',mood:'smile'})+Array.from({length:12},(_,i)=>coin(500+i*90,120+(i%3)*40,.1+i*.2,1.1)).join('')+label(960,215,'МИЛЛИОНЕРЛЕР','#000',NE.yellow,-2,1));
def('garageCorp',()=>bg('sky')+floor('#9aa6b2',880)+garage(480,880,.8)+arrowA('M820,600 H1060',NE.purple,16,.6,.5)+building(1450,880,520,640,'#efe6d2','')+fruit(1450,180,.5,{c2:'pop',st:'--w:1.2s'}));
def('notStop',()=>bg('night')+JOBS(620,940,1.05,{pose:'point',mood:'flat'})+bulb(1260,480,1.6,.3)+label(1260,215,'ТОҚТАҒЫСЫ КЕЛМЕДІ','#fff',NE.red,-2,.8));
def('daily',()=>room4()+`<g data-k="obj"><rect x="700" y="700" width="600" height="30" fill="#8b5a2b" stroke="${INK}" stroke-width="6"/><path d="M730,730 V880 M1270,730 V880" stroke="${INK}" stroke-width="10"/></g>`+apple2(1000,690,.6)+guy(560,880,.8,{shirt:'#ff8a00',pose:'point',mood:'smile'})+guy(1460,880,.6,{shirt:'#3ccf6e',pose:'wave',mood:'smile'})+label(960,215,'КҮНДЕЛІКТІ ӨМІРДЕ','#fff',NE.pink,-2,.5));
def('change',()=>bg('sun')+`<g data-k="obj"><rect x="200" y="260" width="680" height="480" rx="20" fill="#111" stroke="${INK}" stroke-width="8"/></g>`+`<text x="240" y="340" font-family="monospace" font-size="44" fill="${NE.green}">C:\\&gt; RUN_</text>`+arrowA('M920,500 H1060',NE.purple,16,.5,.4)+mac(1450,760,1.2)+label(960,215,'ҚАЛАЙ ЖЕҢІЛДЕТУГЕ БОЛАДЫ?','#fff',NE.purple,-2,.6));
/* ---------- Xerox PARC, Macintosh ---------- */
def('y1979',()=>yearCard('1979','XEROX PARC','sky'));
def('parc',()=>bg('sky')+floor('#9aa6b2',880)+building(1200,880,760,520,'#fff','PARC')+[0,1,2].map(i=>`<g><animateTransform attributeName="transform" type="translate" values="0 0;300 0" dur="4s" fill="freeze"/>${guy(300+i*150,880,.55,{shirt:['#1f1f24','#3f7ad6','#ff8a00'][i],glasses:!i,mood:'smile'})}</g>`).join('')+label(560,215,'ЗЕРТТЕУ ОРТАЛЫҒЫ','#fff',NE.purple,-2,.4));
def('gui',()=>bg('night')+screen(420,150,1080,640,`<rect x="420" y="150" width="1080" height="640" fill="#e9f0f7"/><rect x="480" y="220" width="520" height="340" fill="#fff" stroke="${INK}" stroke-width="5" class="pop" style="--w:.4s"/><rect x="480" y="220" width="520" height="40" fill="#9aa6b2"/>`+
  [[1120,260],[1120,400],[1120,540],[1300,260]].map(([a,b],i)=>`<g class="pop" style="--w:${1+i*.3}s"><rect x="${a}" y="${b}" width="90" height="80" rx="10" fill="${['#ffe600','#22b8ff','#3ccf6e','#ff3fa4'][i]}" stroke="${INK}" stroke-width="4"/></g>`).join('')+
  `<path d="M0,0 L0,46 L12,34 L22,56 L30,52 L20,30 L36,30Z" fill="#fff" stroke="${INK}" stroke-width="4"><animateTransform attributeName="transform" type="translate" values="700 600;1150 300;1160 420" dur="3s" fill="freeze"/></path>`)+
  kzLabel(740,880,'терезе',46,'#fff')+kzLabel(1180,880,'белгіше',46,'#fff')+mouse(1700,780,.9));
def('xeroxFirst',()=>fact('sky','ИДЕЯНЫ XEROX','ДАМЫТҚАН',NE.purple,'#1f6fb5',explorer(330,980,.95,{arms:'point',mood:'focus'})));
def('notJobs',()=>fact('pink','ДЖОБС ОЙЛАП','ТАПҚАН ЖОҚ',NE.red,NE.red,explorer(330,980,.95,{arms:'shrug',mood:'calm'}))+xmark(1660,330,.5,1.2));
def('forAll',()=>bg('sun')+JOBS(500,940,1,{pose:'point',mood:'smile'})+people(5,900,980,200,.5)+bulb(1300,300,.9,.6)+label(1300,215,'ҚАРАПАЙЫМ АДАМДАРҒА','#fff',NE.green,-2,1));
def('macProject',()=>`<rect width="1920" height="1080" fill="#1f5f9e"/>`+P(Array.from({length:20},(_,i)=>`M${i*100},0 V1080 M0,${i*60} H1920`).join(' '),{s:'#ffffff',w:2,o:.2})+
  G(mac(0,0,1.3,false),{t:'translate(1000,820)',c:'fade',st:'--d:2s'})+P('M800,400 H1200 M800,400 V820',{s:'#fff',w:4,c:'draw',st:'--d:2s'})+label(960,215,'MACINTOSH ЖОБАСЫ','#fff',NE.orange,-2,.4));
def('macStage',()=>stage5()+bigScreen(G(mac(0,0,.9),{t:'translate(960,500)',c:'pop',st:'--w:.6s'}))+JOBS(420,780,.9,{pose:'point',mood:'smile'})+label(1560,640,'24 ҚАҢТАР 1984','#fff',NE.red,-2,.3));
def('special',()=>stage5()+bigScreen(T4(960,360,'MACINTOSH',110,'#fff',{c:'pop',w:.3,sw:.08}))+Array.from({length:8},(_,i)=>sparkle(300+i*190,620+(i%2)*60,.7,.2+i*.2)).join(''));
def('macUI',()=>bg('sky')+mac(800,860,1.6)+mouse(1400,800,1.2)+guy(1650,880,.7,{shirt:'#ff8a00',pose:'point',flip:1,mood:'smile'})+label(800,215,'ТІНТУІР + БЕЛГІШЕЛЕР','#fff','#1f6fb5',-2,.4));
def('noCmd',()=>bg('pink')+`<g data-k="obj"><rect x="200" y="300" width="680" height="400" rx="20" fill="#111" stroke="${INK}" stroke-width="8"/></g><text x="240" y="400" font-family="monospace" font-size="40" fill="${NE.green}">COPY A:FILE.TXT</text><text x="240" y="470" font-family="monospace" font-size="40" fill="${NE.green}">DIR /W /P</text>`+xmark(540,500,1.2,.6)+arrowA('M920,500 H1060',NE.purple,16,.5,1)+mac(1450,800,1.1));
def('icons',()=>bg('sun')+screen(460,160,1000,600,`<rect x="460" y="160" width="1000" height="600" fill="#e9f0f7"/>`+Array.from({length:8},(_,i)=>`<rect x="${540+(i%4)*220}" y="${240+Math.floor(i/4)*240}" width="120" height="110" rx="14" fill="${['#ffe600','#22b8ff','#3ccf6e','#ff3fa4'][i%4]}" stroke="${INK}" stroke-width="5" class="pop" style="--w:${.2+i*.2}s"/>`).join('')+
  `<path d="M0,0 L0,46 L12,34 L22,56 L30,52 L20,30 L36,30Z" fill="#fff" stroke="${INK}" stroke-width="4"><animateTransform attributeName="transform" type="translate" values="1300 700;620 280" dur="2.5s" fill="freeze"/></path>`)+label(960,860,'БАСЫП, АША САЛАСЫЗ','#000',NE.yellow,-2,1.6));
def('ad1984',()=>`<rect width="1920" height="1080" fill="#3a3f48"/>`+Array.from({length:10},(_,i)=>guy(160+i*180,1000,.4,{shirt:'#6d737c',mood:'flat'})).join('')+`<g data-k="obj"><rect x="560" y="120" width="800" height="460" fill="#8fa3b5" stroke="${INK}" stroke-width="8" class="glow" style="--d:.5s"/></g>`+
  `<g><animateTransform attributeName="transform" type="translate" values="0 0;500 -260" dur="2.4s" fill="freeze" begin="1s"/><circle cx="460" cy="680" r="30" fill="#888" stroke="${INK}" stroke-width="6"/><path d="M460,680 L420,760" stroke="${INK}" stroke-width="10"/></g>`+guy(300,960,.75,{shirt:NE.orange,pose:'cheer',run:1,mood:'o'})+label(1500,700,'SUPER BOWL · 1984','#fff',NE.red,-2,.3));
def('freeThink',()=>bg('night')+Array.from({length:7},(_,i)=>i===3?guy(960,900,.75,{shirt:NE.pink,pose:'cheer',mood:'smile',c:'bob',st:'--a:-20px;--d:.8s'}):guy(240+i*240,900,.65,{shirt:'#6d737c',mood:'flat'})).join('')+label(960,215,'ЕРКІН ОЙ','#000',NE.yellow,-2,.6));
def('backstage',()=>`<rect width="1920" height="1080" fill="#14082e"/><g data-k="obj"><rect x="120" y="140" width="820" height="740" fill="#2a1466" stroke="${INK}" stroke-width="7"/><rect x="980" y="140" width="820" height="740" fill="#3a3f48" stroke="${INK}" stroke-width="7"/></g>`+mac(530,720,.9)+sparkle(330,300,1,.3)+sparkle(760,320,.8,.5)+
  P('M1100,300 L1240,460 L1180,560 L1360,720 L1320,800 M1500,260 L1460,420 L1560,520',{s:'#ffb0b0',w:10,c:'draw',st:'--d:1.6s;--w:.8s'})+label(530,215,'СЫРТЫ','#fff',NE.green,-2,.2)+label(1300,215,'ІШІ','#fff',NE.red,-2,1));
def('lowSales',()=>bg('sky')+upChart(260,260,900,560,true,NE.red,.3)+G(`<path d="M0,-80 L160,-80 L220,0 L160,80 L0,80Z" fill="#ffe600" stroke="${INK}" stroke-width="7"/><circle cx="40" cy="0" r="16" fill="#fff" stroke="${INK}" stroke-width="5"/>`,{t:'translate(1360,540) rotate(-10)',c:'pop',st:'--w:1s'})+kzLabel(1490,560,'ҚЫМБАТ',48,NE.red)+label(700,215,'САТЫЛЫМ КҮТКЕНДЕЙ ЕМЕС','#fff',NE.red,-2,.6));
def('tension',()=>bg('dusk')+floor('#4b2a8c',880)+`<g data-k="obj"><rect x="460" y="700" width="1000" height="50" rx="20" fill="#8b5a2b" stroke="${INK}" stroke-width="7"/></g>`+JOBS(560,880,.8,{pose:'point',mood:'flat'})+SCULLEY(1360,880,.8,{pose:'point',flip:1})+G(`<path d="M0,-80 L-30,0 H10 L-20,90 L50,-10 H10 L40,-80Z" fill="${NE.yellow}" stroke="${INK}" stroke-width="6"/>`,{t:'translate(960,460)',c:'shiver'})+label(960,215,'КЕЛІСПЕУШІЛІК','#fff',NE.red,-2,.6));
def('sculley',()=>bg('sky')+SCULLEY(620,940,1.05,{pose:'wave',mood:'smile'})+G(`<rect x="-70" y="-120" width="140" height="240" rx="30" fill="#1f5f9e" stroke="${INK}" stroke-width="7"/><rect x="-70" y="-30" width="140" height="60" fill="#e5302a"/>`,{t:'translate(1300,520)',c:'pop',st:'--w:.6s'})+label(1300,215,'ДЖОН СКАЛЛИ','#fff','#2b3a55',-2,.2)+kzLabel(1300,780,'1983 · Pepsi-ден келді',48));
def('views',()=>bg('sun')+`<g data-k="obj"><path d="M960,300 V820" stroke="#8b5a2b" stroke-width="20"/><path d="M700,820 H1220" stroke="#8b5a2b" stroke-width="24"/></g>`+`<g><animateTransform attributeName="transform" type="rotate" values="0 960 320;-8 960 320;8 960 320;-4 960 320" dur="3s" fill="freeze"/><path d="M500,320 H1420" stroke="#8b5a2b" stroke-width="16"/>`+
  JOBS(560,540,.45,{mood:'smile'})+SCULLEY(1360,540,.45)+`</g>`+label(560,720,'ИННОВАЦИЯ','#000',NE.yellow,-2,.6)+label(1360,720,'ҚАРЖЫ','#fff','#1f6fb5',-2,1.2));
def('crack',()=>bg('dusk')+JOBS(420,900,.85,{mood:'sad'})+SCULLEY(1500,900,.85,{mood:'flat',flip:1})+P('M960,200 L900,360 L1010,500 L930,680 L980,880',{s:INK,w:14,c:'draw',st:'--d:2s;--w:.3s'})+label(960,215,'АЛШАҚТЫҚ','#fff',NE.red,-2,.4));
def('apr1985',()=>bg('sky')+floor('#9aa6b2',880)+`<g data-k="obj"><rect x="1000" y="320" width="560" height="120" rx="12" fill="#fff" stroke="${INK}" stroke-width="7"/></g>`+kzLabel(1280,395,'MACINTOSH БӨЛІМІ',44)+xmark(1280,380,.8,1)+JOBS(600,880,.95,{mood:'sad'})+label(1280,640,'СӘУІР 1985','#fff',NE.red,-2,.3));
def('board',()=>bg('sky')+floor('#9aa6b2',880)+`<g data-k="obj"><rect x="300" y="680" width="1320" height="50" rx="20" fill="#8b5a2b" stroke="${INK}" stroke-width="7"/></g>`+Array.from({length:5},(_,i)=>SCULLEY(420+i*270,880,.6,{pose:i===2?'down':'cheer',mood:'flat',c:'popb',st:`--w:${.3+i*.3}s`})).join('')+label(960,215,'ДИРЕКТОРЛАР КЕҢЕСІ','#fff','#2b3a55',-2,.2)+kzLabel(960,300,'Скаллиді қолдады',52));
def('sep1985',()=>bg('dusk')+floor('#4b2a8c',880)+building(1500,880,520,560,'#efe6d2','')+fruit(1500,180,.5)+`<g><animateTransform attributeName="transform" type="translate" values="0 0;-380 0" dur="6s" fill="freeze"/>${JOBS(1060,880,.9,{pose:'hold',mood:'sad',item:`<rect x="-70" y="-250" width="140" height="90" fill="#c98b57" stroke="${INK}" stroke-width="6"/>`})}</g>`+label(560,215,'ҚЫРКҮЙЕК 1985','#fff',NE.red,-2,.4));
def('newChapter',()=>bg('sun')+sunC(1300,560,160)+`<path d="M0,800 C600,740 1300,780 1920,740 V1080 H0Z" fill="#5fd16a" stroke="${INK}" stroke-width="7"/>`+JOBS(620,860,.95,{pose:'cheer',mood:'smile'})+label(1300,215,'ЖАҢА КЕЗЕҢ','#000',NE.yellow,-2,.8));
/* ---------- NeXT, Pixar ---------- */
def('next',()=>bg('night')+cube(1200,620,1.5)+JOBS(520,940,1,{pose:'point',mood:'smile'})+label(1200,215,'NeXT','#fff','#111',-2,.3));
def('nextUni',()=>bg('sky')+floor('#9aa6b2',880)+building(560,880,620,520,'#ffe9a3','УНИВЕРСИТЕТ')+cube(1340,700,.9)+guy(1680,880,.6,{shirt:'#fff',glasses:1,mood:'o'})+label(1300,215,'ҚУАТТЫ КОМПЬЮТЕР','#fff',NE.purple,-2,.6));
def('nextDesign',()=>bg('night')+G(cube(0,0,1.6),{t:'translate(960,600)',c:'bob',st:'--a:-14px;--d:2s'})+sparkle(640,300,1,.4)+sparkle(1300,340,1.2,.7)+label(960,215,'ЕРЕКШЕ ДИЗАЙН','#fff',NE.pink,-2,.5));
def('nextPrice',()=>bg('pink')+cube(560,640,1)+G(`<path d="M0,-90 L180,-90 L250,0 L180,90 L0,90Z" fill="#ffe600" stroke="${INK}" stroke-width="7"/><circle cx="40" cy="0" r="18" fill="#fff" stroke="${INK}" stroke-width="5"/>`,{t:'translate(1100,520) rotate(-10)',c:'pop',st:'--w:.6s'})+kzLabel(1250,540,'ҚЫМБАТ',56,NE.red)+guy(1600,880,.6,{shirt:'#3ccf6e',pose:'scared',mood:'o'}));
def('nextRole',()=>bg('night')+G(`<path d="M-120,-120 H-30 Q-30,-170 10,-170 Q50,-170 50,-120 H120 V-30 Q170,-30 170,10 Q170,50 120,50 V120 H-120Z" fill="${NE.yellow}" stroke="${INK}" stroke-width="8"/>`,{t:'translate(960,560) scale(1.4)',c:'pop',st:'--w:.4s'})+label(960,215,'КҮТПЕГЕН РӨЛ','#fff',NE.purple,-2,.8));
def('y1986',()=>yearCard('1986','ЕКІНШІ ЖОБА','pink'));
def('lucas',()=>bg('sky')+floor('#9aa6b2',880)+building(1300,880,720,520,'#fff','LUCASFILM')+JOBS(500,880,.9,{pose:'point',mood:'smile'})+G(`<circle cx="0" cy="0" r="30" fill="none" stroke="${NE.yellow}" stroke-width="12"/><path d="M30,0 H120 M90,0 V30 M110,0 V24" stroke="${NE.yellow}" stroke-width="12"/>`,{t:'translate(780,520)',c:'pop',st:'--w:1s'})+label(1300,215,'КОМПЬЮТЕРЛІК ГРАФИКА БӨЛІМІ','#fff',NE.purple,-2,.4));
def('pixar',()=>bg('sun')+building(960,900,900,560,'#fff','PIXAR')+Array.from({length:5},(_,i)=>sparkle(500+i*230,180+(i%2)*60,.8,.3+i*.2)).join(''));
def('pixarTech',()=>bg('night')+screen(360,200,560,440,`<rect x="360" y="200" width="560" height="440" fill="#0b0518"/><g fill="none" stroke="${NE.cyan}" stroke-width="3">${Array.from({length:8},(_,i)=>`<ellipse cx="640" cy="420" rx="${160-i*20}" ry="160"/><ellipse cx="640" cy="420" rx="160" ry="${160-i*20}"/>`).join('')}</g>`)+arrowA('M960,420 H1060',NE.yellow,14,.5,.6)+
  screen(1100,200,560,440,`<rect x="1100" y="200" width="560" height="440" fill="#0b0518"/><defs><radialGradient id="sph" cx="35%" cy="35%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${NE.pink}"/></radialGradient></defs><circle cx="1380" cy="420" r="160" fill="url(#sph)" class="pop" style="--w:1.2s"/>`)+label(960,830,'КОМПЬЮТЕРЛІК ГРАФИКА','#fff',NE.purple,-2,.3));
def('animators',()=>bg('pink')+floor('#b06cff',880)+guy(560,880,.85,{shirt:'#3ccf6e',pose:'point',glasses:1,mood:'smile'})+`<g data-k="obj"><rect x="900" y="300" width="760" height="420" rx="16" fill="#fff" stroke="${INK}" stroke-width="8"/></g>`+
  G(`<rect x="-60" y="-60" width="120" height="120" fill="${NE.yellow}" stroke="${INK}" stroke-width="6"/><text x="0" y="24" font-family="${TF4}" font-weight="900" font-size="70" text-anchor="middle">A</text>`,{t:'translate(1100,520)',c:'bob',st:'--a:-30px;--d:.7s'})+G(`<circle r="70" fill="${NE.red}" stroke="${INK}" stroke-width="6"/><path d="M-70,0 H70" stroke="#fff" stroke-width="10"/>`,{t:'translate(1440,520)',c:'bob',st:'--a:-40px;--d:.5s'})+label(1280,215,'АНИМАЦИЯ','#fff',NE.pink,-2,.6));
def('toyStory',()=>`<rect width="1920" height="1080" fill="#14082e"/>`+screen(360,120,1200,620,bg('sky')+`<g transform="translate(-0,0)">${G(`<rect x="-80" y="-80" width="160" height="160" fill="${NE.yellow}" stroke="${INK}" stroke-width="7"/><text x="0" y="30" font-family="${TF4}" font-weight="900" font-size="100" text-anchor="middle">A</text>`,{t:'translate(700,560)',c:'bob',st:'--a:-40px;--d:.6s'})}${G(`<circle r="90" fill="${NE.red}" stroke="${INK}" stroke-width="7"/><path d="M-90,0 H90" stroke="#fff" stroke-width="14"/>`,{t:'translate(1000,580)',c:'bob',st:'--a:-60px;--d:.5s'})}${G(`<rect x="-60" y="-140" width="120" height="180" rx="20" fill="#9aa6b2" stroke="${INK}" stroke-width="7"/><circle cx="-24" cy="-90" r="14" fill="${NE.cyan}"/><circle cx="24" cy="-90" r="14" fill="${NE.cyan}"/>`,{t:'translate(1260,640)',c:'sway',st:'--r:-6deg;--d:.8s'})}</g>`)+
  label(960,860,'1995 · «ОЙЫНШЫҚТАР ХИКАЯСЫ»','#000',NE.yellow,-2,.4));
def('firstCG',()=>fact('night','АЛҒАШҚЫ ТОЛЫҚ','КОМПЬЮТЕРЛІК ФИЛЬМ',NE.purple,NE.pink,'',960)+sparkle(400,300,1.2,.8)+sparkle(1540,760,1,1));
def('cinema',()=>`<rect width="1920" height="1080" fill="#14082e"/><rect x="260" y="100" width="1400" height="520" fill="#bfe9ff"/>`+G(`<rect x="-70" y="-70" width="140" height="140" fill="${NE.yellow}" stroke="${INK}" stroke-width="6"/><text x="0" y="28" font-family="${TF4}" font-weight="900" font-size="90" text-anchor="middle">A</text>`,{t:'translate(700,400)',c:'bob',st:'--a:-40px;--d:.6s'})+G(`<circle r="80" fill="${NE.red}" stroke="${INK}" stroke-width="6"/><path d="M-80,0 H80" stroke="#fff" stroke-width="12"/>`,{t:'translate(1000,420)',c:'bob',st:'--a:-60px;--d:.5s'})+G(`<rect x="-55" y="-130" width="110" height="170" rx="20" fill="#9aa6b2" stroke="${INK}" stroke-width="6"/><circle cx="-22" cy="-84" r="12" fill="${NE.cyan}"/><circle cx="22" cy="-84" r="12" fill="${NE.cyan}"/>`,{t:'translate(1260,500)',c:'sway',st:'--r:-6deg;--d:.8s'})+Array.from({length:3},(_,r)=>Array.from({length:8},(_,i)=>guy(220+i*210+(r%2)*100,1000+r*0,.38+r*.06,{shirt:['#ff3fa4','#3ccf6e','#ffb02e','#22b8ff'][(i+r)%4],pose:i%2?'cheer':'down',mood:'smile',c:'bob',st:`--a:-8px;--d:${.6+i%3*.2}s`})).join('')).slice(0,1).join('')+label(960,780,'КӨРЕРМЕНДЕР ҚУАНДЫ','#fff',NE.pink,-2,.6));
def('twoWins',()=>bg('sun')+JOBS(960,920,1,{pose:'cheer',mood:'smile'})+iconBox(420,520,380,360,`<rect x="-100" y="-70" width="200" height="140" rx="10" fill="#1b1b22" stroke="${INK}" stroke-width="6"/>`,'КОМПЬЮТЕР',.3)+iconBox(1500,520,380,360,`<rect x="-100" y="-50" width="200" height="120" rx="10" fill="#333" stroke="${INK}" stroke-width="6"/><path d="M-100,-50 L-80,-100 H120 L100,-50" fill="#fff" stroke="${INK}" stroke-width="6"/>`,'КИНО',1));
def('appleWorse',()=>bg('dusk')+fruit(960,560,2,{c:'#b5652a',crack:1,c2:'shiver'})+label(960,215,'APPLE-ДЕ ЖАҒДАЙ ҚИЫНДАДЫ','#fff',NE.red,-2,.6));
/* ---------- 1990s ---------- */
def('y1990s',()=>yearCard('1990-ЖЫЛДАР','БӘСЕКЕ КҮШЕЙДІ','sky'));
def('windows',()=>bg('sky')+Array.from({length:8},(_,i)=>G(`<rect x="-110" y="-80" width="220" height="150" rx="10" fill="#d8dde3" stroke="${INK}" stroke-width="6"/><rect x="-90" y="-60" width="180" height="110" fill="#1f6fb5"/><text x="0" y="0" font-family="${TF4}" font-weight="800" font-size="30" fill="#fff" text-anchor="middle">Windows</text><path d="M-40,70 L-60,110 H60 L40,70" fill="#b9c4cf" stroke="${INK}" stroke-width="5"/>`,{t:`translate(${280+(i%4)*450},${380+Math.floor(i/4)*320})`,c:'pop',st:`--w:${.2+i*.2}s`})).join(''));
def('makers',()=>bg('sky')+floor('#9aa6b2',880)+[0,1,2,3].map(i=>building(300+i*440,880,360,300+i*60,['#ffe9a3','#d9ffd0','#ffd3ec','#e3f6ff'][i],'')).join('')+label(960,215,'КӨПТЕГЕН ӨНДІРУШІ','#fff','#1f6fb5',-2,.4));
def('appleOwn',()=>bg('sun')+Array.from({length:6},(_,i)=>G(`<rect x="-90" y="-70" width="180" height="130" rx="10" fill="#d8dde3" stroke="${INK}" stroke-width="6"/><rect x="-74" y="-54" width="148" height="96" fill="#1f6fb5"/>`,{t:`translate(${1150+(i%3)*240},${400+Math.floor(i/3)*240})`})).join('')+mac(500,860,1.1)+fruit(500,240,.5)+label(1300,215,'БӨЛЕК ЖОЛ','#fff',NE.red,-2,.6));
def('tooMany',()=>bg('pink')+Array.from({length:14},(_,i)=>G(`<rect x="-80" y="-60" width="160" height="120" rx="10" fill="${['#ffe600','#22b8ff','#3ccf6e','#ff3fa4','#ff8a00'][i%5]}" stroke="${INK}" stroke-width="6"/>`,{t:`translate(${400+(i%5)*280},${900-Math.floor(i/5)*150})`,c:'popb',st:`--w:${i*.15}s`})).join('')+label(960,215,'ӨНІМ ТЫМ КӨП','#fff',NE.red,-2,.6));
def('notAll',()=>bg('sky')+upChart(360,260,1200,560,true,NE.red,.3)+label(960,215,'ТАБЫС ЖОҚ','#fff',NE.red,-2,.6));
def('needOS',()=>bg('night')+screen(460,160,1000,600,`<rect x="460" y="160" width="1000" height="600" fill="#0b0518"/>`+T4(960,500,'ЖАҢА ОЖ?',120,NE.yellow,{c:'pop',w:.4,sw:.08}))+kzLabel(960,880,'операциялық жүйе',52,'#fff'));
def('surprise',()=>bg('night')+explorer(560,980,1.05,{arms:'up',mood:'scared'})+label(1300,500,'КҮТПЕГЕН ШЕШІМ','#000',NE.yellow,-2,.4));
def('buyNext',()=>bg('sun')+fruit(560,520,1.2)+cube(1360,600,.9)+G(`<path d="M-120,0 Q-60,-50 0,0 Q60,-50 120,0" fill="none" stroke="${INK}" stroke-width="14"/>`,{t:'translate(960,560)',c:'pop',st:'--w:.8s'})+label(960,215,'ЖЕЛТОҚСАН 1996','#fff',NE.red,-2,.3)+kzLabel(960,860,'Apple NeXT-ті сатып алады',54));
def('deal',()=>bg('sky')+`<g data-k="obj"><rect x="560" y="260" width="800" height="560" rx="16" fill="#fff8e6" stroke="${INK}" stroke-width="8"/></g>`+P('M640,360 H1280 M640,440 H1240 M640,520 H1200 M640,600 H1100',{s:'#b9ab8c',w:8})+P('M760,720 q60,-60 120,0 t120,0',{s:'#1f6fb5',w:8,c:'draw',st:'--d:1.2s;--w:.5s'})+stamp(1200,720,'МАҢЫЗДЫ',NE.green,1.4,-10,48));
def('osBase',()=>bg('sun')+cube(500,640,.9)+arrowA('M760,640 H960',NE.purple,16,.6,.4)+`<g data-k="obj">${Array.from({length:6},(_,i)=>`<rect x="${1040+(i%3)*200}" y="${780-Math.floor(i/3)*120}" width="190" height="110" fill="${i<3?'#1b1b22':'#e5302a'}" stroke="${INK}" stroke-width="6" class="popb" style="--w:${.8+i*.25}s"/>`).join('')}</g>`+label(1300,215,'БОЛАШАҚ ОЖ НЕГІЗІ','#fff',NE.purple,-2,.4));
def('doorOpen',()=>bg('sun')+`<g data-k="obj"><rect x="760" y="200" width="400" height="680" fill="#fff6c4" stroke="${INK}" stroke-width="8" class="glow"/></g>`+floor('#e8a93f',880)+`<g><animateTransform attributeName="transform" type="scale" values="1 1;.15 1" dur="2s" fill="freeze"/><rect x="760" y="200" width="400" height="680" fill="#8b5a2b" stroke="${INK}" stroke-width="8"/></g>`+JOBS(960,880,.8,{mood:'smile',c:'fade',st:'--w:1.6s'}));
/* ---------- 1997 – 1998 ---------- */
def('y1997',()=>yearCard('1997','ҚАЙТА ОРАЛУ','green'));
def('returns',()=>bg('sun')+floor('#e8a93f',880)+building(1400,880,560,560,'#efe6d2','')+fruit(1400,180,.5)+`<g><animateTransform attributeName="transform" type="translate" values="-300 0;0 0" dur="3s" fill="freeze"/>${JOBS(800,880,.9,{pose:'wave',mood:'smile'})}</g>`+people(3,300,880,130,.4));
def('notWorker',()=>fact('sky','ҚАРАПАЙЫМ','ҚЫЗМЕТКЕР ЕМЕС',NE.purple,NE.red,JOBS(330,940,1,{pose:'point',mood:'smile'})));
def('interim',()=>bg('sky')+floor('#9aa6b2',880)+`<g data-k="obj"><rect x="760" y="300" width="900" height="140" rx="16" fill="#1b1b22" stroke="${INK}" stroke-width="7"/></g>`+kzLabel(1210,385,'УАҚЫТША БАС ДИРЕКТОР',50,'#fff')+JOBS(460,880,.95,{pose:'point',mood:'smile'}));
def('cut',()=>bg('pink')+Array.from({length:12},(_,i)=>G(`<rect x="-70" y="-50" width="140" height="100" rx="10" fill="${['#ffe600','#22b8ff','#3ccf6e','#ff3fa4'][i%4]}" stroke="${INK}" stroke-width="6"/>`,{t:`translate(${300+(i%6)*260},${400+Math.floor(i/6)*200})`,c:i<4?'':'fall',st:`--w:${1+i*.12}s;--y:600px;--x:0px;--d:1.6s`})).join('')+
  G(`<circle cx="-40" cy="40" r="34" fill="none" stroke="${INK}" stroke-width="10"/><circle cx="40" cy="40" r="34" fill="none" stroke="${INK}" stroke-width="10"/><path d="M-20,10 L80,-140 M20,10 L-80,-140" stroke="#9aa6b2" stroke-width="18" stroke-linecap="round"/>`,{t:'translate(960,800)',c:'gest',st:'--r:-14deg;--d:.4s'})+label(960,215,'ҚЫСҚАРТУ','#fff',NE.red,-2,.3));
def('plan',()=>bg('sky')+`<g data-k="obj"><circle cx="960" cy="560" r="300" fill="#fff" stroke="${INK}" stroke-width="9"/><circle cx="960" cy="560" r="200" fill="${NE.red}" stroke="${INK}" stroke-width="7"/><circle cx="960" cy="560" r="100" fill="#fff" stroke="${INK}" stroke-width="7"/></g>`+G(`<path d="M0,0 L-260,-160" stroke="${INK}" stroke-width="14"/><path d="M-260,-160 l-50,-4 l26,-36Z" fill="${NE.yellow}" stroke="${INK}" stroke-width="5"/>`,{t:'translate(980,550)',c:'pop',st:'--w:.8s'})+label(960,215,'НАҚТЫ ЖОСПАР','#fff',NE.green,-2,1));
def('ms',()=>bg('sun')+fruit(560,520,1.1)+iconBox(1360,520,420,360,`<rect x="-90" y="-70" width="180" height="140" rx="12" fill="#1f6fb5" stroke="${INK}" stroke-width="6"/><text x="0" y="12" font-family="${TF4}" font-weight="900" font-size="34" fill="#fff" text-anchor="middle">Office</text>`,'MICROSOFT',.4)+label(960,215,'1997 · КЕЛІСІМ','#fff',NE.purple,-2,.8));
def('office',()=>bg('sky')+mac(700,860,1.3)+G(`<rect x="-200" y="-140" width="400" height="280" rx="14" fill="#1f6fb5" stroke="${INK}" stroke-width="7"/><text x="0" y="20" font-family="${TF4}" font-weight="900" font-size="64" fill="#fff" text-anchor="middle">Office</text>`,{t:'translate(1400,520)',c:'pop',st:'--w:.6s'})+check(1400,780,.8,1.2));
def('stable',()=>bg('green')+`<g data-k="obj"><path d="M960,280 V820" stroke="#8b5a2b" stroke-width="20"/><path d="M700,820 H1220" stroke="#8b5a2b" stroke-width="24"/><path d="M520,320 H1400" stroke="#8b5a2b" stroke-width="16"/></g>`+fruit(560,440,.5)+G(`<text x="0" y="0" font-family="${TF4}" font-weight="900" font-size="120" text-anchor="middle" fill="${NE.green}" stroke="${INK}" stroke-width="10" paint-order="stroke">$</text>`,{t:'translate(1360,470)'})+label(960,215,'ТҰРАҚТЫЛЫҚ','#fff',NE.green,-2,.6));
def('y1998',()=>yearCard('1998','iMac','sky',''));
def('imac',()=>bg('sun')+['#22b8ff','#ff8a00','#ff3fa4','#3ccf6e','#7b2ff7'].map((c,i)=>G(imac(0,0,.75,c),{t:`translate(${300+i*330},${760})`,c:'bob',st:`--a:-14px;--d:${.9+i*.15}s`})).join('')+label(960,215,'ТҮРЛІ-ТҮСТІ, МӨЛДІР','#fff',NE.pink,-2,.6));
def('imacCrowd',()=>bg('pink')+imac(960,700,1.4,'#22b8ff')+people(4,300,1000,140,.4)+people(4,1260,1000,140,.4)+Array.from({length:6},(_,i)=>G(`<path d="M0,20 C-40,-10 -30,-50 0,-30 C30,-50 40,-10 0,20Z" fill="${NE.red}" stroke="${INK}" stroke-width="4"/>`,{t:`translate(${700+i*100},400)`,c:'rise',st:`--d:2.4s;--w:${i*.3}s;--x:20px`})).join(''));
def('revive',()=>bg('green')+fruit(960,540,1.8,{c2:'bob',st:'--a:-20px;--d:1.2s'})+sparkle(600,300,1.2,.3)+sparkle(1320,320,1,.5)+label(960,860,'APPLE ҚАЙТА ЖАНДАНДЫ','#000',NE.yellow,-2,.8));
def('biggerPlan',()=>bg('night')+JOBS(560,940,1,{pose:'point',mood:'smile'})+ipod(1300,600,1)+mnote(1150,420,1,.4)+mnote(1450,400,1.1,.8)+label(1300,215,'ҮЛКЕН ЖОСПАР','#000',NE.yellow,-2,.4));
/* ---------- iPod, iTunes ---------- */
def('y2001',()=>yearCard('2001','МУЗЫКА','pink',''));
def('cdPile',()=>bg('sky')+cdDefs+Array.from({length:10},(_,i)=>cd(560+(i%2)*30,300+i*60,1)).join('')+guy(1100,900,.95,{shirt:'#ff8a00',pose:'hold',mood:'o',c:'shiver'})+Array.from({length:5},(_,i)=>G(cd(0,0,.8),{t:`translate(${1300+i*60},300)`,c:'fall',st:`--w:${i*.4}s;--y:600px;--x:40px;--d:1.4s`})).join('')+label(1300,215,'МЫҢДАҒАН ӘН ҚАЙДА?','#fff',NE.red,-2,.4));
def('solve',()=>bg('sun')+explorer(560,980,1,{arms:'lupa',mood:'curious'})+bulb(1260,420,1.4,.4)+label(1260,820,'APPLE ШЕШІМ ІЗДЕДІ','#fff',NE.purple,-2,.8));
def('ipodLaunch',()=>stage5()+bigScreen(G(ipod(0,0,1.1),{t:'translate(960,320)',c:'pop',st:'--w:.4s'}))+JOBS(420,780,.9,{pose:'point',mood:'smile'})+label(1560,640,'ҚАЗАН 2001','#fff',NE.red,-2,.4));
def('slogan',()=>bg('pink')+ipod(560,560,1.4)+T4(1300,460,'ҚАЛТАҢЫЗДА',96,'#fff',{c:'pop',w:.3,sw:.1})+T4(1300,660,'МЫҢ ӘН',130,NE.yellow,{c:'pop',w:.8,sw:.08})+Array.from({length:6},(_,i)=>mnote(500+i*40,300,.7,i*.3)).join(''));
def('store1000',()=>bg('night')+ipod(960,560,1.6)+Array.from({length:10},(_,i)=>mnote(500+i*100,900,.8,i*.25)).join(''));
def('itunes',()=>bg('sky')+mac(600,860,1.1)+P('M800,700 C1000,800 1100,700 1250,620',{s:INK,w:10})+ipod(1400,560,1)+Array.from({length:4},(_,i)=>mnote(900+i*80,660,.6,i*.3)).join('')+label(960,215,'iPod + iTunes','#fff',NE.pink,-2,.4));
def('itStore',()=>bg('sun')+screen(360,180,1200,620,`<rect x="360" y="180" width="1200" height="620" fill="#f4f4f4"/>`+Array.from({length:6},(_,i)=>`<g class="pop" style="--w:${.2+i*.2}s"><rect x="${420+(i%3)*380}" y="${240+Math.floor(i/3)*280}" width="340" height="240" rx="16" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="${450+(i%3)*380}" y="${270+Math.floor(i/3)*280}" width="120" height="120" fill="${['#ff3fa4','#22b8ff','#ffe600'][i%3]}" stroke="${INK}" stroke-width="4"/><rect x="${600+(i%3)*380}" y="${400+Math.floor(i/3)*280}" width="120" height="44" rx="22" fill="${NE.green}" stroke="${INK}" stroke-width="4"/></g>`).join(''))+label(960,872,'2003 · ЗАҢДЫ МУЗЫКА ДҮКЕНІ','#fff',NE.green,-2,.6));
def('musicBiz',()=>bg('pink')+G(`<circle r="180" fill="#1b1b22" stroke="${INK}" stroke-width="8"/><circle r="60" fill="${NE.red}"/><circle r="12" fill="#fff"/>`,{t:'translate(560,560)',c:'orbit'})+ipod(1100,560,1.1)+G(`<path d="M-140,0 Q-140,-160 0,-160 Q140,-160 140,0" fill="none" stroke="${INK}" stroke-width="22"/><rect x="-170" y="-20" width="60" height="110" rx="20" fill="${NE.purple}" stroke="${INK}" stroke-width="6"/><rect x="110" y="-20" width="60" height="110" rx="20" fill="${NE.purple}" stroke="${INK}" stroke-width="6"/>`,{t:'translate(1560,560)'})+label(960,215,'МУЗЫКА ИНДУСТРИЯСЫ','#fff',NE.purple,-2,.4));
/* ---------- iPhone ---------- */
def('phoneMarket',()=>bg('sky')+[0,1,2,3].map(i=>oldPhone(400+i*380,600,1)).join('')+label(960,215,'ТЕЛЕФОН НАРЫҒЫ','#fff','#1f6fb5',-2,.4)+explorer(1780,980,.6,{arms:'point',mood:'curious',flip:1}));
def('y2007',()=>yearCard('9 ҚАҢТАР 2007','САН-ФРАНЦИСКО','night'));
def('stage07',()=>stage5()+bigScreen(T4(960,360,'?',200,NE.yellow,{c:'pop',w:.4,sw:.06}))+JOBS(420,780,.9,{pose:'wave',mood:'smile'}));
def('audience',()=>stage5()+bigScreen('')+Array.from({length:9},(_,i)=>guy(160+i*200,1040,.55,{shirt:['#ff3fa4','#3ccf6e','#ffb02e','#22b8ff'][i%4],mood:'o'})).join(''));
def('threeProd',()=>stage5()+bigScreen([['ТЕЛЕФОН',.2],['МУЗЫКА',1.4],['ИНТЕРНЕТ',2.6]].map(([t,d],i)=>T4(700+i*260,340,['1','2','3'][i],110,NE.yellow,{c:'pop',w:d,sw:.08})).join(''))+JOBS(320,780,.8,{pose:'point',mood:'smile'}));
def('p1',()=>cards('night','',[[oldPhone(0,30,.6),'ТЕЛЕФОН',.1]],540,520,460));
def('p2',()=>cards('night','',[[oldPhone(0,30,.6),'ТЕЛЕФОН',0],[ipod(0,30,.6),'МУЗЫКАЛЫҚ ОЙНАТҚЫШ',.2]],540,520,460));
def('p3',()=>cards('night','',[[oldPhone(0,30,.6),'ТЕЛЕФОН',0],[ipod(0,30,.6),'МУЗЫКА',0],[`<circle r="90" fill="#22b8ff" stroke="${INK}" stroke-width="6"/><path d="M-90,0 H90 M0,-90 Q-60,0 0,90 Q60,0 0,-90" fill="none" stroke="${INK}" stroke-width="5"/>`,'ИНТЕРНЕТ',.2]],540,480,460));
def('merge',()=>bg('night')+[[-1,oldPhone(0,0,.5)],[0,ipod(0,0,.5)],[1,`<circle r="80" fill="#22b8ff" stroke="${INK}" stroke-width="6"/>`]].map(([k,svg])=>`<g><animateTransform attributeName="transform" type="translate" values="${960+k*560} 420;960 560" dur="1.6s" fill="freeze"/><animate attributeName="opacity" values="1;1;0" keyTimes="0;.8;1" dur="1.8s" fill="freeze"/>${svg}</g>`).join('')+G(phone(0,0,1.2,{dl:1.8}),{t:'translate(960,560)',c:'pop',st:'--w:1.6s'})+label(960,215,'БІР ҚҰРЫЛҒЫ','#000',NE.yellow,-2,1.8));
def('iphone',()=>bg('night')+`<circle cx="960" cy="560" r="420" fill="url(#glowW)" opacity=".0"/>`+G(phone(0,0,1.5,{dl:.4}),{t:'translate(960,580)',c:'bob',st:'--a:-14px;--d:2s'})+sparkle(560,320,1.2,.6)+sparkle(1360,320,1,.9)+label(960,215,'АЛҒАШҚЫ iPhone','#fff',NE.pink,-2,.4));
def('allInOne',()=>cards('sun','',[[oldPhone(0,30,.5),'ТЕЛЕФОН',.1],[ipod(0,30,.5),'ПЛЕЕР',.6],[`<circle r="80" fill="#22b8ff" stroke="${INK}" stroke-width="6"/>`,'ИНТЕРНЕТ',1.1]],560,420,420));
def('touch',()=>bg('sky')+phone(960,580,1.5)+G(`<path d="M0,0 C-10,-60 30,-80 40,-30 L60,40 Q70,90 20,110 Q-40,120 -60,60Z" fill="#f2d2b6" stroke="${INK}" stroke-width="7"/>`,{t:'translate(1040,660)',c:'drift',st:'--a:-140px;--d:1.6s'})+`<circle cx="960" cy="560" r="40" fill="none" stroke="#fff" stroke-width="8" class="ripple"/>`+label(960,215,'САУСАҚПЕН БАСҚАРУ','#fff','#1f6fb5',-2,.4));
def('notFirstTouch',()=>fact('pink','СЕНСОРЛЫҚ ЭКРАН —','APPLE-ДІҢ ОЙЫ ЕМЕС',NE.purple,NE.red,explorer(330,980,.95,{arms:'shrug',mood:'calm'})));
def('newWay',()=>bg('sun')+phone(1300,580,1.3)+explorer(560,980,1,{arms:'point',mood:'happy'})+label(1300,215,'ЖАҢА ӘРІ ЫҢҒАЙЛЫ','#fff',NE.green,-2,.6));
def('queue',()=>bg('sky')+floor('#9aa6b2',880)+building(1600,880,520,560,'#efe6d2','')+fruit(1600,180,.45)+Array.from({length:8},(_,i)=>guy(200+i*160,880,.55,{shirt:['#ff3fa4','#3ccf6e','#ffb02e','#22b8ff'][i%4],mood:'o',c:'bob',st:`--a:-6px;--d:${.7+i%3*.2}s`})).join('')+label(700,215,'29 МАУСЫМ 2007','#fff',NE.red,-2,.3));
def('appStore',()=>bg('night')+phone(560,580,1.3)+Array.from({length:12},(_,i)=>G(`<rect x="-50" y="-50" width="100" height="100" rx="24" fill="${['#ffe600','#3ccf6e','#ff3fa4','#22e6ff','#ff8a00'][i%5]}" stroke="${INK}" stroke-width="5"/>`,{t:`translate(${1000+(i%4)*200},${320+Math.floor(i/4)*200})`,c:'pop',st:`--w:${.2+i*.15}s`})).join('')+label(1300,215,'2008 · APP STORE','#fff',NE.green,-2,.3));
def('apps',()=>bg('sky')+phone(960,580,1.2)+Array.from({length:6},(_,i)=>{const a=i/6*Math.PI*2;return G(`<circle r="70" fill="${['#ffe600','#3ccf6e','#ff3fa4','#22e6ff','#ff8a00','#7b2ff7'][i]}" stroke="${INK}" stroke-width="6"/>`,{t:`translate(${960+Math.cos(a)*420},${560+Math.sin(a)*300})`,c:'pop',st:`--w:${.2+i*.25}s`})}).join('')+label(960,120,'ҚОСЫМШАЛАР','#fff',NE.purple,-2,.4));
def('phoneAll',()=>cards('pink','',[[`<rect x="-80" y="-50" width="160" height="110" rx="14" fill="#333" stroke="${INK}" stroke-width="6"/><circle cy="5" r="34" fill="#9ff0ff" stroke="${INK}" stroke-width="6"/>`,'КАМЕРА',.1],[ipod(0,30,.45),'МУЗЫКА',.6],[`<circle r="80" fill="#22b8ff" stroke="${INK}" stroke-width="6"/>`,'ИНТЕРНЕТ',1.1],[`<path d="M0,-80 C50,-80 70,-30 0,60 C-70,-30 -50,-80 0,-80Z" fill="${NE.red}" stroke="${INK}" stroke-width="6"/>`,'КАРТА',1.6]],560,380,400));
def('newEra',()=>bg('sun')+phone(1300,580,1.3,{c:'bob',st:'--a:-10px;--d:1.6s'})+explorer(560,980,1,{arms:'up',mood:'happy'})+label(1300,215,'ЖАҢА ДӘУІР','#000',NE.yellow,-2,.6));
def('notForever',()=>bg('dusk')+JOBS(960,920,1,{mood:'flat'})+clockF(1500,360,110,6)+label(960,215,'УАҚЫТ ШЕКТЕУЛІ','#fff',NE.purple,-2,.6));
/* ---------- ending ---------- */
def('oct2011',()=>`<rect width="1920" height="1080" fill="#14082e"/>`+stars(70)+`<g transform="translate(960,700)"><rect x="-40" y="-200" width="80" height="260" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/><g class="flick"><path d="M0,-200 C-30,-250 -10,-300 0,-330 C10,-300 30,-250 0,-200Z" fill="${NE.orange}"/></g></g>`+label(960,215,'5 ҚАЗАН 2011','#fff','#2b3a55',-2,.4));
def('legacy',()=>bg('sky')+G(`<circle r="300" fill="#22b8ff" stroke="${INK}" stroke-width="9"/><path d="M-180,-120 C-120,-180 -20,-160 -40,-80 C-60,-10 -160,0 -200,-60Z M40,-40 C100,-80 200,-40 180,40 C160,120 60,140 40,60Z M-120,80 C-80,60 -40,100 -70,160 C-110,180 -150,120 -120,80Z" fill="${NE.green}" stroke="${INK}" stroke-width="6"/>`,{t:'translate(960,560)',c:'orbit'})+Array.from({length:6},(_,i)=>sparkle(700+i*100,260+(i%2)*600,.7,.2+i*.3)).join('')+label(960,215,'ІЗ ҚАЛДЫРДЫ','#fff',NE.purple,-2,.6));
def('upsDowns',()=>bg('sun')+P('M160,700 C360,300 520,300 640,560 C760,820 900,820 1040,520 C1180,220 1360,200 1500,420 C1600,560 1700,400 1780,260',{s:NE.purple,w:18,c:'draw',st:'--d:3s;--w:.2s'})+label(560,215,'ЖЕТІСТІК','#fff',NE.green,-2,.6)+label(1000,860,'СӘТСІЗДІК','#fff',NE.red,-2,1.6));
def('left',()=>bg('dusk')+floor('#4b2a8c',880)+JOBS(700,880,.9,{pose:'hold',mood:'sad',item:`<rect x="-70" y="-250" width="140" height="90" fill="#c98b57" stroke="${INK}" stroke-width="6"/>`})+building(1450,880,520,520,'#efe6d2','')+fruit(1450,220,.45));
def('notAllWin',()=>bg('sky')+cube(500,640,.8)+G(`<path d="M0,-90 L180,-90 L250,0 L180,90 L0,90Z" fill="#ffe600" stroke="${INK}" stroke-width="7"/>`,{t:'translate(1000,520) rotate(-10)'})+xmark(1060,520,.6,.8)+check(1500,520,.9,1.6));
def('cameBack',()=>bg('sun')+`<g data-k="obj"><rect x="760" y="200" width="400" height="680" fill="#fff6c4" stroke="${INK}" stroke-width="8" class="glow"/></g>`+floor('#e8a93f',880)+JOBS(960,880,.9,{pose:'cheer',mood:'smile',c:'popb',st:'--w:.3s'})+label(960,215,'ҚАЙТА ОРАЛДЫ','#fff',NE.green,-2,.6));
def('ideasNew',()=>bg('pink')+Array.from({length:5},(_,i)=>bulb(400+i*280,500+(i%2)*120,.8,.2+i*.3)).join('')+label(960,215,'ЖАҢА ИДЕЯЛАР','#fff',NE.pink,-2,.6));
def('closer',()=>bg('sky')+[phone(560,580,.9),ipod(960,580,.9),imac(1380,780,.8,'#22b8ff')].join('')+people(3,700,1050,260,.35)+label(960,215,'ТЕХНОЛОГИЯ — ӘР ҮЙДЕ','#fff','#1f6fb5',-2,.4));
def('trillion',()=>bg('green')+T4(960,560,'$1 000 000 000 000',150,NE.yellow,{c:'pop',w:.3,sw:.08})+Array.from({length:12},(_,i)=>coin(300+i*120,120+(i%3)*40,.3+i*.2,1.1)).join('')+label(960,215,'2018','#fff',NE.green,-2,.2)+kzLabel(960,760,'АҚШ-тағы алғашқы ашық компания',54,'#1d2b36'));
def('studied',()=>bg('sky')+[0,1,2].map(i=>G(book(0,0,1.1,['#c0392b','#1f6fb5','#2e7d32'][i]),{t:`translate(${560+i*400},560)`,c:'pop',st:`--w:${.2+i*.4}s`})).join('')+label(960,215,'ЗЕРТТЕЛЕТІН ТАРИХ','#fff',NE.purple,-2,.6));
def('backTo',()=>bg('night')+explorer(560,980,1,{arms:'map',mood:'curious'})+label(1300,540,'ҚАЙТА ҚАРАЙЫҚ','#fff',NE.purple,-2,.4));
function timeline(active){
  const pts=[['1976',fruit(0,0,.35)],['1985','<path d="M-40,-30 H40 V40 H-40Z" fill="#c98b57" stroke="#111" stroke-width="5"/>'],['1997',fruit(0,0,.35,{c:'#3ccf6e'})],['2001',ipod(0,0,.3)],['2007',phone(0,0,.3)]];
  return bg('sun')+`<path d="M200,560 H1720" stroke="${INK}" stroke-width="12"/>`+pts.map(([y,ic],i)=>{const x=260+i*350,on=i<=active,big=i===active;
    return `<g data-k="obj"><circle cx="${x}" cy="560" r="${big?110:80}" fill="${on?'#fff':'#ddd'}" stroke="${INK}" stroke-width="8" ${big?'class="pop"':''}/></g>`+G(ic,{t:`translate(${x},560)`})+T4(x,big?760:740,y,big?84:60,on?(big?NE.red:'#fff'):'#ccc',{sw:.12});}).join('');
}
[0,1,2,3,4].forEach(i=>def('tl'+i,()=>timeline(i)));
def('empire',()=>bg('sun')+floor('#e8a93f',880)+garage(360,880,.6)+arrowA('M600,640 H760',NE.purple,14,.5,.3)+[0,1,2,3].map(i=>building(980+i*230,880,200,380+i*90,['#efe6d2','#fff','#efe6d2','#fff'][i],'')).join('')+fruit(1650,200,.5)+label(1200,215,'ТЕХНОЛОГИЯЛЫҚ ИМПЕРИЯ','#fff',NE.purple,-2,.8));
def('notMoney',()=>bg('pink')+Array.from({length:6},(_,i)=>coin(700+i*100,300,.1+i*.1)).join('')+xmark(960,450,1.2,.8)+label(960,850,'ТЕК БАЙЛЫҚ ЕМЕС','#fff',NE.red,-2,1));
def('lessons',()=>cards('sun','',[[bulb(0,40,.6,0),'ИДЕЯ',.2],[`<path d="M-80,40 Q0,-100 80,40" fill="none" stroke="${INK}" stroke-width="14"/><path d="M60,10 l30,40 l-50,10Z" fill="${INK}"/>`,'ҚАТЕДЕН САБАҚ',1.2],[`<circle r="70" fill="${NE.cyan}" stroke="${INK}" stroke-width="6"/><path d="M-40,0 h80 M0,-40 v80" stroke="#fff" stroke-width="12"/>`,'БЕЙІМДЕЛУ',2.2]]));
def('defeat',()=>bg('dusk')+JOBS(700,880,.95,{mood:'sad'})+P('M1100,300 L1250,500 L1400,420 L1600,700',{s:NE.red,w:18,c:'draw',st:'--d:1.4s;--w:.3s'})+label(1300,215,'ЖЕҢІЛІС ПЕ?','#fff',NE.red,-2,.6));
def('learned',()=>bg('green')+JOBS(520,940,1,{pose:'point',mood:'smile'})+[cube(1000,600,.55),`<g transform="translate(1300,560)"><rect x="-80" y="-50" width="160" height="110" rx="10" fill="#333" stroke="${INK}" stroke-width="6"/><path d="M-80,-50 L-60,-100 H100 L80,-50" fill="#fff" stroke="${INK}" stroke-width="6"/></g>`].join('')+label(1150,215,'ТӘЖІРИБЕ ЖИНАДЫ','#fff',NE.green,-2,.6));
def('rise',()=>bg('sun')+fruit(960,520,1.6,{c2:'bob',st:'--a:-20px;--d:1.2s'})+P('M300,900 L700,700 L1000,760 L1600,300',{s:NE.green,w:20,c:'draw',st:'--d:2s;--w:.3s'})+label(960,215,'ҚАЙТА ӨРЛЕУ','#000',NE.yellow,-2,1));
def('askYou',()=>bg('night')+explorer(560,980,1.05,{arms:'point',mood:'curious'})+T4(1300,620,'?',420,NE.yellow,{c:'pop',w:.3,sw:.05}));
def('whatIf',()=>bg('night')+JOBS(500,940,.95,{mood:'flat'})+phone(1300,580,1.2)+T4(1650,320,'?',200,NE.yellow,{c:'pop',w:.6,sw:.06})+label(960,215,'ЕГЕР КЕТПЕГЕНДЕ?','#fff',NE.red,-2,.4));
def('whoMost',()=>cards('sun','',[[`<g transform="translate(0,150) scale(.35)">${JOBS(0,0,1).replace('data-k="hero"','')}</g>`,'КӨРЕГЕНДІК',.2],[`<g transform="translate(0,150) scale(.35)">${WOZ(0,0,1).replace('data-k="hero"','')}</g>`,'ИНЖЕНЕРЛІК',1.6],[bulb(0,40,.6,0),'БАТЫЛ ШЕШІМ',3.2]],540,440,460));
def('comment',()=>bg('pink')+explorer(520,980,1.05,{arms:'point',mood:'happy'})+bubble(1260,460,720,180,'ПІКІР ЖАЗЫҢЫЗ',62,.3,'left'));
def('subscribe',()=>bg('pink')+explorer(520,980,1.05,{arms:'up',mood:'happy'})+G(`<rect x="-320" y="-80" width="640" height="160" rx="80" fill="${NE.red}" stroke="${INK}" stroke-width="9"/>`,{t:'translate(1260,560)',c:'pop',st:'--w:.4s'})+T4(1260,590,'ЖАЗЫЛЫҢЫЗ',80,'#fff',{c:'pop',w:.5,sw:.1})+
  G(`<path d="M-40,30 Q-40,-50 0,-56 Q40,-50 40,30 L54,46 H-54Z" fill="${NE.yellow}" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="60" r="12" fill="${NE.yellow}" stroke="${INK}" stroke-width="5"/>`,{t:'translate(1660,560)',c:'gest',st:'--r:-18deg;--d:.3s'}));
def('together',()=>bg('sun')+explorer(960,980,1.05,{arms:'map',mood:'happy'})+fruit(420,520,.7,{c2:'bob',st:'--a:-14px;--d:1.4s'})+phone(1500,560,.8)+label(960,215,'БІРГЕ ЗЕРТТЕЙМІЗ','#fff',NE.purple,-2,.4));
def('outro',()=>bg('night')+explorer(960,1000,.85,{arms:'up',mood:'happy'})+T4(960,260,'ЗЕРТТЕУШІ СТИКМЕН',110,NE.yellow,{c:'pop',w:.2,sw:.1})+kzLabel(960,380,'Тарихтың ар жағындағы шындық',56,'#fff'));


/* extra scenes to keep every shot short */
def('titleCard',()=>bg('night')+T4(960,330,'APPLE',200,'#fff',{c:'pop',w:.1,sw:.08})+T4(960,520,'ӨЗІ ҚҰРҒАН КОМПАНИЯДАН',76,'#fff',{c:'pop',w:.5,sw:.12})+T4(960,640,'КЕТКЕН АДАМ',110,NE.yellow,{c:'pop',w:.8,sw:.1})+T4(960,770,'ҚАЛАЙ ӘЛЕМДІ ӨЗГЕРТТІ?',76,'#fff',{c:'pop',w:1.1,sw:.12})+fruit(1660,300,.6,{c2:'bob',st:'--a:-12px;--d:1.6s'}));
function qs(n){const Q=[['ҚАЛАЙ ПАЙДА БОЛДЫ?'],['НЕГЕ КЕТТІ?'],['ҚАЛАЙ ҚҰТЫЛДЫ?']];return bg('night')+explorer(330,980,.95,{arms:'think',mood:'focus'})+Q.slice(0,n).map(([t],i)=>label(1180,320+i*200,t,'#000',NE.yellow,i%2?2:-2,i===n-1?.3:0)).join('');}
def('q1',()=>qs(1));def('q2',()=>qs(2));def('q3',()=>qs(3));
def('wozSkill',()=>bg('sky')+WOZ(560,940,1,{pose:'hold'})+board(1300,520,1.1)+G(`<path d="M0,0 L40,-80" stroke="#888" stroke-width="12"/><circle cx="40" cy="-80" r="8" fill="${NE.orange}" class="glow" style="--d:.3s"/>`,{t:'translate(1250,460)',c:'shiver'})+label(1300,215,'ЭЛЕКТРОНИКА ШЕБЕРІ','#fff','#1f6fb5',-2,.4));
def('jobsDesign',()=>bg('pink')+JOBS(560,940,1,{pose:'point'})+`<g data-k="obj"><rect x="980" y="280" width="640" height="460" rx="20" fill="#fff" stroke="${INK}" stroke-width="8"/></g>`+P('M1080,640 Q1100,380 1300,360 Q1500,380 1520,640Z',{s:NE.purple,w:8,c:'draw',st:'--d:1.6s;--w:.3s'})+label(1300,215,'ДИЗАЙН, ЫҢҒАЙЛЫЛЫҚ','#fff',NE.pink,-2,.6));
def('jobsSees',()=>bg('sky')+JOBS(520,940,1,{pose:'point',mood:'o'})+screen(900,240,800,480,`<rect x="900" y="240" width="800" height="480" fill="#e9f0f7"/><rect x="960" y="300" width="380" height="250" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="960" y="300" width="380" height="32" fill="#9aa6b2"/><rect x="1420" y="320" width="80" height="70" rx="10" fill="#ffe600" stroke="${INK}" stroke-width="4"/>`)+sparkle(760,300,1,.6)+label(1300,215,'ГРАФИКАЛЫҚ ИНТЕРФЕЙС','#fff',NE.purple,-2,.4));
def('jobsInno',()=>bg('sun')+JOBS(560,940,1,{pose:'cheer',mood:'smile'})+mac(1300,860,1.1)+bulb(1000,300,.8,.4)+label(1300,215,'ИННОВАЦИЯ','#000',NE.yellow,-2,.6));
def('sculleyMoney',()=>bg('sky')+SCULLEY(560,940,1,{pose:'point'})+upChart(960,260,760,500,false,NE.green,.3)+Array.from({length:6},(_,i)=>coin(1100+i*90,200,.3+i*.2)).join('')+label(1300,215,'ҚАРЖЫ ЖӘНЕ БАСҚАРУ','#fff','#1f6fb5',-2,.6));
def('musicProblem',()=>bg('pink')+guy(700,920,1,{shirt:'#ff8a00',pose:'scared',mood:'o'})+Array.from({length:6},(_,i)=>mnote(1100+i*110,700,1,i*.3)).join('')+T4(1400,440,'?',260,NE.purple,{c:'pop',w:.6,sw:.06}));
def('appleGrows',()=>bg('green')+`<path d="M960,900 V560" stroke="#7a4a1e" stroke-width="60"/><circle cx="960" cy="440" r="300" fill="#3caa4c" stroke="${INK}" stroke-width="9"/>`+[[820,380],[1080,340],[960,520],[1140,520],[780,540]].map(([x,y],i)=>fruit(x,y,.35,{c2:'pop',st:`--w:${.3+i*.3}s`})).join('')+floor('#4f9a3c',900));
def('askMost',()=>bg('night')+explorer(560,980,1.05,{arms:'think',mood:'focus'})+label(1300,540,'НЕ ЕҢ КӨП ӘСЕР ЕТТІ?','#000',NE.yellow,-2,.4));
def('interest',()=>bg('night')+`<path d="M760,0 L560,900 H1360 L1160,0Z" fill="#fff6c4" opacity=".14" class="glow"/>`+cube(960,620,1.3)+fruit(1560,400,.7)+arrowA('M1460,440 Q1300,420 1180,500',NE.yellow,12,.8,.6));
/* shots: [first words of the phrase, scene, camera from [x,y,w], camera to [x,y,w]] */
const PUSH=[[0,0,1920],[60,34,1800]], PULL=[[60,34,1800],[0,0,1920]], WIDE=[[0,0,1920],[40,22,1840]];
const SHOTS5_SRC=`
APPLE: ӨЗІ ҚҰРҒАН|titleCard|PULL
1985 жыл.|y1985|PULL
Бір адам өзі|leaving|PUSH
Ол компанияның алғашқы|ideas|PUSH
Бірақ енді ол|cantLead|PUSH
Оның есімі —|nameJobs|PULL
Ол небәрі отыз|age30|PULL
Бірақ бұл оқиғаның|twist|PUSH
Компаниядан кеткеннен кейін|paths|WIDE
Сол кезде Apple|hardTimes|PUSH
Ал Джобстың қайтып|comeback|PULL
Бүгінде біз iPhone|today|PUSH
Apple қалай пайда|q1|WIDE
Неліктен оның негізін|q2|WIDE
Және ең бастысы,|q3|WIDE
Бұл оқиғаның жауабын|rewind|PULL
1970-жылдардың ортасы.|y1970s|PULL
Бұл кезде компьютерлер|mainframe|PUSH
Қарапайым адамға жеке|noHome|PUSH
Бірақ екі жас|twoGuys|PULL
Біріншісі — Стив Джобс.|jobsCard|PUSH
Екіншісі — Стив Возняк.|wozCard|PUSH
Олардың қабілеттері бір-бірінен|skills|WIDE
Возняк электроникаға өте|wozSkill|PUSH
Ал Джобс өнімнің|jobsDesign|PUSH
Бірі технологияны жасады.|skills|PULL
Осы екі адамның|partner|PULL
1975 жылы Стив|apple1|PUSH
Ол кезде бұл|hobby|PUSH
Бірақ Стив Джобс бұл|chance|PUSH
Джобс компьютер дүкенінің|shop|PUSH
Терреллге ұсыныс ұнады.|order50|PULL
Олар қажетті бөлшектерді|sell|WIDE
Сөйтіп, олар тапсырысты|garage|PUSH
Осы оқиғадан кейін|decide|PULL
1976 жылдың бірінші|y1976|PUSH
Бірақ бұл жерде|wayne|PUSH
Ол кезде компанияның|fear|PUSH
Кейін Apple әлемдік|missed|PUSH
Бірақ сол кезде ешкім|unknown|PULL
1977 жыл.|y1977|PULL
Бұл алдыңғы құрылғыдан|better|PUSH
Оның пернетақтасы, корпусы|features|WIDE
Ең маңыздысы, оны|ready|PUSH
Бұл Apple-дің дамуына|boost|PUSH
Компанияның өнімдері адамдардың|investors|PULL
1980 жылдың желтоқсанында|ipo|PUSH
Стив Джобс пен Стив Возняк сол|millions|PULL
Кезінде гаражда компьютер|garageCorp|WIDE
Бірақ Стив Джобс мұнымен|notStop|PUSH
Оның ойынша, компьютер|daily|PUSH
Ал бұл үшін|change|WIDE
1979 жыл.|y1979|PULL
Apple қызметкерлері Xerox|parc|PUSH
Сол жерде Стив|jobsSees|PUSH
Экранда мәтіндік командалардың|gui|PUSH
Бұл идеяны Xerox|xeroxFirst|PUSH
Сондықтан графикалық интерфейсті|notJobs|PULL
Бірақ ол осы технологияның|forAll|PUSH
Ол компьютерді пайдалануды|macProject|PUSH
1984 жылдың жиырма|macStage|PUSH
Бұл таныстырылым Apple|special|PULL
Macintosh компьютерінде графикалық|macUI|PUSH
Енді компьютермен жұмыс|noCmd|WIDE
Адам экрандағы белгішелерді|icons|PUSH
Apple жаңа компьютерді|ad1984|PULL
Жарнаманың идеясы —|freeThink|PUSH
Бірақ сырттай үлкен|backstage|WIDE
Macintosh-тың алғашқы сатылымы|lowSales|PUSH
Ал компания басшылығы|tension|PUSH
1983 жылы Джобс|sculley|PUSH
Бірақ уақыт өте|views|WIDE
Джобс жаңа өнімдерге,|jobsInno|PUSH
Ал Скалли компанияның|sculleyMoney|PUSH
Екі басшының арасындағы|crack|PUSH
1985 жылдың сәуірінде|apr1985|PUSH
Кейін ол компанияны|board|PULL
Сөйтіп, 1985 жылдың|sep1985|PUSH
Ол өзі құрған компаниядан кеткен|age30|PULL
Бірақ бұл оның|newChapter|PULL
Apple-ден кеткеннен кейін|next|PUSH
Оның мақсаты —|nextUni|PUSH
NeXT компьютерлері ерекше|nextDesign|PULL
Алайда олардың бағасы|nextPrice|PUSH
Бірақ Джобстың бұл|nextRole|PULL
Ал енді оның|y1986|PULL
Стив Джобс Джордж|lucas|PUSH
Бұл бөлім кейін|pixar|PULL
Алғашында Pixar компьютерлік|pixarTech|WIDE
Бірақ компанияның болашағы|animators|PUSH
1995 жылы Pixar|toyStory|PUSH
Бұл кино тарихындағы|firstCG|PULL
Фильм көрермендердің үлкен|cinema|PUSH
Осылайша Стив Джобс|twoWins|WIDE
Ал өзі кеткен|appleWorse|PUSH
1990-жылдар.|y1990s|PULL
Microsoft компаниясының Windows|windows|WIDE
Көптеген компьютер өндірушілері|makers|PUSH
Ал Apple өзінің|appleOwn|PUSH
Бірақ компанияның өнімдер|tooMany|PUSH
Жаңа өнімдердің бәрі|notAll|PUSH
Apple-ге жаңа технологиялық|needOS|PULL
Және дәл осы|surprise|PUSH
Ол Стив Джобстың NeXT|interest|PUSH
1996 жылдың желтоқсанында|buyNext|WIDE
Бұл мәміле Apple|deal|PUSH
Өйткені NeXT-тің бағдарламалық|osBase|WIDE
Ал бұл келісім|doorOpen|PUSH
1997 жыл.|y1997|PULL
Стив Джобс Apple-ге қайта|returns|PUSH
Бірақ ол енді|notWorker|PUSH
Көп ұзамай Джобс|interim|PUSH
Оның алғашқы қадамдарының|cut|WIDE
Apple енді барлық|plan|PULL
1997 жылы Apple|ms|PUSH
Бұл келісім аясында|office|PUSH
Сол кезеңде Apple-ге|stable|PULL
Ал келесі жылы|y1998|PULL
Бұл компьютер сол|imac|WIDE
Жартылай мөлдір, түрлі-түсті|imacCrowd|PUSH
iMac Apple-дің қайта|revive|PULL
Бірақ Джобстың ойында|biggerPlan|PUSH
2001 жыл.|y2001|PULL
Музыка тыңдайтын адамдардың|musicProblem|PUSH
CD-дискілерді тасу керек|cdPile|PUSH
Apple осы мәселені|solve|PUSH
2001 жылдың қазан|ipodLaunch|PUSH
Оның жарнамалық ұраны|slogan|PULL
Бұл шағын құрылғы|store1000|PUSH
Apple iPod-ты iTunes|itunes|PUSH
Ал 2003 жылы|itStore|WIDE
Apple осылайша тек|musicBiz|PUSH
Бірақ Джобстың ең|phoneMarket|PUSH
2007 жылдың тоғызыншы|y2007|PULL
Стив Джобс сахнаға шықты.|stage07|PUSH
Залда отырған адамдар|audience|PUSH
Джобс бүгін үш|threeProd|PUSH
Біріншісі — телефон.|p1|PULL
Екіншісі — кең|p2|PULL
Үшіншісі — интернетпен|p3|PULL
Бірақ көп ұзамай|merge|PUSH
Бұл — алғашқы iPhone.|iphone|PULL
Ол телефон, музыкалық|allInOne|WIDE
Үлкен Multi-Touch экраны|touch|PUSH
Әрине, сенсорлық экран|notFirstTouch|PUSH
Бірақ компания телефонды|newWay|PULL
2007 жылдың жиырма|queue|PUSH
Ал 2008 жылы|appStore|WIDE
Енді пайдаланушылар телефонға|apps|PUSH
Телефон тек сөйлесуге|phoneAll|WIDE
Осылайша Apple-дің тарихында|newEra|PULL
Бірақ бұл жетістіктердің|notForever|PUSH
2011 жылдың бесінші|oct2011|PUSH
Ол Apple тарихында|legacy|PULL
Оның өмірі үлкен|upsDowns|WIDE
Өзі құрған компаниядан кетті.|left|PUSH
Жаңа жобаларының барлығы|notAllWin|PUSH
Бірақ ол қайта оралды.|cameBack|PULL
Жаңа идеялар ұсынды.|ideasNew|PULL
Және технологияны адамдардың|closer|PUSH
Apple оның өмірден|appleGrows|PULL
2018 жылы компанияның|trillion|PULL
Бүгінде Apple тарихы|studied|PUSH
Ал енді осы|backTo|PULL
1976 жылы екі|tl0|PUSH
1985 жылы сол|tl1|PUSH
1997 жылы қайта|tl2|PUSH
2001 жылы музыканы|tl3|PUSH
2007 жылы iPhone|tl4|PULL
Бір кездері гаражда|empire|WIDE
Бірақ бұл тарихтың|notMoney|PUSH
Бұл — идеяны жүзеге|lessons|WIDE
Стив Джобстың Apple-ден кетуі|defeat|PUSH
Бірақ дәл сол|learned|PUSH
Кейін сол тәжірибесі|rise|PULL
Ал енді сізге|askYou|PUSH
Егер Стив Джобс|whatIf|PUSH
Сіздің ойыңызша, Apple-дің|askMost|PUSH
Стив Джобстың көрегендігі ме?|whoMost|WIDE
Пікіріңізді төменге жазыңыз.|comment|PULL
Егер сізге осындай|subscribe|PUSH
Біз сіздермен бірге|together|PULL
Зерттеуші Стикмен. Тарихтың|outro|PULL`;
const CAMS={PUSH,PULL,WIDE};
const SHOTS5=SHOTS5_SRC.trim().split('\n').map(l=>{const [p,s,c]=l.split('|');return [p,s,...CAMS[c]]});
