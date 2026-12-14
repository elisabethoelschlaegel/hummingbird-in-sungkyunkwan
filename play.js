// Small actions in the story. Click, drag, or use the keyboard. No score or time limit.
let actExit=null,actChoice=null;
function handsOn(kind,place,done){
 if(kind==='write')return hospitalWriting('quote',place,done);
 const choice=kind==='lesson';let finished=false;const next=n=>{if(finished||!root.isConnected)return;if(overlay){setTimeout(()=>next(n),150);return}finished=true;actExit=null;actChoice=null;turnSound();done(n)};
 view('hands',bg(place)+`<div class="handWash"></div><div id="objectStage"></div><div class="actTime">${sceneDate()}</div>${choice?btn('returnLine','← Back','actBack tab'):btn('next','Skip ▸','actSkip tab')}`,choice?null:()=>next());
 const root=$('objectStage');actExit=()=>{finished=true;actExit=null;actChoice=null;lineReader?.last()};actChoice=choice?n=>root.querySelectorAll('.tpChoice')[n]?.click():null;
 if(['shelve','words','pairs'].includes(kind))return deskGame(root,next,kind);
 if(kind==='box')return boxGame(root,next);
 if(kind==='flower')return flowerGame(root,next);
 if(kind==='compare')return copyGame(root,next);
 if(kind==='finger')return fingerGame(root,next);
 if(['pan','buttons','sweep','sign'].includes(kind))return handMotion(root,next,kind);
 if(kind==='lesson')return tutorPlay(root,next);
 if(kind==='cakes')return cakePlay(root,next);
 if(['sister','table','room'].includes(kind))return sketchPlay(root,next,kind);
 let busy=false;const lockIn=(ms=1320)=>{if(busy)return;busy=true;root.classList.add('doneAct');beep(520,.12);setTimeout(()=>next(),ms)};
 if(kind==='letter'){
 root.className='letterAct';root.innerHTML=`<div class="envelopeDesk"><div class="napkin"></div><div class="teaCup"></div>${[1,2].map(n=>`<i class="woodStick stick${n}"></i>`).join('')}<button class="foldedLetter" aria-label="Unfold the letter"><div class="letterPage"><div class="collegeName">Sungkyunkwan University</div><h2>Admission letter</h2><p>Eun-hee &nbsp; · &nbsp; 0321</p><p>Confucian and Oriental Studies<br>Spring 1999</p><div class="accepted">合格<small>Accepted</small></div></div><div class="sheetTop">Eun-hee</div><div class="sheetLower">${leaf}</div><strong>Unfold</strong>${leadPencil}</button></div>`;
 let paper=root.querySelector('button');paper.onclick=()=>lockIn(2500);dragObject(paper,()=>lockIn(2500));return}
 if(kind==='moth'){
 root.className='mothAct';root.innerHTML=`<div class="flyRoom"><div class="nightSky">${Array.from({length:22},(_,i)=>`<i style="height:${68+(i*47)%220}px;left:${i*4.8}%"></i>`).join('')}</div><div class="windowBars"></div><button class="windowPane" aria-label="Slide the window open"><i></i><span>Slide →</span>${leadPencil}</button><div class="butterfly"><span class="moth"><i></i><i></i></span></div></div>`;
 let pane=root.querySelector('button');pane.onclick=()=>lockIn(2100);dragObject(pane,dx=>{if(dx>0)lockIn(2100)});return}
 if(kind==='receipt'){
 root.className='receiptAct';const rows=[['10 / 07','Min-ju','02'],['10 / 08','Seon-u','01'],['10 / 09','Ji-yeong','04'],['10 / 11','Hye-jin','06']];root.innerHTML=`<div class="slipBook"><h2>Mido · Copies</h2><div class="slipCols"><span>Date</span><span>Name</span><span>Sets</span></div>${rows.map((r,i)=>`<button class="slipCols" data-row="${i}">${r.map(x=>`<span>${x}</span>`).join('')}<i></i></button>`).join('')}<div class="stickNote">Who made<br>4 copies?</div>${leadPencil}</div>`;
 for(const b of root.querySelectorAll('button'))b.onclick=()=>{if(busy)return;if(b.dataset.row==='2'){b.classList.add('correct');lockIn(1500)}else{turnSound(true);b.classList.add('ruledOut')}};return}
 if(kind==='phone'){
 root.className='phoneAct';root.innerHTML=`<div class="telephone"><div class="phoneSpeaker"></div><div class="digits" aria-live="polite">***- _ _ _ _</div><div class="telephoneKeys">${'123456789*0#'.split('').map(n=>`<button data-digit="${n}">${n}</button>`).join('')}</div><div class="phoneCard"><span>Mother</span><small>Dial the last four digits</small><b>2 · 4 · 1 · 7</b>${leadPencil}</div></div>`;
 const seq='2417',digits=root.querySelector('.digits');let i=0;const hint=()=>{for(let b of root.querySelectorAll('button'))b.classList.toggle('lit',b.dataset.digit===seq[i])};hint();for(let b of root.querySelectorAll('button'))b.onclick=()=>{if(busy)return;if(b.dataset.digit!==seq[i]){turnSound(true);return}beep(460+90*i,.115);i++;digits.innerText='***- '+seq.slice(0,i).padEnd(4,'_').split('').join(' ');hint();if(i===4){digits.innerText='Calling…';lockIn(1050)}};return}
 next()
}
function dragObject(el,move){let start;el.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)});el.addEventListener('pointermove',e=>{if(!start||!e.buttons)return;let x=e.clientX-start[0],y=e.clientY-start[1];if(Math.abs(x)+Math.abs(y)>26)move(x,y)});el.addEventListener('pointerup',()=>start=null)}

function cakePlay(root, done){
  const el=document.createElement('div');
  el.className='ricePlay';
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  let seed=518;
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  const grad=(id,colors,rad=false)=>{
    const t=rad?'radialGradient':'linearGradient';
    return `<${t} id="rp-${id}" ${rad?'cx="39%" cy="28%" r="78%"':'x2="0.15" y2="1"'}>${colors.split(' ').map((c,i,a)=>`<stop offset="${i/(a.length-1)}" stop-color="#${c}"/>`).join('')}</${t}>`;
  };
  const nuts=(n,x,y,w,h)=>many(n,()=>{
    const a=rnd()*6.283,r=Math.sqrt(rnd()),s=0.6+rnd()*.7;
    return `<path transform="translate(${(x+Math.cos(a)*w*r).toFixed(1)} ${(y+Math.sin(a)*h*r).toFixed(1)}) rotate(${Math.floor(180*rnd())}) scale(${s.toFixed(2)})" d="M-8 0Q-4 -8 8 -1Q0 7 -8 0" fill="${['#e6aa57','#ffda8b','#8a461e','#c68138','#ffecae'][Math.floor(rnd()*5)]}" stroke="#80431f" stroke-width=".65"/>`;
  });
  const sprig=(x,y,a,s)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">
    <path d="M0 0 Q92 -16 159 -4" fill="none" stroke="#664927" stroke-width="8"/>
    ${many(7,i=>`<g transform="translate(${i*22} -7) rotate(${(i%2?1:-1)*(i===6?0:37)})">${many(20,j=>`<path d="M0 0 Q${40+rnd()*25|0} ${j*3-27} ${74+rnd()*60|0} ${j*5-48}" fill="none" stroke="${['#233f2e','#486038','#758343','#344d34','#9b9a56'][j%5]}" stroke-width="${j%3+1.4}" stroke-linecap="round"/>`)}</g>`)}</g>`;
  const moon='M-266 44 C-267 -72 -155 -198 -9 -205 C110 -212 244 -125 265 31 C273 91 235 122 166 129 Q-4 146 -181 128 C-237 122 -268 97 -266 44Z';
  const cake=(color)=>`<path d="${moon}" fill="#432414" opacity=".24" transform="translate(7 20)"/><path d="${moon}" fill="url(#rp-${color})"/><path d="M-239 0 Q-179 -179 -5 -182 Q167 -180 240 -6" fill="none" stroke="#ffffdb" opacity=".46" stroke-linecap="round" stroke-width="10"/><path d="M-218 79 Q-40 116 212 77" stroke="#8a673f" opacity=".2" stroke-width="7" fill="none"/>`;
  el.innerHTML=`<svg viewBox="0 0 1920 1080" aria-hidden="true" width="1920" height="1080">
  <defs>
    ${grad('rim','e6a260 b66637 7b3821')}${grad('board','f4cd91 e8b97a ce9255',true)}
    ${grad('white','ffffef fbf2d5 f1ddb1 d9b183 b58757',true)}${grad('green','dbdf97 a4b770 839857 52663a',true)}${grad('pink','ffe5cf f8baa6 d58c79 b46b5b',true)}
    ${grad('glaze','f4efce a2c3ab 558779 34574e')}${grad('seed','ecaf57 ad6227 673216',true)}${grad('spoon','f9d391 d8944b 86401f')}
    <filter id="rp-noise" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".47" numOctaves="3" stitchTiles="stitch"/></filter>
    <pattern id="rp-paper" width="180" height="180" patternUnits="userSpaceOnUse"><rect width="180" height="180" filter="url(#rp-noise)"/></pattern>
    <pattern id="rp-weave" width="46" height="46" patternUnits="userSpaceOnUse"><rect width="46" height="46" fill="#496c61"/><path d="M0 0L46 46M46 0L0 46" stroke="#ffdca2" opacity=".25" stroke-width="2"/><circle cx="23" cy="23" r="5" fill="#d6c884"/></pattern>
    <clipPath id="rp-cut"><rect x="251" y="210" width="1418" height="651" rx="102"/></clipPath>
    <g id="rp-pile"><ellipse rx="84" ry="63" fill="url(#rp-seed)"/>${nuts(161,0,-5,81,58)}</g>
  </defs>
  <rect x="207" y="190" width="1506" height="744" rx="140" fill="#1a100b" opacity=".48"/>
  <rect x="202" y="169" width="1516" height="746" rx="144" fill="#6a301e" stroke="#3f2117" stroke-width="7"/>
  <rect x="202" y="160" width="1516" height="742" rx="144" fill="url(#rp-rim)" stroke="#f3c186" stroke-width="4"/>
  <rect x="231" y="187" width="1458" height="688" rx="121" fill="#8b4623" stroke="#f4be79" stroke-width="4"/>
  <g clip-path="url(#rp-cut)">
    <rect x="251" y="210" width="1418" height="651" fill="url(#rp-board)"/>
    ${many(85,i=>`<path d="M200 ${210+8*i} q${320+rnd()*260|0} ${rnd()*38-19|0} 736 0 t795 0" stroke="${i%3?'#935022':'#fff4b5'}" opacity=".12" stroke-width="${rnd()*3+.5}" fill="none"/>`)}
    <g transform="rotate(-12 1420 560)"><rect x="1204" y="139" width="580" height="855" fill="#482713" opacity=".28"/><rect x="1212" y="139" width="580" height="855" fill="url(#rp-weave)"/><path d="M1224 139V994M1233 139V994" stroke="#fce7b5" stroke-width="3"/></g>
    ${sprig(257,510,-68,1.14)}${sprig(277,475,-30,.96)}${sprig(255,502,60,1.21)}${sprig(318,646,37,.92)}
    <g transform="translate(412 436) rotate(22) scale(.42)">${cake('pink')}</g><g transform="translate(394 577) rotate(-22) scale(.45)">${cake('green')}</g>
    ${sprig(1568,891,-140,.87)}${sprig(1574,891,-79,.89)}
    ${nuts(15,1173,675,54,63)}
  </g>
  <g transform="translate(1411 501)">
    <ellipse cy="41" rx="198" ry="191" fill="#1b251b" opacity=".38"/><circle cy="14" r="194" fill="url(#rp-glaze)"/>
    <circle r="193" fill="url(#rp-glaze)" stroke="#fff1c7" stroke-width="5"/>
    ${many(36,i=>`<path transform="rotate(${i*10})" d="M-11 -178Q0 -196 11 -178Q0 -159 -11 -178" fill="none" stroke="#2d6156" opacity=".69" stroke-width="2"/>`)}
    <circle r="164" fill="#654228" stroke="#f2ebc7" stroke-width="5"/><ellipse cy="5" rx="158" ry="154" fill="url(#rp-seed)"/>${nuts(630,0,3,152,147)}
  </g>
  <g transform="translate(850 536)">
    <g class="rp-round"><ellipse cy="18" rx="287" ry="256" fill="#683819" opacity=".27"/><ellipse rx="286" ry="258" fill="url(#rp-white)"/>
    <ellipse cy="-5" rx="210" ry="180" fill="#d8b382" opacity=".31"/><ellipse cy="3" rx="202" ry="176" fill="url(#rp-white)" transform="rotate(180)" opacity=".68"/>
    <use class="rp-filled" href="#rp-pile" y="-34" opacity="0"/>
    <path class="rp-flap" d="M-285 0A285 258 0 0 0 285 0Z" fill="url(#rp-white)" opacity="0"/></g>
    <g class="rp-moon" opacity="0" transform="translate(0 43)">${cake('white')}
    ${[-1,0,1].map((i,j)=>`<g class="rp-dent" opacity="0" transform="translate(${i*165} ${i?-125:-187}) rotate(${i*42})"><path d="M-31 2Q-28 -43 0 -40Q28 -43 31 2L17 34Q0 49 -17 34Z" fill="url(#rp-white)"/><path d="M-21 -4Q-20 27 -8 34M21 -4Q20 27 8 34" fill="none" stroke="#c2915c" opacity=".68" stroke-width="5" stroke-linecap="round"/></g>`).join('')}</g>
  </g>
  <g class="rp-scoop" transform="translate(1411 501) rotate(32)"><path d="M-24 6L-19 -291Q-19 -321 1 -321Q22 -321 22 -291L25 8" fill="url(#rp-spoon)" stroke="#773d20" stroke-width="4"/><ellipse rx="97" ry="114" fill="url(#rp-spoon)" stroke="#83421f" stroke-width="4"/><ellipse rx="81" ry="96" fill="#995728"/><use href="#rp-pile" transform="scale(.9 1.1)"/></g>
  <rect x="202" y="160" width="1516" height="742" rx="144" fill="url(#rp-paper)" style="mix-blend-mode:multiply" opacity=".28"/>
  <g class="rp-guide"></g>
  <g class="rp-stars" opacity="0" fill="#fffbce" stroke="#b6772c" stroke-width="2">${many(10,i=>`<path transform="translate(${850+340*Math.cos(i*.628)} ${533+246*Math.sin(i*.628)}) scale(${i%2?.61:1})" d="M0 -35Q3 -3 25 0Q3 3 0 35Q-3 3 -25 0Q-3 -3 0 -35"/>`)}</g>
  </svg><div class="rp-title">Songpyeon <span lang="ko">송편</span></div><div class="rp-caption" aria-live="polite"></div>`;
  const get=s=>el.querySelector('.rp-'+s), guide=get('guide'), scoop=get('scoop'), flap=get('flap'), dents=[...el.querySelectorAll('.rp-dent')];
  const pins=[[685,454],[850,392],[1015,454]], pressed=new Set();
  let step=0, busy=false, pointer=null, finished=false;
  const sound=(h,d=.09)=>{if(typeof beep==='function')beep(h,d)};
  const set=(node,k,v)=>node.setAttribute(k,String(v));
  const cue=(x,y,pinch=false)=>`<g transform="translate(${x} ${y})"><circle class="rp-beacon" r="48" stroke="#fff8d9" stroke-width="5" fill="#27534644"/><circle r="34" fill="#265843" stroke="#fff9dc" stroke-width="4"/><path d="${pinch?'M-21 -9L-9 0L-21 9M21 -9L9 0L21 9':'M-12 0H12M0 -12V12'}" stroke="#fff7d9" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const pathCue=d=>`<path d="${d}" stroke="#fff9df" fill="none" stroke-width="14" opacity=".84"/><path d="${d}" stroke="#315c46" fill="none" stroke-width="6" stroke-dasharray="10 16" stroke-linecap="round"/>`;
  function render(){
    get('caption').innerHTML=`<b>${many(3,i=>`<i class="${step>=i?'rp-on':''}"></i>`)}</b>${['Scoop the filling','Fold up','Pinch the edges','Beautiful!'][step]}`;
    guide.innerHTML=step===0?`${pathCue('M1350 480Q1140 362 937 481')}<path d="M945 452L914 493L966 493Z" fill="#315c46"/><circle cx="850" cy="502" r="82" stroke="#517159" stroke-width="5" stroke-dasharray="9 12" fill="none"/>${cue(1411,501)}`:step===1?`${pathCue('M850 691L850 386')}<path fill="#315c46" d="M824 401L850 356L876 401Z"/>${cue(850,723)}`:step===2?pins.map(([x,y],i)=>pressed.has(i)?'':cue(x,y,true)).join(''):'';
  }
  function tween(ms,fn,next){
    const start=performance.now();
    function tick(now){
      if(!el.isConnected||el.parentNode!==root||finished)return;
      const t=Math.min(1,Math.max(0,(now-start)/ms));fn(t*t*(3-2*t));
      if(t<1)requestAnimationFrame(tick);else next();
    }
    requestAnimationFrame(tick);
  }
  const pos=e=>{const r=el.getBoundingClientRect();return [(e.clientX-r.left)*1920/r.width,(e.clientY-r.top)*1080/r.height]};
  const dist=([x,y],[a,b])=>Math.hypot(x-a,y-b);
  const moveSpoon=([x,y])=>set(scoop,'transform',`translate(${x} ${y}) rotate(32)`);
  function fold(t){set(flap,'opacity',Math.min(1,t*6));set(flap,'transform',`scale(1 ${1-2*t})`)}
  function release(){pointer=null;el.style.cursor='';}
  function pinch(p){
    pins.forEach((q,i)=>{
      if(pressed.has(i)||dist(p,q)>99||busy)return;
      pressed.add(i);sound(520+pressed.size*95);set(dents[i],'opacity',1);
      dents[i].firstElementChild.animate([{opacity:0,transform:'translateY(-10px) scale(1.35)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:240});
      if(pressed.size===3){
        busy=true;step=3;release();sound(880,.24);
        tween(1150,t=>{
          set(get('stars'),'opacity',Math.min(1,6*t,4*(1-t)));
          set(get('moon'),'transform',`translate(0 ${43-32*Math.sin(t*Math.PI)}) scale(${1+.08*Math.sin(t*Math.PI)})`);
        },()=>{finished=true;done()});
      }
      render();
    });
  }
  function valid(p){return step===0?dist(p,[1411,501])<211||dist(p,[850,502])<139:step===1?dist(p,[850,536])<296:step===2&&pins.some((q,i)=>!pressed.has(i)&&dist(p,q)<99)}
  el.onpointerdown=e=>{
    if(busy||pointer||e.button!==0)return;
    const p=pos(e);if(!valid(p))return;
    el.setPointerCapture(e.pointerId);pointer={id:e.pointerId,p,from:[1411,501],t:0};el.style.cursor='grabbing';
    if(step===2)pinch(p);else{guide.innerHTML='';sound(320,.06)}
  };
  el.onpointermove=e=>{
    if(busy)return;
    const p=pos(e);
    if(!pointer){el.style.cursor=valid(p)?'pointer':'';return}
    if(pointer.id!==e.pointerId)return;
    if(step===2){pinch(p);return}
    if(step===0&&dist(p,pointer.p)>7){pointer.from=p;moveSpoon(p)}
    if(step===1){pointer.t=Math.min(.94,Math.max(0,(pointer.p[1]-p[1])/347));fold(pointer.t)}
  };
  el.onpointercancel=el.onlostpointercapture=e=>{
    if(pointer?.id!==e.pointerId)return;
    if(step===0)moveSpoon([1411,501]);if(step===1)fold(0);release();render();
  };
  el.onpointerup=e=>{
    if(pointer?.id!==e.pointerId||busy)return;
    const {from:[x,y],t}=pointer;release();
    if(step===2){pinch(pos(e));return}
    busy=true;
    const advance=()=>{step++;busy=false;sound(540);render()};
    if(step===0){
      tween(460,u=>moveSpoon([x+(850-x)*u,y+(502-y)*u-85*Math.sin(Math.PI*u)]),()=>{
        set(get('filled'),'opacity',1);
        tween(260,u=>{set(scoop,'opacity',1-u);moveSpoon([850+95*u,502-80*u])},advance);
      });
    }else{
      tween(430,u=>fold(t+(1-t)*u),()=>tween(230,u=>{
        set(get('round'),'opacity',1-u);set(get('moon'),'opacity',u);
      },advance));
    }
  };
  root.appendChild(el);render();
}

function tutorPlay(root,done){
  const stage=document.createElement('div');
  stage.className='tutorPlay';
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const uid='tp'+Math.random().toString(36).slice(2);
  const grad=(id,colors,attrs='x2="0" y2="1"')=>`<linearGradient id="${uid}${id}" ${attrs}>${colors.split(' ').map((c,i,a)=>`<stop offset="${i/(a.length-1)}" stop-color="#${c}"/>`).join('')}</linearGradient>`;
  const ink=id=>`url(#${uid}${id})`;
  const circle=(r,f,s='none',w=1)=>`<circle r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  function gear(x,y,n,phase,cls){
    const r=n*5,point=(i,d)=>{const a=i*2*Math.PI/n;return [(r+d)*Math.cos(a),(r+d)*Math.sin(a)].map(v=>v.toFixed(2)).join(' ')};
    const outline='M'+seq(n,i=>[[-.5,-9],[-.29,-9],[-.19,8],[.19,8],[.29,-9]].map(([t,d])=>point(i+t,d)).join(' ')+' ')+'Z';
    return `<g transform="translate(${x} ${y}) rotate(${phase})"><g class="tpCog ${cls}" stroke-linejoin="round"><path d="${outline}" fill="#d6e1d3" fill-opacity=".5"/><path d="${outline}" transform="translate(1 -2)" stroke-width="1" opacity=".6"/>${circle(r-18,'none','currentColor',2)}${seq(6,i=>`<path transform="rotate(${i*60})" d="M-6 -15 L-8 -${r-24} M6 -15 L8 -${r-24}" stroke-width="2"/>`)}${circle(15,'#f6eacd','currentColor',3)}${circle(6,'none','currentColor',2)}</g></g>`;
  }
  const timer=`<svg viewBox="0 0 800 700" aria-hidden="true"><defs>
    ${grad('metal','546c62 fff2ce c3b993 676a53 fff5d6 807961','x2="1" y2=".35"')}${grad('green','639276 1d6551 124532 072b24')}${grad('face','fffcec f8ecc9 e8d6a7')}${grad('red','ff8561 c23726 861d19')}
    </defs><g transform="translate(400 350)"><g class="tpClock" stroke-linejoin="round">
    <path d="M-162 163L-209 250 Q-220 278 -182 285 H182 Q220 278 209 250 L162 163Z" fill="${ink('green')}" stroke="#102a21" stroke-width="7"/>
    <rect x="-212" y="262" width="424" height="20" rx="10" fill="${ink('metal')}" stroke="#102a21" stroke-width="4"/>
    <rect x="-28" y="-293" width="56" height="64" rx="8" fill="${ink('metal')}" stroke="#19372c" stroke-width="5"/>
    <rect x="-64" y="-309" width="128" height="38" rx="13" fill="${ink('red')}" stroke="#51261a" stroke-width="5"/>
    ${seq(15,i=>`<path d="M${i*8-56} -301v21" stroke="#6e261c" stroke-width="3" opacity=".58"/>`)}
    ${circle(268,ink('green'),'#0c3027',8)}<path d="M-250 -46 A253 253 0 0 1 128 -218" fill="none" stroke="#eff7d7" stroke-opacity=".36" stroke-width="7" stroke-linecap="round"/>
    ${circle(240,ink('metal'),'#092f23',4)}${circle(222,ink('face'),'#655b40',5)}${circle(213,'none','#b6a578',2)}
    <path d="M0 0V-211A211 211 0 0 1 211 0Z" fill="#f2b90c" opacity=".27"/>
    ${seq(60,i=>`<path transform="rotate(${i*6})" d="M0 -206v${i%5?12:24}" stroke="${i<=15?'#b5312a':'#123e31'}" stroke-width="${i%5?3:6}"/>`)}
    ${seq(12,i=>`<text x="${Math.sin(i*Math.PI/6)*153}" y="${13-Math.cos(i*Math.PI/6)*153}" text-anchor="middle" font-family="Grad,serif" font-size="42" font-weight="bold" fill="${i===3?'#b5312a':'#124532'}">${i}</text>`)}
    <text text-anchor="middle" y="-81" fill="#47634e" font-size="18" letter-spacing="4" font-family="Gothic,serif">MIN</text>
    <rect x="-65" y="63" width="130" height="52" rx="9" fill="#12382c" stroke="#b7a777" stroke-width="4"/><text class="tpDigits" x="1" y="102" text-anchor="middle" font-size="36" font-family="monospace" fill="#ffdf7b">3:00</text>
    <g class="tpHand"><path d="M-9 39 L-6 -160 0 -189 7 -160 10 39Z" fill="#6f3422" opacity=".25" transform="translate(3 5)"/><path d="M-9 39 L-5 -157 0 -190 5 -157 9 39Z" fill="#b5312a" stroke="#84281a" stroke-width="2"/>
    ${circle(43,ink('metal'),'#775e42',3)}${circle(34,ink('red'),'#942c1d',2)}<rect x="-10" y="-29" width="20" height="58" rx="7" fill="${ink('red')}" stroke="#892919" stroke-width="3"/><path d="M-5 -20v36" stroke="#ffbc82" stroke-width="3"/></g>
    </g><g class="tpHint"><path d="M94 -277A293 293 0 0 1 292 -14" stroke="#ffcf3c" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M261 -38L293 3 323 -44" stroke="#ffcf3c" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>
    </g></svg>`;
  const paper='M400 146 Q265 94 40 129L23 592 Q261 557 400 610 Q533 563 777 592 L759 129 Q546 95 400 146Z';
  const book=`<svg viewBox="0 0 800 700" aria-hidden="true"><defs>${grad('page','ebdcb2 fff8dc f6ebc9 cfc29e fff7db f6ebca e8d5aa','x2="1" y2="0"')}${grad('pen','ffe799 f2b90c d4860e a55e1c')}</defs>
    <g transform="rotate(-5 400 360)"><path d="${paper}" transform="translate(0 19)" fill="#124532" stroke="#0a3226" stroke-width="15"/>
    ${seq(5,i=>`<path d="${paper}" transform="translate(0 ${16-i*4})" fill="${i===4?ink('page'):'#ddcda3'}" stroke="#a99060" stroke-width="1.8"/>`)}
    ${seq(13,i=>`<path d="M58 ${180+i*31} Q246 ${150+i*31} 383 ${195+i*31} M417 ${195+i*31} Q554 ${150+i*31} 739 ${180+i*31}" fill="none" stroke="#759ca1" stroke-width="1.5" opacity=".46"/>`)}
    <path d="M87 135L74 581M710 134L725 576" stroke="#cf6d58" opacity=".5" stroke-width="2"/><path d="M400 146V610" stroke="#a69369" stroke-width="3"/>
    <g font-family="Pen,cursive" fill="#293e47" font-size="43" transform="rotate(3 225 350)"><text x="105" y="235">I goed</text><text x="105" y="327">he run</text><text x="105" y="420">she ran</text><text x="105" y="512">we ...</text>
    <g fill="none" stroke="#b5312a" stroke-width="5" stroke-linecap="round"><path d="M322 205l34 35m-2 -37l-36 39 M320 294l37 34m-2 -38l-38 40 M312 401l15 19 31 -44"/><path d="M209 198c-88 -22 -120 48 -38 54s89 -42 -8 -50" stroke-width="3"/></g></g>
    <g fill="none" color="#244856" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><g opacity=".55" stroke-width="1.7" stroke-dasharray="8 6"><path d="M430 290L713 487 M430 343H705 M514 210V533 M633 265V535"/><circle cx="514" cy="343" r="96"/><circle cx="633" cy="426" r="81"/></g>
    ${gear(514,343,16,0,'tpBig')}${gear(633,426,13,22.458,'tpSmall')}
    <path class="tpSketch" d="M555 231q79 -21 120 60l-2 -27m2 27l-24 -12 M558 503q-61 16 -95 -45l2 21m-2 -21l20 9" stroke-width="4"/>
    <g class="tpFlash" stroke="#bd6918" stroke-width="6"><path d="M443 242l-16 -25m38 13l-6 -33m-30 65l-22 -12M694 353l28 -14m-36 -1l16 -24m-4 55l32 -2"/></g></g></g>
    <g class="tpPencil"><g class="tpNudge"><g transform="rotate(-51)" stroke="#673d1c" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0L64 -21V21Z" fill="#f1ce91"/><path d="M0 0L21 -7V7Z" fill="#223932" stroke="#223932"/><path d="M64 -21H309V21H64L58 10 64 0 58 -10Z" fill="${ink('pen')}"/><path d="M60 -10H301M60 10H301" stroke="#fff0a7" opacity=".7"/><rect x="310" y="-20" width="46" height="40" rx="10" fill="#d56853"/><rect x="286" y="-22" width="39" height="44" rx="3" fill="#c1bca5"/>${seq(5,i=>`<path d="M${290+7*i} -19v38" stroke="#71694f" stroke-width="2"/>`)}<text x="161" y="6" font-family="Grad,serif" font-size="17" fill="#492e1b" stroke="none" letter-spacing="3">HB · 2</text></g></g></g></svg>`;
  stage.innerHTML=`<div class="tpOr">or</div>`+[timer,book].map((svg,i)=>`<button type="button" class="tpChoice tpChoice${i}"><span class="tpArt">${svg}</span><span class="tpLabel"><b>${i?'Ask about his drawing':'Start the test'}</b><small>${i?'Finish the gears':'Three minutes'}</small></span></button>`).join('');
  root.append(stage);
  const $=s=>stage.querySelector(s),choices=[...stage.querySelectorAll('button')];
  let locked=false,active=null,turn=0,last=0,dist=0,tick=0;
  const sound=(f,d)=>{if(typeof beep==='function')beep(f,d)};
  const point=(ev,i)=>{const box=choices[i].querySelector('svg').getBoundingClientRect();return [(ev.clientX-box.left)*800/box.width,(ev.clientY-box.top)*700/box.height]};
  const angle=([x,y])=>Math.atan2(y-350,x-400)*180/Math.PI;
  function pick(i){
    if(locked)return; locked=true;active=null;
    stage.classList.add('tpPicked');choices[i].classList.add('tpWin');
    stage.style.setProperty('--turn','90deg');
    const later=(ms,fn)=>setTimeout(()=>{if(stage.parentNode===root)fn()},ms);
    (i?[392,494,587,784]:[290,340,390,720]).forEach((f,j)=>later(j*(i?200:135),()=>sound(f,j===3?.14:.055)));
    if(!i)later(675,()=>{$('.tpDigits').textContent='2:59'});
    later(i?1550:1160,()=>{stage.remove();done(i)});
  }
  choices.forEach((btn,i)=>{
    btn.onclick=()=>pick(i);
    btn.onpointerdown=e=>{
      if(locked||active!==null||e.button!==0||!e.isPrimary)return;
      active=e.pointerId;btn.setPointerCapture(active);btn.classList.add('tpHeld');
      const p=point(e,i); last=i?p:angle(p);turn=dist=tick=0;
    };
    btn.onpointermove=e=>{
      if(locked||active!==e.pointerId||!btn.classList.contains('tpHeld'))return;
      const p=point(e,i);
      if(i){
        dist+=Math.hypot(p[0]-last[0],p[1]-last[1]);last=p;
        $('.tpPencil').style.transform=`translate(${Math.max(427,Math.min(694,p[0]))}px,${Math.max(207,Math.min(512,p[1]))}px)`;
        btn.style.setProperty('--draw',Math.min(1,.35+dist/240));
      }else{
        const a=angle(p); turn=Math.max(0,Math.min(90,turn+((a-last+540)%360-180)));last=a;
        stage.style.setProperty('--turn',turn+'deg');
      }
      const step=Math.floor(i?dist/35:turn/15);if(step>tick){tick=step;sound(i?410+step*25:255+step*18,.027)}
      if(i?dist>=165:turn>=89)pick(i);
    };
    btn.onpointerup=e=>{if(active===e.pointerId)pick(i)};
    btn.onpointercancel=btn.onlostpointercapture=e=>{if(active!==e.pointerId)return;active=null;btn.classList.remove('tpHeld');stage.style.removeProperty('--turn');btn.style.removeProperty('--draw');$('.tpPencil').style.removeProperty('transform')};
  });
}

function sketchPlay(root,done,kind){
  const hatch=(n,x,y,dx,dy,w,h)=>Array.from({length:n},(_,i)=>`M${x+i*dx} ${y+i*dy}l${w} ${h}`).join(' ');
  const crate=(x,y)=>{
    const p=(a,b)=>`${x+a} ${y+b}`;
    return [`M${p(0,32)}l82 -32 139 30 -81 37Z M${p(16,32)}l67 -25 120 24 -64 29Z`,
    `M${p(0,32)}l4 106 134 38 3 -109 M${p(138,176)}l77 -43 6 -103 M${p(16,37)}l3 105 M${p(124,64)}l-2 107 M${p(154,61)}l-3 106 M${p(208,37)}l-5 102`,
    [38,72].map(a=>`M${p(2,32+a)}l137 35 80 -40 M${p(18,40+a)}l104 27`).join(' '),
    `M${p(47,60)}q-5 1 -2 10l47 12q9 -5 2 -10Z M${p(26,88)}l43 11m8 3 27 6 M${p(60,135)}q16 1 48 12 M${p(34,121)}l11 3 M${p(83,8)}v37`,
    hatch(11,x+37,y+25,12,2,9,13)+hatch(10,x+158,y+65,5,-2,-4,91)+hatch(13,x-9,y+140,11,3,-23,5)];
  };
  const table=[
    ['M259 181L478 110 783 171 578 258 259 181 M259 182l2 15 318 78 203 -88 1 -16 M578 258l1 17',
     'M281 202l5 150 22 6 12 -5 -1 -142 M308 358l-3 -150 M538 265l2 143 26 7 14 -8 -1 -132 M566 415l-2 -143 M745 204l-6 110 14 3 13 -7 6 -118 M753 317l5 -118 M463 248v44l19 4 10 -6 1 -34',
     'M319 214l2 17 217 54 M580 297l163 -72 M328 187l200 -65 M414 207l197 -67 M495 230l200 -73 M352 176l54 -18 M512 168l70 -21 M549 224q27 -12 49 -19 M671 180l-35 14',
     hatch(12,345,224,15,4,-16,11)+hatch(10,611,264,14,-6,-20,18)+hatch(17,320,333,20,0,-57,14)],
    crate(192,313),
    [...crate(626,335),'M464 166q0 -24 74 -18 47 4 19 18 -46 15 -93 0 M464 166q10 32 33 36h34q21 -4 34 -39 M485 199q-6 11 41 9l11 -8 M485 164q16 -17 63 -5 M535 158l54 -65 M542 159l61 -58','M506 135c-22 -18 10 -23 -3 -44 M521 128q-8 -11 4 -23 M180 440l-56 14 M450 475l112 28 M800 470l92 21 M529 412l-78 17']
  ];
  const room=[
    ['M410 289L409 78 830 74 833 292 M424 290V94L816 90 818 290 M608 93v197m14 -197 2 196 M426 114l181 -2 M623 111l191 -2',
    'M428 237l47 -25 8 4 51 -28 46 22 26 -14 M628 204l52 -28 31 21 18 -10 82 35 M430 260l40 -3v-22l32 -4v25l48 -4v-24l45 -5v60 M635 286v-52l56 -1v52 M692 254l45 -2v-19l37 -1v51 M774 261l40 -3',
    'M429 169q73 -46 174 -12 M627 162q118 26 183 -8 M696 171l7 -8q7 -20 17 -6l7 3 -7 1q3 16 -24 10 M653 169l-1 -32 9 -3 1 36 M645 148l26 -3 M467 120l-36 39 M486 119l-53 59 M786 124l-47 50',hatch(10,642,242,5,0,0,13)+hatch(9,555,235,5,0,0,11)],
    ['M404 294L820 292 879 359 479 369 M479 386l401 -11 -1 -16 M513 387v110l23 -1 1 -108 M803 378l8 112h23l-6 -113 M834 451l24 -1 -9 -75 M539 406l266 -7 M540 460l265 -7',
    'M523 316q41 -14 87 -4 25 -8 65 -6l42 37q-58 -2 -82 9 -50 -5 -102 2 M609 312l26 40 M543 322l53 -4 M554 328l44 -3 M583 333l19 -1 M646 315l29 -1 M651 321l27 -2',
    'M731 264q20 -6 45 0l-5 55q-19 7 -35 1Z M731 264q25 9 45 0 M750 266l-18 -59 6 -3 17 62 M761 266l12 -65 5 1 -11 63 M746 266l-24 -39 M738 285l36 -2 M749 294q5 -9 11 -2t-9 14q-16 -15 -2 -12',hatch(13,544,390,20,0,-12,11)+hatch(8,723,321,6,0,22,4)],
    ['M234 236C168 140 332 98 379 184Q399 211 391 242L402 261 388 265Q386 307 349 295L337 321 M380 189q-10 46 -48 66l7 -21 -23 21q-13 -24 -25 -8t15 33l-16 24 M305 278q-58 7 -71 -42',
    'M235 188q-40 -60 -79 9c-26 50 17 72 -20 102q90 -10 73 -80 0 -14 19 -11 M220 181l-8 29 14 5 10 -28Z M361 234q12 -7 22 -1 M365 243q8 6 17 -1 M375 245v4 M372 277l12 -1 M295 256l9 7',
    'M288 293l-23 21 78 65 12 -41 -12 -28 M265 314q-53 16 -63 73 M223 436l-11 71 M346 466l11 47 M282 359q31 -19 63 14l38 42 65 -71 27 20q-55 107 -102 104 -55 -9 -98 -53 M287 396l23 20',
    'M451 344q2 -16 24 -22l34 1 13 13 -7 4 -10 -5 -18 13 -13 13 M492 340l47 -53 4 4 -44 54 M481 353l24 -9 M153 510l6 -115q1 -14 18 -12l81 7q12 2 12 16l-3 109 M159 423l109 7 M181 431l-2 80 M248 434v81',
    hatch(10,161,210,5,-2,4,55)+hatch(13,236,194,6,-3,12,66)+hatch(8,286,323,7,6,0,10)+hatch(9,324,422,6,5,-6,10)]
  ];
  const sister=[
    ['M351 294C323 164 372 75 503 73 638 62 679 185 660 291Q651 332 677 358 643 387 580 381 M351 289q4 53 -22 68 31 23 108 22',
    'M534 111Q508 198 387 250L410 223Q379 298 411 371 M535 111Q543 186 612 226L595 199Q606 261 593 295M601 263q29 -40 29 1t-38 39',
    'M391 242q13 85 44 109 39 37 63 37 29 -4 68 -42 24 -19 32 -72 M614 264q13 -18 7 4l-14 18 M444 359q4 35 -17 53 M561 352q-10 35 13 56',
    ...Array.from({length:8},(_,i)=>`M${509-i*9} ${88+i*3}Q${320+i*7} 133 ${359+i*4} ${337+i*4}l-14 15`),
    ...Array.from({length:7},(_,i)=>`M${544+i*5} ${93+i*2}Q${686-i*8} 161 ${647-i*4} 313l${13-i} 37`)],
    ['M415 235q23 -15 55 0 M514 233q25 -17 52 -7 M421 257q20 -17 42 -2 M419 255l-6 -4 M517 253q22 -19 46 -3l7 -6 M423 261q14 10 35 1 M522 260q17 9 36 -2',
    'M436 251q-2 19 12 12l3 -12 -5 -2 -1 9 -4 1 -2 -9 M533 247q-4 17 10 14l4 -14 -5 -1 -2 10 -4 -1 -1 -8 M486 258q2 21 -8 35l10 5 M499 297l5 -2',
    'M463 322q15 4 25 0 13 3 32 -5 -26 22 -57 5 M481 337l16 -1 M606 303a5 5 0 1 0 .1 0 M451 270l4 1 M534 267l12 -1',hatch(5,428,285,6,1,-5,8)+hatch(6,528,283,6,-1,-6,8)],
    ['M434 391l-52 32 13 74 52 -48 44 66 57 -69 53 46 8 -77 -47 -28 M433 395l14 54 M563 393l-15 53 M450 428l31 10 M535 423l-21 14',
    'M382 423q-89 26 -102 47l-18 46 M609 415q105 28 118 53l16 47 M318 472l16 37 M681 464l-13 48 M399 505l50 -41 M545 461l45 41',
    'M529 105q-57 103 -132 123 M498 128q-35 53 -99 84 M550 116q10 49 57 84 M612 319l-12 55 M380 315l13 54 M457 375q35 37 89 -1',hatch(12,452,383,8,1,-5,11)+hatch(9,300,468,9,-3,-8,26)+hatch(8,615,436,11,4,12,29)]
  ];
  const art={table,room,sister}[kind]||table;
  const label={table:'작은 식탁',room:'창가의 소라',sister:'우리 언니, 수희'}[kind];
  const el=document.createElement('div');el.className='sketchPlay';
  el.innerHTML=`<div class="skBook"><svg viewBox="0 0 1000 640" aria-label="${label}">
  <defs>
    <filter id="skGrain"><feTurbulence baseFrequency=".69" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
    <filter id="skGraphite" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence baseFrequency=".38" numOctaves="2" result="grain"/><feDisplacementMap in="SourceGraphic" in2="grain" scale="1.7" xChannelSelector="R" yChannelSelector="G"/></filter>
    <linearGradient id="skPage"><stop stop-color="#d3c3a2"/><stop offset=".06" stop-color="#eee4c9"/><stop offset=".35" stop-color="#f8f2df"/><stop offset="1" stop-color="#efe4c7"/></linearGradient>
    <linearGradient id="skWire" x2="0" y2="1"><stop stop-color="#584b37"/><stop offset=".36" stop-color="#ebd9b3"/><stop offset="1" stop-color="#403830"/></linearGradient>
    <pattern id="skBind" width="70" height="40" patternUnits="userSpaceOnUse" x="-25"><circle cx="49" cy="20" r="6" fill="#423e30" stroke="#b9aa8c"/><path d="M5 26Q2 5 49 19" fill="none" stroke="#786547" stroke-width="5"/><path d="M5 25Q2 4 49 18" fill="none" stroke="url(#skWire)" stroke-width="4"/></pattern>
  </defs>
  <rect x="-1" y="-1" width="1002" height="642" fill="url(#skPage)" rx="5"/><rect width="1000" height="640" filter="url(#skGrain)" opacity=".21"/>
  <path d="M45 1v638" stroke="#9c8661" opacity=".28" stroke-dasharray="4 3"/><rect x="-25" width="68" height="640" fill="url(#skBind)"/>
  <path d="M88 547Q500 544 934 547" fill="none" stroke="#8b7858" opacity=".4"/>
  <text x="91" y="593" class="skNote">${label}</text><text x="928" y="592" text-anchor="end" class="skNote">1999.</text>
  <g class="skLines">${art.map(group=>`<g opacity=".115">${group.map(d=>`<path d="${d}"/>`).join('')}</g>`).join('')}</g>
  <g class="skLines skInk">${art.map(group=>`<g>${group.map((d,i)=>`<path d="${d}" stroke-width="${i<2?2.15:i===2?1.75:1.28}"/>`).join('')}</g>`).join('')}</g>
  <text x="508" y="591" text-anchor="middle" class="skSmall">Trace or tap</text>
  <g class="skDots">${[0,1,2].map(i=>`<circle cx="${487+i*21}" cy="612" r="4" fill="none" stroke="#99732f"/>`).join('')}</g>
  <g class="skCue"><circle class="skRing" r="14" fill="#ffcf58" fill-opacity=".27" stroke="#bf891c" stroke-width="2"/><circle r="5" fill="#d29b26" stroke="#fff6c9" stroke-width="2"/></g>
  <g class="skLead"><g transform="rotate(-52)"><path d="M0 0L28 -7H183Q189 -7 189 0T183 7H28Z" fill="#dfbc85"/><path d="M0 0L10 -2.6V2.6Z" fill="#36312b"/><path d="M27 -7H176V7H27L30 2 26 -2Z" fill="#21433c"/><path d="M28 -5H173V-2H27Z" fill="#59735d"/><path d="M30 3H174V7H27Z" fill="#112c26"/><path d="M174 -7H185Q190 -6 190 0T185 7H174Z" fill="#a65f45"/><path d="M162 -7H176V7H162Z" fill="#bc904a"/><path d="M162 -4H176M165 -7V7M172 -7V7" stroke="#f7d88e"/><text x="98" y="2.4" fill="#ebca80" font-size="6.5" letter-spacing="1.4">SEOUL · 2B</text></g></g></svg></div>`;
  root.appendChild(el);
  const q=s=>el.querySelector(s),lead=q('.skLead'),cue=q('.skCue'),dots=q('.skDots').children;
  const groups=[...q('.skInk').children].map(g=>{
    let total=0;
    const lines=[...g.children].map(p=>{const len=p.getTotalLength(),start=total;total+=len;p.style.strokeDasharray=`${len} ${len+1}`;p.style.strokeDashoffset=len;return{p,len,start}});
    return{lines,total};
  });
  let pos=0,target=0,drag=null,frame=0,last=0,finished=false;
  function paint(){
    const i=Math.min(2,Math.floor(pos)),group=groups[i],at=(pos-i)*group.total;
    for(let j=0;j<i;j++) for(const {p} of groups[j].lines)p.style.strokeDashoffset=0;
    let point;
    for(const {p,start,len} of group.lines){const u=Math.max(0,Math.min(len,at-start));p.style.strokeDashoffset=len-u;if(at>=start)point=p.getPointAtLength(u)}
    const move=`translate(${point.x} ${point.y})`;lead.setAttribute('transform',move);cue.setAttribute('transform',move);
    for(let j=0;j<3;j++) dots[j].setAttribute('fill',j<Math.floor(pos)?'#9c7124':'none');
  }
  function tick(t){
    frame=0;if(!el.isConnected||finished)return;
    const dt=Math.min(48,t-last);last=t;
    pos=Math.min(target,pos+dt/(drag?450:1020));paint();
    if(pos>=3){finished=true;lead.style.opacity=0;cue.style.opacity=0;q('.skSmall').textContent='';setTimeout(()=>{if(el.isConnected){el.remove();done()}},850);return}
    if(pos<target)frame=requestAnimationFrame(tick);else cue.style.opacity=1;
  }
  function advance(value){target=Math.min(3,value);cue.style.opacity=0;if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}}
  function xy(e){const b=el.getBoundingClientRect();return [(e.clientX-b.left)*1920/b.width,(e.clientY-b.top)*1080/b.height]}
  el.onpointerdown=e=>{if(finished||drag||e.button!==0)return;e.preventDefault();el.setPointerCapture(e.pointerId);drag={id:e.pointerId,pt:xy(e),dist:0,base:target}};
  el.onpointermove=e=>{if(drag?.id!==e.pointerId)return;const a=xy(e);drag.dist+=Math.hypot(a[0]-drag.pt[0],a[1]-drag.pt[1]);drag.pt=a;if(drag.dist>8)advance(drag.base+drag.dist/510)};
  el.onpointerup=e=>{if(drag?.id!==e.pointerId)return;const tap=drag.dist<15,base=drag.base;drag=null;if(tap)advance(Math.floor(base)+1);else if(target%1>.68)advance(Math.ceil(target))};
  el.onlostpointercapture=el.onpointercancel=e=>{if(drag?.id===e.pointerId)drag=null};paint();
}
// A choice in the world: pick a song for Mi-gyeong or open the library book.
function chooseNight(j){
 const os=options(state,j);
 view('choice',bg('NOV')+`<div class="handWash"></div>${hud(sceneDate())}<div class="nightPaths">${os.map((o,i)=>`<button data-a="pick:${i}" class="answer pathCard ${i?'studyPath':'songPath'}" ${o.disabled?'disabled':''}>
 <div class="pathView"><img src="assets/bg/${i?'library':'karaoke'}.jpg" alt="">${i?`<div class="workPage"><div></div>${leadPencil}</div>`:`${portrait('migyeong','smile')}${[0,1,2].map(n=>`<i style="--i:${n}">♪</i>`).join('')}`}</div>
 <div class="pathText"><span class="bubble">${i+1}</span><div>${o.text}<small>${o.disabled?'Not enough ₩':''}</small></div></div></button>`).join('')}</div><div class="pathFoot">${btn('previous','← Back','tab')}${btn('history','History','tab')}</div>`)
}
function recoverPulse(k){const source=V.querySelector('[data-a="'+k+'"]'),target=V.querySelector('.hearts');if(!source||!target)return;
 const draw=document.createElement('div');draw.className='recoverFx';draw.innerHTML=(k==='milk'?milkArt:handArt)+'<b>+½ ♥</b>';V.append(draw);
 const stage=V.getBoundingClientRect(),scale=stage.width/1920;
 const xy=(el,up)=>{let b=el.getBoundingClientRect();return `translate(${(b.x+b.width/2-stage.x)/scale-100}px,${(b.y-stage.y)/scale-up}px)`};
 const a=xy(source,200);draw.animate([{transform:a+' scale(.25)',opacity:.4},{transform:a+' rotate(-10deg)',opacity:1,offset:.23},{transform:a+' rotate(10deg)',opacity:1,offset:.54},{transform:xy(target,90)+' scale(.24)',opacity:0}],{duration:1220,easing:'ease-in-out'}).onfinish=()=>draw.remove()}

// Both cuts use the same floor marks. Glass contacts the floor at 1200 ms.
function lampMotion(kind) {
  const sweep = kind === 'sweep';
  if (!sweep && kind !== 'lamp') return '';
  const id = `lm99${kind}`;
  const paint = name => `url(#${id}-${name})`;
  const repeat = (n, draw) => Array.from({length: n}, (_, i) => draw(i)).join('');
  const gradient = (name, colors, vector = 'x2="0" y2="1"') =>
    `<linearGradient id="${id}-${name}" ${vector}>${colors.map((color,i) =>
      `<stop offset="${i/(colors.length-1)}" stop-color="${color}"/>`).join('')}</linearGradient>`;
  const halo = (name, color, alpha) => `<radialGradient id="${id}-${name}">
    <stop stop-color="${color}" stop-opacity="${alpha}"/><stop offset=".48" stop-color="${color}" stop-opacity="${alpha*.59}"/>
    <stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  const defs = `<defs>
    ${halo('shade','#150f24',.83)}${halo('haze','#ffb45f',.56)}${halo('pool','#ffcc79',.73)}
    ${gradient('wood',['#674147','#482e3a','#302638'])}
    ${gradient('gold',['#67413c','#be7951','#ffe1a0','#ab6b4b','#573342'],'x2="1" y2=".08"')}
    ${gradient('bowl',['#ffe3a0','#fff8c5','#fff7c7','#ffc77a','#e8835d'])}
    ${gradient('shoe',['#e4a698','#b76f76','#834d60'])}
    ${gradient('tin',['#769c98','#485e70','#363c57'])}
    ${gradient('straw',['#916044','#d7a264','#ffd491','#c38a55'])}
    <g id="${id}-flower" stroke-width="1.8" stroke="#af5b50">
      ${repeat(5, i=>`<path transform="rotate(${72*i})" fill="${i%2?'#f6a180':'#ed856d'}" d="M0 1C-21-7-15-27-4-24Q0-20 4-25C19-24 16-6 0 1Z"/><path d="M0-3L-3-13" transform="rotate(${72*i})" stroke="#ffd692"/>`)}
      <circle r="5" fill="#ffe6a0"/>
    </g>
  </defs>`;
  const flower = (x,y,s,angle=0) => `<use href="#${id}-flower" transform="translate(${x} ${y}) rotate(${angle}) scale(${s})"/>`;
  const shadow = (x,y,rx,ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${paint('shade')}" stroke="none"/>`;
  const table = `<g stroke="#291d2e" stroke-width="5">
    ${shadow(245,837,540,102)}
    <path fill="${paint('wood')}" d="M-16 437L580 464L555 768L537 777L529 845L474 849L465 779L-16 769Z"/>
    <path fill="#80504a" d="M-16 496L526 513L514 743L-16 732Z"/>
    <path d="M-10 521L499 536L491 712L-10 704" fill="${paint('wood')}"/>
    <path d="M-10 534L488 548L482 700L-10 693M547 531L541 682M484 790L490 834" fill="none" stroke="#9f6651" stroke-width="3"/>
    <path d="M110 599Q172 580 232 603L229 623Q180 638 110 619Z" fill="${paint('gold')}"/>
    <path d="M134 613C126 669 210 673 209 614" fill="none" stroke-width="16"/><path d="M134 611C126 667 210 671 209 612" stroke="#bb8257" fill="none" stroke-width="8"/>
    <path d="M-10 373L505 387L601 465L598 491L572 503L-10 488Z" fill="#724441"/>
    <path d="M-10 373L505 387L601 465L571 480L-10 464Z" fill="#a96d50"/>
    <path d="M-10 466L570 482L596 470M319 435L511 442M278 452L442 459M-10 734L514 744" stroke="#dea674" stroke-width="3" fill="none"/>
    <g transform="translate(22 342) rotate(3)" stroke-width="4">
      <path d="M-40 26L184 19L266 73L266 97L-42 101Z" fill="#436065"/>
      <path d="M-44 74L257 77L256 92L-40 94Z" fill="#cdb093"/>
      <path d="M-40-5L135-8L222 41L221 68L-45 71Z" fill="#904e52"/>
      <path d="M-40 45L215 46L214 61L-40 64" fill="#f1cf9e"/>
      <path d="M-6 52L199 52M-10 82L235 84" stroke="#9f755b" stroke-width="2"/>
      <path d="M8 26L138 13L155 17L139 22L8 35Z" fill="#43425a"/><path d="M16 28L49 25" stroke="#c6b590"/>
    </g>
    <path class="${sweep?'lm99-dark':'lm99-dim'}" fill="#201d3c" opacity=".35" stroke="none" d="M-5 306L159 317L276 367L505 387L601 465L598 491L580 503L555 768L537 777L529 845L474 849L465 779L-5 769Z"/>
  </g>`;
  const slipper = `<g transform="translate(1490 953) rotate(-13)" stroke="#382537" stroke-width="5">
    ${shadow(217,21,287,78)}
    <path fill="#714657" d="M1-14Q-11 21 39 44C117 80 233 47 331 51C456 52 485-49 372-75L92-84Q27-73 1-14Z"/>
    <path fill="#d89a8c" d="M1-22C4 51 124 52 235 35C347 17 407 46 438-14Q451-71 365-83L113-96Z"/>
    <path fill="#ab636b" d="M101 19Q242-2 349 6C446 14 449-60 359-68L99-78Z"/>
    <path d="M195 21C263-5 405 37 421-28M30 29Q71 65 201 42" fill="none" stroke="#efb497" stroke-width="3" stroke-dasharray="9 7"/>
    <path fill="${paint('shoe')}" d="M0-16Q-4-104 116-126Q189-135 228-80Q177-69 175 29Q83 55 12 17Z"/>
    <path d="M21-66L103 31M64-102L158 26M120-123L186-48M32 18L145-122M94 32L191-102M12-26L74-107" stroke="#eab3a0" stroke-width="3" opacity=".58" fill="none"/>
    <path d="M222-82Q171-71 170 27" stroke="#f2be9e" fill="none" stroke-width="12"/>
    ${flower(107,-50,1.09,13)}
  </g>`;
  // Local origin is the outside edge of the brass foot, not the centre of the globe.
  const lamp = `<g transform="translate(595 478)">
    <g class="lm99-fall"><g transform="translate(-82 0)" stroke="#482837" stroke-width="4.5">
      <path fill="${paint('gold')}" d="M-80-4Q-83-25-60-33C-22-49-19-58-15-99L-16-156L-44-174L43-174L16-155L13-104Q12-55 61-32Q85-24 82-3Q1 7-80-4Z"/>
      <path d="M-77-18Q-13-10 77-18M-27-52Q0-46 28-52M-17-104L16-104M-25-145L23-145" fill="none"/>
      <path d="M-53-29Q-37-26-13-27M-7-135L-7-114" fill="none" stroke="#ffdaa2"/>
      <ellipse cy="-81" rx="23" ry="18" fill="${paint('gold')}"/>
      <path d="M-57-192Q-62-145 0-151Q59-148 57-192Z" fill="${paint('gold')}"/>
      <g class="lm99-glass">
        <ellipse cy="-250" rx="376" ry="359" fill="${paint('haze')}" stroke="none"/>
        <path d="M-53-174C-143-184-169-231-158-290C-146-365-83-389 2-389C103-391 159-349 162-278Q167-187 52-173Z" fill="${paint('bowl')}" stroke="#964d3b"/>
        <g fill="none" stroke-width="3">
          <path stroke="#f6bb76" d="M-52-383C-156-368-193-200-46-177M52-383C156-368 193-200 46-177M-8-386C-61-342-55-221-18-176M8-386C61-342 55-221 18-176"/>
          <path stroke="#fffbe1" stroke-width="12" d="M-129-304Q-112-352-52-362M-135-280L-134-271"/>
          <path d="M-144-233C-57-196 44-275 83-322M-35-230Q11-257-19-298M32-261Q85-260 122-286" stroke="#966542" stroke-width="4"/>
        </g>
        <path d="M-81-222Q-77-250-111-261Q-111-228-81-222M43-270Q51-323 22-323Q17-288 43-270M78-267Q104-239 122-259Q105-278 78-267M-44-226Q-33-199-2-210Q-16-229-44-226" fill="#93a975" stroke="#816742" stroke-width="2"/>
        ${flower(69,-316,.75,25)}${flower(2,-260,1.23,12)}${flower(-25,-301,.63)}${flower(101,-279,.5)}${flower(-65,-225,.68,15)}
        <path d="M-51-172Q0-166 52-173" fill="none" stroke="#ffda88"/>
      </g>
    </g></g>
  </g>`;
  const pan = `<g class="lm99-pan" stroke="#29243b" stroke-width="5">
    ${shadow(531,934,366,74)}
    <path d="M489 837L128 892Q82 902 97 933Q106 959 145 948L505 893Z" fill="${paint('tin')}"/>
    <path d="M140 906L408 864" stroke="#91b6ad" stroke-width="6"/>
    <ellipse cx="127" cy="923" rx="14" ry="10" fill="#272032"/>
    <path d="M456 796L769 754L716 965L450 944L414 918Z" fill="${paint('tin')}"/>
    <path d="M416 919L411 798L484 725L770 754L483 788L468 920Z" fill="#527781"/>
    <path d="M411 798L484 725L770 754M482 795L468 919M766 761L714 961" fill="none" stroke="#a7c9b5" stroke-width="7"/>
    <path d="M468 916L482 799L744 766L706 940Z" fill="#2e344d" opacity=".65" stroke="none"/>
    <path d="M725 812L702 900M685 918L693 878M536 857L585 848" fill="none" stroke="#789497" stroke-width="3"/>
  </g>`;
  const lip = `<g class="lm99-pan"><path d="M414 915L433 855Q438 835 470 849L717 965L456 950Q417 945 414 915Z" stroke="#272139" stroke-width="5" fill="${paint('tin')}"/><path d="M438 849Q448 842 471 852L708 962" stroke-width="5" stroke="#abc3ae" fill="none"/></g>`;
  const broom = `<g class="lm99-broom" stroke="#382636" stroke-width="5">
    ${shadow(90,27,184,91)}
    <path d="M213-244L611-1189L644-1173L249-230Z" fill="#ab6948"/>
    <path d="M225-253L623-1182" stroke="#f0b276" stroke-width="7"/>
    <path d="M-25-80Q60-221 203-289L263-258Q250-75 134 99L102 87L90 95L33 53L24 57L-18 2L-12-8Z" fill="${paint('straw')}"/>
    ${repeat(37, i=>{
      const t=i/36, endX=-23+157*t+(i%5)*2, endY=-75+171*Math.sin(t*1.55)+i%7*3;
      return `<path d="M${200+t*63} ${-283+t*29}Q${74+170*t} ${-214+155*t} ${endX.toFixed(1)} ${endY.toFixed(1)}" fill="none" stroke="${['#8f5343','#ffdda2','#a66d41','#e9b66c'][i%4]}" stroke-width="${2+i%3}"/>`;
    })}
    <path d="M150-253L210-299Q243-309 272-265L258-184Q202-190 150-253Z" fill="#994a47"/>
    <path d="M162-259Q205-211 259-195M176-271Q220-222 261-214M196-286Q234-245 265-238" fill="none" stroke="#e79867"/>
    <path d="M82-204Q119-118 238-100M75-196Q113-112 235-92" fill="none" stroke-width="7" stroke="#6d4039"/>
    <path d="M81-201Q115-114 237-96" fill="none" stroke="#f4bc7c" stroke-width="4"/>
  </g>`;
  // x, y, scale, rotation, colour. The last splinter skates up to the toe.
  const marks = [
    [932,778,.61,8,0],[1088,776,.54,122,3],[1218,796,.46,28,1],[1016,791,.31,60,2],
    [897,852,.74,31,4],[988,849,1.17,-17,0],[1192,869,.67,10,1],[1323,843,.41,-9,3],
    [1079,867,.63,191,4],[1140,820,.84,8,0],[1390,899,.28,12,2],[1274,904,.45,67,0],
    [843,913,.44,112,1],[937,921,.51,162,2],[1034,951,.77,161,3],[1157,949,.36,29,0],
    [1223,921,.24,201,4],[1098,913,.28,16,2],[790,889,.24,171,0],[1447,941,.35,-18,1]
  ];
  const bits = marks.map(([x,y,scale,angle,color],i)=>{
    const last = i===marks.length-1;
    const late = [3,15,17].includes(i);
    const landX=534+(i*73)%161, landY=813+(i*31)%85;
    const start=late ? 1570+Math.max(0,1180-x) : 380+Math.max(0,1440-x)*.99;
    const duration=(late ? 2160 : 1270)-start;
    const fromX=1010+(i%5-2)*36, fromY=679+(i*53)%138;
    const vars = sweep ? `--lm99-x:${landX-x}px;--lm99-y:${landY-y}px;--lm99-d:${duration}ms;--lm99-t:${start}ms;--lm99-r:${(i%3-1)*64+27}deg` :
      `--lm99-x:${fromX-x}px;--lm99-y:${fromY-y}px;--lm99-h:${-133-i*37%135}px;--lm99-d:${last?1000:534+(i*71)%330}ms;--lm99-r:${i%2?242:-185}deg`;
    const shapes=['M-47 9Q-8-8 11-44L43 20Q-8 31-47 9Z','M-47 9L13-21L49 12L-14 29Z','M-47 9L-21-37Q6-13 52 8L-22 19Z'];
    return `<g transform="translate(${x} ${y})" style="${vars}">
      <g class="lm99-${sweep?'collect':last?'skate':'scatter'}">
        <g transform="scale(${scale})">
          ${shadow(1,18,64,18)}
          <g transform="rotate(${angle})" stroke="#453446" stroke-width="3.5">
            <path d="${shapes[i%3]}" fill="${['#ffdc9b','#92d4ce','#f69d95','#baa9db','#f5c3a8'][color]}"/>
            <path d="M-43 9L-12 5L${i%3===2?'-21-31':'11-16'}L2 9L29 13L-14 15Z" stroke="none" fill="#ffffdb" opacity=".63"/>
            <path d="M-38 10L-15 14L26 12" fill="none" stroke="#fff6ce"/>
            ${i===5||i===9?flower(5,2,.45):''}
          </g>
          ${last && !sweep?'<path class="lm99-glint" fill="#fffad4" d="M18-85L27-18L87-9L28-1L18 56L9-1L-42-9L8-18Z"/>':''}
        </g>
      </g>
    </g>`;
  }).join('');
  const impact = `<g transform="translate(1010 831)">
    <g class="lm99-impact" stroke="#ffedaf" fill="none" stroke-width="4">
      <ellipse rx="142" ry="24"/><ellipse rx="200" ry="43" stroke-dasharray="134 80 76 37"/>
      ${repeat(10,i=>`<path transform="rotate(${i*18-82})" d="M0 ${-76-i%4*23}L${i%3*4-6} ${-152-i*37%109}"/>`)}
    </g>
  </g>`;
  const illumination = `<g class="lm99-light" stroke="none">
    <ellipse class="lm99-pool" cx="537" cy="761" rx="735" ry="230" fill="${paint('pool')}"/>
    <ellipse cx="472" cy="257" rx="974" ry="917" fill="${paint('haze')}"/>
  </g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="lm99-scene" viewBox="0 0 1920 1080" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
    ${defs}${table}${slipper}${sweep?pan:illumination}
    ${sweep?'':`<g class="lm99-foot-shadow">${shadow(863,847,218,50)}</g>${lamp}${impact}`}
    ${bits}${sweep?lip+broom:''}
  </svg>`;
}

/* Original SVG cut-paper vignette. Pair with letterMotion.css. */
function letterMotion(kind = 'fallLetter') {
  const fold = kind === 'foldLetter', give = kind === 'giveLetter';
  const scene = fold ? 'fold' : give ? 'give' : 'fall';
  const id = 'elm-' + scene + '-';
  const u = key => `url(#${id}${key})`;
  const many = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('');
  const path = (d, fill='none', stroke='none', w=1, a=1) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" opacity="${a}"/>`;
  const oval = (x,y,rx,ry,c,a=1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${a}"/>`;
  const g = (tr, body) => `<g transform="${tr}">${body}</g>`;
  const move = (name,body) => `<g class="elm-${name}">${body}</g>`;
  const gradient = (name,colors,x='38%',y='100%') => `<linearGradient id="${id}${name}" x2="${x}" y2="${y}">${colors.split(' ').map((c,i,cs)=>`<stop offset="${i/(cs.length-1)}" stop-color="#${c}"/>`).join('')}</linearGradient>`;
  const brown = '#583a32', lead = '#59473f', knit = '#25403e';
  const defs = `<defs>
    ${gradient('wool','e0a760 b87545 835039 4f3330')}
    ${gradient('sleeve','efb86b b66d3f 733e31')}
    ${gradient('blue','a1b4b1 597887 354259')}
    ${gradient('cuff','578180 325659 1c393e')}
    ${gradient('skin','ffe0b6 f1b083 c9785d')}
    ${gradient('page','fff3cf fbe8bf e7c999')}
    ${gradient('note','fff0bc f5d18d e0ac69')}
    ${gradient('flap','efc17e ffe7a9 f4d28f')}
    ${gradient('shadow','956138 6e3c22')}
    <radialGradient id="${id}glow"><stop stop-color="#f8ac4e" stop-opacity=".19"/><stop offset="1" stop-color="#ef9958" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}shade"><stop stop-color="#381a20" stop-opacity=".75"/><stop offset="1" stop-color="#381a20" stop-opacity="0"/></radialGradient>
    <pattern id="${id}grain" width="109" height="101" patternUnits="userSpaceOnUse">${many(47,i=>path(`M${i*67%109} ${i*i*23%101}l${2+i%6} ${i%4-1}`, 'none',i%3?'#8c5b36':'#fff7db',i%2?1:1.6,.15))}</pattern>
    <pattern id="${id}weave" width="22" height="30" patternTransform="rotate(12)" patternUnits="userSpaceOnUse">${path('M0 0l11 14L22 0M0 15l11 14 11-14','none','#ffd596',2,.1)}${path('M0 4l11 14L22 4','none','#452b29',2,.1)}</pattern>
    <pattern id="${id}hatch" width="7" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(19)">${path('M1 0L1.5 13M4 0L5 13','none',lead,1.2,.46)}</pattern>
  </defs>`;
  const knee = 'M-381 970Q-387 640 -335 416C-307 293 -308 75 -128 19C66 -45 191 18 251 151Q324 342 349 971Z';
  const leg = path(knee,u('wool'),brown,6)+path(knee,u('weave'))+
    path('M-335 411Q-287 18 -105 20Q-236 56 -248 222L-289 199Z M92 20Q210 64 244 155L188 100Z','#ffda8c','none',1,.47)+
    path('M105 4C241 93 273 332 274 530L218 421Q242 602 197 781L336 821Q307 43 105 4Z','#593030','none',1,.25)+
    path('M148 41Q289 187 260 653M-303 238Q-329 394 -243 548M-257 528Q-290 399 -271 345M-233 224Q-264 167 -215 96','none','#633935',4,.66)+
    `<path d="M153 64Q269 197 249 590" fill="none" stroke="#f3b773" stroke-width="3" stroke-dasharray="7 9" opacity=".7"/>`;
  const lap = oval(987,490,986,740,u('glow')) + path('M293 1100L708 617L1314 552L1724 1120Z','#4c3030') + g('translate(667 382) rotate(11)',leg)+g('translate(1272 448) rotate(-10)',leg);

  // Broken contour lines, rubbed graphite, and individual pencil strokes.
  const sketch = (d,w=3,a=.88)=>path(d,'none',lead,w,a)+g('translate(-2 2) rotate(-.45 320 350)',path(d,'none',lead,w*.65,a*.39));
  const hair = 'M152 383C62 278 100 117 203 86Q265 26 357 73Q460 73 490 214L470 245Q428 219 388 149Q363 221 252 239L212 329Q164 299 152 383Z';
  const nape = 'M143 282Q136 409 89 451Q139 437 191 422L173 459L267 429L246 319Z';
  const scarf = 'M196 416Q266 450 307 476Q396 475 458 440Q490 475 473 501Q523 543 480 577L536 658L388 701L113 623Q77 591 119 536Q80 460 196 416Z';
  const drawing = path(nape,lead,'none',1,.51)+path(nape,u('hatch'))+sketch(nape,2)+
    sketch('M234 352Q254 412 226 448M385 433L394 486M167 552Q72 596 59 676M148 583L117 691M473 575Q556 596 575 653M506 606L544 682',3)+
    path('M247 364L373 455L284 452Z',u('hatch'))+
    sketch('M443 201Q462 236 453 272Q444 287 462 313L477 335Q480 341 459 349Q457 414 419 443Q405 459 364 447Q286 423 238 365M234 329C175 254 169 332 198 355Q214 368 232 360M196 319Q212 306 220 344M445 353Q440 356 434 352',3.3)+
    path('M246 225L270 285Q294 222 365 201L398 135Z M245 352Q260 405 354 439L298 400Z',u('hatch'))+
    sketch('M301 268Q339 244 375 264M419 258Q434 246 451 257',4.3)+
    sketch('M309 297Q338 307 373 288M418 286Q440 299 450 285M317 299L307 292M426 292L418 286',4.7)+
    sketch('M320 311Q345 316 364 303M421 301Q435 310 444 304M399 289Q403 323 419 329M394 378Q421 389 446 369M410 394L428 391',2.3)+
    path('M391 373Q427 382 447 367Q424 392 391 373Z',lead,'none',1,.46)+
    many(12,i=>path(`M${298+i*6} ${337+i%3*3}l10 -19`,'none',lead,1.5,.32))+
    path(hair,lead,'none',1,.49)+path(hair,u('hatch'))+sketch(hair,3.5)+
    many(16,i=>path(`M${332+i*3} ${68+i*3}Q${134+i*4} ${96+i*10} ${141+i*4} ${370-i*6}`,'none',i%4?lead:'#ffe7b7',1+i%3,.58))+
    many(9,i=>path(`M${317+i*5} ${84+i*4}Q${427+i*2} ${45+i*12} ${495-i*4} ${195+i*6}`,'none',i%3?lead:'#f6d5a6',2,.6))+
    sketch('M172 139Q114 146 91 272M145 364Q124 396 105 403M350 98Q356 187 272 249M381 113Q385 208 326 227M253 209Q214 276 254 339Q223 324 207 261M400 96Q406 186 498 232M410 97Q483 127 494 192M178 328Q167 406 117 422',2.5)+
    path(scarf,lead,'none',1,.092)+sketch(scarf,3.7)+
    path('M127 453Q245 511 383 482Q269 534 202 501Z M158 548Q382 561 474 499Q393 589 158 548ZM209 624L406 658L290 671Z',u('hatch'))+
    sketch('M149 443Q300 505 447 461M211 492Q358 505 446 465M121 528Q263 577 474 501M185 553Q299 621 462 537M471 568Q354 661 156 606M239 646Q403 638 472 590M496 636L456 589',2.8)+
    many(24,i=>path(`M${150+12*i} ${460+Math.round(42*Math.sin(i/8))}l${i%3*3-8} ${29+i%4*4}`,'none',lead,1.5,.38))+
    sketch('M186 125Q276 7 394 74 M285 55Q207 44 154 98M103 492Q60 551 123 577 M108 646L196 693M145 657L207 690M425 682L538 643',1.5,.56);

  const pageD='M0 3L619 0Q631 2 630 13L633 736L603 790L3 788Z';
  const book = oval(336,531,556,592,u('shade'),.85)+
    path('M-17 12L636 2Q655 2 654 23L656 802Q654 819 636 820L-20 815Z','#436565',knit,6)+
    path('M-2 7L637 6L640 790L630 805L0 802Z','#d9af7a',brown,3)+
    path('M634 128L637 781L623 797L51 796M632 761L624 790H402','none','#896647',2)+
    path(pageD,u('page'),'#94633f',2.7)+path(pageD,u('grain'))+
    path('M0 0H628L593 7L34 13L16 781Z','#fff8dc')+
    path('M632 736L603 790L569 785Z','#b38956')+path('M632 736L588 752L603 789Z','#fff1c7','#b78b5a',2)+
    many(15,i=>g(`translate(0 ${43+i*50})`,oval(20,6,8,9,'#876144')+path('M20 7C18 -15 -30 -12 -28 11Q-26 21 -17 21','none','#473631',7)+path('M16 0Q-3 -14 -24 3','none','#fbe5aa',2)))+
    g('translate(34 21) scale(.95)',drawing);
  // Local origin is the contact point under the pad of the thumb.
  const arm = (sister=false) => {
    const sleeve='M230 -10Q254 -48 281 -21Q342 -52 368 -21C501 -31 718 18 1191 -76L1200 361Q725 273 350 275Q259 298 224 236Q189 182 230 -10Z';
    const cuff='M177 16Q198 -7 233 -3L293 -3Q270 94 285 247L193 240Q162 179 177 16Z';
    return path(sleeve,u(sister?'blue':'sleeve'),brown,5)+path(sleeve,u('weave'))+
      path('M273 212Q345 248 431 193L385 246Q499 221 603 235L536 274L308 270Z M318 -24L296 56L365 -19Z','#392729','none',1,.26)+
      path('M466 -19Q402 -11 359 55M304 188Q369 224 431 179M410 206L362 238M573 25L855 -3','none',brown,3,.7)+
      path(cuff,sister?'#995a50':u('cuff'),knit,5)+many(7,i=>path(`M${193+i*13} 9q-25 124 2 220`,'none',i%2?'#f6dba2':'#281b22',5,.28))+
      path('M244 18Q227 124 245 232M257 16Q240 129 259 233','none','#f1c780',5,.8);
  };
  const palm = path('M187 34C146 21 86 8 44 20L-45 41Q-80 60 -48 84Q-80 114 -33 127Q-50 147 -8 165Q-11 184 21 190L108 212L185 216Q172 121 187 34Z',u('skin'),brown,4)+
    path('M-48 84Q10 70 56 91M-33 127L46 133M-8 165L65 172','none','#a3594b',3);
  const thumb = path('M180 42C141 18 98 16 57 -3Q4 -32 -9 -6C-25 28 28 57 73 70Q94 127 179 160',u('skin'),brown,4)+
    path('M-1 4Q0 -11 11 -11L39 0Q41 17 25 25Q4 21 -1 4Z','#ffe1bb','#c77b64',2)+
    path('M78 23L72 38M85 30L81 39M102 75Q116 94 136 97','none','#ba7256',2.5);
  const grasp = 'translate(66 527) rotate(-31) scale(-1 1)';
  const held = g(grasp,palm+arm())+book+g(grasp,thumb);

  // A small pressed cinquefoil identifies the same note through every gesture.
  const petal = path('M0 0Q-20 -12 -12 -24Q-7 -31 0 -25Q9 -35 15 -24Q20 -11 0 0','#a83f2d','#873c2d',1.6)+path('M1 -2L5 -18M-2 -4L-8 -20','none','#f49b65',2);
  const flower = g('translate(-128 -31) rotate(-18)',path('M0 0Q-15 38 12 80M-4 44L21 23','none','#736431',3)+path('M-6 39Q-39 36 -38 5Q-10 10 -6 39M-5 47Q24 43 25 15Q1 19 -5 47','#72713b')+many(5,i=>g(`rotate(${i*72})`,petal))+oval(0,0,7,7,'#f7bc57'));
  const edge='M-195 -93L-168 -97L-59 -94L-51 -91L-47 -94L191 -96L196 -87L193 72L188 91L97 94L-79 92L-91 89L-98 93L-190 96L-197 84Z';
  const sheet = path(edge,u('note'),'#835234',3.8)+path(edge,u('grain'))+
    path('M-192 -90L183 -93L-154 -85Z M-190 -89L-185 70L-193 83Z','#fff3c1')+
    path('M-186 82L176 87L191 63L186 90L-180 92Z','#b27742','none',1,.65)+
    path('M-10 -91Q-2 -65 -4 -46L-8 91M181 -89L191 -77M-189 51L-178 64M-185 53L-180 57M151 90L187 58','none','#a3693d',2,.4)+
    path('M-5 -90Q3 -29 -4 86','none','#fff1c1',3,.7)+
    many(14,i=>oval(i*67%358-174,i*29%166-83,1+i%4,1+i%3,'#904222',.21));
  const front = sheet+path('M-193 -88L-2 26L190 -89L190 -80L2 35Z','#a26539','none',1,.44)+path('M-192 -92L191 -94L5 22Q-1 27 -9 22Z',u('flap'),'#ac7243',2.6)+flower;
  const reverse = sheet+path('M-189 -86L-8 29Q-2 35 4 30L186 -84M-189 84L-56 4M189 84L55 4','none','#9b663f',2,.72);
  const noteShadow = oval(0,16,251,129,u('shade'));
  const fall = move('drop-shadow',noteShadow)+move('drift',move('turn',move('face',front)+move('back',reverse)))+move('lift',g('translate(392 149) rotate(-9)',held));
  const finger = path('M191 31Q142 -3 82 -11Q12 -28 -4 -11C-32 22 38 29 70 36L38 40Q-7 31 3 68Q-5 103 21 117Q16 137 43 157L112 188Q136 210 181 210Q166 95 191 31Z',u('skin'),brown,4)+
    path('M68 36L117 52M3 68L81 86M21 117L77 132M137 20Q166 59 161 81M70 1L67 15','none','#ab644e',3)+
    path('M-4 -3Q3 -14 25 -11L31 -6L25 11Q0 14 -4 -3Z','#ffe3bb','#d28865',2);
  const folding = g('translate(594 150) rotate(-7)',held+g('translate(344 453)',noteShadow+sheet+
    g('translate(0 94)',move('bottom',g('translate(0 94)',sheet)))+
    g('translate(0 -94)',move('top',g('translate(0 -94)',move('inside',sheet)+move('outside',g('scale(1 -1)',front)))))+
    move('press',g('rotate(18)',oval(112,121,183,131,u('shade'),.46)+finger+arm()))));
  const giver = 'translate(-127 48) rotate(-41) scale(-1 1)';
  const receiver = 'translate(130 -33) rotate(-26)';
  const giving = g('translate(194 344) rotate(-13) scale(.89)',held)+
    move('exchange',move('release',g(giver,palm+arm()))+move('reach',g(receiver,palm+arm(true)))+
      front+move('release',g(giver,thumb))+move('reach',g(receiver,thumb)));
  return `<svg xmlns="http://www.w3.org/2000/svg" class="elm-stage elm-${scene}" viewBox="0 0 1920 1080" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">${defs}${lap}${fold?folding:give?giving:fall}</svg>`;
}

/* Paper inserts. Each instance owns its paint servers, even during a crossfade. */
function paperMotion(kind) {
  const id = `pm99-${paperMotion.serial = (paperMotion.serial || 0) + 1}-`;
  const ink = '#483238', tea = '#93583d', blue = '#364e65', red = '#b74734';
  const paint = key => `url(#${id}${key})`;
  const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const path = (d, fill = 'none', stroke = ink, w = 4, more = '') =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${more}/>`;
  const line = (d, c = ink, w = 3, extra) => path(d, 'none', c, w, extra);
  const flat = (d, c, opacity = 1) => path(d, c, 'none', 0, `opacity="${opacity}"`);
  const oval = (x,y,rx,ry,c,s='none',w=3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const box = (x,y,w,h,r,c,s=ink,sw=3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`;
  const group = (transform, body) => `<g transform="${transform}">${body}</g>`;
  const move = (name, body) => `<g class="pm99-${name}">${body}</g>`;
  const fade = (amount, body) => `<g opacity="${amount}">${body}</g>`;
  const text = (x,y,value,size=34,face='hand',c=blue,angle=0) => `<text x="${x}" y="${y}" class="pm99-${face}" fill="${c}" font-size="${size}" transform="rotate(${angle} ${x} ${y})">${value}</text>`;
  const sheet = (d, c=paint('paper'), s=ink) => path(d,c,s,4) + flat(d,paint('fibres'));
  const shadow = (d,x=10,y=16) => group(`translate(${x} ${y})`,flat(d,'#2b1420',.29)) + group('translate(4 6)',flat(d,'#351d2a',.25));
  const ramp = (key,a,b,x=1,y=1) => `<linearGradient id="${id+key}" x2="${x}" y2="${y}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const pool = (key,c,o) => `<radialGradient id="${id+key}"><stop stop-color="${c}" stop-opacity="${o}"/><stop offset=".68" stop-color="${c}" stop-opacity="${o*.8}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const defs = ramp('paper','#fff8dc','#f1dcae') + ramp('copy','#f7f2db','#cbc7b3') + ramp('shell','#fbebc6','#b8ada0',.3,1) + ramp('book','#44799a','#254261') + ramp('jade','#548283','#284754') + ramp('coat','#955647','#56343c') + ramp('pink','#ffbea2','#ed725f') + ramp('gold','#fff2a0','#c78844') + pool('light','#ffcb79',.36) + pool('desk','#be7047',.97) + pool('shade','#291723',.65) +
    `<pattern id="${id}fibres" width="133" height="117" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">${times(25,i=>line(`M${(i*57+9)%131} ${(i*i*31+5)%115}l${2+i%8} ${i%5-2}`,i%2 ? '#6b3726':'#fffde5',1+i%2,`opacity="${i%2 ? .11:.31}"`))}</pattern>` +
    `<pattern id="${id}cloth" width="12" height="12" patternUnits="userSpaceOnUse">${line('M-1 2l4-4M-1 8l9-9M1 12L13 0M7 12l6-6','#ffdea6',1,'opacity=".16"')}</pattern>` +
    `<pattern id="${id}dots" width="6" height="6" patternUnits="userSpaceOnUse">${oval(3,3,1.2,1.2,'#353135')}</pattern>`;
  const desk = () => oval(960,563,884,533,paint('desk')) + fade(.36, times(11,i=>{
    const x=330+(i*79)%167,y=206+i*68;
    return line(`M${x} ${y}q233 -19 433 -5t${697-i%3*67} -3`, '#7e432f',i%3+2) + line(`M${x+40} ${y+9}q117 -10 211 -8m${217+i*13} 3q140 9 343 -1`,'#ffc689',2);
  })) + oval(981,621,689,406,paint('shade'));
  const rules = (x,y,w,count,dy,c='#87a9ad') => times(count,i=>line(`M${x} ${y+i*dy}q${w/2} ${i%3-1} ${w} 0`,c,1.8));
  const stitch = (d,c='#f1c28d') => line(d,c,2.5,'stroke-dasharray="7 8"');
  const star = (x,y,s,c=tea) => group(`translate(${x} ${y}) scale(${s})`,line('M-2 -15L2 -2L14 1L2 4L-1 15L-4 4L-15 1L-4 -3Z',c,2.5));
  const clip = (x,y,angle) => group(`translate(${x} ${y}) rotate(${angle})`, (() => {
    const d='M0 9V-8Q1 -25 16 -23Q31 -23 31 -6L30 78Q29 101 14 101Q-2 100 0 77L1 24Q2 10 12 11Q23 11 22 24L21 76';
    return group('translate(4 4)',line(d,'#5a392e',8,'opacity=".3"')) + line(d,ink,8) + line(d,'#c9c5ac',4) + line(d,'#fff6d6',1.3);
  })());
  const copyPrint = () => times(8,i=>line(`M${642+i%3} ${132+i*18}h${[154,352,303,371,216,340,260,290][i]}`,'#62615d',i===0?9:4)) + flat('M626 107h405v167H626Z',paint('dots'),.23);

  function copier() {
    const input = 'M583 305L555 83Q718 65 1063 88L1090 307Z';
    const hood = 'M407 373L535 241Q540 233 566 233L1414 234L1510 365L1495 422L411 427Z';
    const machine = 'M431 418L1476 414L1456 830Q1452 848 1425 850L469 853Q444 848 443 830Z';
    const out = 'M633 595Q823 589 1045 594L1080 895Q1064 913 1030 912L517 918Q544 886 547 849Z';
    return oval(967,848,710,145,paint('shade')) +
      path('M548 288L501 131L1089 125L1141 272Z','#786e66') + line('M529 157L1070 149','#dac5a2',7) +
      move('feed',sheet(input)+copyPrint()) +
      path(machine,paint('shell'),ink,6) + flat('M441 763L1460 746L1456 834L444 840Z','#8b7d73',.36) +
      box(493,512,689,280,17,'#85776b',ink,5) + box(517,533,635,210,12,'#3d343b') +
      path('M518 724L626 602H1077L1153 722Z','#695958') +
      path('M530 721L1147 720L1194 876Q1200 905 1180 912L478 914Q449 912 458 879Z','#8e846f',ink,5) +
      path('M541 736L1128 734L1161 881L488 887Z','#b4a892') + line('M481 894L1173 886','#f2e0bb',4) +
      `<clipPath id="${id}mouth"><path d="M474 586H1180V956H474Z"/></clipPath><g clip-path="${paint('mouth')}">` +
      move('eject',shadow(out)+sheet(out,paint('copy'))+group('matrix(1 0 -.30 1.15 39 534)',copyPrint()) + flat('M517 918Q598 886 773 895T1080 895Q1066 912 1030 912Z','#fff9e7',.85)) + '</g>' +
      box(555,551,559,32,9,'#29252a') + times(4,i=>box(608+133*i,547,55,39,8,'#6d6764')+line(`M${613+133*i} 558h42`,'#938b77',4)) +
      box(1216,511,192,277,10,'#c7bca1','#867361') + times(11,i=>line(`M1247 ${554+i*17}h122`,ink,6)+line(`M1247 ${559+i*17}h122`,'#e8d6b2',3)) +
      path(hood,paint('shell'),ink,6) + path('M409 371L1508 364L1494 425L412 429Z','#a89c8e') +
      line('M448 394L1472 389','#3d3638',21) + line('M450 390L1472 385','#72958c',4) +
      move('scan',line('M458 393l209 -1','#84ffce',20,'opacity=".51"')+line('M466 393l188 -1','#effff2',8)) +
      path('M506 306L555 218L1164 214L1206 301L1199 336L511 344Z','#b4a993') + path('M504 306L551 216L1164 213L1206 300Z',paint('shell')) +
      path('M558 233L1107 230L1114 251L546 255Z',ink) + line('M546 260L1115 256','#fff3cf',4) + line('M564 321L1159 315','#7c7065',4) +
      path('M458 442L1473 437L1459 490L467 495Z','#aaa393') + line('M481 454L749 453','#fff1cd',5) +
      path('M941 404L1446 400L1430 499L922 504Z','#645f63') + box(953,423,133,53,6,'#a3b497') + text(1001,464,'01',41,'type','#344741') +
      times(9,i=>box(1110+44*(i%3),414+Math.floor(i/3)*26,34,19,5,'#ebdec7',ink,2)) + oval(1295,450,25,25,'#db7661',ink) + oval(1370,449,39,36,'#2f6d68',ink) + oval(1367,444,34,30,'#79c8a1',ink) + line('M1352 443l12 12 18 -24','#f0ffda',5) +
      flat(machine,paint('fibres'),.5) + line('M456 511L466 814M482 833l102 1','#fce5bb',4);
  }

  function slip() {
    const copy = 'M508 199Q870 186 1318 199L1325 888L500 880Z';
    const ticket = 'M622 245Q1040 255 1411 239L1409 719L615 728Z';
    const portrait = group('translate(681 393)',box(0,0,186,222,1,'#bbb5a6',ink,2) +
      path('M19 141Q0 25 81 17Q169 1 166 144L150 172H32Z','#433a3e') +
      path('M7 221Q14 171 73 160V133H112V160Q174 166 181 221Z','#625b5b') +
      path('M42 82Q78 81 104 47Q127 77 145 79Q145 149 94 158Q45 146 42 82Z','#eee5cf',ink,3) +
      line('M58 92q10 -5 21 0M108 91q9 -5 18 1M95 101l-4 13h5M83 128q10 4 20 -1',ink,2) + oval(70,99,4,4,ink) + oval(117,98,4,4,ink) +
      path('M48 168L69 155L94 184L115 155L139 171L116 200L94 185L71 201Z','#f7f0d9',ink,2) + flat('M0 0H186V222H0Z',paint('dots'),.55));
    return desk() + move('pass',group('rotate(-8 910 533)',shadow(copy)+sheet(copy,paint('copy')) + box(548,238,727,599,1,'none','#6c645b',3) + group('translate(584 281)',copyLines()) + flat(copy,paint('dots'),.16)) +
      group('rotate(4 980 490)',shadow(ticket) + sheet(ticket) + box(648,274,731,414,2,'none',blue,3) +
      text(767,343,'Examination Slip',53,'serif') + line('M649 366H1378',blue,2) + portrait +
      text(913,426,'Candidate no.',26,'type') + text(1161,428,'0917',38,'hand',ink,-3) +
      rules(905,447,427,3,83) + text(911,505,'Room',26,'type') + text(1160,512,'203',39,'hand',ink,2) + text(911,590,'Seat',26,'type') + text(1161,595,'17',40,'hand',ink,-4) +
      group('rotate(-15 1310 631)',fade(.8,oval(1309,635,69,63,'none',red,5)+oval(1309,635,58,54,'none',red,2)+text(1256,645,'School',32,'serif',red)+star(1307,606,.63,red))) + clip(691,249,-9)));
    function copyLines() { return text(7,20,'1999',38,'type',ink) + rules(0,75,650,10,46,'#827c73') + times(10,i=>line(`M4 ${59+i*46}h${120+(i*113)%348}`,'#797376',6)); }
  }

  function receipt() {
    const book = 'M370 314Q753 301 1324 305L1333 835Q945 844 379 844Z';
    const tear = times(27,i=>`l${i%3===0 ? -6 : -3} -8L520 ${779-16*(i+1)}`);
    const leaf = `M520 347Q879 352 1275 344L1285 774L520 779${tear}Z`;
    const form = (printed) => box(556,380,686,361,2,'none',blue,2) +
      text(585,449,'Receipt',50,'serif') + text(983,439,'Date',24,'type') + rules(557,473,684,1,0,blue)+rules(557,568,684,2,95,blue) +
      text(588,535,'Name',26,'type') + text(588,627,'Copies',26,'type') + text(591,716,'No.  0418',24,'type',red) +
      (printed ? text(1080,445,'10/09',45,'hand',ink,-5)+text(813,549,'Ji-yeong',55,'hand',blue,-4)+text(811,638,'4 sets',54,'hand',blue,-3)+line('M798 646q90 -4 219 -7',blue,2)+line('M1133 606l18 21 48-65',red,6) : '');
    return desk() + group('rotate(-5 853 578)',shadow(book,18,24)+sheet(book,paint('book'))+flat(book,paint('cloth')) + stitch('M490 328L1305 322L1314 818L480 825') +
      box(419,364,868,442,4,'#bca87c')+times(4,i=>line(`M438 ${797-i*6}L1282 ${793-i*6}`,'#fff0c5',3)) + box(419,342,864,438,3,'#fff1c9') +
      sheet(leaf,'#b8cfc6') + fade(.50,form(true)) + stitch('M505 350L506 780',tea) +
      box(374,309,85,533,10,paint('book')) + line('M440 324V827','#89a9b3',3) + times(2,i=>box(390,419+290*i,49,10,4,'#c1b898',ink,2)) +
      move('rip',shadow(leaf,16,19)+sheet(leaf)+form(true)+line('M535 361L536 759','#d4ad81',2)+path('M1198 778Q1258 767 1283 713L1285 774Z','#dcbd88',tea,2)) +
      move('scraps',flat('M516 425l18 -9 -6 21ZM522 595l23 -3 -14 14ZM524 743l10 -10 3 21Z','#fff1cd')));
  }

  function flower() {
    const wool = 'M291 942Q335 464 444 293Q487 266 752 158L1119 116Q1267 234 1458 290Q1581 313 1650 959Q1284 980 958 955T291 942Z';
    const lapel = 'M1085 124L1174 107Q1276 189 1348 312L1182 367L1395 426Q1102 667 845 955L760 949Z';
    const leaf = 'M-12 24L-57 -87L-43 -214L33 -131L48 -51Z';
    const petal = 'M-9 17L-73 -81L-84 -148L-32 -200L51 -176L82 -89L39 -31Z';
    const blossom = times(6,i=>group(`rotate(${i*60-14}) scale(${[1,.96,1.05,.94,1,.93][i]})`,
      path(petal,paint('pink'),'#782f37',3.4) + flat('M-9 17L-32 -200L-73 -81Z','#cc4950') +
      flat('M-32 -200L51 -176L82 -89L13 -128Z','#ffddbb') + flat('M-9 17L13 -128L82 -89L39 -31Z','#df5854') +
      line('M-9 17L13 -128L-32 -200M13 -128L82 -89','#ffe3b3',2.5) + flat(petal,paint('fibres')))) +
      times(5,i=>group(`rotate(${i*72+11})`,path('M0 30L-44 -56L-9 -103L46 -73L48 -27Z','#ffb884','#903739',3)+flat('M0 30L-9 -103L48 -27Z','#ed7056')+line('M-8 -100L12 -63L0 24','#ffe6ab',3))) +
      path('M-44 -9L-17 -43L23 -39L46 -1L22 44L-23 36Z',paint('gold'),tea,3) + times(6,i=>group(`rotate(${60*i})`,line('M0 0L21 -34','#fff0aa',3))) + oval(0,0,11,10,tea);
    return oval(968,820,805,222,paint('shade')) + sheet(wool,paint('coat')) + flat(wool,paint('cloth')) +
      path('M623 187L761 138L1116 114L830 833Z','#302b37') + path('M616 208L756 148L949 142L839 606Z','#edcb9a') +
      path('M519 327L694 130L866 725L807 855L493 441L627 397Z','#b56c50') + stitch('M547 320L687 155L851 732M633 409L519 449L778 787') +
      line('M440 309Q603 491 533 916M1471 313Q1376 491 1465 709L1444 945','#61353b',6) +
      shadow(lapel,19,9)+sheet(lapel,'#ae624b')+flat(lapel,paint('cloth')) + stitch('M1169 129Q1266 212 1326 302L1153 368L1368 433Q1077 671 841 930') +
      oval(1005,859,53,51,'#51333a') + oval(999,852,47,47,'#815044',ink) + oval(998,850,36,35,'#6d403d',ink) + line('M981 837l31 29M1008 834l-21 32','#d19a72',5) +
      group('translate(1045 490) rotate(18)', move('pin',
        oval(12,31,298,261,paint('shade')) + group('rotate(-66) translate(0 -64)',path(leaf,'#95ae76')+flat('M-43 -214L-12 24L48 -51L33 -131Z','#578070')) +
        group('rotate(123) translate(0 -67)',path(leaf,'#b7b96e')+flat('M-43 -214L-12 24L48 -51L33 -131Z','#66825f')) +
        line('M-17 -218L17 213',ink,11) + line('M-17 -218L17 213','#e4c586',5)+oval(-17,-221,12,12,paint('gold'),ink,2) +
        move('bloom',blossom)) + move('glint',star(-91,-216,1.2,'#ffe9aa')+star(-130,-192,.7,'#fff9d1')));
  }

  function songs() {
    const card = 'M737 208L1304 216L1294 817L1260 859Q1013 847 724 866Z';
    const list = ['01   To My Boyfriend','02   Couple','03   Candy','04   Dreams Come True'];
    const pen = 'M688 133Q709 111 746 128L758 156L752 812L725 904L708 909L683 812Z';
    const tongue = 'M709 155Q714 147 749 151Q776 154 778 182L776 386Q753 406 745 384L751 196L710 192Z';
    const heart = 'M-1 16Q-38 -10 -17 -22Q-7 -27 0 -13Q14 -37 25 -15Q30 -4 -1 16Z';
    return desk() + group('rotate(-7 963 507)',shadow(pen)+path(pen,paint('jade')) + path('M685 809L751 811L724 905L707 906Z',paint('gold')) +
      line('M702 170L698 786','#a2d8c0',5) + box(678,126,84,277,16,paint('book'))+box(677,380,85,18,3,paint('gold'))+line('M693 210L692 369','#97b9be',5) +
      move('tuck',shadow(card)+sheet(card)+rules(755,395,503,5,90,'#9aadb1') +
        text(826,335,'Karaoke',63,'hand',red,-4) + line('M824 356Q976 337 1097 345M866 364L1038 354',red,3) +
        times(4,i=>text(790,467+i*90,list[i],39,'hand',blue,[-1,1,-2,0][i])) +
        group('translate(1138 528) rotate(19)',line(heart,red,4)) + group('translate(1088 795) rotate(-11) scale(.66)',line(heart,red,4)) +
        line('M1150 331L1148 261L1211 249L1216 311M1149 278L1212 267',blue,6)+oval(1138,333,15,10,blue)+oval(1204,313,15,10,blue) +
        star(1235,352,.8,red) + line('M800 798q46 -16 101 -3t148 -6',red,3) + path('M1232 857L1238 796L1295 817Z','#e8c791',tea,2)) +
      move('clasp',shadow(tongue,5,4) + path(tongue,paint('gold')) + line('M733 161q32 -3 33 22L762 365','#fff9d7',5) + oval(727,173,7,7,tea)));
  }

  function notes() {
    const page = 'M579 147Q916 140 1376 150L1365 880L1317 916L574 904Z';
    const diagram = group('translate(1088 456) rotate(-12)',
      oval(0,0,164,86,'none',blue,3) + oval(0,0,112,53,'none',blue,2) + oval(-4,2,42,42,'#efbd69',tea) +
      times(10,i=>group(`rotate(${36*i})`,line('M0 -47L0 -56',tea,2))) + oval(118,-59,19,19,'#77a095',blue) + oval(-105,16,11,11,'#c77e57',tea) +
      line('M-55 -60l26 9 -22 9M134 -22q-26 5 -33 -15M-129 23q-38 4 -43 34',blue,3) +
      text(123,8,'Earth',30,'hand') + text(-225,93,'Venus',30,'hand'));
    return desk() + move('notes',group('rotate(-9 945 521)',shadow(page)+sheet(page,'#ead4aa')+rules(644,255,687,13,50)) +
      group('rotate(5 963 505)',shadow(page)+sheet(page)+rules(597,271,758,12,53) + line('M688 160L682 891','#d28572',2) +
        times(6,i=>oval(619,221+121*i,13,13,'#956553','#c09d73',3)+line(`M607 ${214+121*i}q14 -15 23 1`,ink,3)) +
        text(738,245,'The solar system',50,'hand',blue,-2) + text(1181,235,'Science',29,'hand',tea,3) +
        line('M720 260l387 -9M743 265l164 -5',red,3) + text(719,360,'Planets',36,'hand') + text(728,414,'orbit the',34,'hand',blue,-3) + text(719,470,'Sun.',36,'hand') + diagram +
        text(726,627,'One day = one rotation',40,'hand',blue,-1) + text(733,733,'One year = one orbit',41,'hand',blue,-2) +
        line('M722 642l136 -3M724 744l156 -4M1085 738q78 6 87 -10',red,3) + star(1267,691,1.2,red) +
        text(844,832,'365 days',41,'hand',red,-3) + oval(931,814,143,44,'none',red,3) + line('M1119 775q-3 44 -41 42l19 -18M1078 817l21 9',red,3) +
        path('M1287 915L1305 854L1366 880Z','#f5e7be',tea,2)));
  }

  function envelope() {
    const cloth = 'M413 901L475 198Q713 163 866 215T1431 195L1510 936Q1379 975 1161 949T792 951Q561 975 413 901Z';
    const pocket = 'M604 507Q961 571 1318 506L1304 848Q1132 920 953 901Q736 913 620 831Z';
    const packet = 'M745 364Q924 354 1188 368L1184 657L736 653Z';
    const tulip = group('translate(964 740)',line('M1 -15q-7 30 1 76M-2 34l-32 -16M0 48l31 -26','#c8cc97',6)+
      path('M0 -3Q-50 -7 -43 -76L-15 -54L2 -86L21 -55L44 -76Q50 -9 0 -3Z','#ed9979','#803c39',3) + stitch('M-34 -51Q-26 -11 0 -13T36 -51','#ffe0a0'));
    return oval(970,900,706,153,paint('shade')) + sheet(cloth,paint('jade')) + flat(cloth,paint('cloth')) +
      path('M468 203Q669 151 901 205Q1108 247 1437 180L1440 276Q1103 344 882 294Q632 247 462 305Z','#477477') +
      stitch('M472 219Q671 171 894 219T1430 197M475 288Q638 242 903 282T1421 268') +
      flat('M489 911L591 295L561 824L638 945ZM1413 934L1345 298L1454 933Z','#253a48',.54) +
      line('M665 340q-36 57 -80 256M1326 316q32 93 45 326M740 303l-27 92','#83a495',4) +
      move('drop',shadow(packet,14,25) + sheet(packet) + flat('M743 362L968 589L1188 368Z','#cba478') +
        path('M738 654L961 454L1184 657Z','#f3d8a7',tea,3) + path('M746 364Q920 353 1188 368L984 552Q964 571 944 550Z',paint('paper'),tea,3) +
        line('M758 375Q925 367 1170 379','#fffbe7',5) + oval(965,537,26,25,'#b55645',tea,2) + star(965,537,.96,'#fbd399')) +
      move('pocket',shadow(pocket,8,17)+sheet(pocket,'#497c7b')+flat(pocket,paint('cloth')) +
        path('M604 507Q961 571 1318 506L1317 566Q973 637 607 568Z','#70938a') +
        stitch('M620 522Q960 585 1301 523L1288 836Q1123 899 954 885Q750 896 636 820ZM622 557Q947 618 1299 553','#ffe4b1') + tulip +
        line('M644 610l20 158M1270 625l-17 140','#73998b',4));
  }

  const scenes = { copier, slip, receipt, flower, songs, notes, envelope };
  if (!Object.prototype.hasOwnProperty.call(scenes, kind)) return '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080" class="pm99-stage" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round"><defs>${defs}</defs>${move('entrance',oval(960,526,925,571,paint('light')) + scenes[kind]())}</svg>`;
}

/* Hand-painted action inserts. Each invocation owns its paint servers and timeline. */
function studyMotion(kind,context) {
  const serial = studyMotion.serial = (studyMotion.serial || 0) + 1;
  const id = n => `sm99-${serial}-${n}`;
  const paint = n => `url(#${id(n)})`;
  const ink = '#392a30', graphite = '#494755', cream = '#fff2cb', tea = '#a66143';
  const repeat = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  let seed = 1999;
  const rand = n => ((seed = seed * 16807 % 2147483647) / 2147483647 * n | 0);
  const g = (transform,body,attr='') => `<g transform="${transform}" ${attr}>${body}</g>`;
  const at = (x,y,body,turn=0,s=1) => g(`translate(${x} ${y}) rotate(${turn}) scale(${s})`,body);
  const anim = (name,body,style='') => `<g class="sm99-${name}" style="${style}">${body}</g>`;
  const path = (d,fill='none',w=4,color=ink,a=1) => `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${w}" opacity="${a}"/>`;
  const oval = (x,y,rx,ry,fill,w=0,color=ink,a=1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${color}" stroke-width="${w}" opacity="${a}"/>`;
  const box = (x,y,w,h,r,fill,sw=4,color=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${color}" stroke-width="${sw}"/>`;
  const text = (x,y,t,size,c=graphite,type='hand',anchor='start') => `<text x="${x}" y="${y}" class="sm99-${type}" fill="${c}" font-size="${size}" text-anchor="${anchor}">${t}</text>`;
  const grad = (name,colors,vertical=false) => `<linearGradient id="${id(name)}" x2="${vertical?0:1}" y2="${vertical?1:0}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs = grad('oak',['#cf8552','#edb777','#d88f56','#b36947'],true)+grad('page',['#c49e77','#f1deb2','#fff4d3','#fff7dd','#f9e9c3'])+grad('dial',['#ffefc0','#fff7dd','#edc897'],true)+grad('tomato',['#ff9668','#e65540','#c33333','#842835'],true)+grad('board',['#335551','#244744','#233d3b'],true)+grad('chalk',['#e1dcbf','#fffeed','#fffce1','#adc0b5'],true)+grad('curl',['#ab856b','#e8c898','#fff5d6','#fffdf0']);
  const shine = (x,y,delay,s=1) => at(x,y,anim('glint',path('M-41 0Q-4 -3 0 -58Q4 -5 40 0Q5 2 0 56Q-4 4 -41 0Z','#fffbd2',0),`animation-delay:${delay}ms`),8,s);
  const ticks = (x,y,delay,s=1) => at(x,y,anim('accent',path('M-42 -25l-35 -19M-21 -45l-10 -36M-56 -3l-22 1','none',8,'#fff3bd'),`animation-delay:${delay}ms`),0,s);
  function desk(){
    const grain = repeat(80,i=>{
      const x=rand(2290)-320,y=rand(983)+15,w=rand(510)+75;
      return path(`M${x} ${y}q${w*.36|0} ${rand(18)-9} ${w} ${rand(8)-4}`,'none',1+rand(4),i%3?'#833f37':'#fff1ad',.21);
    });
    return at(-100,179,box(0,0,2300,1240,32,paint('oak'),9)+path('M23 12H2290','none',9,'#ffda95')+grain+
      repeat(4,i=>at(0,205+i*270,path('M0 3Q1071 -3 2298 3','none',4,'#703e33',.65)+path('M0 9H2300','none',4,'#ffd189',.58)))+
      path('M65 17H624L12 859V87ZM708 17H997L150 1180H0ZM1090 17H1160L330 1180H268Z','#fff5ad',0,ink,.22)+
      path('M2229 196L1224 1199H2300V90Z','#602642',0,ink,.13),-3);
  }
  // Tip at local (0,0), so the lead stays exactly on the drawn stroke.
  function pencil(){return path('M0 0L151 -46L985 -46Q1005 -45 1005 -24V23Q1003 45 985 46H151Z','#ef9864',6)+
    path('M4 0L151 -44H189V44H151Z','#e7aa69',2)+path('M14 -1L155 -41L177 -27L152 -15Z','#ffe1a0',0)+
    path('M13 3L151 22L175 42H149Z','#af633e',0)+path('M0 0L49 -14Q57 -2 48 14Z',ink,3)+path('M8 0L42 -6','none',3,'#958077')+
    path('M151 -44Q169 -31 147 -18Q132 2 148 17Q171 33 151 44H869V-44Z','#ffbe27',4)+
    path('M153 -42H867V-17H148Q167 -30 153 -42Z','#ffe774',0)+path('M149 17H862V43H154Q170 33 149 17Z','#ca6323',0)+
    path('M151 -17H863M151 17H860M77 7L133 12M105 -22L147 -31','none',2,'#914531')+path('M188 -34H607M632 -34H706','none',4,'#fff7a6')+
    box(750,-16,76,32,15,'#374343',0)+text(788,10,'HB',26,cream,'print','middle')+
    path('M925 -44H984Q1003 -43 1003 -21V24Q1002 44 981 44H925Z','#df7867',4)+path('M935 -32H983','none',9,'#ffb292')+
    box(850,-49,90,98,6,'#92a49d',5)+path('M854 -28H936','none',15,'#fff4cd')+path('M854 30H935','none',17,'#526063')+
    repeat(5,i=>path(`M${860+i*17} -46v92`,'none',3,'#574346'));
  }
  function ruled(){return path('M-13 27L695 11L721 848L4 861Z','#5c3340',0,ink,.36)+box(-12,-12,704,849,15,'#346460',6)+box(0,0,678,821,8,'#c9a178',5)+
    path('M1 0L674 -7Q679 397 675 803L2 816Z',paint('dial'),4)+repeat(14,i=>path(`M32 ${106+i*49}h610`,'none',2,'#698da0',.55))+
    path('M100 0V811','none',3,'#d17265',.72)+text(130,77,'English',47,'#364a68')+text(520,69,'1999',28,tea,'print')+
    repeat(3,i=>oval(38,150+i*250,11,12,'#62453b',2));}
  function timer(){
    const face = repeat(60,i=>at(0,0,path(`M0 -255v${i%5?14:29}`,'none',i%5?3:7,i===0?'#bd372e':ink),i*6))+
      repeat(12,i=>text(Math.round(Math.sin(i*Math.PI/6)*202),Math.round(14-Math.cos(i*Math.PI/6)*202),i*5,40,i===0?'#c6362d':ink,'print','middle'));
    const knob = oval(0,8,102,102,'#683932',0,ink,.3)+oval(0,0,96,96,'#9f3034',6)+oval(-4,-7,90,88,'#eb553a',3)+
      path('M-39 100Q-57 23 -36 -82L-14 -164Q0 -193 14 -164L39 -82Q60 42 40 100Q-2 130 -39 100Z','#8b2c2f',6)+
      path('M-40 87Q-55 14 -34 -85L-14 -164Q0 -193 14 -164L33 -85Q47 18 25 88Q-3 107 -40 87Z',paint('tomato'),4)+
      path('M0 -157L-10 -96H10Z','#fff5d6',2)+path('M-24 -76Q-39 24 -27 62','none',9,'#ffbc81');
    const casing = box(-232,249,116,73,22,ink)+box(104,249,116,73,22,ink)+
      path('M-336 10C-345 -169 -224 -336 -11 -340C199 -349 344 -181 340 12L326 236Q322 296 250 298H-237Q-319 299 -325 235Z',paint('tomato'),9)+
      path('M-311 -82Q-263 -293 -46 -317','none',15,'#ffba82')+path('M-295 -86Q-285 -144 -238 -187','none',7,'#ffeac1')+
      path('M-325 191Q-283 251 -198 255H189Q303 245 334 94L319 243Q314 293 230 293H-220Q-320 298 -325 233Z','#7e2331',0,ink,.7)+
      oval(0,-1,293,295,'#ae3532',7)+oval(0,-7,283,286,'#f8c782',5)+oval(0,0,273,275,paint('dial'),6)+
      path('M-259 -82A272 272 0 0 1 260 -82Q245 -209 44 -245Q-141 -267 -259 -82Z','#995744',0,ink,.14)+face+
      oval(0,0,156,156,'none',3,'#966550')+anim('wind',knob)+path('M-224 -144Q-162 -248 -60 -256','none',12,'#fffef3',.66);
    return at(1173,114,ruled(),11)+at(1410,999,pencil(),-66,.84)+
      at(862,868,anim('shadow',oval(60,0,430,70,'#543133',0,ink,.36)+oval(0,-3,310,31,'#412332',0,ink,.47)))+
      at(862,862,anim('land',at(0,-318,casing)))+ticks(546,767,478,1.2)+at(1193,775,ticks(0,0,465),126)+shine(678,301,1120,.88);
  }
  function gear(teeth){
    const r=teeth*9;
    let d='';
    for(let i=0;i<teeth;i++){
      for(const [f,dr] of [[-.5,-12],[-.31,-12],[-.17,12],[.17,12],[.31,-12]]){
        const a=(i+f)*2*Math.PI/teeth,rad=r+dr+rand(3)-1;
        d+=`${d?'L':'M'}${Math.round(Math.cos(a)*rad)} ${Math.round(Math.sin(a)*rad)}`;
      }
    }
    d+='Z';
    const body = path(d,'#d1d3c3',4,graphite)+at(1.8,-1.3,path(d,'none',1.3,graphite,.75),.6)+
      oval(0,0,r-24,r-25,'#fff3d1',3.6,graphite)+oval(1,1,r-26,r-25,'none',1.2,graphite)+
      repeat(6,i=>at(0,0,path(`M-6 -21L-8 ${27-r}L8 ${27-r}L6 -21`,'#d1d3c3',3,graphite)+path(`M-3 -32l6 -5M-4 -39l7 -5`,'none',1.5,graphite),i*60))+
      oval(0,0,22,22,'#dadac9',3,graphite)+oval(-1,1,14,14,'#fff5ce',2,graphite)+oval(0,0,5,5,graphite)+
      repeat(teeth,i=>at(0,0,path(`M-8 ${-r+1}l11 -10M-9 ${-r+7}l17 -15`,'none',1.5,graphite,.66),90+i*360/teeth));
    return body;
  }
  const prompts=['I ___ a blue pencil.','She ___ a red book.','We ___ to school.','Tom ___ a bicycle.'];
  function lessons(other){
    return text(56,102,other?'Reading':'English',64,'#26475b','print')+text(493,91,other?'Unit 5':'Unit 4',29,tea,'print')+
      path('M56 124H620','none',5,'#437a83')+text(59,186,other?'Read and answer.':'Fill in the blanks.',36,graphite,'print')+
      (other?['The sky is blue.','A bird is in the tree.','Where is the bird?','What can you see?']:prompts).map((t,i)=>at(62,267+i*94,
        oval(19,-11,20,20,'#537883')+text(19,-2,i+1,24,'#fff7dd','print','middle')+text(60,0,t,37,graphite,'print')+path('M60 22H548','none',2,'#9d9788'))).join('')+
      box(62,623,548,109,13,'#eee6c6',3,'#738989')+text(93,690,other?'sky     bird     tree':'have     has     go',42,'#3c526e')+
      (!other?at(149,261,text(0,0,'have',28,'#3a5484'),-8)+path('M537 239l17 19l37 -52','none',7,'#c95642'):'');
  }
  function diagram(moving){
    return text(63,100,'How things work',51,'#284c5e','print')+path('M60 124H616','none',5,'#47747b')+
      repeat(12,i=>path(`M56 ${190+47*i}H627`,'none',1.6,'#78a0b2',.59))+
      at(78,230,text(0,0,'two gears',42,'#3b5472'),-5)+path('M266 219q54 -4 84 55l-4 -26m4 26l-25 -10','none',3.3,graphite)+
      at(241,395,(moving?anim('big',gear(12)):gear(12)))+at(439,395,at(0,0,moving?anim('small',gear(10)):gear(10),18))+
      (moving?`<path class="sm99-trace" d="M241 395L294 394L355 396L439 395" fill="none" stroke="#3c3848" stroke-width="4.5" pathLength="1"/>`:'')+
      at(95,608,text(0,0,'They turn together.',40,'#385171'),-2)+text(85,698,'left',35)+text(420,698,'right',35)+
      path('M238 684H164l20 -11m-20 11l17 11M531 684h72l-19 -11m19 11l-18 11','none',3,graphite);
  }
  function book(mode){
    const opening=mode==='workbook', moving=mode==='gears', turning=mode==='pages';
    const sheet='M0 9Q174 -39 336 -19L676 1Q667 442 681 801Q496 801 332 787Q137 767 0 810Z';
    const mirror = body => g('scale(-1 1)',body);
    const stack = path('M-2 19L699 7L704 837Q174 805 0 849Z','#336066',7)+
      path('M0 23L683 11L688 821Q200 788 0 830Z','#c1a079',5)+
      repeat(3,i=>path(`M3 ${810+i*5}Q178 ${773+i*6} 394 ${790+i*6}L681 ${803+i*6}`,'none',2,'#866652'));
    const paper = path(sheet,paint('page'),4)+path('M2 13Q24 196 13 800L1 808Z','#72493e',0,ink,.25);
    const pageNo=(n)=>text(585,770,n,22,tea,'print');
    const paperTopic=context==='birthday_1';
    const entries=paperTopic?[
      ['My paper','A family meal','Who sits at the table?','Who serves the food?'],['First draft','My sister and I cook.','Dad sits by my brother.','Where does Mum sit?'],['Revision','The kitchen is full.','Our chairs are empty.','Who gets a choice?'],['Last page','I drew the table again.','This time, Mum and I','are sitting together.']
    ]:[
      ['English','Lecture notes','A word can change','the whole sentence.'],['Translation','집으로 돌아가다','to go back home','Who is going home?'],['Vocabulary','집   home','길   road','저녁   evening'],['Practice','해가 진다.','The sun sets.','I walk home at dusk.']
    ];
    const studyPage=i=>text(66,110,entries[i][0],56,'#244f49','print')+path('M62 140H613','none',4,'#627f76')+repeat(10,n=>path('M61 '+(216+n*55)+'H616','none',1.5,'#86a4a8',.62))+entries[i].slice(1).map((v,n)=>text(83,260+n*110,v,40,'#344854','journal')).join('')+path('M73 522Q277 514 402 523','none',3,'#b66045');
    const right = stack+paper+(turning?studyPage(3):diagram(moving))+pageNo(turning?45:43);
    const leftLeaf = (contents,n) => mirror(paper)+at(-672,0,contents+text(56,768,n,22,tea,'print'));
    const left = mirror(stack)+leftLeaf(turning?studyPage(0):lessons(false),42);
    const cover = path('M0 -3Q211 -36 396 -20L698 -2V819Q173 779 0 839Z','#2f6366',7)+
      path('M31 8Q201 -27 680 10V793Q160 752 31 805Z','#4c8681',4)+
      path('M79 109Q334 60 637 104V400Q313 354 79 402Z','#ffe7ad',4)+
      text(131,241,'ENGLISH',89,'#254756','print')+text(130,323,'Practice Book',48,'#ac4e39','print')+
      at(344,563,gear(12),-9,1.2)+path('M80 722H627','none',5,'#e1d3a1');
    const front = path(sheet,paint('curl'),4)+studyPage(1)+pageNo(43)+path('M677 799L678 682Q647 744 552 798Z','#fce4aa',3);
    const flip = turning ? anim('leafBack',leftLeaf(studyPage(2),44))+anim('leafFront',front) : '';
    const spread = right+(opening?anim('openBack',left)+anim('openFront',cover):left)+flip+
      path('M0 11Q-10 415 0 807','none',3,'#795447');
    const draw = at(241,395,anim('write',at(5,9,path('M0 0L150 -42H986V44H151Z','#553642',0,ink,.2),-46,.78)+at(0,0,pencil(),-46,.78)));
    if(moving)return at(960,540,at(-340,-395,spread+draw),-4,1.9);
    const pen = at(1552,943,pencil(),-71,.78);
    const base = path('M-6 9L710 -1L729 863L0 890Z','#4f2530',0,ink,.36);
    const spreadShadow = base+(opening?anim('openBack',mirror(base)):mirror(base));
    const insert = at(0,-391,spreadShadow+spread);
    return pen+at(947,536,opening?anim('dropBook',insert):insert,-3)+
      (opening?ticks(259,828,947,1.1)+shine(1466,260,1110,.64):'');
  }
  function sharpened(){
    const shaving=path('M-80 -74Q-113 9 -52 70L-38 68L-32 79L-19 74L-8 89L3 82L12 91L26 80L42 83L51 69L65 71Q115 10 92 -54L27 -22Q11 25 -14 -22Z','#f2bd78',4)+
      path('M-81 -68Q-102 28 -47 62Q17 110 76 54Q109 12 91 -50','none',10,'#e18b27')+
      repeat(11,i=>at(5,-12,path('M-3 23L-9 89','none',2,'#a76b44'),i*15-76))+
      path('M-15 -22Q-51 25 6 29Q68 25 30 -25Q6 -47 -29 -18Q6 -26 7 -5Q16 9 -7 11Z','#c0824e',3);
    const scrap=repeat(22,i=>at(167+rand(480),703+rand(234),path('M0 0L7 -13L13 2Z',i%3===0?'#413641':'#e8a340',1),rand(360),.3+rand(12)/10));
    const shadow=path('M0 0L154 -46L989 -47Q1004 -44 1001 42L156 45Z','#523334',0,ink,.29);
    return at(903,-118,ruled(),14,1.48)+scrap+at(299,805,shaving,54,1.12)+at(464,876,shaving,-32,.56)+
      at(528,726,anim('slide',at(16,28,shadow,-17,1.28)+at(0,0,pencil(),-17,1.28)))+
      shine(586,698,979,.8)+shine(693,639,1110,.52)+ticks(511,693,864,.9);
  }
  function chalk(){
    const marks = repeat(69,i=>at(rand(2000),rand(878),path('M0 0q102 8 252 -1','none',2+rand(29),'#cedac2',.025+rand(4)/100),rand(36)-18));
    const ledge = box(-10,864,1940,233,3,'#513235',7)+box(-10,893,1940,175,3,paint('oak'),6)+
      path('M0 894H1920L1924 993H0Z','#c68651',4)+path('M0 999H1920','none',8,'#ffce87')+
      path('M0 873H1920M0 1062H1920','none',5,'#ffcf89',.55)+
      repeat(94,i=>oval(rand(1920),898+rand(90),1+rand(8),2,'#fff9cd',0,ink,.48))+
      at(-95,741,box(0,0,461,210,25,'#392c34',6)+box(0,0,461,181,24,'#314a61',6)+box(0,0,461,126,27,'#d17739',6)+
        path('M7 38H454V68H6Z','#ffb85e',0)+path('M9 143H452','none',5,'#709293'),-4);
    const ragged = 'L14 -41L-8 -11L19 23L-9 48L0 75';
    const left = path('M0 -75'+ragged+'Q-205 78 -478 73C-524 72 -529 -70 -484 -74Z',paint('chalk'),7)+
      oval(-481,-1,30,73,'#e6e4c8',4)+path('M-439 -56Q-180 -61 -49 -53','none',10,'#fffef0')+
      path('M-443 46L-25 42','none',4,'#bfc5af');
    const right = path('M0 -75'+ragged+'L453 75Q503 76 492 -19Q489 -75 450 -74Z',paint('chalk'),6)+
      path('M28 -55L431 -57','none',10,'#fffef0')+path('M41 42L446 47','none',4,'#bfc5af')+
      anim('fracture',path('M0 -74L15 -41L-8 -11L19 23L-9 48L0 75Q70 32 30 -49Z','#c4c7ae',4));
    function powder(count,impact){
      return repeat(count,i=>{
        const a=rand(360)*Math.PI/180, r=rand(245)+50, x=Math.round(Math.cos(a)*r), y=impact?-rand(132):Math.round(Math.sin(a)*r);
        const particle=i%4===0?path('M-7 7L-9 -7L1 -12L11 4Z','#fff9dc',1):oval(0,0,10,10,'#fffce0',0,ink,.42);
        return anim('dust',at(0,0,particle,rand(160),i%5===1?3+rand(22)/10:.23+rand(10)/10),`--sm99-x:${x}px;--sm99-y:${y}px;animation-delay:${(impact?1225:492)+rand(66)}ms;animation-duration:${(impact?320:545)+rand(182)}ms`);
      });
    }
    return box(-20,-20,1960,1160,0,paint('board'),0)+marks+
      path('M-59 681Q229 614 490 652M-15 700L259 664M1371 234Q1618 192 1985 223','none',9,'#bad1ad',.28)+
      path('M92 342l88 86 145 -236M1647 362l32 76 81 9 -63 56 10 77 -75 -43 -65 29 25 -72 -53 -56 79 -6Z','none',11,'#fff3ca',.2)+
      ledge+at(1390,938,anim('impact',oval(0,0,286,19,'#533234',0,ink,.5)))+
      at(938,412,anim('strain',anim('stay',left)+anim('fall',right)+anim('seam',path('M0 -75'+ragged,'none',9,'#f8f8dd')))+
        anim('snap',path('M-42 -126L-89 -233L-15 -165L17 -289L39 -166L109 -215L62 -120M-44 119L-72 219M25 126L62 194','none',12,'#fff7bc'))+powder(51,false))+
      at(1375,905,powder(32,true));
  }
  function shuffle(){
    const cloud=path('M-98 53C-174 54 -164 -55 -91 -38C-71 -126 46 -124 72 -44C153 -67 175 52 99 53Z','#fffbed',6);
    const icons=[
      path('M0 -112L35 -34L123 -26L57 30L77 119L0 75L-77 119L-57 30L-123 -26L-34 -38Z','#ffdf61',7),
      cloud+repeat(5,i=>path(`M${-97+i*49} 80l-13 32`,'none',10,'#477fa0')),
      at(0,17,cloud),
      path('M21 -115C-174 -99 -122 144 34 108Q108 88 111 23Q-22 62 21 -115Z','#f8cf62',6)+path('M78 -91l9 23 25 6 -22 14 -4 24 -12 -21 -25 -5 20 -16Z','#f0a64a',3),
      repeat(12,i=>at(0,0,path('M0 -90L3 -121','none',11,'#d47439'),i*30))+oval(0,0,71,72,'#ffc24c',6)+oval(-24,-5,6,10,ink)+oval(24,-5,6,10,ink)+path('M-15 17Q0 31 16 17','none',5)
    ];
    const cards=['star','rain','cloud','moon','sun'].map((word,i)=>{
      const color=['#cc7859','#44877f','#5e8aac','#6a6a91','#d76444'][i];
      const card = box(-235,-283,514,636,22,'#5b303434',0)+box(-252,-312,506,632,21,'#ba9068',6)+
        box(-252,-320,506,632,21,paint('dial'),6)+path('M-247 -256H249','none',5,color)+
        oval(-201,-286,14,14,'#8d6246',4)+text(153,-277,'0'+(i+1),28,color,'print')+
        repeat(4,j=>path(`M-223 ${68+64*j}H224`,'none',2,'#75a0ae',.65))+
        at(0,-96,icons[i],-5)+at(0,184,text(0,0,word,96,'#34435b','hand','middle'),-3)+text(0,250,'noun',33,color,'print','middle');
      const [x,y,r]=[[-165,-64,-9],[155,-66,10],[-528,9,-16],[529,14,15],[0,58,-3]][i];
      return anim('card',card,`--sm99-x:${x}px;--sm99-y:${y}px;--sm99-r:${r}deg;--sm99-sway:${i%2?482:-482}px;--sm99-tilt:${i%2?21:-21}deg;animation-delay:${i*116}ms`);
    });
    return at(948,536,cards.join(''))+ticks(195,291,1005)+shine(1199,297,1120,.73);
  }
  const scenes={timer,workbook:()=>book('workbook'),gears:()=>book('gears'),chalk,pencil:sharpened,pages:()=>book('pages'),shuffle};
  if(!Object.prototype.hasOwnProperty.call(scenes,kind))return '';
  return `<svg class="sm99-scene sm99-${kind}" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round"><defs>${defs}</defs>${kind==='chalk'?'':desk()}${scenes[kind]()}</svg>`;
}

/* Original watercolor inserts. All coordinates refer to the 1920 x 1080 stage. */
function mealMotion(kind) {
  if (!['crates', 'reach', 'rice', 'tray', 'pan', 'stamp'].includes(kind)) return '';
  const prefix = `meal-${kind}-${mealMotion.serial = (mealMotion.serial || 0) + 1}-`;
  const ink = '#402c2b', cream = '#fff0c8', blue = '#44637a', rust = '#a54631';
  const fill = name => `url(#${prefix}${name})`;
  const tag = (type, attrs, content = '') => `<${type} ${attrs}>${content}</${type}>`;
  const paint = (color, w, stroke) => `fill="${color}" stroke="${w ? stroke : 'none'}" stroke-width="${w}"`;
  const p = (d, c, w = 5, s = ink) => tag('path', `d="${d}" ${paint(c,w,s)}`);
  const line = (d, s = ink, w = 3) => p(d,'none',w,s);
  const e = (x,y,rx,ry,c,w = 0,s = ink) => tag('ellipse', `cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${paint(c,w,s)}`);
  const g = (body,t = '',op = 1) => tag('g', `transform="${t}" opacity="${op}"`, body);
  const at = (x,y,body,scale=1,angle=0,sy=scale) => g(body,`translate(${x} ${y}) rotate(${angle}) scale(${scale} ${sy})`);
  const move = (name,body) => tag('g',`class="mm-${name}"`,body);
  const repeat = (n,cb) => Array.from({length:n},(_,i)=>cb(i)).join('');
  let seed = 1999;
  const rand = () => ((seed = seed*16807%2147483647)/2147483647);
  const pick = a => a[Math.floor(rand()*a.length)];
  const num = a => Math.round(a*10)/10;
  const grad = (id,colors,x=0,y=1) => tag('linearGradient',`id="${prefix}${id}" x2="${x}" y2="${y}"`,colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join(''));
  const glow = (id,c,alpha) => tag('radialGradient',`id="${prefix}${id}"`,`<stop stop-color="${c}" stop-opacity="${alpha}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/>`);
  const defs = grad('wood',['#a05b40','#d9915d','#e4ae74','#ac6044']) + grad('pot',['#637782','#fff0cf','#f3d9ad','#8d9290','#516577'],1,.18) + grad('skin',['#ffdfa6','#f5b583','#b65c47'],.1,1) + grad('steel',['#5f6a70','#d4ddd3','#fff1c9','#90a5a5','#344759'],.15,1) + grad('rice',['#fffee1','#fff0c2','#d8b485']) + grad('black',['#4e5150','#302c32','#201f28']) + grad('red',['#f69466','#b7402c','#702431'],.85,.2) + glow('sun','#ffd58b',.54) + glow('shade','#321c27',.76) + tag('pattern', `id="${prefix}weave" width="36" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"`, p('M0 0H36V22H0Z','#c28b4c',0) + p('M0 0H16V10H0ZM18 11H34V21H18Z','#edbb71',0) + line('M0 2H14M18 13H32','#ffe0a0',2) + line('M16 1V9H0M34 12V20H18','#875332',2));
  const shade = (x,y,a,b) => e(x,y,a,b,fill('shade'));
  const flower = (x,y,size,c) => at(x,y,repeat(5,i=>at(0,0,e(0,-9,5,9,c),1,i*72))+e(0,0,4,4,'#f4c177'),size);
  function grain(x,y,w,h,count) {
    return g(repeat(count,()=>{
      const a = num(x + rand()*w), b = num(y + rand()*h), len = num(20+rand()*150);
      return line(`M${a} ${b}q${num(len*.42)} ${num(rand()*8-4)} ${len} ${num(rand()*6-3)}`,pick(['#6d372e','#ffe698','#732f22']),num(1+rand()*2));
    }),'',.33);
  }
  const counter = () => shade(960,393,1200,152) + p('M-80 388Q903 371 1970 398L2010 1140H-90Z',fill('wood'),7) + line('M-20 398Q940 380 1970 408M-10 630L1940 651M-10 948L1940 916','#f9c387',5) + line('M-10 624L1940 645M-10 942L1940 910','#793e30',4) + grain(-20,410,1940,665,190) + e(710,524,1000,690,fill('sun'));
  const shine = (x,y,r) => at(x,y,p('M-24 0Q-2 -2 0 -36Q2 -2 24 0Q2 2 0 36Q-2 2 -24 0',cream,0),r);
  function rice(x,y,scale=1) {
    const grains = repeat(86,()=>{
      const a=rand()*6.283, r=Math.sqrt(rand());
      return at(num(183*r*Math.cos(a)), num(66*r*Math.sin(a)),p('M-10 0Q-4 -10 8 -5Q16 1 5 6Q-5 10 -10 0',pick(['#fff1ce','#fff9df','#fffcdf']),1.5,'#e7c596'),num(.67+rand()*.5),num(rand()*165));
    });
    return at(x,y, p('M-193 13Q-201 -3 -181 -23Q-173 -45 -141 -44Q-128 -63 -94 -57Q-74 -82 -44 -71Q-21 -87 0 -73Q23 -85 49 -66Q89 -79 108 -54Q135 -62 148 -41Q180 -41 181 -16Q206 7 186 22C148 85 -122 113 -193 13Z',fill('rice'),3,'#ad7953')+grains,scale);
  }
  const bowlBack = () => shade(0,196,310,68) + e(0,179,123,37,fill('pot'),6) + p('M-250 0Q-230 184 -25 189Q209 195 250 0Z',fill('pot'),7) + e(0,0,250,96,'#fff2cb',6) + e(0,1,232,82,'#b29e83',4,blue) + e(0,22,215,58,'#e6cb9f');
  const bowlFront = () => p('M-249 0C-233 107 209 138 249 0C214 251 -205 252 -249 0Z',fill('pot'),5) + line('M-242 22C-206 128 204 137 242 20M-234 45C-185 140 183 147 233 46',blue,5) + line('M-185 110Q-156 139 -120 145',cream,6) + repeat(5,i=>flower((i-2)*71,151-(i-2)**2*7,.95,blue));
  const bowl = (x,y,s) => at(x,y,bowlBack()+rice(0,-9,1.1)+bowlFront(),s);
  function dish(x,y,s,green) {
    const bits = repeat(22,()=>at(num(215*rand()-108),num(rand()*53-42),green ? line('M-24 0Q-8 -17 17 2T41 -6',pick(['#587244','#2e5439','#8d9949']),11)+line('M-20 -4L-3 -7','#b7ae5f',2) : p('M-27 -7L0 -19L24 -11L17 12L-15 11Z',pick(['#e87732','#be3820','#e65325']),2,'#853124')+line('M-21 -3L4 -11L18 -6M-15 3L8 0','#ffa353',4),.92,num(rand()*60-30)));
    return at(x,y,shade(6,47,203,63)+p('M-164 0Q-149 78 0 76Q146 76 164 0Z',fill('pot'))+e(0,0,164,63,cream,5)+e(0,0,140,48,green?'#5e6739':rust,4,blue)+bits+line('M-145 27C-122 78 122 80 148 24',blue,4),s);
  }
  // A loose cotton sleeve, with ribbing, folds and a double stitched cuff.
  function sleeve(c,trim) {
    return p('M307 -106Q347 -151 390 -129Q426 -160 462 -148L1550 -265L1550 245L475 130Q427 160 388 123Q345 144 319 115Q283 93 286 -9Z',c,7) + p('M310 -106Q334 -135 382 -128Q346 -5 388 126Q345 143 318 115Q276 79 287 -33Z',trim,5) + g(p('M398 112Q454 72 422 -61Q486 46 478 63L1420 24L1450 230L479 126Q427 155 398 112Z','#291f32',0),'',.2) + line('M455 -146Q397 -126 401 -55M475 125Q528 103 542 50M445 -114Q459 -71 483 -62M598 -143L813 -162',ink,4) + line('M330 -96Q300 19 337 107M355 -109Q326 17 366 111',cream,3) + repeat(8,i=>line(`M${310+Math.abs(i-3)*3} ${i*24-89}l51 1`,ink,1.5));
  }
  function hand(c,trim) {
    return p('M448 -104L286 -81C226 -91 184 -119 143 -102L24 -60Q-5 -49 3 -29Q8 -17 26 -19L100 -38L16 -7Q-4 2 4 21Q10 34 33 28L106 7L56 35Q35 51 50 67Q62 78 86 67L137 45L115 64Q98 84 115 97Q129 106 156 90L196 67Q234 84 284 66L452 103Z',fill('skin'),6) + p('M240 -22Q212 -4 184 15L127 64C104 88 126 109 158 99Q206 83 233 71Q257 71 282 59',fill('skin'),5) + line('M135 73Q153 57 164 75L145 91Q129 92 135 73M34 -53L15 -44M19 9L38 3M70 49L87 39M131 -51L151 -60M146 -16L166 -24M109 24L121 19M265 -63Q290 -43 287 -19','#ab6049',3) + line('M59 -63L136 -89M198 -83L240 -76','#ffe6bf',5) + sleeve(c,trim);
  }
  // Closed hand holding a utensil. Origin is the point where it meets the handle.
  function grip(c,trim) {
    return p('M380 -95L226 -70Q149 -106 77 -106Q24 -111 -27 -66Q-61 -47 -44 -10L-18 37Q-1 73 31 56Q55 91 85 66Q113 85 143 63Q180 80 214 49L387 98Z',fill('skin'),6) + line('M31 56L12 12M85 66L69 16M143 63L122 31','#854832',4) + p('M137 -72Q106 -90 62 -71L-25 -32Q-58 -18 -46 7Q-34 28 0 20L74 2Q137 41 195 -10',fill('skin'),5) + p('M-29 -17L-3 -24Q12 -12 5 3L-22 8Q-38 4 -29 -17Z','#ffd6ac',2,'#b47357') + line('M56 -55L67 -42M209 -45Q229 -20 254 -30','#a75c48',3) + at(0,0,sleeve(c,trim),1,0,.94);
  }
  function crates() {
    const leg = p('M-52 0H55L40 506Q11 532 -39 507Z',fill('wood'),7) + p('M18 0H55L40 506L14 514Z','#814631',4) + line('M-35 71L-29 415M-34 469L-30 495M-12 179L-19 329','#f2b16e',4) + line('M-3 469L8 455M-4 482L14 462M-32 395L-9 369','#63312b',3);
    function crate(c,t,d) {
      const holes = repeat(3,i=>repeat(7,j=>at(42+j*52,86+i*48,p('M0 0H36V28Q20 35 0 29Z',d,3)+line('M1 31L37 30',t,3))));
      return shade(221,282,330,64) + p('M0 22L67 -26H452L422 25Z',d) + p('M422 23L452 -26V221L417 277Z',d) + p('M10 23H421L416 280H16Z',c,7) + holes + p('M0 16H430V63H1ZM7 241H423V279H7Z',c) + line('M5 24H419M12 249H414M23 67V235M402 65V233',t,5) + p('M145 36Q145 26 156 26H274Q286 26 286 37V52H145Z',d,4) + p('M136 116Q153 104 176 112H277Q302 115 298 138L293 205L136 209Z','#e2c488',4) + at(214,161,p('M-3 -17C23 -37 46 -9 28 15Q3 43 -25 19Q-49 -8 -24 -20Z',c,3)+p('M0 -17Q-3 -35 23 -33Q21 -18 0 -17Z','#5a6d42',3)+line('M-20 -6L-23 3',cream,4)) + line('M63 261L93 255M371 54L406 47M26 140L42 135',t,3);
    }
    return p('M-40 619Q921 598 1980 638V1120H-40Z','#9c694e',0) + grain(0,645,1900,455,96) + shade(969,610,978,418) + at(494,321,leg,.8) + at(1426,321,leg,.8) + move('crate-a',at(502,490,crate('#b84632','#f68a50','#5b2b2b'))) + move('crate-b',at(1413,515,crate('#3e7666','#87a680','#253a3c'),-1,0,1)) + shade(332,876,144,44) + shade(1584,876,144,44) + at(332,358,leg) + at(1584,358,leg) + p('M250 274H1674L1655 436Q1197 429 931 441L267 433Z',fill('wood'),7) + grain(280,347,1220,81,52) + p('M174 271L424 140Q1008 128 1509 143L1743 278L1741 328Q988 343 179 325Z',fill('wood'),8) + grain(421,154,991,107,64) + line('M183 271Q996 286 1733 278M207 286L682 290M1174 295L1623 288','#ffd08c',5) + line('M240 309L646 315M910 284L873 299L955 287M1510 304L1574 289M343 409L498 409M299 397L339 375','#6d392d',4) + e(325,381,10,9,'#695041',3) + e(1581,385,10,9,'#695041',3) + bowl(742,172,.42) + dish(1185,201,.65,true);
  }
  function reach() {
    return counter() + bowl(1334,404,.71) + dish(753,432,.79,true) + dish(975,553,1.05,false) + dish(1264,700,.87,true) + bowl(542,702,.84) + at(1023,823,repeat(2,i=>at(0,i*26,p('M0 0L440 -5Q459 1 441 12L0 6Z',fill('steel'),3))),1,-5) + move('small',at(865,615,hand('#c4624c','#f0be73'),-.67,-20,.67)) + move('large',at(737,482,hand('#477779','#94a684'),1.05,-10));
  }
  function riceScene() {
    const spoon = p('M-10 -25Q44 -23 139 -50L812 -287Q854 -299 856 -265L181 -9Q140 7 82 51Q-80 112 -172 20Q-209 -36 -10 -25Z',fill('steel'),6) + line('M-166 11Q-139 48 -47 54M163 -30L566 -171',cream,5);
    return counter() + dish(399,472,.88,true) + dish(1479,594,1,false) + at(888,663,bowlBack() + rice(-8,7,1.05),1.27) + move('spoon',at(901,474,spoon + at(521,-172,grip('#984436','#d88147'),1.04,-15))) + move('scoop',at(873,442,rice(0,0,.8),1,-6)) + at(888,663,bowlFront(),1.27) + move('glint',shine(659,678,.84));
  }
  function tray() {
    const cakes = [['#fff5db','#d6b68b'],['#bacb78','#739057'],['#ffb4a1','#d27e72'],['#ffd17e','#d59658']];
    const cake = (i) => {
      const [c,d] = cakes[i];
      return shade(2,27,118,43) + p('M-103 0Q-98 -57 -39 -71Q13 -89 70 -54Q94 -36 104 -3Q111 25 83 35Q-17 65 -89 30Q-106 23 -103 0Z',d,5) + p('M-103 -1C-78 -108 72 -102 104 -4C68 33 -51 44 -103 -1Z',c,4) + line('M-83 -17Q-40 -85 39 -54',cream,6) + line('M-69 -6Q-35 14 17 10M46 6L70 -1',d,3) + e(-31,-43,11,5,cream);
    };
    const pine = repeat(37,i=>{
      const a = i*2.4, r = i<20?.86:rand()*.77;
      return at(num(440*r*Math.cos(a)),num(282*r*Math.sin(a)),repeat(10,j=>{
        const h = num(80+rand()*62);
        return at(0,0,p(`M0 0Q-11 -63 0 -${h}Q-3 -72 6 0Z`,pick(['#365648','#637339','#43583e','#808a47']),1.6,'#324938'),1, j*9-44);
      }),.94,num(a*57.3+50),.62);
    });
    const edge = repeat(80,i=>{
      const a = i*Math.PI/40;
      return at(num(553*Math.cos(a)),num(337*Math.sin(a)),line('M-9 -11L8 12','#80442a',4) + line('M-2 -11L14 11','#ffe1a2',3),1,num(i*4.5+90));
    });
    const arranged = [[-252,-112,2,-19],[3,-156,1,1],[251,-108,0,16],[-338,41,1,-9],[-112,3,0,9],[134,-2,3,-12],[336,27,2,11],[-226,175,3,19],[13,171,2,-9]];
    return counter() + at(940,567,shade(10,92,711,408) + e(0,34,570,352,'#92522c',7) + e(0,0,570,352,'#d4914a',7) + e(0,0,539,323,fill('weave'),5) + edge + pine + arranged.map(([x,y,i,a])=>at(x,y,cake(i),.97,a)).join('')) + move('last-cake',at(1190,721,cake(1),1,-15)) + move('place',at(1144,664,hand('#56688a','#dfa562'),.89,-12));
  }
  function pan() {
    const crumbs = repeat(82,()=>{
      const a=rand()*Math.PI*2, r=Math.sqrt(rand());
      return at(num(289*r*Math.cos(a)),num(157*r*Math.sin(a)),e(0,0,num(5+rand()*23),num(3+rand()*11),pick(['#a64721','#e88632','#ffce6d','#ffdf8a','#ce6929'])),1,num(rand()*100));
    });
    const scallions = repeat(33,()=>{
      const a=rand()*6.28, r=Math.sqrt(rand());
      return at(num(253*r*Math.cos(a)),num(145*r*Math.sin(a)),p('M-48 -7L45 -5L39 9L-51 6Z',pick(['#748332','#3f632c','#e25923','#88923e']),2,'#995424') + line('M-43 -4L25 -2','#eac65e',2),num(.65+rand()*.58),num(rand()*99-60));
    });
    const pancake = p('M-313 -21Q-319 -98 -228 -126Q-203 -159 -164 -153Q-94 -200 -49 -179Q27 -211 72 -177Q112 -194 174 -148Q256 -140 285 -85Q318 -71 302 -29Q337 12 300 57Q305 103 223 122Q188 172 154 155Q64 207 11 186Q-45 211 -111 181Q-192 189 -231 137Q-308 130 -292 83Q-344 72 -313 -21Z','#b65425',6) + p('M-304 -14Q-326 -99 -224 -124Q-177 -150 -91 -165Q-48 -183 4 -167Q60 -194 135 -143Q219 -139 262 -89Q310 -74 289 -25Q335 16 285 53Q289 91 228 104Q170 171 97 154Q61 186 -48 167Q-148 166 -197 122Q-237 126 -251 76Q-319 78 -304 -14Z','#eda53b',3,'#8f421d') + crumbs + scallions + line('M-294 -24Q-310 -86 -217 -117M-158 -142L-96 -153M213 110L248 85','#ffe88e',7);
    const spatula = p('M5 -56L143 -67Q200 -64 223 -31L518 -74L532 -22L230 12Q217 49 160 62L3 66Q-17 10 5 -56Z',fill('steel'),5) + repeat(3,i=>line(`M34 ${i*30-28}l116 -7`,'#484344',10)) + p('M399 -74L793 -138Q823 -109 804 -51L411 -7Q383 -30 399 -74Z','#925336',5) + line('M419 -60L777 -114','#f1b672',5) + at(531,-64,grip('#d48841','#8b4635'),.87,-6);
    const oil = repeat(28,i=>at(num(353*Math.cos(i*2.4)),num(215*Math.sin(i*2.4)),e(0,0,9,5,'#a97338',2,'#ffc365')+e(-3,-2,3,2,cream),num(.4+rand()*.87)));
    const steam = repeat(3,i=>at(648+i*157,354,line('M0 0C-80 -49 60 -83 -19 -152','#fff0ce',8),num(.7+rand()*.4)));
    return counter() + g(p('M55 0H627L1584 1080H975ZM682 0H861L1831 1080H1640Z','#ffedb3',0),'',.18) + shade(848,804,750,223) + at(841,574,p('M-708 305L-555 -186L508 -208L653 311L626 385L-685 386Z',fill('pot'),7) + p('M-708 305L-555 -186L508 -208L653 311Z','#74807b',6) + e(0,78,476,279,fill('black'),7) + p('M-396 -115L-812 -328Q-888 -358 -922 -306Q-942 -267 -883 -239L-425 -37Z',fill('black'),7) + line('M-847 -308L-524 -153','#a69075',7) + e(0,38,502,317,'#222128',7) + e(0,0,509,312,'#726c60',7) + e(0,0,496,297,fill('black'),5) + e(0,17,421,251,'#252630',4,'#58524b') + line('M-463 -103Q-329 -305 26 -301','#f7ce8a',7) + oil + e(173,8,179,89,'#50372b') + e(296,16,61,53,'#784629')) + move('turner',at(1031,590,spatula,1,-8)) + move('stuck',at(841,574,pancake)) + move('steam',steam);
  }
  function stamp() {
    const seal = e(0,0,75,71,'none',7,rust) + e(0,0,65,60,'none',3,rust) + flower(0,0,2.9,rust) + repeat(5,i=>at(0,0,e(0,-53,5,4,rust),1,i*72+36)) + g(repeat(21,()=>e(num(rand()*98-49),num(rand()*79-40),num(rand()*4+1),1.4,cream)),'',.74);
    const icon = p('M-72 -14H72Q59 43 0 40Q-62 40 -72 -14ZM-33 38H33V48H-33Z',blue,0) + line('M-39 -31Q-50 -44 -33 -59M-8 -29Q-22 -45 -6 -63M23 -31Q8 -53 25 -59',blue,6) + line('M62 16L117 -76M73 24L135 -63',blue,7);
    const card = shade(10,56,677,401) + p('M-480 -272H448L481 -234V263L-478 271Z','#bda071',5) + p('M-480 -284L445 -286L478 -245V252L-479 261L-476 75Q-438 62 -478 39Z',fill('rice'),6) + p('M445 -286L478 -245L423 -245Z','#e5ba83',3) + line('M-428 -240H401M-428 -123H426M-428 -114H426M-428 56H426M-428 222H426M-428 -113V223M-215 -113V222M0 -113V222M215 -113V222M426 -114V222',blue,4) + at(-4,-174,icon,.76) + repeat(2,i=>at(i?269:-269,-179,flower(0,0,1.12,blue)+line('M-116 0H-36M36 0H116',blue,3))) + repeat(2,i=>g(at(i?-112:-320,-27,seal,.92,i?16:-11),'',i?.65:.83)) + move('ink',at(108,-27,seal,.96,-8)) + repeat(22,i=>e(-454,i*22-245,4,5,'#b79c76'));
    const block = e(0,0,108,65,'#76372e',5) + p('M-116 -55H116V-9C116 65 -117 65 -116 -9Z','#9f392b',6) + e(0,-54,116,59,fill('red'),6) + p('M-64 -222Q-20 -144 -69 -84Q-102 -31 3 -29Q93 -30 71 -79Q25 -144 64 -221Z',fill('red'),6) + e(0,-237,90,83,fill('red'),6) + line('M-63 -265Q-42 -299 -4 -295M-96 -28L-73 -16M-48 -108L-58 -82','#ffba80',6) + at(-67,-213,grip('#425e69','#97af9e'),1.22,2);
    return counter() + at(920,608,card,1,-6) + move('block-shadow',shade(1030,578,162,84)) + move('block',at(1025,570,block));
  }
  const draw = {crates,reach,rice:riceScene,tray,pan,stamp}[kind];
  return `<svg xmlns="http://www.w3.org/2000/svg" class="meal-motion meal-motion-${kind}" viewBox="0 0 1920 1080" width="1920" height="1080" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round"><defs>${defs}</defs>${e(930,504,947,621,fill('sun'))}${draw()}</svg>`;
}

/* Original ward inserts. Include wardMotion.css once. All geometry is in stage pixels. */
function wardMotion(kind) {
  const labels={bed:'A pencil sketches a sleeping woman, turned away on her hospital pillow.',bedPage:'A sketchbook opens to the drawing of the sleeping woman.',quote:'Next time you draw me, let me look at you.',button:'A large button slips through a knitted cardigan at the waist.',slippers:'Two women’s slippers land one after the other beside the hospital bed.',wrist:'A hand writes National Police Hospital on the inside of a wrist.'};
  if (!Object.prototype.hasOwnProperty.call(labels,kind)) return '';
  const id='wm'+(wardMotion.serial=(wardMotion.serial||0)+1)+'-';
  let seed=1999;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const url=k=>`url(#${id}${k})`;
  const p=(d,fill='none',stroke='none',w=1,a='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${a}/>`;
  const line=(d,s='#553b31',w=3,a='')=>p(d,'none',s,w,a);
  const oval=(x,y,rx,ry,f,s='none',w=1,a='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}" ${a}/>`;
  const g=(t,content,a='')=>`<g transform="${t}" ${a}>${content}</g>`;
  const use=(k,a='')=>`<use href="#${id}${k}" ${a}/>`;
  const shade=(k,...c)=>`<linearGradient id="${id}${k}" x2=".35" y2="1">${c.map((v,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
  let defs=shade('wood','#684939','#b58158','#8b5741','#523930')+shade('leaf','#f8e7bf','#fff3d4','#f4dfb6','#d4b586')+shade('skin','#f0bb88','#f8cea0','#e8aa80','#bb6d53')+shade('nail','#fff1d1','#e8a58a')+shade('blue','#4c6667','#374848','#233132')+shade('cloth','#839386','#5e796f','#3a5751')+shade('gold','#ffe9ab','#d29542','#955328')+shade('floor','#a2b0a2','#d9c6a1','#ceb999','#b89777')+shade('ruby','#bc6555','#923d39','#5b2b31')+shade('metal','#56605e','#c3cec1','#f2e7c8','#87796a','#413e3a')+`
  <radialGradient id="${id}edge" r="68%"><stop offset=".46" stop-color="#402a24" stop-opacity="0"/><stop offset="1" stop-color="#241820" stop-opacity=".5"/></radialGradient>
  <filter id="${id}soft" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="${id}tooth" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency=".08" numOctaves="2" result="n" seed="9"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>
  <filter id="${id}grain"><feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
  <pattern id="${id}paper" patternUnits="userSpaceOnUse" width="172" height="172"><rect width="172" height="172" filter="${url('grain')}"/></pattern>`;
  const soft=`filter="${url('soft')}"`;
  const clip=(k,d,body)=>{defs+=`<clipPath id="${id}${k}">${p(d,'#fff')}</clipPath>`;return `<g clip-path="${url(k)}">${body}</g>`};
  const ink='#49332b',skin=url('skin');
  const drawing=kind==='bed', writing=kind==='quote'||kind==='wrist';
  // A pen held between thumb and forefinger, pointing to the origin.
  if(writing){
    const pen=p('M0 0L16 -4 39 -14 65 -17H550V18H65L39 13 16 4Z',url('metal'),ink,2.5)+p('M55 -17L552 -20V20L55 18Q48 0 55 -17Z','#273b50',ink,2)+line('M65 -11H549','#75899a',5)+line('M78 -16V17M85 -16V17','#d2ab6e',4)+oval(0,0,2.5,2.5,'#273544');
    defs+=`<g id="${id}tool">${g('rotate(34)',p('M614 1Q711 -7 900 82L1521 340L1328 788L610 410L485 343Z',skin,ink,3)+p('M775 10Q694 260 531 414L1400 916L1610 262Z',url('blue'),ink,4)+line('M800 19Q717 286 552 424','#9d9f83',5)+oval(293,38,289,27,'#452c2555','none',1,soft)+p('M151 16 C181 -47 222 -124 329 -134 Q401 -127 505 -109 C577 -91 626 -26 711 3 L827 361 485 365 Q313 265 254 157 Q158 143 144 94 Q125 44 151 16Z',skin,ink,3)+p('M144 65Q194 89 269 54L322 112Q189 157 144 94Z','#b67357')+line('M157 77Q187 105 249 92M207 120Q256 141 287 116M369 -91Q410 -108 481 -88','#a56347',3)+pen+p('M127 -15 C123 -42 155 -65 199 -81 Q301 -125 373 -88 Q402 -79 436 -33 L397 -9 Q359 -29 298 -36 Q234 -30 184 -15 Q139 -4 127 -15Z',skin,ink,3)+p('M136 -23Q136 -48 185 -60Q203 -53 196 -29Q162 -14 136 -23Z',url('nail'),'#ad7156',2)+line('M277 -91Q283 -69 294 -58M288 -92Q294 -71 304 -61','#b37450',2)+p('M577 244Q420 243 328 154 C273 126 173 99 155 50 Q146 17 179 9 Q205 -3 258 5 C325 5 365 -4 449 2 Q535 26 627 114',skin,ink,3)+p('M169 52Q159 26 186 14Q226 6 253 17Q269 35 252 62Q217 71 169 52Z',url('nail'),'#b6785a',2)+line('M309 18Q296 43 318 70M317 22Q307 41 322 56M450 26Q499 53 501 81','#ad694b',2.5)+line('M175 34Q206 20 238 25','#fff1cd',4))}</g>`;
  }
  // The pencil point is the local origin. The wrist continues underneath the cuff.
  function sketchGrip(){
    const crease=(d,w=2.3)=>line(d,'#af6b51',w),nail=d=>p(d,url('nail'),'#aa654f',2);
    defs+='<linearGradient id="'+id+'finger" x1="0" y1="0" x2="1" y2=".35"><stop stop-color="#f5c293"/><stop offset=".55" stop-color="#f6c99a"/><stop offset="1" stop-color="#f2bc8c" stop-opacity="0"/></linearGradient>';
    const palm='M155 -6 C158 -38 198 -87 246 -107 Q268 -120 305 -110 L390 -92 C436 -82 459 -60 488 -14 C521 40 541 104 565 163 C577 198 598 222 646 261 L845 419 L607 685 L405 426 C388 403 365 388 331 370 C271 338 230 285 208 233 Q188 199 184 165 C152 149 140 122 144 98 Q113 73 131 35 Z';
    const arm=p(palm,skin,ink,3.3)+p('M132 39Q157 6 226 9L292 157Q206 204 185 164Q146 141 144 98Q116 74 132 39Z','#9a46312e')+
      crease('M145 98Q166 114 205 93M183 165Q208 169 228 144M210 234Q228 239 244 224M420 -42Q456 -21 465 7M490 82Q519 121 521 148')+
      p('M331 396 Q456 361 588 191 L2260 1519 L1690 2260Z',url('blue'),ink,4)+
      p('M331 396Q459 347 588 191L641 235Q532 372 382 458Z',url('cloth'),ink,3.5)+
      line('M355 405Q485 352 603 216M375 432Q499 379 622 231','#c6ba97',4)+line('M454 477Q529 416 575 389M651 274L787 354','#192e33',4);
    const pencil=g('rotate(-14)',p('M0 0L71 -16H613V16H71Z','#efca93',ink,2.6)+p('M0 0L23 -5L21 5Z','#33302d')+
      p('M71 -15H586V15H71L76 6 68 0 74 -6Z','#d18930')+p('M71 -15H586V-6H74Z','#ffdb77')+p('M76 7H586V15H71Z','#954d24')+
      p('M587 -15H625Q631 -15 631 -10V10Q631 15 625 15H587Z','#a05343',ink,2)+p('M576 -17H600V17H576Z',url('gold'),ink,2)+line('M582 -15V15M594 -15V15','#ffe7a0',2));
    // One continuous index contour wraps over the shaft; the thumb overlaps from below.
    const index=p('M449 -30C422 -69 394 -90 352 -100L296 -119Q258 -130 228 -112Q185 -86 143 -54 C114 -33 111 -3 133 10 C149 21 172 13 194 -2L263 -49 Q275 -57 295 -51L371 -21 C398 -8 430 12 448 40',url('finger'),'none')+
      line('M449 -30C422 -69 394 -90 352 -100L296 -119Q258 -130 228 -112Q185 -86 143 -54C114 -33 111 -3 133 10C149 21 172 13 194 -2L263 -49Q275 -57 295 -51L339 -34',ink,3.2)+
      nail('M132 -24Q144 -45 174 -56Q189 -56 198 -30Q178 -6 150 0Q130 3 132 -24Z')+line('M140 -24Q148 -37 166 -43','#fff0cf',3.4)+crease('M241 -96Q261 -83 264 -68M250 -101Q267 -91 271 -76M352 -77Q366 -66 370 -51M371 -21Q404 -9 420 16');
    const thumb='M405 336C352 312 322 278 295 227C275 194 249 167 218 139L145 75C118 51 111 27 128 9C148 -12 184 -10 216 11Q252 36 299 54C367 80 426 134 454 211';
    const front=p(thumb,url('finger'),'none')+line(thumb,ink,3.3)+nail('M133 28Q137 11 156 9Q180 8 208 30Q208 55 182 73Q148 61 133 28Z')+line('M143 29Q149 12 173 21','#fff1cf',4)+crease('M233 54Q218 65 215 88M244 56Q231 69 227 84M315 88Q343 112 349 131M360 286Q390 307 418 312M462 243Q471 263 485 273');
    return `<g class="wardSketchHand" visibility="hidden">${g('scale(.84)',oval(293,172,206,103,'#452c2538','none',1,soft)+arm+pencil+index+front)}</g>`;
  }
  // Single-line cursive alphabet, units measured from the baseline.
  const abc={N:[30,'M0 1Q6 -20 4 -33Q10 -28 21 -2Q24 -31 29 -36'],P:[25,'M1 1L5 -32M0 -29C33 -46 32 -15 5 -14'],H:[29,'M5 -33L1 1M26 -35L22 0M0 -14Q16 -18 29 -17'],a:[19,'M15 -15C9 -24 -2 -10 2 -2Q6 5 15 -14Q11 5 20 -2'],c:[16,'M14 -13C12 -26 -3 -10 3 -2Q7 2 17 -5'],d:[20,'M14 -15C4 -22 -4 0 4 0Q14 1 19 -34Q13 -20 14 -2Q16 2 21 -3'],e:[16,'M0 -6C19 -8 13 -23 6 -15C-5 -4 3 7 17 -5'],i:[9,'M4 -16Q0 7 10 -3M6 -24L7 -25'],k:[18,'M2 0Q8 -22 7 -34M4 -7L17 -18M8 -10Q13 1 20 -2'],l:[11,'M1 -10Q16 -38 8 -34Q2 -30 2 -6Q3 4 12 -3'],m:[28,'M1 -17L1 0Q13 -32 11 -1Q27 -33 22 -4Q22 2 29 -3'],n:[19,'M2 -16L1 0Q15 -30 14 -5Q14 2 20 -3'],o:[18,'M14 -16C4 -21 -3 -3 5 0C12 3 19 -13 12 -16Q12 -10 19 -12'],p:[20,'M3 -15L0 12M2 -7C16 -31 24 -3 6 -1Q12 2 21 -4'],r:[15,'M2 -16L1 0Q5 -18 15 -16'],s:[15,'M14 -16C5 -21 0 -13 6 -10C25 -1 4 4 1 -2'],t:[14,'M7 -28Q-1 10 15 -4M0 -17L15 -18'],u:[20,'M2 -16C-3 7 9 3 15 -16Q11 5 21 -3'],w:[27,'M2 -16C-2 3 7 7 13 -13C10 11 26 -2 22 -17Q21 -10 28 -11'],x:[18,'M1 -17Q10 -1 19 0M16 -18L1 0'],y:[19,'M2 -17C-2 7 9 2 16 -17Q12 16 3 13C-6 10 12 2 20 -6'],',':[9,'M5 -2L2 6'],'.':[8,'M4 -1L5 -2']};
  // Each pen-down stroke is a separate path. A dot or crossbar never appears early.
  function script(text,x,y,width){
    const letters=Array.from(text,c=>abc[c]||[15,'']);
    const scale=width/letters.reduce((v,c)=>v+c[0]+1,0);
    let pos=0, strokes='';
    for(const [w,d] of letters){
      const jitter=rand()*2-1;
      for(const part of d.match(/M[^M]+/g)||[]){
        const path=part.replace(/(-?\d+) (-?\d+)/g,(_,u,v)=>{
          const dy=Number(v)+jitter;
          return (x+(pos+Number(u)-.123*dy)*scale).toFixed(2)+' '+(y+dy*scale).toFixed(2);
        });
        strokes+=line(path,kind==='wrist'?'#293856':'#413932',scale*(kind==='wrist'?2.45:2.15),'visibility="hidden"');
      }
      pos+=w+1;
    }
    return `<g class="wardLine">${strokes}</g>`;
  }
  const writer=()=>`<g class="wardPen" visibility="hidden">${use('tool')}</g>`;
  function desk(){
    return p('M0 0H1920V1080H0Z',url('wood'))+times(68,i=>{
      const y=rand()*1380;
      return line(`M-20 ${y}q${350+rand()*430} ${-80+rand()*110} 2060 -360`,i%2?'#edbe8322':'#291c191f',1+rand()*4);
    })+p('M0 95L1090 0L0 981ZM1160 0H1761L510 1080H0V1009Z','#ffd88d35')+g('translate(82 0) rotate(10)',p('M0 -80H330V770L0 770Z','#48655f',ink,4)+line('M314 -80V753H0','#f6d29c',3,'stroke-dasharray="8 6"')+oval(286,583,13,13,url('gold'),ink,2));
  }
  function sketch(){
    const lead='#524840',fine=(d,w=2)=>line(d,lead,w),f=(d,c,w=3)=>p(d,c,lead,w);
    const pillow='M471 399 Q472 360 460 338 Q514 347 583 324 C684 302 752 280 885 299 Q967 311 1021 301 C995 373 1087 510 1006 640 Q981 665 962 693 C866 659 727 711 606 676 Q520 663 463 675 Q494 640 485 591 Q452 480 471 399Z';
    const covers='M1124 373 Q1192 349 1276 367 Q1327 373 1399 366 L1465 374 Q1449 407 1464 459 L1466 658 Q1401 650 1339 682 Q1215 715 1114 688 Q1053 676 973 696 Q997 657 997 619 Q1080 570 1073 478Z';
    const body='M798 436 C831 375 937 353 1003 388 C1044 406 1090 408 1159 399 Q1225 530 1129 628 C1058 596 1002 628 918 596 Q851 586 811 551Z';
    const hair='M617 476 C586 448 596 378 653 348 C731 308 814 334 847 404 C869 459 833 498 889 535 Q908 555 957 550 C913 570 873 568 849 545 Q875 583 926 583 Q875 601 835 575 C805 561 791 523 759 514 Q718 504 702 457 Q678 485 646 490 Q668 480 669 457 Q632 475 629 488Z';
    const front='M1135 361 Q1177 386 1145 428 C1118 478 1128 535 1102 556 Q1077 573 1107 602 Q1118 623 1075 661 Q1045 680 998 688 L965 683 Q1001 626 980 580 C1026 529 1022 497 1043 452 Q1087 382 1135 361Z';
    const contour=[['M460 338Q514 347 583 324C684 302 752 280 885 299Q967 311 1021 301',316],['M617 476C586 448 596 378 653 348C731 308 814 334 847 404C869 459 833 498 889 535Q908 555 957 550',440],['M926 583Q875 601 835 575C805 561 791 523 759 514Q718 504 702 457Q678 485 646 490',300],['M821 387Q920 349 1003 388C1044 406 1090 408 1159 399',270],['M1135 361Q1177 386 1145 428C1118 478 1128 535 1102 556Q1077 573 1107 602Q1118 623 1075 661Q1045 680 998 688',350],['M998 688Q1053 676 1114 688Q1215 715 1339 682Q1401 650 1466 658',380]];
    const hatch=(x,y,n,len,space)=>times(n,i=>line(`M${x+i*space} ${y+rand()*16}l${-len*.45} ${len+rand()*27}`,lead,1.2+rand(),'opacity=".45"'));
    let bed=fine('M442 540L448 309Q448 256 487 249L748 211Q778 210 789 239L815 301M462 331L464 309Q465 276 491 266L740 228Q765 226 773 251L790 301M528 266L527 337M542 260L543 332M694 240L701 310M711 238L717 310M785 269L971 273Q1012 274 1013 307M830 305L1436 341M452 663Q472 704 611 704L1050 722L1392 716M457 677L463 713M478 687L482 726',2.7)+fine('M448 396L440 655M435 436L436 514M470 301Q481 284 534 276M568 236L734 212M944 301L1446 326M1395 332L1477 350M539 713L927 728M1023 734L1309 726',1.35)+hatch(497,652,98,41,8);
    bed+=f(pillow,'#f6e7c8')+fine('M461 338Q520 364 566 357M470 353Q507 369 531 414M478 658Q535 634 619 645M495 423Q543 456 600 440M506 577Q551 548 580 486M469 661Q488 666 571 616M492 605Q612 686 735 639M711 626Q876 706 975 656M486 397Q485 373 477 358M959 354L1018 305L995 355',1.8)+oval(788,506,219,101,'#82644829')+hatch(639,494,65,55,5);
    bed+=f('M639 458Q615 474 633 495Q673 530 714 518Q733 541 795 530L813 427Z','#eed6b4')+f('M769 510Q695 519 641 550L605 545Q588 521 555 514L543 521L520 525Q508 534 525 540Q517 547 532 551Q528 560 553 565L586 576Q614 608 696 596L783 561Z','#efd6b3')+fine('M525 540L560 538L586 549M532 551L565 552M543 521L563 524M604 546L585 551');
    bed+=f('M628 541Q722 486 813 499Q858 514 851 614Q742 601 672 615L613 598Z','#d6d6c1')+fine('M640 533L629 603M648 533L640 605M672 549L735 525M649 593Q715 583 751 602');
    bed+=f(body,'#d1d0b8')+clip('gown',body,times(11,i=>times(7,j=>{const x=815+i*35+(j%2)*17,y=377+j*35;return line(`M${x} ${y}l4 -5 4 5 -4 5Z`,'#807f70',1.5)}))+hatch(871,549,45,64,7))+fine('M867 400Q939 395 936 489Q920 554 991 574M912 461Q926 500 908 547M829 536Q898 536 922 557M952 411Q957 429 1014 427M1023 503Q978 553 985 581M889 387Q936 376 974 396',2.4);
    bed+=f(hair,'#796c5e')+clip('hair',hair,times(39,i=>{const x=585+i*6;return line(`M${x} ${505+rand()*65}Q${x-67} ${368+rand()*27} ${679+i*2} 328 Q${827+i} 334 ${859+i*2} 547`,i%4===0?'#fce4b56b':'#473d37aa',1+rand()*2.7)}))+fine('M608 484Q552 347 701 330M704 329Q845 317 854 433Q870 537 933 536M762 525Q802 532 817 572Q843 607 913 599M675 468Q658 522 611 495M749 529Q756 558 787 560',1.6);
    bed+=f(covers,'#e7d8bb')+clip('duvet',covers,hatch(1121,616,74,70,6)+hatch(1165,418,19,148,4))+fine('M1119 612Q1188 569 1284 593M1133 603Q1242 564 1379 587M1203 670Q1274 635 1368 645L1459 606M1177 432Q1214 388 1293 395M1136 550Q1187 532 1220 504M1285 450Q1327 413 1419 424M1372 629Q1429 579 1454 522',2.3)+f(front,'#f8ebcd')+fine('M1122 376Q1103 438 1066 457M1108 442Q1052 494 1048 548L995 586M1094 565Q1045 582 1018 619M1080 607Q1031 635 1009 678M1109 609Q1099 645 1064 662M1087 443Q1132 390 1125 372',2.3);
    const art=`<g filter="${url('tooth')}" ${drawing?'class="wardSketchArt"':''}>${bed}</g>`;
    return drawing?art+contour.map(([d])=>line(d,lead,3.6,'class="wardContour"')).join('')+sketchGrip():art;
  }
  function book(){
    const leaf='M363 91Q940 82 1552 96L1545 1002Q928 991 368 1002Z';
    const page=p('M340 98H1579V1024H340Z','#26170f99','none',1,soft)+p('M351 74L1567 83L1561 1027L348 1026Z','#3e4b43',ink,5)+times(6,i=>g(`translate(${i%3*2} ${19-i*3})`,p(leaf,'#dbbf8d','#957958',1.5)))+p(leaf,url('leaf'),'#a28765',2)+line('M375 158Q866 146 1541 159','#b9996d77',2);
    const binding=times(26,i=>g(`translate(${408+i*44} 0)`,oval(0,123,8,10,'#765637')+oval(1,122,6,8,'#38271c')+line('M-3 119Q-19 52 13 69Q22 74 19 86','#36332e',7)+line('M-5 107Q-12 64 9 69','#dcc59b',2)));
    const cover=kind!=='bedPage'?'':`<g class="wm-cover">${p(leaf,url('cloth'),ink,4)+line('M389 117L1522 121L1518 975H395Z','#d8c598',3)+line('M399 128H1512L1507 965H405Z','#d8c598',1)+g('translate(960 500)',times(7,i=>g(`rotate(${i*360/7})`,p('M0 0Q-82 -90 0 -126Q82 -90 0 0Z','none','#d8c598',3)))+oval(0,0,28,28,'#d8c598'))}</g>`;
    const words=kind==='quote'?script('Next time you draw me,',539,825,834)+script('let me look at you.',616,925,687)+writer():'';
    return desk()+g('rotate(-3 960 540)',page+sketch()+cover+binding+words);
  }
  function wrist(){
    const arm='M-166 35Q63 -23 244 47C387 70 505 240 711 241Q1178 241 1671 146L1929 126V986Q1392 846 934 820Q733 786 614 850C425 982 215 1018 -132 938L-167 818Q54 829 162 762Q-39 686 -129 482Z';
    const palm=p(arm,skin,ink,5)+clip('arm',arm,p('M-65 884Q296 995 522 834C669 716 816 758 997 779L1661 813L1690 1076H0Z','#9e4c344f')+p('M-35 82Q210 66 415 205Q556 309 839 292L1721 180V86H0Z','#fff1bc61')+p('M611 299Q429 416 418 599Q486 511 532 498Q536 358 611 299Z','#c07c5733')+p('M443 839Q419 723 241 675Q104 656 -45 713Q303 696 443 839Z','#b265534d'))+
      line('M22 141Q225 209 268 374M185 232Q408 444 324 718M-37 425Q119 538 142 629M45 457Q89 493 144 495M158 762Q346 691 468 817M280 677Q403 678 441 719M419 393Q506 304 573 311M583 324Q521 425 543 561M525 688Q529 732 551 750M623 288Q569 401 598 541M608 628Q619 683 604 739M704 376Q690 490 705 547','#a8543ebb',3.5)+line('M178 781Q311 745 366 784M604 329Q560 421 565 487M273 459Q276 604 244 629','#fce0af',6)+line('M808 652Q924 632 1097 694L1294 707M1073 687Q1158 651 1269 664M1051 317Q1143 402 1368 361','#74907145',4);
    const sleeve=p('M1545 108Q1516 430 1491 582Q1480 811 1507 968L2045 1142V-59Z',url('cloth'),ink,5)+p('M1518 132C1450 366 1449 733 1457 874Q1461 940 1507 960L1671 992Q1622 604 1737 65Z',url('leaf'),ink,4)+line('M1530 149C1489 385 1470 739 1482 862Q1483 925 1511 933L1669 961M1715 77Q1603 557 1648 988','#b08d6a',3,'stroke-dasharray="13 8"')+line('M1685 524Q1811 397 2100 345M1674 716L2000 843M1689 736L1934 856M1721 276L2025 148','#375047',5);
    return desk()+g('rotate(7 960 540)',g('translate(6 44)',p(arm,'#321e18aa','none',1,soft))+palm+sleeve+script('National Police Hospital',654,556,750)+writer());
  }
  function slippers(){
    const ground=p('M0 0H1920V1080H0Z',url('floor'))+times(8,i=>line(`M${-870+i*493} 0l837 1080`,'#675b4966',3))+times(5,i=>line(`M0 ${i*338}l1920 -310`,'#675b4966',3))+times(490,()=>oval(rand()*1920,rand()*1080,rand()*5,rand()*2,rand()>.5?'#765c482a':'#fff2d743'))+p('M1388 0H1920V168L823 1080H96ZM1920 245V678L1466 1080H936Z','#fff1bb70');
    const bed=oval(259,664,302,60,'#372f2655','none',1,soft)+oval(302,565,93,104,'#383934',ink,6)+oval(332,565,80,96,'#6e6b5c',ink,4)+oval(340,564,48,61,url('metal'),ink,4)+p('M240 165H350V461Q399 486 365 580Q322 617 297 559L289 497H235Z',url('metal'),ink,4)+oval(336,553,17,17,'#41423d',ink,3)+p('M-20 247L945 0H1486L-20 388Z',url('cloth'),ink,5)+line('M-20 352L1235 15','#f1e9bc',5)+p('M-20 -14L1479 -9Q1307 79 1065 76Q908 142 729 154Q640 237 501 193Q385 193 324 274Q171 296 117 275L-20 351Z',url('leaf'),ink,4)+line('M60 73Q121 198 117 275M633 57L501 193M630 79L533 170M784 23L730 154M975 9L908 85M12 302Q295 155 522 163','#bda27e',4);
    const sole='M-133 -140C-141 -306 120 -339 139 -154C158 -54 93 23 104 113C152 301 -109 306 -101 127C-100 55 -130 -34 -133 -140Z';
    const shoe=g('translate(-4 23)',p(sole,'#603c35',ink,5))+g('translate(0 13)',p(sole,'#c5956c',ink,3))+p(sole,url('ruby'),ink,4)+g('scale(.87 .94)',p(sole,'#d99f7a','#63312b',3))+g('scale(.81 .91)',p(sole,url('leaf'),'#b07456',3))+oval(1,141,70,71,'#ac6e4025')+line('M-78 43Q-50 119 -68 153Q-52 230 25 215Q91 208 72 118L81 22','#bd916c',2,'stroke-dasharray="6 6"')+p('M-123 16Q-125 -18 -144 -137C-167 -331 137 -346 152 -163Q161 -86 111 10Q42 -79 -123 16Z',url('ruby'),ink,4)+line('M-120 10Q14 -77 112 4','#f2c793',9)+line('M-122 -4Q12 -92 116 -10M-132 -113Q-149 -226 -45 -258Q114 -297 138 -153','#f4bc83',2.5,'stroke-dasharray="7 6"')+line('M-117 -139Q-112 -222 -45 -233','#de8a69',7)+g('translate(0 -120) rotate(-20)',line('M-50 25Q-13 30 39 -28M-33 20L-23 -13M14 -5L46 4','#e7b57a',3)+times(5,i=>g(`rotate(${72*i})`,oval(0,-16,8,14,'#f2d6a4','#e8af82',2)))+oval(0,0,8,8,'#c58743'));
    defs+=`<g id="${id}shoe">${shoe}</g>`;
    const pair=(x,y,r,d)=>g(`translate(${x} ${y}) rotate(${r})`,`<g style="--wm-delay:${d}ms"><g class="wm-shadow">${g('translate(-27 49)',p(sole,'#422b20a1','none',1,soft))}</g><g class="wm-fall">${use('shoe')}</g></g>`);
    return ground+bed+pair(838,640,-17,20)+pair(1201,587,7,660);
  }
  function button(){
    const loops=times(5,i=>line(`M${i*9-18} -15q-4 9 -6 24l6 7M${i*9-18} -15q5 8 6 24l-6 7`,'#1c3a3350',2));
    defs+=`<pattern id="${id}knit" patternUnits="userSpaceOnUse" width="45" height="32" patternTransform="rotate(4)">${g('translate(18 16)',loops+line('M1 -15Q-5 4 0 15M19 -15Q11 4 19 15','#d2daa847',2))}</pattern>`;
    const panel=(d)=>p(d,url('cloth'),ink,5)+p(d,url('knit'));
    const left='M-60 -108H1075C886 285 991 728 827 1192H-60Z';
    const right='M1035 -107C905 100 818 349 817 475Q795 799 1077 1175H2000V-107Z';
    const rightSide=panel(right)+line('M1233 -106Q987 347 1042 627Q1073 860 1371 1188','#304838',7)+line('M1260 -106Q1008 346 1066 625Q1090 858 1398 1188','#adc19f',3,'stroke-dasharray="11 10"')+line('M1230 482Q1450 343 1950 346M1145 563Q1460 705 1918 697M1284 760Q1530 975 1930 944M1592 -38L1431 165','#213e394d',15)+line('M1058 -87Q831 283 837 516Q850 815 1113 1171','#bfcea0',3);
    const slot=oval(0,0,125,29,'#192826','#243028',9)+times(27,i=>{const x=(i-13)*9,y=30*Math.sqrt(1-x*x/15625);return line(`M${x} ${-y-11}l3 12M${x} ${y+11}l3 -12`,'#9ba285',4)});
    const disk=oval(0,17,113,116,'#6f4628',ink,5)+oval(0,0,114,114,url('gold'),ink,4)+oval(0,-1,96,97,'#f7d58c','#ffeeb7',4)+oval(0,0,81,82,url('gold'),'#9c592b',3)+line('M-91 -40Q-55 -109 25 -98M78 65Q98 45 101 22','#fff5c6',6)+times(4,i=>g(`rotate(${i*90})`,oval(21,21,11,12,'#44281c','#9d6033',3)))+line('M-22 -23L25 21M-23 19L22 -21','#375245',11)+line('M-22 -24L24 19M-23 17L19 -22','#869279',4);
    const fingers=p('M-100 235C119 94 296 87 472 147Q648 190 803 323Q922 401 893 462C840 522 770 441 727 437L594 410Q536 490 405 544L-65 725Z',skin,ink,5)+p('M817 381Q866 401 887 440Q874 477 840 459Q804 442 789 413Z',url('nail'),'#a46141',3)+line('M665 264Q630 279 610 318M671 275Q645 293 635 323M785 335L756 371M393 258Q477 241 556 298','#ac684c',3)+p('M-70 371Q236 264 471 399Q548 444 590 542C698 551 796 525 867 556C919 583 897 654 833 675Q715 706 605 718Q390 949 134 979L-140 945Z',skin,ink,5)+p('M741 573Q798 551 860 570Q901 593 869 635Q810 668 754 650Q724 622 741 573Z',url('nail'),'#ad684b',3)+line('M772 578Q826 566 855 584','#fff3d4',6)+line('M560 542Q611 556 686 552M630 594Q619 627 650 656M649 584Q636 627 662 645M496 762Q517 751 543 707M86 849Q223 861 364 729','#ac684c',4);
    return p('M0 0H1920V1080H0Z',url('leaf'))+times(15,i=>line(`M${i*135} 0l-102 1080`,'#bda88166',2))+g('rotate(-5 960 540)',panel(left)+line('M786 -132Q645 436 556 1193M758 -118Q626 476 529 1194','#314a43',6)+line('M793 -104Q690 434 569 1168','#b1bf9c',3,'stroke-dasharray="11 9"')+`<g class="wm-panel">${rightSide}${g('translate(943 524)',`<g class="wm-hole">${slot}</g>`)}</g>`+g('translate(942 522)',`<g class="wm-button"><g class="wm-turn">${oval(15,38,126,120,'#22191899','none',1,soft)+disk}</g><g class="wm-lip">${p('M-132 2Q0 36 133 0L121 74Q-14 103 -125 68Z',url('cloth'))+p('M-132 2Q0 36 133 0L121 74Q-14 103 -125 68Z',url('knit'))+line('M-132 2Q0 36 133 0','#a5af88',6,'stroke-dasharray="4 5"')}</g></g>`)+`<g class="wm-hand">${fingers}</g>`);
  }
  const art=kind==='slippers'?slippers():kind==='button'?button():kind==='wrist'?wrist():book();
  return `<svg class="wm-stage wm-${kind}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" role="img" aria-label="${labels[kind]}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${art}<rect width="1920" height="1080" fill="${url('paper')}" opacity=".23" style="mix-blend-mode:multiply"/><rect width="1920" height="1080" fill="${url('edge')}" pointer-events="none"/></svg>`;
}

/* Inline, stage-sized drawings. Pair with campusMotion.css. */
const campusMotion = (() => {
  let serial = 0;
  return function campusMotion(kind) {
    const id = `cmv${++serial}-`;
    const ink = '#462e29', milk = '#fff1d2', gold = '#d59936', brass = '#ffd982', teal = '#326066';
    const ref = name => `url(#${id}${name})`;
    const repeat = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('');
    const group = (attrs, content) => `<g ${attrs}>${content}</g>`;
    const at = (transform, content) => group(`transform="${transform}"`,content);
    const anim = (name, content) => group(`class="cmv-${name}"`,content);
    const fade = (opacity, content) => group(`opacity="${opacity}"`,content);
    const paint = (fill, stroke, w) => `fill="${fill}" stroke="${stroke}" stroke-width="${w}"`;
    const p = (d,fill='none',stroke=ink,w=3) => `<path d="${d}" ${paint(fill,stroke,w)}/>`;
    const brush = (d,fill) => p(d,fill,'none');
    const e = (x,y,rx,ry,fill,stroke='none',w=3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${paint(fill,stroke,w)}/>`;
    const dot = (x,y,r,fill,stroke='none',w=3) => e(x,y,r,r,fill,stroke,w);
    const box = (x,y,width,height,r,fill,stroke=ink,w=3) => `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}" ${paint(fill,stroke,w)}/>`;
    const grad = (name,colors,dir='x') => {
      const radial = dir==='r', tag = radial?'radialGradient':'linearGradient';
      return `<${tag} id="${id}${name}" ${radial?'':`x2="${dir==='y'?0:1}" y2="${dir==='x'?0:1}"`}>` + colors.map((color,i) => `<stop offset="${i/(colors.length-1)}" stop-color="${color}"/>`).join('') + `</${tag}>`;
    };
    const glint = (x,y,s=1,c=brass) => at(`translate(${x} ${y}) scale(${s})`,brush('M0 -20 Q2 -3 14 0 Q2 2 0 20 Q-2 3 -14 0 Q-2 -2 0 -20Z',c));
    const shadow = (x,y,rx,ry) => fade(.45,e(x,y,rx,ry,ref('shadow')));
    const note = (x,y,s,a,c=ink) => at(`translate(${x} ${y}) rotate(${a}) scale(${s})`,p('M0 0 L1 -43 Q13 -42 23 -28 Q20 -49 -5 -53 L-6 -5',c,c,2)+at('rotate(-22 -10 0)',e(-10,0,13,8,c)));
    const notes = () => anim('note-a',note(791,310,1.2,14,'#ab432c')) + anim('note-b',note(754,269,.85,-9,teal)) + anim('note-c',note(840,349,.82,18,'#6e3831'));
    const defs = grad('china',['#c79c72','#ffe3b7','#fff8de','#fff4d4','#dfb383'],'d') +
      grad('metal',['#996940','#f8ce7c','#fff1ba','#e9ae54','#ad7034']) +
      grad('slate',['#152f36','#356069','#547778','#234044','#16292d']) +
      grad('paper',['#ffefd0','#fff9e7','#ecd4b1'],'d') + grad('tea',['#bc692d','#883c20','#461d17'],'r') +
      grad('shadow',['#29171a','#51252200'],'r') +
      `<pattern id="${id}cross" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 0L10 10 M0 10L10 0" stroke="#342f32" stroke-width="2.6"/></pattern>` +
      `<pattern id="${id}grain" width="107" height="97" patternUnits="userSpaceOnUse">` +
      repeat(40,i=>e((i*41+13*i*i)%107,(i*23+9*i*i)%97,i%4===0?2.8:.9,.75,i%3?ink:milk)) + '</pattern>';
    // Uneven dry-brush edges let the underlying scene show through.
    function wash(tint) {
      const contour = 'M179 343 Q207 267 296 214 L244 229 Q322 183 421 154 L366 162 Q458 120 572 126 L544 114 Q667 83 794 135 L783 122 Q905 160 945 218 L979 231 L963 234 Q1021 297 1002 356 L1030 337 Q1008 432 942 473 L970 466 Q888 532 768 551 L808 558 Q716 584 607 574 L628 589 Q451 589 369 538 L351 544 Q269 496 224 441 L209 443 Q175 406 200 337Z';
      return fade(.34,brush(contour,tint)) + fade(.3,at('translate(1190 690) rotate(180)',brush(contour,tint))) +
        fade(.18,brush(contour,ref('grain'))) +
        fade(.66,p('M262 211q60 -49 146 -62 M771 557q57 -5 101 -29 M221 447l-13 -20 M956 192l19 13 M346 530l34 16',tint,2.6)) +
        fade(.72,repeat(24,i=>{
          const a=i*2.39;
          return dot(Math.round(600+(397+i%4*14)*Math.cos(a)),Math.round(348+(211+i%5*13)*Math.sin(a)),1+i%4*.7,i%3?tint:brass);
        }));
    }
    function coffee() {
      const sprig = at('translate(570 424) rotate(-8)',p('M-52 28 Q-9 28 27 0 M-28 25Q-17 9 -23 -7 M-5 15 Q25 18 39 10',teal,2.7) +
        brush('M-26 24Q-55 18 -49 1 Q-30 5 -26 24 M-5 16Q-12 -8 3 -16 Q9 -1 -5 16 M4 16Q17 37 31 21Z',teal) +
        at('translate(29 -5)',repeat(8,i=>at(`rotate(${45*i})`,e(0,-12,5,11,'#547b7c',teal,1)))+dot(0,0,6,gold)) + dot(-23,-8,5,'#b95132') + dot(-34,-5,4,'#cc6b3b'));
      const handle = 'M714 324 C872 224 862 413 722 426 Q704 428 694 446';
      const steam = (x,y,s,cl) => at(`translate(${x} ${y}) scale(${s})`,anim(cl,brush('M0 0 C43 -41 -45 -66 -7 -123 C-25 -70 61 -44 0 0',milk)));
      return wash('#efc48c') + anim('cup-shadow',shadow(603,551,303,52)) +
        p('M323 507 C340 618 828 618 857 508Z','#dabe93',ink,4) + e(590,503,267,76,ref('china'),ink,4) +
        e(590,502,244,64,'none',gold,4) + e(590,502,153,40,'#c49a6a','#a06d46',2) +
        e(590,506,147,36,'#e7c59c') + p('M383 482q54 -27 132 -29 M693 551q66 -8 101 -24',milk,6) +
        anim('cup',p(handle,'none',ink,35) + p(handle,'none','#e5bf90',27) + p('M736 315 C847 248 861 393 732 413','none',milk,12) + p('M765 295q56 -20 63 28 M817 370q-12 24 -53 39','none',gold,4) +
          p('M469 467 L476 503 Q565 545 672 503 L676 468Z',ref('china'),ink,4) +
          p('M391 308 Q396 456 478 488 C530 510 619 513 678 486 Q745 451 752 308Z',ref('china'),ink,4.5) +
          brush('M398 331Q428 445 527 490Q482 486 457 461Q414 422 398 331','#dbb285') +
          p('M458 467 Q558 523 688 465 M401 341 C463 404 701 391 743 342','none','#b67a32',3) + sprig +
          e(571,308,181,61,'#f9ddaf',ink,4.7) + e(571,308,175,56,'#ba8056',gold,6) +
          e(571,318,165,44,ref('tea'),'#783a24',2) +
          p('M416 318 Q450 282 564 283 M668 292q41 6 53 20','none','#f0b05a',4) +
          p('M424 322q23 17 71 20 M514 345l12 1','none','#f8db9d',5) +
          repeat(9,i=>dot(640+i*8,290+i*i*.33,1.5+i%3,'#e2a15a')) +
          p('M412 330 Q439 348 475 351 M508 360l18 1 M532 361l4 0 M687 348l12 -3 M666 262l10 3 M710 277l6 4','none','#fff2ca',6) +
          p('M478 353l7 1 M568 365l12 -1 M706 342l7 -4 M405 323l6 3','none','#9b6636',3) +
          steam(530,305,1.12,'steam-a') + steam(607,304,.78,'steam-b') + anim('shine',glint(440,347,.82,milk)));
    }
    function spill() {
      const graphite='#685953';
      const lid='M438 303 Q459 284 493 281 Q514 228 577 231 Q651 224 680 273 Q719 279 727 298 Q581 331 438 303Z';
      const bowl='M453 316 Q412 391 508 443 L499 462 Q567 484 662 459 L653 442 Q746 402 708 313 Q571 344 453 316Z';
      const sketch = p('M451 332 C354 256 335 393 473 398 M444 351 C374 292 373 375 463 382 M713 333 C805 256 844 385 696 397 M717 347 C794 291 804 366 705 384','none',graphite,3) +
        p(lid,'none',graphite,3.2) + p(bowl,'none',graphite,3.5) +
        p('M565 231Q535 196 580 196 Q614 195 590 230 M461 298 Q571 316 701 292 M493 282 Q576 300 684 274 M486 424Q554 452 679 424 M503 441Q571 458 658 440 M451 346Q567 376 716 339 M451 354Q573 387 714 348 M477 456 Q379 476 428 488Q498 500 744 468','none',graphite,2.3) +
        fade(.6,at('translate(-4 3)',p(lid+bowl,'none',graphite,1.2))) +
        repeat(13,i=>p(`M${459+i*4} ${370+i*5}l${17+i} -${19+i}`,'none',graphite,1.25)) +
        repeat(9,i=>p(`M${502+i*4} ${281-i*.5}l${18+i} -${28+i}`,'none',graphite,1.4)) +
        repeat(24,i=>p(`M${430+10*i} ${471+i%3*3}l-17 11`,'none',graphite,1.15)) +
        repeat(7,i=>at(`translate(${498+i*28} ${387-((i-3)**2)*1.7})`,p('M0 -8q-20 19 0 33q17 -19 0 -33Z M0 -4l0 26','none',graphite,1.6)));
      const napkin='M291 158L848 148L855 203L864 206L858 525L803 530L801 540L296 534L300 467L294 460Z';
      const stain='M-111 -5 Q-124 -29 -78 -44 Q-65 -67 -22 -54 Q5 -71 28 -54 Q72 -61 83 -33 Q131 -25 106 3 Q140 17 90 34 Q88 52 50 48 Q22 68 -3 54 Q-23 70 -55 49 Q-87 53 -91 29 Q-134 21 -111 -5Z';
      return wash('#deb07e') + shadow(605,530,372,74) +
        at('rotate(-7 590 346)',at('translate(8 10)',p(napkin,'#c99f7b',ink,3)) + p(napkin,ref('paper'),ink,3.8) +
          p('M301 466L303 168L838 159 M313 518L790 523 M853 216L848 514L806 518','none','#d2b18a',2) +
          fade(.24,brush('M295 354 L857 332L853 345L296 360 M571 155L590 533L574 531Z','#bf9264')) +
          fade(.13,brush(napkin,ref('grain'))) + fade(.9,sketch) +
          at('translate(791 502) rotate(-72)',p('M0 0L50 -13H303Q318 -3 303 12L50 13Z','#efb24e',ink,3) + brush('M0 0L51 -12L48 1L54 12Z','#ebc898') + brush('M0 0L17 -4L19 5Z',ink) + p('M52 -5H278 M52 6H278','none','#a15831',3) + box(271,-13,23,26,3,ref('metal'),ink,2) + box(294,-12,21,24,4,'#c45e45',ink,2))) +
        at('translate(638 400)',anim('stain',fade(.62,p(stain,'#a84e17','#843219',4)) + fade(.23,at('scale(.94 .89)',brush(stain,'#7a3219')))) +
          anim('puddle',e(0,0,62,26,ref('tea'))+p('M-48 3 Q-32 18 -13 15 M25 -14l10 2','none','#f1b46b',4)) +
          anim('specks',dot(-117,31,6,'#7c3519')+dot(-100,42,3,'#ac5e26')+e(96,-51,8,5,'#8b461d')+dot(113,-47,3,'#8b461d')+e(43,65,5,3,'#ac5e26')) +
          anim('splash',p('M-45 -25Q-69 -67 -78 -63 M23 -25Q52 -78 56 -74 M53 -12Q88 -39 89 -38','none','#7d3518',5) + dot(-88,-75,6,'#86411d') + dot(65,-89,5,'#86411d'))) +
        anim('drop',p('M638 62C638 91 614 109 615 129C617 161 660 163 661 129C660 106 642 93 638 62Z',ref('tea'),ink,3) + p('M626 126q-3 10 6 15','none',brass,5));
    }
    function birds() {
      const bird = (cl) => {
        const feet = p('M-21 -32L-21 -3L-4 -6 M-21 -4L-13 1 M16 -36L11 -4L34 -5 M11 -4L24 2','none',ink,5);
        const plumage = p('M-60 -84L-139 -57L-125 -51L-135 -44L-45 -53Z','#72412b',ink,4) +
          p('M-87 -71Q-61 -87 -39 -124Q-30 -181 22 -180Q74 -177 75 -112Q91 -65 56 -39Q10 -4 -48 -42Q-65 -52 -87 -71Z',ref('china'),ink,4.5) +
          brush('M-30 -138Q-12 -194 44 -173Q72 -163 74 -128Q35 -151 -6 -117Z','#a45026') +
          p('M-26 -141Q11 -201 59 -158 M-51 -58q24 24 52 22','none','#704331',2) +
          brush('M-21 -116Q20 -145 72 -129L79 -117L59 -110Q52 -85 38 -93L42 -115Q22 -129 -21 -116',ink) +
          p('M65 -125L96 -116L66 -110Z','#c98944',ink,3) + dot(42,-131,10,'#211c1d','#ffdb93',2) + dot(45,-135,3,milk) +
          e(6,-105,12,13,ink) + p('M-100 -63Q-70 -104 -40 -111Q4 -115 11 -78Q-30 -42 -100 -63Z','#97542c',ink,3.8) +
          p('M-80 -69L-37 -84 M-57 -68L-18 -85 M-54 -96L-30 -103','none',ink,7) + p('M-57 -87L-44 -71 M-36 -94L-21 -78','none','#f2c983',5) +
          p('M28 -52l10 -7 M38 -50l9 -7 M50 -56l7 -9 M-7 -48l7 4','none','#b3845b',2.4);
        return feet + anim(cl,plumage);
      };
      const tile = p('M-51 0Q-46 -54 0 -52Q46 -53 51 1L50 55H-51Z','#637377',ink,3.6) +
        p('M-47 16Q-32 -44 16 -41 M-43 23Q-28 -36 12 -33','none','#b2b59e',3) +
        dot(0,34,48,'#425559',ink,4) + dot(0,34,39,'#728282',ink,2) +
        at('translate(0 34)',repeat(7,i=>at(`rotate(${i*360/7})`,e(0,-19,7,13,'#536366','#38484a',1.5)))+dot(0,0,9,'#c39b62',ink,2));
      return wash('#bcdbd4') + fade(.67,brush('M202 392 Q299 247 425 319 Q516 284 638 342 Q830 214 974 393Z','#788c80') +
        p('M561 328L569 212H578L586 328 M556 213H590L596 189H551Z','#b16e4c','#64544b',2) +
        p('M574 188V104 M562 180H586 M551 198H596','none','#694535',4) + dot(574,104,4,'#c5412c') +
        p('M315 221q68 -23 143 -21 M729 159q63 15 145 10','none',milk,6)) +
        p('M237 420L963 411L939 536L267 553Z','#814631',ink,4) + p('M285 534L926 519 M324 544L646 535','none','#ce784a',4) +
        repeat(7,i=>at(`translate(${294+i*102} ${442-i*2})`,tile)) +
        at('translate(420 388)',anim('hop',bird('bob'))) + at('translate(774 380) scale(-.92 .92)',bird('look')) +
        anim('chirp',p('M663 255l-22 -15 M659 271l-30 -2 M666 288l-18 8','none',brass,5));
    }
    function tape() {
      const hub = (x,cl) => at(`translate(${x} 317)`,dot(0,0,78,'#201b1b','#121618',4) +
        dot(0,0,67,'none','#4d3530',2) + dot(0,0,50,'#cdbd97',ink,3) +
        anim(cl,dot(0,0,43,'#faf2d5','#776956',2) + dot(0,0,29,'#25292c',ink,2) +
          repeat(6,i => at(`rotate(${60*i})`,box(-5,-35,10,15,2,'#faf2d5','none') + dot(0,-37,3,i?'#b1a588':'#b94327')))));
      return wash('#edbd86') + shadow(600,534,390,72) + at('rotate(-7 600 346)',
        box(266,146,672,413,26,'#162c32',ink,5) + box(263,134,672,412,25,ref('slate'),'#221e1b',5) +
        box(291,166,615,297,22,ref('paper'),ink,3.7) + box(304,225,590,185,7,'#ca5836','none') +
        repeat(3,i=>box(304,231+i*12,590,6,0,['#ffd572','#ef9141','#e57b34'][i],'none')) +
        p('M330 191H859 M330 207H859 M411 434H778','none','#ac8968',1.6) +
        box(371,245,453,144,70,'#1b3136',ink,4) + box(502,276,195,82,8,'#b8b398','#000',3) +
        e(511,317,40,42,'#452a23') + e(694,317,40,42,'#452a23') +
        repeat(9,i=>p(`M${558+i*10} 351v-${i%4===0?17:9}`,'none',milk,2)) +
        hub(464,'reel-a') + hub(734,'reel-b') + p('M568 287l-8 27 M583 287l-10 40','none','#eee3bf',4) +
        p('M372 544L399 476H799L826 544Z','#2c4649','#151e1f',4) +
        repeat(4,i=>dot([435,504,693,763][i],518,i===1||i===2?11:15,'#171d1d','#81908a',2)) +
        repeat(18,i=>p(`M${534+i*7} 491v36`,'none','#152c2d',2)) +
        [[285,155],[913,155],[287,519],[912,519],[601,446]].map(([x,y])=>at(`translate(${x} ${y}) rotate(${x})`,dot(0,0,9,'#bfaa8c',ink,2)+p('M-6 0H6 M0 -6V6','none',ink,2))).join('') +
        fade(.14,box(293,168,609,294,19,ref('grain'),'none')) + p('M322 143H576 M278 198V276 M851 143H888','none','#a5b8a7',3));
    }
    function music() {
      const disc = (x,y,a) => at(`translate(${x} ${y}) rotate(${a})`,box(-40,-27,80,54,9,'#462522',ink,2) +
        anim('jingle',repeat(2,i=>at(`translate(0 ${i?9:-8})`,e(0,0,52,10,ref('metal'),ink,3) + p('M-34 -4Q-9 -25 25 -4','none',brass,3)))) + dot(0,0,5,brass,ink,2));
      return wash('#fed296') + shadow(568,538,286,49) + notes() +
        anim('shake',at('rotate(-19 556 358)',
          p('M332 335C337 242 776 235 785 335L785 418C719 540 364 511 332 413Z','#aa4d2c',ink,5) +
          e(558,332,227,87,ref('metal'),ink,4) + e(558,331,207,71,'#713420',ink,3) +
          brush('M364 351C413 272 720 268 752 352C688 418 430 420 364 351','#ffdb99') +
          p('M342 364Q526 484 775 365 M345 414C422 493 696 501 777 413','none','#f6ba59',4) +
          disc(396,409,24) + disc(551,452,0) + disc(710,414,-24) +
          repeat(4,i=>dot([338,469,632,780][i],[380,444,444,380][i],6,brass,ink,2)) +
          p('M344 391Q347 468 278 502L312 500L314 524Q374 480 350 389Z','#af3928',ink,3) +
          p('M345 394Q384 469 348 542L374 524L392 548Q414 459 345 394Z',teal,ink,3) +
          p('M302 369q-22 -49 10 -92 M286 340q-10 -32 8 -58 M807 394q23 -38 4 -78','none',milk,5))) +
        anim('shine',glint(328,212,1.4)+glint(303,237,.65)+glint(823,450));
    }
    function mic() {
      const cord='M593 527C591 640 332 579 355 511C385 430 651 662 907 511';
      return wash('#e4ac85') + p(cord,'none','#271f20',15) + p(cord,'none','#735348',3) + notes() +
        anim('swing',box(573,475,40,57,10,'#222c31',ink,4) +
          repeat(4,i=>p(`M578 ${503+i*6}h30`,'none','#737a70',2)) +
          p('M534 242L556 488Q590 506 631 488L652 242Z',ref('slate'),'#1e2122',5) +
          p('M549 295L563 463 M556 294l4 50','none','#92a9a0',3) +
          p('M555 465Q590 478 633 465L632 482Q599 495 556 482Z',ref('metal'),ink,3) +
          box(580,322,28,70,11,'#161c20','#9c9777',2) + box(584,327,20,34,6,'#ac422c',ink,2) +
          repeat(3,i=>p(`M587 ${338+i*6}h14`,'none','#f8b16e',2)) +
          dot(593,201,97,ref('china'),ink,5) + dot(593,201,95,ref('cross')) +
          p('M501 201Q510 140 570 117','none','#fff1c9',4) +
          p('M494 182Q580 219 692 182L692 205Q606 243 494 205Z',ref('metal'),ink,4) +
          p('M526 256Q590 279 660 256L655 294Q595 316 530 294Z',ref('slate'),ink,4) +
          p('M532 282Q596 301 654 282','none',brass,5) +
          anim('shine',glint(520,163,1.12,milk)+glint(673,201,.78,milk))) +
        anim('chirp',p('M375 207l-41 -15 M369 236l-56 5 M381 264l-38 19','none',brass,6));
    }
    function shoes() {
      const shoe = p('M-147 -69L-175 -219L-84 -229L-80 -66Z',ref('paper'),ink,4) +
        repeat(7,i=>p(`M${-144+i*9} -148l8 66`,'none','#d1b994',2)) +
        p('M-186 -256L-65 -246L-60 -163L-173 -147Z',ref('slate'),ink,4) +
        p('M-180 -177L-57 -194L-51 -158L-177 -140Z','#568087',ink,4) +
        p('M-166 -151L-65 -166 M-152 -243l10 42','none','#deb374',2) +
        p('M-161 -23L-156 -81Q-152 -90 -144 -82Q-117 -63 -94 -92L-79 -95Q-59 -57 -8 -46Q18 -40 16 -13Q-5 4 -161 -23Z','#fffbea',ink,4) +
        brush('M-155 -74Q-133 -63 -126 -26L-157 -25Z','#c7d2c8') +
        p('M-161 -31Q-35 -18 16 -26L17 -10Q11 1 -15 1L-162 -7Z',ref('paper'),ink,3.6) +
        p('M-157 -22Q-11 -10 11 -18 M-51 -27Q-49 -46 -36 -53','none',teal,3) +
        dot(-124,-51,14,'#e6dfcc',teal,2) + dot(-124,-51,8,'#be512f') +
        repeat(4,i=>at(`translate(${-94+i*12} ${-75+i*9})`,dot(0,0,5,ink) + p('M0 0l17 -10','none',ink,6) + p('M0 0l17 -10','none',milk,3))) +
        p('M-83 -88C-132 -126 -136 -90 -83 -88C-43 -119 -43 -87 -83 -88Q-70 -69 -49 -76','none',ink,3);
      return wash('#dbc4a7') + repeat(4,i=>at(`translate(${220+i*200} ${560-i*91})`,
        p('M0 0L201 0V48L0 48Z','#977965',ink,3) + box(-8,-8,212,18,4,ref('china'),ink,3) +
        p('M9 30H86 M121 21H184 M24 39H53','none','#b89877',2))) +
        at('translate(590 461)',shadow(-69,2,109,14) + anim('tip',shoe)) +
        at('translate(390 552)',anim('step',shoe));
    }
    function leaf() {
      const fan='M0 0Q-18 -21 -79 -42Q-96 -49 -82 -63Q-88 -83 -65 -84Q-61 -109 -42 -99Q-27 -116 -15 -104L-5 -70Q-2 -121 18 -110Q37 -118 44 -98Q62 -105 68 -86Q90 -85 89 -67Q105 -49 76 -43Q21 -20 0 0Z';
      const ginkgo = (x,y,s,a,cl,color) => at(`translate(${x} ${y})`,anim(cl,at(`rotate(${a}) scale(${s})`,
        p('M0 -4Q-4 52 22 87','none','#ac6a23',5) + p(fan,color,'#925021',3) +
        fade(.56,brush('M0 0Q18 -21 76 -43Q91 -49 91 -59Q46 -50 0 0 M0 0L-71 -78L-50 -51Z','#d97520') +
          repeat(13,i=>p(`M0 0Q${(i-6)*4} -32 ${(i-6)*13} ${-93+Math.abs(6-i)**2*1.1}`,'none',i%2?'#b86926':'#fff5a4',2))) +
        fade(.28,brush(fan,ref('grain'))))));
      return wash('#d5c195') + fade(.48,brush('M233 350L955 337L952 484L217 515Z','#984f34') +
        repeat(3,i=>at(`translate(${341+235*i} 467)`,p('M-65 0V-94A65 65 0 0 1 65 -94V0Z','#455d58','#edc38e',11) + p('M0 -151V0 M-65 -92H65 M-65 -45H65','none','#dfb88a',6)))) +
        anim('wind',p('M188 353C301 249 517 487 714 344S892 191 1017 211 M301 452C470 463 674 487 761 392S825 317 960 288','none',milk,3)) +
        ginkgo(347,240,.46,-35,'leaf-a','#f1a32a') + ginkgo(679,166,.62,54,'leaf-b','#ffcb43') +
        ginkgo(521,344,1.16,-23,'leaf-c','#ffcf39') + ginkgo(832,261,.45,130,'leaf-d','#f7b629') +
        ginkgo(377,428,.7,74,'leaf-e','#e99b24') + ginkgo(814,499,.35,212,'leaf-f','#ffde63');
    }
    const scenes = {coffee,spill,birds,tape,music,mic,shoes,leaf};
    if (!Object.prototype.hasOwnProperty.call(scenes,kind)) return '';
    return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="cmv-stage cmv-scene-${kind}" viewBox="0 0 1200 675" width="1920" height="1080" stroke-linejoin="round" stroke-linecap="round"><defs>${defs}</defs>${scenes[kind]()}</svg>`;
  };
})();

function smallArt(k){
 const bars=Array.from({length:12},(_,n)=>`<i style="top:${180+n*53}px"></i>`).join('');
 if(k==='door')return `<div class="doorReveal">${portrait('jiyeong','tense')}<div></div></div>`;
 if(k==='sign')return `<div class="clipPad"><strong>Sketch club</strong>${bars}<div class="sigNames">Seon-u<br>Hye-jin<br>Min-ju<br>Jin-ah<br>So-min</div><div class="nameInk">Eun-hee</div><div class="signPencil">${leadPencil}</div></div>`;
 if(k==='bag')return `<div class="unpackBag"><i></i><span>Su-hee</span></div>`;
 if(k==='ring')return `<div class="pcs99"><div></div><b>PCS</b><section>${Array.from({length:12},(_,i)=>`<i>${'123456789*0#'[i]}</i>`).join('')}</section></div>`;
 if(k==='kitchen')return `<div class="kitchenBeat"></div>`;
 return ''
}
function motionArt(k){for(const [fn,keys] of [[studyMotion,'timer gears workbook pages shuffle pencil chalk'],[mealMotion,'crates reach rice tray pan stamp'],[lampMotion,'lamp sweep'],[campusMotion,'birds coffee spill music mic shoes tape leaf'],[wardMotion,'button bed bedPage slippers wrist quote'],[letterMotion,'giveLetter foldLetter fallLetter'],[paperMotion,'notes copier flower songs receipt slip envelope']])if(keys.split(' ').includes(k))return fn(k);return smallArt(k)}
// The first tap turns the page; the second, after the leaf lands, resumes dialogue.
function bookPause(kind,place,j,done){
 const key=j.id,sketch=kind==='kitchen'||kind==='pages'&&['open_1','girl1_0','girl5_0','office'].includes(key),still=kind==='kitchen';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const action=still?'Continue':kind==='workbook'||kind==='bedPage'?'Open book':kind==='gears'?'Turn gears':'Turn page';
 let phase=still?'ready':'before',elapsed=0,previous=0,steps=[],finishAt=0;
 const ready=()=>{phase='ready';button.disabled=false;button.setAttribute('aria-label','Continue');badge.textContent='Continue  ▸';root.classList.add('landed')};
 function tick(t){if(!root.isConnected||phase!=='turning')return;
  if(!overlay&&!document.hidden){elapsed+=previous?Math.min(80,t-previous):0;const p=Math.min(1,elapsed/finishAt);for(const [a,ms] of steps)a.currentTime=p*ms;if(p===1){ready();return}}
  previous=t;requestAnimationFrame(tick)
 }
 function stepBook(){if(overlay||!root.isConnected||phase==='turning'||phase==='done')return;
  if(phase==='ready'){phase='done';return done()}
  phase='turning';button.disabled=true;badge.textContent='';root.classList.add('turning');if(kind==='gears')beep(380,.09);else turnSound();
  if(reduced){for(const [a,ms] of steps)a.currentTime=ms;ready();return}requestAnimationFrame(tick)
 }
 view('motion',bg(place)+`<div class="motionWash bookPause" data-kind="${kind}">${sketch?'<div class="bookPad"></div>':kind==='pages'?studyMotion(kind,key):motionArt(kind)}</div>`+btn('next',`<span>${action}  ▸</span>`,'passMotion bookAdvance',false,`aria-label="${action}"`),stepBook);
 const root=V.querySelector('.bookPause'),button=V.querySelector('.bookAdvance'),badge=button.firstElementChild;
 if(sketch){
  const pad=root.firstElementChild;sketchPlay(pad,()=>{},key.startsWith('girl')?'room':'table');
  const page=pad.querySelector('svg'),cover=pad.querySelector('.skBook');page.querySelectorAll('.skInk path').forEach(p=>p.style.strokeDashoffset=0);page.querySelectorAll('.skCue,.skDots,.skLead,.skSmall').forEach(el=>el.remove());
  if(still)return;
  const back=page.cloneNode(true);back.querySelector('defs').remove();back.querySelectorAll('.skLines,.skNote').forEach(el=>el.remove());back.setAttribute('aria-label','Blank sketchbook page');cover.insertBefore(back,page);page.classList.add('turningDrawing');back.classList.add('newLeaf');
  const ink=(svg,label,paths)=>{svg.setAttribute('aria-label',label);svg.insertAdjacentHTML('beforeend',`<g class="skLines skInk"><path d="${paths}"/><path d="${paths}" transform="translate(1.8 1.1)" opacity=".18"/></g>`)};
  if(key==='office'){
   page.querySelectorAll('.skLines,.skNote').forEach(el=>el.remove());page.setAttribute('aria-label','Translation homework');page.insertAdjacentHTML('beforeend',`<text x="119" y="105" style="font:48px Pen" fill="#374944">Hanmun · Translation</text><path stroke="#7c8478" stroke-width="1.5" fill="none" d="${Array.from({length:9},(_,i)=>'M110 '+(145+i*44)+'h775').join(' ')}"/><text x="128" y="181" style="font:34px Pen" fill="#39445c">Who is going home?</text>`);
   ink(back,'A girl tying up her hair',`M194 496Q209 418 367 397L403 358 M558 361L600 407Q707 421 748 502 M372 399Q462 506 596 407M400 359Q346 316 350 207Q353 85 471 83Q581 71 614 179Q622 272 555 360Q464 397 400 359M408 348Q482 284 484 202Q448 132 414 113M378 309Q425 294 474 200 M353 243Q418 238 462 209M610 227Q537 252 488 206M530 346Q512 269 490 204M469 194Q491 172 517 205L500 224L472 218Z M505 211Q596 261 532 450Q534 350 498 299L484 220M470 203L433 184L381 150L302 200L203 317L283 396L323 382L263 323L347 219L390 191L422 216L468 222M516 209L557 175L612 157L731 256L784 318L694 407L646 386L716 314L604 201L559 207L516 225M358 172L372 205M354 174L367 207M580 166l14 36M575 169l15 37`);
  }else if(key==='girl1_0'){
   ink(back,'So-ra’s name under the desk','M154 182L520 82L867 165L482 301Z M154 182L161 207L481 332L867 190L867 165M178 214L143 483L182 490L222 229 M479 333L463 514L504 520L520 319 M810 213L824 454L857 453L850 198 M493 163L460 197M493 163L510 193M483 197L479 213M436 214L515 214M539 165H574V182H537V200H573M593 157V208M594 184H610M425 225L609 225');
  }else if(key==='girl5_0'){
   ink(back,'Eun-hee sitting at the counter',`M177 272H430L417 293H160Z M196 296L186 482M215 296V481M612 91Q540 76 514 168L493 206L513 211L511 240L552 246L544 274M514 162Q622 147 626 93Q698 102 667 241L575 250L571 169L543 179M537 187L548 185M552 249L501 317L402 269L387 283L493 355L557 314M582 257Q635 279 638 370L525 363L523 337M524 365L434 397L460 495L418 507L482 510L486 417L554 393L578 470L540 476L597 481L614 387M504 381H686V397H622M649 399L671 520M522 398L501 526M510 480H665M344 269L419 270L398 262L360 261Z`);
  }
  const move=page.animate([{transform:'perspective(2150px) rotateY(0deg)',filter:'brightness(1)'},{offset:.52,transform:'perspective(2150px) rotateY(-64deg) skewY(-4deg)',filter:'brightness(.93)'},{transform:'perspective(2150px) rotateY(-105deg)',filter:'brightness(.74)'}],{duration:1860,easing:'cubic-bezier(.41,.03,.21,1)',fill:'both'});
  const shade=back.animate([{filter:'brightness(.73)'},{filter:'brightness(1)'}],{duration:1860,fill:'both'});steps=[move,shade].map(a=>[a,1860]);finishAt=1860;
 }else{
  if(kind==='workbook')root.querySelector('.sm99-dropBook').style.animation='none';
  const anims=root.getAnimations({subtree:true}).filter(a=>Number.isFinite(a.effect.getComputedTiming().endTime));const total=Math.max(1,...anims.map(a=>a.effect.getComputedTiming().endTime));steps=anims.map(a=>[a,total]);finishAt=kind==='gears'?2900:kind==='bedPage'?2550:2250;
 }
 for(const [a] of steps){a.pause();a.currentTime=0}
}

// Hospital inserts share one pen and a forward-only clock. The pen lifts between strokes.
function hospitalWriting(kind,place,done){
 const wrist=kind==='wrist',reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let row=0,pos=0,playing=false,ready=false,ended=false,drag=null;
 const action=wrist?'Skip':'Write';
 view(wrist?'motion':'hands',bg(wrist?'street':place)+`<div id="objectStage"><div class="hmArt">${wardMotion(kind)}</div><button class="hmSurface" aria-label="${action}">${wrist?'':'<i></i><b>Write</b><span><em></em><em></em></span>'}</button></div>`+(wrist?'':`<div class="actTime">${sceneDate()}</div>`)+`<button class="actSkip tab">Skip ▸</button>`,advanceWriting);
 const root=V.querySelector('#objectStage'),surface=root.querySelector('.hmSurface'),pen=root.querySelector('.wardPen'),side=V.querySelector('.actSkip'),spot=surface.querySelector('i'),label=surface.querySelector('b');
 const lines=Array.from(root.querySelectorAll('.wardLine'),group=>{
   let total=0,prev=null;const seq=[];
   for(const path of group.children){
     const len=path.getTotalLength(),a=path.getPointAtLength(0),b=path.getPointAtLength(len);
     if(prev){const dist=Math.hypot(prev.x-a.x,prev.y-a.y);if(dist>0){const span=dist*.72+5;seq.push({a:prev,b:a,start:total,span});total+=span}}
     const span=Math.max(12,len);path.style.strokeDasharray=`${len+2} ${len+2}`;path.style.strokeDashoffset=len+2;
     seq.push({path,len,start:total,span});total+=span;prev=b;
   }
   return {seq,total,index:0};
 });
 function draw(f){
   pos=Math.max(pos,Math.min(1,f));const line=lines[row],t=pos*line.total;
   while(line.index<line.seq.length){const seg=line.seq[line.index],{path,len,start,span,a,b}=seg;
     const q=Math.min(1,Math.max(0,(t-start)/span));
     if(path&&q>0){path.style.strokeDashoffset=(1-q)*(len+2);path.setAttribute('visibility','visible')}
     if(q>=1||pos===1){if(path){path.style.strokeDasharray='none';path.setAttribute('visibility','visible')}line.index++;continue}
     const pt=path?path.getPointAtLength(len*q):{x:a.x+q*(b.x-a.x),y:a.y+q*(b.y-a.y)-10*Math.sin(Math.PI*q)};
     const base=wrist?556:row?925:825;
     pen.setAttribute('transform',`translate(${pt.x} ${pt.y}) rotate(${(base-pt.y)*.105})`);
     pen.setAttribute('visibility',reduced?'hidden':'visible');return;
   }
   pen.setAttribute('visibility','hidden');
 }
 function finishLine(){
   playing=false;draw(1);if(!wrist)surface.querySelectorAll('em')[row].classList.add('yes');
   if(++row===lines.length){ready=true;surface.replaceChildren();surface.setAttribute('aria-label','Continue');surface.style.cursor='pointer';side.textContent='Continue ▸';return}
   pos=0;spot.style.left='633px';spot.style.top='932px';spot.hidden=false;label.hidden=false;label.textContent='Finish';surface.setAttribute('aria-label','Finish');
 }
 function run(){
   if(playing||ready||ended||overlay||!root.isConnected)return;
   if(spot){spot.hidden=true;label.hidden=true}
   if(reduced||pos===1)return finishLine();
   playing=true;let last=performance.now();const ms=wrist?3460:row?2600:2970;
   function tick(t){if(!root.isConnected||!playing||ended)return;
     if(!overlay&&!document.hidden)draw(pos+Math.max(0,Math.min(55,t-last))/ms);
     last=t;if(pos===1)return finishLine();requestAnimationFrame(tick)
   }
   requestAnimationFrame(tick);
 }
 function leave(){if(ended||overlay||!root.isConnected)return;ended=true;done()}
 function advanceWriting(){if(overlay||ended||drag)return;if(ready)return leave();if(wrist&&playing)return finishLine();if(!playing)run()}
 side.onclick=()=>{if(wrist&&!ready)advanceWriting();else leave()};
 let readyAtPress=false;
 surface.onclick=e=>{if(!e.detail||wrist||readyAtPress)advanceWriting();readyAtPress=false};
 if(wrist){surface.style.cursor='pointer';run();return}
 spot.style.left='550px';spot.style.top='843px';
 surface.onpointerdown=e=>{readyAtPress=ready;if(playing||ended||ready||overlay||drag||e.button!==0)return;
   e.preventDefault();surface.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,start:pos};spot.hidden=true;label.hidden=true};
 surface.onpointermove=e=>{if(!drag||drag.id!==e.pointerId||overlay||reduced)return;
   const dx=(e.clientX-drag.x)*1920/surface.getBoundingClientRect().width;
   if(dx>0)draw(drag.start+dx/(row?687:834))};
 surface.onpointerup=surface.onpointercancel=surface.onlostpointercapture=e=>{if(drag?.id!==e.pointerId)return;drag=null;run()};
}

// The ward sketch has a single moving hand. Ink and graphite use the same point
// on the same SVG curve, even when a frame is skipped or the notebook is open.
function wardSketchClock(root,reduced){
  const hand=root.querySelector('.wardSketchHand'),art=root.querySelector('.wardSketchArt');
  const paths=[...root.querySelectorAll('.wardContour')];
  const segments=[];let time=0,previous=null;
  for(const path of paths){
    const len=path.getTotalLength(),a=path.getPointAtLength(0),b=path.getPointAtLength(len);
    if(previous){
      const d=Math.hypot(previous.x-a.x,previous.y-a.y);
      if(d>1){const span=95+d*.39;segments.push({start:time,span,a:previous,b:a});time+=span;}
    }
    const span=110+len*.48;
    segments.push({path,len,start:time,span,a,b});time+=span;previous=b;
    path.setAttribute('stroke-dasharray',`${len+1} ${len+1}`);
    path.setAttribute('stroke-dashoffset',len+1);
  }
  const ease=u=>u*u*(3-2*u),unit=u=>Math.max(0,Math.min(1,u));
  function paint(ms){
    const t=reduced?time+1:(ms-70)*time/2380;
    art.style.opacity=String(.06+.94*ease(unit(ms/2450)));
    let point=null,angle=0,alpha=unit(ms/80);
    for(const {path,len,start,span,a,b} of segments){
      const u=unit((t-start)/span),q=ease(u);
      if(path){
        const d=len*q;
        path.setAttribute('stroke-dashoffset',u===0?len+1:len-d);
        if(t>=start&&t<start+span)point=path.getPointAtLength(d);
      }else if(t>=start&&t<start+span){
        const lift=Math.sin(Math.PI*q);
        point={x:a.x+(b.x-a.x)*q,y:a.y+(b.y-a.y)*q-26*lift};angle=-4*lift;
      }
    }
    if(t<0)point=segments[0].a;
    if(t>=time){const q=ease(unit((ms-2450)/280));point={x:previous.x+160*q,y:previous.y+55*q};alpha=1-q;}
    if(reduced){art.style.opacity='1';alpha=0;}
    hand.setAttribute('visibility',alpha>0?'visible':'hidden');hand.setAttribute('opacity',alpha);
    hand.setAttribute('transform',`translate(${point.x} ${point.y}) rotate(${angle+(point.x-900)*.006})`);
  }
  paint(0);return reduced?null:paint;
}
function playMotion(kind,place,j,done){if(kind==='wrist'||kind==='quote')return hospitalWriting(kind,place,done);if(['pages','kitchen','workbook','gears','bedPage'].includes(kind))return bookPause(kind,place,j,done);const delay=({lamp:2800,fallLetter:2850,giveLetter:2850,foldLetter:2850,bed:3000,gears:2300,ring:1630,door:1700,kitchen:1710,bag:1630,slippers:2300,reach:2100,leaf:2200})[kind]||2150;
 let end=false;const skip=()=>{if(end||!root.isConnected||overlay)return;end=true;done()};const room=kind==='door'?'copy':kind==='slippers'?'ward':kind==='notes'&&j.id==='sick'?'class':place;
 view('motion',bg(room)+`<div class="motionWash" data-kind="${kind}">${motionArt(kind)}</div>`+btn('next','<span>▸</span>','passMotion',false,'aria-label="Skip animation"'),skip);
 const root=V.querySelector('.motionWash');
 const pencil=kind==='bed'?wardSketchClock(root,matchMedia('(prefers-reduced-motion: reduce)').matches):null;
 const sound=({lamp:[[1200,175],[1260,1500],[1290,1190],[1340,965],[1440,1725],[1620,1125]],ring:[[80,830],[178,1160],[280,830],[690,830],[786,1160],[880,830]],door:[[264,637],[445,818]],chalk:[[446,245],[951,175]],slippers:[[652,138],[1309,144]],timer:[[640,317],[1210,452]],gears:[[800,380],[1020,450],[1240,520]],stamp:[[820,144]],birds:[[557,1244],[650,1480]],mic:[[350,392],[650,493],[980,587]],music:[[275,392],[515,523],[810,466],[1120,523]],pan:[[696,330]],flower:[[980,617],[1130,784]]})[kind]||[];
 if(['pages','slip','copier','notes','fallLetter','giveLetter','foldLetter','envelope','receipt','workbook','bedPage','songs','shuffle','kitchen'].includes(kind))sound.push([kind==='fallLetter'?817:330,0]);
 let elapsed=0,last=performance.now(),index=0,held=false;
 const tick=now=>{if(end||!root.isConnected)return;const hold=!!overlay||document.hidden;if(held!==hold){held=hold;for(const a of root.getAnimations({subtree:true})){if(a.playState==='finished')continue;hold?a.pause():a.play()}}if(!hold){elapsed+=Math.max(0,Math.min(pencil?50:110,now-last));if(pencil)pencil(elapsed);while(index<sound.length&&elapsed>=sound[index][0]){const [,hz]=sound[index++];hz?beep(hz,.08):turnSound()}if(elapsed>=delay)return skip()}last=now;requestAnimationFrame(tick)};requestAnimationFrame(tick)
}

function handMotion(root,done,k){
 const [art,from,steps]=({pan:['pan',100,[[662,1250,568,'Slide under'],[1220,1090,470,'Loosen'],[1620,920,480,'Lift']]],buttons:['button',112,[[670,808,534,'Pull together'],[1030,949,540,'Push through'],[1790,1030,548,'Fasten']]],sweep:['sweep',380,[[1190,1420,800,'Sweep left'],[2200,1190,810,'One more']]],sign:['sign',100,[[805,655,520,'Sign'],[1540,737,520,'Eun-hee']]]})[k];
 root.innerHTML=`<div class="hmArt">${motionArt(art)}</div><button class="hmSurface"><i></i><b></b><span>${steps.map(()=>'<em></em>').join('')}</span></button>`;
 const artRoot=root.firstElementChild,hit=root.lastElementChild,spot=hit.querySelector('i'),words=hit.querySelector('b');let i=0,ptr=null,pos=from,lock=false,ended=false;
 const anim=artRoot.getAnimations({subtree:true});anim.forEach(a=>a.pause());const seek=t=>{pos=t;for(let a of anim)a.currentTime=t};seek(pos);
 const show=()=>{let [,x,y,l]=steps[i];spot.style.left=x+'px';spot.style.top=y+'px';words.innerText=l;hit.setAttribute('aria-label',l);spot.style.setProperty('--dx',k==='sweep'?'-220px':k==='pan'?'-85px':'100px');spot.style.setProperty('--dy',k==='pan'?'-82px':'0px')};show();
 function complete(){if(lock||ended)return;lock=true;const end=steps[i][0],now=performance.now(),base=pos;spot.style.opacity=0;turnSound();const go=t=>{if(!root.isConnected)return;let f=Math.min(1,(t-now)/Math.max(240,end-base));seek(base+(end-base)*f);if(f<1)return requestAnimationFrame(go);hit.querySelectorAll('em')[i].classList.add('yes');i++;beep(330+i*120,.095);if(i===steps.length){ended=true;hit.style.opacity=0;return setTimeout(()=>{if(root.isConnected)done()},750)}lock=false;show();spot.style.opacity=1};requestAnimationFrame(go)}
 hit.onpointerdown=e=>{if(lock||ended||ptr||e.button!==0)return;e.preventDefault();hit.setPointerCapture(e.pointerId);ptr={x:e.clientX,y:e.clientY,id:e.pointerId,pos}};
 hit.onpointermove=e=>{if(!ptr||e.pointerId!==ptr.id||lock)return;const d=Math.hypot(e.clientX-ptr.x,e.clientY-ptr.y)*1920/hit.getBoundingClientRect().width;const frac=Math.min(1,d/(k==='sweep'?410:165));seek(ptr.pos+(steps[i][0]-ptr.pos)*frac);if(frac>=1){ptr=null;complete()}};
 hit.onlostpointercapture=hit.onpointercancel=()=>{if(ptr){seek(ptr.pos);ptr=null}};hit.onpointerup=e=>{if(ptr?.id===e.pointerId){ptr=null;complete()}};hit.onclick=e=>{if(!e.detail)complete()};
}
function fingerGame(root,done){let count=0;root.innerHTML=`<section class="fingerPractice"><div class="fpPalm">${[0,1,2,3,4].map((n)=>`<button style="--n:${n}" aria-label="Lift finger ${n+1}"><i></i></button>`).join('')}</div><div>One finger at a time</div></section>`;const fingers=[...root.querySelectorAll('button')];let last=false;function lift(b){if(last||b.dataset.up)return;b.dataset.up='1';b.classList.remove('fpHint');beep([330,392,440,494,587][count++],.16);if(count===5){last=true;return setTimeout(()=>{if(root.isConnected)done()},960)}fingers.forEach(b=>b.classList.remove('fpHint'));fingers.find(b=>!b.dataset.up)?.classList.add('fpHint')};fingers[0].classList.add('fpHint');for(const b of fingers){b.onclick=()=>lift(b);b.onpointerenter=e=>{if(e.buttons)lift(b)}}}

function boxGame(root, done) {
  'use strict';
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 1920 1080');
  svg.setAttribute('class','bxg-stage');
  svg.setAttribute('aria-label','Pack a gift box of rice cakes');
  const uid='bxg'+Math.random().toString(36).slice(2)+'-', id=k=>uid+k, ink=k=>`url(#${id(k)})`;
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const group=(x,y,s,content)=>`<g transform="translate(${x} ${y}) scale(${s})">${content}</g>`;
  const use=(k,x=0,y=0,s=1)=>`<use href="#${id(k)}" transform="translate(${x} ${y}) scale(${s})"/>`;
  const def=(k,body)=>`<g id="${id(k)}">${body}</g>`;
  const radial=(n,body)=>seq(n,i=>`<g transform="rotate(${360*i/n})">${typeof body==='function'?body(i):body}</g>`);
  const rect=(x,y,w,h,r,c,l='none',v=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${l}" stroke-width="${v}"/>`;
  const oval=(x,y,w,h,c,l='none',v=1)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" stroke="${l}" stroke-width="${v}"/>`;
  const stroke=(d,c,v=2)=>`<path d="${d}" stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${v}"/>`;
  const grad=(k,colors,r=false)=>{
    const tag=r?'radialGradient':'linearGradient';
    return `<${tag} id="${id(k)}" ${r?'cx="35%" cy="23%" r="79%"':'x2="0" y2="1"'}>${colors.split(' ').map((c,i,a)=>`<stop offset="${i/(a.length-1)}" stop-color="#${c}"/>`).join('')}</${tag}>`;
  };
  const gradients=Object.entries({wood:'cb814c b36337 9f4d2e',rim:'ffdf9b cb8747 bb6835 82432c',red:'c75535 a9322a 80232b',tray:'7e2825 993526 b54c2c',gold:'fff3af f0bd63 d68b3e',silk:'144941 359485 86c7a4 459988 27786e 1d5a54',cloth:'ffefc8 f2d6a4 e7b980'}).map(([k,c])=>grad(k,c)).join('')+
    ['fff8ed ffc2b4 f18d8e c35964','ffffff fffdf1 f4e8ce c6a880','d8e6a4 a8ca79 80a153 52713b','ffebad f3c671 e09d44 b87233','ffe9ee ebc5e4 c294c4 9363a1','fffde0 fff4c5 f1d098 c68a54','fffaf0 f9e8c3 e8bf8d c7976b'].map((v,i)=>grad('c'+i,v,true)).join('');
  const flower=def('blossom',radial(5,`<path d="M0 0C-21-9-18-33-5-31L0-27L5-31C18-33 21-9 0 0" fill="currentColor"/>${stroke('M0 0V-17','#d58043',1.8)}`)+oval(0,0,6,6,'#ffc463'));
  const seed=def('seed',`<path d="M0-16C-12-6-7 10 0 10S12-6 0-16" fill="#fff0bd" stroke="#b47a4e" stroke-width="1.5"/>${stroke('M-2-6Q-5 0-2 4','white',2)}`);
  const cup=def('cup',oval(0,8,111,106,'#6d311d55')+oval(0,0,110,105,ink('c6'),'#fff4d2',3)+
    `<g transform="scale(1 .95)">${radial(40,`<path d="M-8 -108L0-111L0-75Z" fill="#c5864b" opacity=".37"/><path d="M0-111L8-108L0-75Z" fill="#fff6d8" opacity=".8"/>`)}</g>`+oval(0,0,83,79,'#e2ae73','#ffdfac',3));
  const shine=(d)=>stroke(d,'#ffffff91',5);
  const cake=(i,body)=>def('cake'+i,oval(2,12,80,69,'#7133223b')+body);
  const pink=cake(0,oval(0,5,71,67,'#bc5751')+radial(6,`<path d="M0 7Q-37-19-37-48C-37-71-15-88 0-76C16-89 37-72 37-48Q36-18 0 7" fill="${ink('c0')}" stroke="#ca6462" stroke-width="2"/>${shine('M-27-51Q-25-67-14-68')}${stroke('M0-13L0-44M0-9L13-29M0-9L-14-30','#d86969',2.6)}`)+oval(0,0,22,21,ink('c3'),'#ba6a3c',2)+radial(8,oval(0,-13,3.2,3.7,'#fff2ad'))+oval(0,0,6,6,'#fff1b8'));
  const moon=cake(1,`<g transform="rotate(-24)"><path d="M-81-24C-59-48-26-58 3-54C40-48 53-26 80-23C92 23 55 74-8 70C-63 68-95 16-81-24Z" stroke="#c69b72" stroke-width="3" fill="${ink('c1')}"/><path d="M-81-23Q-10-69 79-22Q62-13 47-19Q30-15 12-23Q-8-17-24-26Q-40-17-56-22Q-71-13-81-23Z" fill="#f1dbb7" stroke="#daba96" stroke-width="2"/>${shine('M-61 9Q-57 29-37 36M-65-26Q-33-43-9-40')}${stroke('M-34 1Q-40 11-28 18M-7-3Q-13 8-2 17M21 0Q15 10 24 16','#e9d8bc',4)}</g>`);
  const green=cake(2,oval(0,1,82,76,ink('c2'),'#52723f',3)+shine('M-59-32Q-48-54-24-57')+`<g transform="scale(1 .94)">${radial(8,`<path d="M0-10Q-28-42 0-57Q28-42 0-10Z" fill="none" stroke="#608342" stroke-width="5"/>${stroke('M-10-37Q-8-51 0-52Q11-44 11-35M0-21V-42','#c2db8b',3)}`)}</g>`+oval(0,0,13,13,'#678342','#bdcf79',3)+oval(0,0,5,5,'#cedd91'));
  const cube=def('cube',rect(-53,-38,106,90,18,'#a45a25','#955021',2)+rect(-53,-48,106,88,18,ink('c3'),'#bb7934',2)+rect(-51,-49,102,75,16,'#f1c071','#ffe5a1',3)+seq(74,i=>oval((i*17.19)%87-43,((i*i+21)*11.45)%57-40,1+i%3*.6,1.6,['#c48a3c','#ffeeba','#e1a148'][i%3]))+shine('M-42-19Q-43-36-32-38'));
  const soybean=cake(3,`<g transform="translate(-25 -25) rotate(-14)">${use('cube')}</g><g transform="translate(25 24) rotate(12)">${use('cube')}</g>`);
  const lilac=cake(4,oval(0,4,77,73,ink('c4'),'#935b88',3)+radial(10,`<path d="M0-76C28-68 34-29 0-4C10-41-15-65 0-76" fill="${ink('c4')}"/>${stroke('M0-76C-13-60 12-38 0-10','#a46a99',2.5)}${shine('M4-68Q16-56 14-45')}`)+`<g color="#fff1d2">${use('blossom',0,0,.84)}</g>`);
  const date=cake(5,oval(0,8,81,72,'#c88f62','#a56a47',3)+oval(0,-1,81,72,ink('c5'),'#cb9462',2)+shine('M-61-26Q-52-50-25-53')+radial(5,`<path d="M0-12Q-36-39-8-57Q10-42 0-12" fill="#638443" stroke="#476631" stroke-width="2"/>${stroke('M-2-21L-9-47','#b5c878',2)}<g transform="rotate(36)">${use('seed',0,-39,.86)}</g>`)+oval(0,0,26,25,'#993624','#832c28',2)+stroke('M-17 10Q-29-4-9-15Q10-24 15-5Q19 10 4 13Q-9 14-9 2Q-9-7 2-4','#ee9554',5));
  const corner=def('corner',stroke('M0 104V53H52V0H104M0 41V0H41V41H12V12H29V29H23V21M65 0V28H77V0M0 65H28V77H0','#f7d797',4));
  const corners=(w,h)=>seq(4,i=>`<g transform="scale(${i%2?-1:1} ${i>1?-1:1})">${use('corner',-w,-h,.85)}</g>`);
  const pine=def('pine',`<path d="M-3 2L-56 76L-23 66L-77 113L-30 104L-96 154L-11 135V177H9V134L90 151L34 103L77 115L27 67L57 76L4 2Z" fill="#612c2d"/>${stroke('M-50 72L-5 8M-71 109L-23 67M-89 151L-30 104','#efb667',3)}`);
  const leaf=def('leaf',`<path d="M0 28C-5-6-48-14-45-40L-27-38L-24-48L-8-41L0-29L8-41L24-48L28-39L44-43C50-16 10-10 0 28Z" fill="${ink('gold')}"/>${stroke('M0 39V-21M0 14L-28-30M0 14L28-30M0 2L13-31M0 3L-14-31','#cd7438',2)}`);
  const lid=def('lid',rect(-431,-266,868,590,35,'#49201b66')+rect(-436,-280,872,590,33,'#692322','#5d251a',5)+rect(-436,-292,872,584,31,ink('red'),'#6d2722',5)+rect(-427,-283,854,566,24,'none','#ee9856',5)+rect(-412,-268,824,536,15,'none','#f8cb80',3)+corners(411,267)+
    `<clipPath id="${id('scene')}">${oval(0,0,229,228,'white')}</clipPath><g clip-path="${ink('scene')}">${oval(0,0,231,231,'#a8382a')}${oval(33,-73,106,106,ink('gold'))}${seq(10,i=>stroke(`M${i%2?62:-250} ${-148+18*i}h${128+i*14}`,'#fbce8555',5))}<path d="M-237 4L-138-53L-92-28L-49-39L6 1L86-58L130-22L169-67L240-16V246H-240Z" fill="#da7142" stroke="#f3a858" stroke-width="3"/><path d="M-237 56L-119 5L12 73L137-5L242 32V240H-240Z" fill="#8f3529" stroke="#e79b4c" stroke-width="4"/>${use('pine',-169,-110,1.35)}${use('pine',-81,-40,.8)}${use('pine',162,-30,.91)}${seq(11,i=>`<path d="M-248 ${64+i*15}Q-131 ${22+i*15} 6 ${79+i*15}T244 ${56+i*15}V245H-248Z" fill="${i%2?'#702729':'#8c322b'}" stroke="#e5a35e" stroke-width="3"/>`)}${stroke('M-149-133Q-127-144-114-129Q-107-148-87-147M-113-94Q-98-101-86-88Q-80-103-62-103','#ffdf94',5)}</g>`+
    oval(0,0,230,230,'none','#f8d58d',6)+oval(0,0,240,240,'none','#ecad69',2)+seq(2,i=>`<g transform="rotate(${180*i})">${stroke('M-409 102Q-318 94-277-89M-351 52L-365-95M-314-3L-264-19','#f2bc69',5)}<g color="#ffca83">${use('blossom',-313,4,.98)}${use('blossom',-357,-62,.84)}${use('blossom',-279,-86,.8)}${use('blossom',-334,47,.55)}</g><g transform="rotate(-27 -304 146)">${use('leaf',-304,146,.82)}</g>${use('leaf',-246,197,.54)}</g>`));
  const strip=def('strip',rect(-439,-48,878,109,8,'#34171d66')+rect(-439,-56,878,109,8,ink('silk'),'#173d37',3)+stroke('M-437-43H437M-437 39H437','#f6da83',4)+stroke('M-437-35H437M-437 31H437','#d0bb73',1.7));
  const bow=def('bow',seq(2,i=>`<g transform="scale(${i?-1:1} 1)"><path d="M0 0Q45 6 87 85T196 144L151 166L155 210Q67 174 36 86L-12 16Z" fill="${ink('silk')}" stroke="#17463c" stroke-width="4"/>${stroke('M30 15Q77 44 94 99Q117 136 171 148M8 29Q53 90 68 119Q100 169 143 188','#f4d584',4)}<path d="M0 5C143-135 222-155 236-81C248-16 175 76 0 22Z" fill="${ink('silk')}" stroke="#20493c" stroke-width="5"/><path d="M10 11Q173-33 219-68Q207 9 130 20Q78 26 10 11" fill="#20564e"/>${stroke('M13 8C131-88 204-145 225-84M19 14Q123-21 222-73M42 28Q170 44 208-16','#f1d585',4)}${shine('M117-45Q151-68 173-75')}</g>`)+rect(-47,-53,94,113,31,ink('silk'),'#134d44',5)+oval(0,0,39,39,ink('gold'),'#92522e',3)+oval(0,0,31,31,'#932d25')+`<g color="#ffe28d">${use('blossom',0,0,.82)}</g>`);
  const spool=def('spool',`<path d="M-45 16Q40 119 167 65L140 126L168 163Q40 181-71 79Z" fill="${ink('silk')}" stroke="#245043" stroke-width="4"/>${stroke('M-42 46Q36 126 151 87M-45 89Q39 164 147 151','#e9c46f',5)}<g transform="translate(-35 -20) rotate(-20)">${oval(21,39,112,87,'#154b42')}${rect(-90,-42,222,100,26,ink('silk'),'#235748',3)}${oval(21,35,110,84,ink('silk'))}${oval(21,35,102,76,'none','#fad68c',5)}${oval(0,-28,111,85,'#38917e','#205849',3)}${seq(6,i=>oval(0,-28,101-i*11,76-i*8,'none',i%2?'#277866':'#7cc1a1',5))}${oval(0,-28,42,32,'#533629','#efc47d',9)}${oval(4,-19,32,19,'#aa5936')}</g>`);
  const star=def('star','<path d="M0-46Q5-4 35 0Q5 5 0 46Q-5 5-35 0Q-5-4 0-46" fill="#fffbd8" stroke="#ffc55d" stroke-width="4"/>');
  const linen=`<pattern id="${id('weave')}" patternUnits="userSpaceOnUse" width="46" height="46">${rect(0,0,46,46,0,'#f7e3bc')}${stroke('M10 0V46M0 10H46','#c3684333',11)}${stroke('M22 0V46M0 22H46','#b35a4533',2)}</pattern>`;
  const table=rect(164,189,1592,783,79,'#2c141363')+rect(164,161,1592,788,78,ink('rim'),'#623425',6)+rect(179,175,1562,738,63,ink('wood'),'#944124',6)+rect(188,182,1544,723,55,'none','#f7b76d',3)+
    seq(32,i=>stroke(`M222 ${205+i*21}q206 ${-12+i%6*4} 399 0t462 0t619 0`,i%3?'#713a222b':'#ffc17742',i%4+1))+
    `<g transform="translate(1230 547) rotate(-3)">${rect(-483,-333,972,690,18,'#753a2c77')}${rect(-490,-345,980,690,18,ink('weave'),'#ffe2b8',6)}<g stroke-dasharray="9 7">${rect(-479,-334,958,668,12,'none','#b65435',3)}</g></g>`+
    rect(242,253,480,624,80,'#52241a66')+rect(236,236,480,626,80,'#6a2921','#56271e',4)+rect(236,225,480,621,80,ink('red'),'#64281f',5)+rect(246,235,460,601,71,'none','#f3a560',5)+rect(257,247,438,576,60,ink('tray'),'#78261f',5)+rect(265,255,422,560,53,'none','#ed975f',2)+
    '<g class="bxg-base">'+group(1230,550,1,rect(-429,-266,863,586,31,'#51271955')+rect(-430,-270,860,580,30,'#913924','#712f21',4)+rect(-430,-289,860,580,30,ink('rim'),'#733421',5)+rect(-419,-278,838,558,21,ink('cloth'),'#fff1c2',4)+rect(-404,-263,808,528,16,'none','#b67240',3))+'</g>';
  const plaque=group(960,115,1,rect(-304,-54,608,121,55,'#391e1855')+rect(-304,-60,608,119,55,ink('cloth'),'#7e3a20',5)+rect(-294,-50,588,99,46,'none','#c88948',3)+`<g color="#b74832">${use('blossom',-249,0,.78)}${use('blossom',249,0,.78)}</g><text class="bxg-type" y="16" aria-live="polite"></text>`);
  svg.innerHTML=`<defs>${gradients+flower+seed+cup+cube+pink+moon+green+soybean+lilac+date+corner+pine+leaf+lid+strip+bow+spool+star+linen}</defs>${table+plaque}<g class="bxg-content"></g><g class="bxg-hint"></g><g class="bxg-overlay"></g>`;
  const content=svg.querySelector('.bxg-content'), hints=svg.querySelector('.bxg-hint'), overlay=svg.querySelector('.bxg-overlay'), title=svg.querySelector('text');
  const names=['Peach blossom','Half moon','Mugwort stamp','Soybean cubes','Lilac pouch','Jujube cake'];
  const tray=i=>[371+210*(i%2),356+179*Math.floor(i/2)], spot=i=>[970+260*(i%3),425+250*Math.floor(i/3)];
  const center=[1230,550], left=[476,535], slots=Array(6).fill(-1);
  let phase='pack', selected=-1, grab=null, finished=false, timer=null, disposed=false;
  let lidStart=left;
  const sound=(n,t=.09)=>{if(typeof beep==='function')beep(n,t)};
  const rustle=()=>{if(typeof turnSound==='function')turnSound()};
  const control=(key,label,xy,body,outline,cls='')=>`<g data-bxg="${key}" role="button" tabindex="0" aria-label="${label}" class="${cls}" transform="translate(${xy.join(' ')})">${body}<g class="bxg-focus">${outline}</g></g>`;
  const circle=r=>`<circle r="${r}"/>`;
  const food=(i,s)=>`<g class="bxg-food">${use('cake'+i,0,0,s)}</g>`;
  const item=(i,xy,s,just)=>control('c'+i,names[i],xy,oval(0,0,89*s,87*s,'transparent')+(just===i?`<g class="bxg-drop">${food(i,s)}</g>`:food(i,s)),circle(91*s),'bxg-grab'+(i===selected?' bxg-chosen':''));
  const frame='<rect x="-420" y="-276" width="840" height="552" rx="20"/>';
  const liveItem=()=>phase==='pack'?'lid':'spool';
  const prop=k=>k==='lid'?use('lid',0,0,.51):use('spool');
  const ghost=(from,to,shape)=>group(...from,1,`<g class="bxg-guide" style="--bxg-x:${to[0]-from[0]}px;--bxg-y:${to[1]-from[1]}px">${shape}</g>`);
  const glow=(xy,r)=>group(...xy,1,`<g class="bxg-target" fill="none" stroke="#fff9b1" stroke-width="8" stroke-dasharray="16 10">${circle(r)}</g>`);
  function render(just=-1,closing=false){
    let view='',guide='';
    const empty=slots.indexOf(-1);
    if(phase==='pack'){
      view+=seq(6,i=>group(...tray(i),1,oval(0,4,88,82,'#5d201f77','#d46e43',2)+`<g color="#bc583b">${use('blossom',0,0,1.2)}</g>`));
      view+=seq(6,i=>group(...spot(i),1,use('cup')+`<circle r="82" fill="none" stroke="#995e34" stroke-width="4" stroke-dasharray="10 10"/>`));
      view+=seq(6,i=>slots.includes(i)?'':item(i,tray(i),.94,just));
      view+=slots.map((v,i)=>v<0?control('s'+i,'Place here '+(i+1),spot(i),oval(0,0,111,108,'transparent'),circle(88)):item(v,spot(i),1.09,just)).join('');
      if(empty!==-1){
        const i=selected<0?names.findIndex((_,j)=>!slots.includes(j)):selected, source=slots.indexOf(i);
        title.textContent=selected<0?'Pack the box':'Choose a spot';
        if(selected<0)guide+=glow(tray(i),84);
        guide+=glow(spot(empty),91)+ghost(source<0?tray(i):spot(source),spot(empty),use('cake'+i));
      }
    } else {
      const cover=closing?`<g class="bxg-lid" style="--bxg-x:${lidStart[0]-1230}px;--bxg-y:${lidStart[1]-550}px">${use('lid')}</g>`:use('lid');
      if(phase==='tie')view+=control('box','Tie ribbon here',center,cover,frame);
      else {
        title.textContent='All wrapped!';
        view+=group(...center,1,`<g class="bxg-finish">${cover}<g class="bxg-unroll">${use('strip')}</g><g class="bxg-bow">${use('bow')}</g>${seq(12,i=>group((i%2?1:-1)*[466,366,514,240,464,104][i>>1],[-210,326,28,-339,243,345][i>>1],.65+(i%3)*.25,`<g class="bxg-shimmer" style="animation-delay:${.9+i%4*.115}s">${use('star')}</g>`))}</g>`);
      }
    }
    if((phase==='pack'&&empty===-1)||phase==='tie'){
      const k=liveItem(), isLid=k==='lid';
      title.textContent=isLid?(selected<0?'Close the lid':'Swap cakes'):'Tie the ribbon';
      view+=control(k,isLid?'Close the lid':'Tie the ribbon',left,`<g class="bxg-in"><g class="bxg-food">${prop(k)}</g></g>`,isLid?'<rect x="-225" y="-155" width="450" height="320" rx="20"/>':circle(185),'bxg-grab');
      if(selected<0){
        guide+=group(...center,1,`<g class="bxg-target" fill="none" stroke="#fff2aa" stroke-width="7" stroke-dasharray="20 14">${isLid?frame:'<rect x="-425" y="-53" width="850" height="106" rx="12"/>'}</g>`);
        guide+=ghost(left,center,prop(k));
      }
    }
    content.innerHTML=view; hints.innerHTML=guide;
  }
  const note=()=>sound([392,440,494,523,587,659,784][slots.filter(v=>v>=0).length],.12);
  function place(i,j){
    const old=slots.indexOf(i);
    if(old!==-1) slots[old]=slots[j];
    slots[j]=i; selected=-1; render(i); note();
  }
  function dispose(){
    disposed=true; clearTimeout(timer); watch.disconnect(); grab=null;
  }
  const watch=new MutationObserver(()=>{if(!svg.isConnected||!root.contains(svg))dispose()});
  function finish(){
    if(finished||disposed)return;
    finished=true; phase='wrapped'; svg.querySelector('.bxg-base').remove(); render();
    timer=setTimeout(()=>{
      if(disposed||!svg.isConnected||!root.contains(svg))return;
      dispose(); done();
    },2350);
    sound(880,.32);
  }
  function act(k,point=null){
    if(disposed||finished)return;
    if(phase==='tie'){
      if(k==='spool'||k==='box')finish();
    } else if(k==='lid'&&!slots.includes(-1)){
      lidStart=point||left; phase='tie'; selected=-1; render(-1,true); rustle();
    } else if(k[0]==='c'){
      const i=Number(k[1]),j=slots.indexOf(i);
      if(selected!==-1&&i!==selected&&j>=0&&slots.includes(selected))place(selected,j);
      else {selected=i===selected?-1:i;render();sound(370+i*34,.07)}
    } else if(k[0]==='s'){
      const i=selected>=0?selected:names.findIndex((_,v)=>!slots.includes(v));
      if(i>=0)place(i,Number(k[1]));
    }
  }
  function pos(e){
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    return [p.x,p.y];
  }
  const onBox=([x,y])=>Math.abs(x-1230)<=440&&Math.abs(y-550)<=300;
  function targetAt(p){
    if(!onBox(p))return -1;
    return (p[1]<550?0:3)+(p[0]<1100?0:p[0]<1360?1:2);
  }
  const hit=e=>e.target.closest('[data-bxg]');
  svg.addEventListener('pointerdown',e=>{
    if(disposed||finished||grab||e.button!==0)return;
    const el=hit(e); if(!el)return;
    e.preventDefault(); const k=el.dataset.bxg;
    grab={el,k,p:pos(e),pid:e.pointerId,drag:false};
    svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener('pointermove',e=>{
    if(!grab||grab.pid!==e.pointerId||!grab.el.classList.contains('bxg-grab'))return;
    const {el,k,p}=grab,q=pos(e);
    if(!grab.drag){
      if(Math.hypot(q[0]-p[0],q[1]-p[1])<12)return;
      grab.drag=true; svg.classList.add('bxg-moving'); hints.style.display='none';
      el.classList.add('bxg-hidden');
      overlay.innerHTML=k[0]==='c'?use('cake'+k[1],0,0,1.12):prop(k);
    }
    overlay.setAttribute('transform',`translate(${q.join(' ')})`);
    const j=targetAt(q);
    if(grab.over)grab.over.classList.remove('bxg-over');
    if(j>=0){
      const h=k[0]==='c'?(slots[j]<0?'s'+j:'c'+slots[j]):'box';
      grab.over=content.querySelector(`[data-bxg="${h}"]`);
      if(grab.over)grab.over.classList.add('bxg-over');
    }
  });
  function release(e){
    if(!grab||grab.pid!==e.pointerId)return;
    const {el,k,drag,over}=grab; grab=null;
    el.classList.remove('bxg-hidden'); if(over)over.classList.remove('bxg-over');
    overlay.replaceChildren(); hints.style.display=''; svg.classList.remove('bxg-moving');
    if(e.type!=='pointerup')return;
    if(!drag){act(k);return}
    const q=pos(e), j=targetAt(q);
    if(k[0]==='c'){
      const i=Number(k[1]);
      if(j>=0)place(i,j);
      else if(q[0]>236&&q[0]<716&&q[1]>225&&q[1]<846&&slots.includes(i)){
        slots[slots.indexOf(i)]=-1; selected=-1;render(i);sound(360);
      }
    } else if(j>=0)act(k,q);
  }
  ['pointerup','pointercancel','lostpointercapture'].forEach(t=>svg.addEventListener(t,release));
  svg.addEventListener('click',e=>{if(!e.detail&&!grab&&hit(e))act(hit(e).dataset.bxg)});
  svg.addEventListener('keydown',e=>{
    if(grab||finished)return;
    if(e.key==='Escape'){selected=-1;render();return}
    if(!['Enter',' '].includes(e.key)||!hit(e))return;
    e.preventDefault();act(hit(e).dataset.bxg);
    const next=content.querySelector(selected>=0?'[data-bxg^="s"]':'[data-bxg="lid"],[data-bxg="spool"]')||content.querySelector('[data-bxg]');
    if(next)next.focus({preventScroll:true});
  });
  render(); root.appendChild(svg); watch.observe(document,{childList:true,subtree:true});
}

function flowerGame(root, done) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox','0 0 1920 1080');
  svg.setAttribute('class','lbf-craft');
  svg.setAttribute('role','group');
  svg.setAttribute('aria-label','Make a paper flower');
  const id = 'lbf' + Math.random().toString(36).slice(2) + '-';
  const paint = name => 'url(#'+id+name+')';
  const ref = name => '#'+id+name;
  const seq = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const grad = (name,a,b,x=1,y=1) => '<linearGradient id="'+id+name+'" x2="'+x+'" y2="'+y+'"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
  const clamp = t => Math.min(1,Math.max(0,t));
  const mix = (a,b,t) => a+(b-a)*t;
  const ease = t => t*t*(3-2*t);
  const rad = Math.PI/180;
  const polar = (r,a) => [r*Math.sin(a*rad),-r*Math.cos(a*rad)];
  const names = ['Fold','Turn','Fan out','Pinch'];
  const icons = ['M-19 0L0 -19 19 0 0 19Z M-12 0H12','M13 5A14 14 0 1 1 12 -8 M2 -8H13V-19','M-3 15L-20 -9L-11 -15Z M0 13L-5 -18H5Z M3 15L11 -15 20 -9Z','M-22 0H-5L-12 -7M-5 0L-12 7M22 0H5L12 -7M5 0L12 7'];
  const face = 'M0 1L-88 -101Q-131 -156 -133 -218L-106 -272Q-79 -300 -30 -298L0 -271L31 -308Q80 -303 108 -274L136 -208Q126 -144 84 -97Z';
  const leaf = 'M0 0Q-61 -112 43 -218L84 -258L105 -163Q106 -59 0 0Z';
  let seed = 764;
  const rnd = () => (seed = seed*16807%2147483647)/2147483647;
  const fringe = seq(110,i=>{const a=i*360/110; return (i?'L':'M')+polar(i%2?48:56+rnd()*6,a);});
  const bud = r=>seq(5,i=>'<ellipse rx="'+r*.42+'" ry="'+r*.65+'" cy="-'+r*.65+'" transform="rotate('+i*72+')"/>');
  svg.innerHTML =   `<defs>
   ${grad('mat','#fffaf0','#f6e7cb')}
   ${grad('paper','#ffc2b5','#ed6583')}
   ${grad('under','#f66c86','#ffb2ae',0,1)}
   ${grad('rose','#ffb8b2','#c43360',0,1)}
   ${grad('silk','#ffd0bd','#fa7790',0,1)}
   ${grad('wine','#fc8296','#a72d56',0,1)}
   ${grad('pollen','#ffe596','#f5a344')}
   <pattern id="${id}grain" width="156" height="151" patternUnits="userSpaceOnUse">
    ${seq(290,i=>`<path d="M${~~(rnd()*156)} ${~~(rnd()*151)}l${rnd()*5-2} ${rnd()*4-2}" stroke="${i%2?'#fff9ee':'#803d33'}" opacity="${i%2?.35:.13}" stroke-width="1.25"/>`)}
   </pattern>
   <pattern id="${id}tape" width="23" height="23" patternTransform="rotate(39)" patternUnits="userSpaceOnUse"><rect width="23" height="23" fill="#a7c1a1"/><rect width="7" height="23" fill="#f4f2cf"/></pattern>
   <g id="${id}star"><path d="M0 -22Q3 -3 17 0Q3 3 0 22Q-3 3 -17 0Q-3 -3 0 -22"/></g>
   <g id="${id}leaf"><path d="${leaf}" fill="#79996c"/><path d="M0 0Q-61 -112 43 -218L84 -258L35 -101Z" fill="#aec48d"/><path d="M0 0L35 -101L84 -258L40 -90Z" fill="#dfe7bb"/><path d="${leaf}" fill="${paint('grain')}"/></g>
   <g id="${id}petal">
    <path d="${face}" fill="${paint('rose')}" stroke="#a5324d" stroke-opacity=".36" stroke-width="2"/>
    <path d="M0 0L-88 -101Q-131 -156 -133 -218L-106 -272L-59 -190Z" fill="${paint('wine')}"/>
    <path d="M0 0L-59 -190L-106 -272Q-79 -300 -30 -298L0 -271Z" fill="${paint('silk')}"/>
    <path d="M0 0L0 -271L31 -308L15 -205Z" fill="#ffdbca" opacity=".76"/>
    <path d="M15 -205L31 -308Q80 -303 108 -274L66 -185L0 0Z" fill="#ffa0a3"/>
    <path d="M0 0L66 -185L108 -274L136 -208L82 -126Z" fill="${paint('rose')}"/>
    <path d="M0 0L84 -97Q126 -144 136 -208L82 -126Z" fill="#b72d58" opacity=".48"/>
    <path d="M-133 -218L-106 -272Q-79 -300 -30 -298L0 -271L-38 -284L-96 -264Z M0 -271L31 -308Q80 -303 108 -274L52 -292Z" fill="#ffe1ca" opacity=".78"/>
    <path d="M-105 -271L-59 -190L-5 -22 M0 -268L0 -16 M108 -272L66 -185L7 -26" fill="none" stroke="#ffeadd" stroke-width="2" opacity=".53"/>
    <path d="M-34 -70L-20 -119L0 -23L18 -137L30 -78L0 2Z" fill="#a52d58" opacity=".26"/>
    <path d="${face}" fill="${paint('grain')}"/>
   </g>
  </defs>
  <g class="lbf-board">
    <rect x="214" y="123" width="1492" height="838" rx="38" fill="#c7a584"/>
    <rect x="211" y="115" width="1496" height="838" rx="38" fill="${paint('mat')}" stroke="#fdf4df" stroke-width="5"/>
    <rect x="211" y="115" width="1496" height="838" rx="38" fill="${paint('grain')}"/>
    <rect x="236" y="140" width="1446" height="788" rx="26" stroke="#ceab83" stroke-width="2.5" opacity=".68" fill="none" stroke-dasharray="10 10"/>
    <path d="M-100 -25H100L94 -17L100 -8L93 0L100 9L95 17L100 25H-100L-94 17L-101 8L-94 0L-99 -8L-94 -16Z" fill="${paint('tape')}" opacity=".9" transform="translate(1640 162) rotate(34)"/>
    <path d="M-100 -25H100L94 -17L100 -8L93 0L100 9L95 17L100 25H-100L-94 17L-101 8L-94 0L-99 -8L-94 -16Z" fill="${paint('tape')}" opacity=".9" transform="translate(275 903) rotate(34)"/>
  </g>
  <g transform="translate(501 268)" text-anchor="middle">
    <text class="lbf-note">Birthday<tspan x="0" dy="64">bloom</tspan></text>
    <g transform="translate(122 37) rotate(15)" fill="#e87580">${bud(19)}<circle r="6" fill="#f9cb68"/></g>
    <path d="M-126 92Q-14 78 131 90Q4 87 -59 101" fill="none" stroke="#e59388" stroke-width="4" stroke-linecap="round"/>
  </g>
  <path d="M715 251V820" fill="none" stroke="#caaa88" stroke-width="2" stroke-dasharray="4 10" stroke-linecap="round"/>
  ${seq(4,i=>`<g transform="translate(414 ${466+100*i})" class="lbf-step">
    <rect class="lbf-mark" x="-63" y="-43" width="286" height="86" rx="43" fill="#fbd8cb"/>
    <circle r="30" fill="#fff9ed" stroke="currentColor" stroke-width="2" stroke-opacity=".35"/>
    <g fill="none" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path class="lbf-icon" d="${icons[i]}" stroke="#b85569"/><path class="lbf-check" d="M-12 0L-4 9 14 -10" stroke="#67845c" stroke-width="5"/></g>
    <text x="54" y="12">${names[i]}</text></g>`)}
  <g transform="translate(1190 540)">
    <circle r="369" fill="#dfaa87" opacity=".105"/><circle r="369" fill="none" stroke="#d5ae88" stroke-opacity=".57" stroke-width="2" stroke-dasharray="3 13" stroke-linecap="round"/>
    <g fill="#daa454"><use href="${ref('star')}" x="-334" y="-213"/><use href="${ref('star')}" x="326" y="233"/><circle cx="-304" cy="-239" r="5"/><circle cx="347" cy="202" r="5"/></g>
    <g fill="#df8780" transform="translate(330 -234) rotate(18)">${bud(17)}<circle r="6" fill="#fff4df"/></g>
    <g fill="#df8780" transform="translate(-305 256) rotate(-12)">${bud(14)}<circle r="5" fill="#fff4df"/></g>
    <g class="lbf-shadow">
      <g data-lbf="sheet">
       <path d="M-320 0L0 -320 320 0Z" fill="${paint('paper')}"/>
       <path d="M-320 0L0 -320 320 0Z" fill="${paint('grain')}"/>
       <g data-lbf="fold"><path d="M-320 0L0 320 320 0Z" fill="${paint('paper')}"/><path d="M-320 0L0 320 320 0Z" fill="${paint('grain')}"/></g>
       <path d="M-320 0H320" stroke="#a04455" stroke-dasharray="12 9" stroke-width="3"/>
      </g>
      <g data-lbf="pleat">${seq(10,i=>`<path fill="${paint(i%2?'rose':'silk')}"/>`)}</g>
      <g data-lbf="flower">
       <g data-lbf="leaves"><use href="${ref('leaf')}" transform="rotate(91) scale(1.26)"/><use href="${ref('leaf')}" transform="rotate(203) scale(-1.2 1.2)"/></g>
       ${seq(5,i=>`<use class="lbf-petal" href="${ref('petal')}"/>`)}
       <g data-lbf="heart">
        <path d="${fringe}Z" fill="#9c3a47" opacity=".45" transform="translate(1 6)"/>
        <path d="${fringe}Z" fill="#ffda74"/>
        ${seq(16,i=>`<path transform="rotate(${i*22.5})" d="M0 0L-10 -49L7 -46Z" fill="${i%2?'#ed963d':'#fff1a2'}"/>`)}
        <circle r="34" fill="${paint('pollen')}"/>
        ${seq(20,i=>`<circle transform="rotate(${i*137.5})" cy="${Math.sqrt(i)*6.4}" r="3.5" fill="${i%3?'#c66c37':'#fff2b2'}"/>`)}
       </g>
      </g>
    </g>
    <g data-lbf="burst">${seq(15,i=>`<use href="${ref('star')}" fill="${['#eba948','#ef8582','#fffaf1'][i%3]}"/>`)}</g>
    <g data-lbf="cue" class="lbf-guide"></g>
    <rect class="lbf-hit" x="-440" y="-381" width="880" height="762" rx="80" fill="transparent" role="button" tabindex="0"/>
  </g>`;
  const el = k=>svg.querySelector('[data-lbf="'+k+'"]');
  const sheet=el('sheet'),fold=el('fold'),pleat=el('pleat'),flower=el('flower');
  const leaves=el('leaves'),heart=el('heart'),cue=el('cue'),burst=el('burst');
  const steps=svg.querySelectorAll('.lbf-step'),petals=svg.querySelectorAll('.lbf-petal');
  const hit=svg.querySelector('.lbf-hit');
  const tr=(node,s)=>node.setAttribute('transform',s);
  const visible=(node,b)=>node.style.display=b?'':'none';
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let step=0,busy=false,grab=null,finished=false,progress=0,frame;
  const alive=()=>!finished && root.isConnected && svg.parentNode===root;
  const note=(f,d=.13)=>{if(typeof beep==='function')beep(f,d)};
  const rustle=()=>{if(typeof turnSound==='function')turnSound()};
  function render(t) {
    progress=t;
    const tuck=step===1?ease(clamp((t-.53)/.47)):step>1?1:0;
    visible(sheet,step<2 && tuck<.2);
    visible(pleat,step===1 && tuck>0 && tuck<1);
    visible(flower,tuck>.68);
    if(step<2){
      const a=step===0?t:1;
      tr(fold,'scale(1 '+Math.cos(Math.PI*a)+')');
      fold.firstElementChild.setAttribute('fill',paint(a<.5?'paper':'under'));
      tr(sheet,'rotate('+(step===1?90*ease(clamp(t/.53)):0)+')');
      if(tuck>0){
        const points=Array.from({length:11},(_,i)=>{
          const x=320-Math.abs(i-5)*64,y=(i-5)*64;
          const p=polar(i%2?257:304,(i-5)*2.6);
          return [mix(x,p[0],tuck),mix(y,p[1],tuck)];
        });
        Array.from(pleat.children).forEach((node,i)=>node.setAttribute('d','M0 0L'+points[i]+' '+points[i+1]+'Z'));
        pleat.style.opacity=clamp(tuck*7)*clamp((1-tuck)*4);
      }
    }
    if(tuck<=.68)return;
    flower.style.opacity=clamp((tuck-.68)/.32);
    const fan=step===2?t:step>=3?1:0;
    const pinch=step===3?Math.sin(Math.PI*clamp(t/.56)):0;
    const open=step===3?clamp((t-.36)/.64):0;
    const bloom=ease(open)+.14*Math.sin(Math.PI*open);
    petals.forEach((node,i)=>{
      const spread=i*(2+70*fan)-4*(1-fan);
      const width=.43+.41*fan+.16*bloom-.18*pinch;
      const height=.94+.06*bloom-.18*pinch+.015*Math.sin(i*8);
      tr(node,'rotate('+spread+') scale('+width+' '+height+')');
    });
    tr(flower,'rotate('+(-9*pinch+4*Math.sin(open*Math.PI))+')');
    tr(leaves,'scale('+bloom+')');
    tr(heart,'scale('+(bloom+.22*Math.sin(open*Math.PI))+')');
    visible(burst,open>0 && open<1);
    if(open>0){
      Array.from(burst.children).forEach((node,i)=>{
        const p=polar((250+i%3*25)+open*112,i*24+open*12);
        tr(node,'translate('+p+') rotate('+(open*80+i*7)+') scale('+(Math.sin(Math.PI*open)*(.5+(i%4)*.16))+')');
      });
    }
  }
  function guide(){
    steps.forEach((s,i)=>{s.classList.toggle('lbf-now',i===step);s.classList.toggle('lbf-made',i<step)});
    cue.replaceChildren();
    if(step===4)return;
    hit.setAttribute('aria-label',names[step]+'. Tap or drag the paper.');
    const paths=['M0 238V-229','M-243 -16A243 243 0 0 1 0 -243','M0 -240A240 240 0 0 1 240 0','M183 0H34'];
    const tips=['M-18 -206L0 -229L18 -206','M-24 -260L0 -243L-24 -226','M222 -23L240 0L258 -23','M57 -18L34 0L57 18'];
    const start=[ [0,238],[-243,-16],[0,-240],[183,0] ][step];
    const hint=`<g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="${paths[step]}" stroke="#fff7e9" stroke-width="10" stroke-dasharray="5 17"/>
      <path d="${paths[step]}" stroke="#833b49" stroke-width="5" stroke-dasharray="5 17"/>
      <path d="${tips[step]}" stroke="#fff7e9" stroke-width="15"/><path d="${tips[step]}" stroke="#833b49" stroke-width="7"/>
      <circle class="lbf-ring" cx="${start[0]}" cy="${start[1]}" r="26" stroke="#fffef5" stroke-width="5"/>
      <circle cx="${start[0]}" cy="${start[1]}" r="18" fill="#fff8e6" stroke="#8e4352" stroke-width="4"/>
      <g ${reduce?'transform="translate('+start+')"':''}>
        ${reduce?'':'<animateMotion dur="2.1s" path="'+paths[step]+'" keyTimes="0;.15;.75;1" keyPoints="0;0;1;1" calcMode="linear" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.08;.65;.8;1" dur="2.1s" repeatCount="indefinite"/>'}
        <path d="M-7 35V6Q-7 -6 1 -6Q9 -6 9 5V24Q17 16 24 25Q33 19 39 29Q52 25 51 41L49 57Q47 73 38 79H4Q-3 73 -9 62L-24 43Q-30 33 -20 30Q-16 29 -7 35Z" fill="#fff9e9" stroke="#763d41" stroke-width="4" transform="rotate(-22)"/>
      </g></g>`;
    cue.innerHTML=hint+(step===3?'<g transform="scale(-1 1)">'+hint+'</g>':'');
    visible(cue,true);
  }
  function lock(v){busy=v;svg.classList.toggle('lbf-locked',v);visible(cue,!v)}
  function animate(target){
    lock(true);
    const from=progress,at=performance.now();
    const duration=reduce?90:target===0?220:Math.max(180,[530,840,710,1020][step]*(1-from));
    let sounded=false;
    if(target)rustle();
    function tick(now){
      if(!alive())return;
      const t=clamp((now-at)/duration);
      render(mix(from,target,ease(t)));
      if(step===3 && progress>.58 && !sounded){sounded=true;note(784)}
      if(t<1){frame=requestAnimationFrame(tick);return}
      if(!target){lock(false);return}
      note([392,494,587,988][step],step===3?.32:.12);
      step++;guide();
      if(step===4){
        hit.setAttribute('tabindex','-1');hit.setAttribute('aria-disabled','true');
        const finish=now+1150;
        const wait=stamp=>{if(!alive())return;if(stamp<finish){frame=requestAnimationFrame(wait);return}finished=true;done()};
        frame=requestAnimationFrame(wait);return;
      }
      render(0);lock(false);
    }
    frame=requestAnimationFrame(tick);
  }
  function point(e){
    const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
    return p.matrixTransform(svg.getScreenCTM().inverse());
  }
  hit.addEventListener('pointerdown',e=>{
    if(!alive()||busy||grab||e.button!==0)return;
    e.preventDefault();e.stopPropagation();
    grab={id:e.pointerId,p:point(e)};
    hit.setPointerCapture(e.pointerId);visible(cue,false);
  });
  function move(e){
    if(!alive()||!grab||grab.id!==e.pointerId)return;
    const p=point(e),dx=p.x-grab.p.x,dy=p.y-grab.p.y;
    const d=[-dy/456,(dx-dy)/460,(dx+dy)/460,(grab.p.x<1190?dx:-dx)/168][step];
    const ratio=clamp(Math.max(d,Math.hypot(dx,dy)/530));
    render(ratio*[.84,.56,.84,.31][step]);
  }
  hit.addEventListener('pointermove',move);
  function release(e){
    if(!alive()||!grab||e.pointerId!==grab.id)return;
    const canceled=e.type!=='pointerup';
    if(!canceled)move(e);
    const accept=!canceled;
    grab=null;
    animate(accept?1:0);
  }
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>hit.addEventListener(type,release));
  hit.addEventListener('keydown',e=>{
    if(e.key!=='Enter'&&e.key!==' ')return;
    e.preventDefault();e.stopPropagation();
    if(!busy&&!grab&&!e.repeat&&alive())animate(1);
  });
  hit.addEventListener('click',e=>{
    e.stopPropagation();if(e.detail===0&&!grab&&!busy&&alive())animate(1);
  });
  render(0);guide();root.appendChild(svg);
  return ()=>{finished=true;cancelAnimationFrame(frame);svg.remove()};
}

function copyGame(root, done) {
  'use strict';
  // Pen strokes in a small, baseline-relative alphabet. No web fonts or assets.
  const pen = {
    T:[21,'M0 -25 Q8 -27 21 -25 M11 -25 Q9 -15 10 0'],
    h:[17,'M3 -28 Q1 -10 2 0 Q3 -13 10 -16 Q15 -18 14 -10 L14 -2 Q14 1 17 -1'],
    e:[17,'M2 -8 Q15 -9 13 -15 Q11 -19 5 -15 C-4 -6 2 6 16 -3'],
    f:[13,'M3 7 Q2 -22 8 -26 Q11 -29 15 -25 M0 -15 L13 -16'],
    i:[9,'M4 -16 Q2 1 6 0 M5 -23 l.2 -1'],
    r:[14,'M2 -16 Q3 -12 2 0 Q3 -15 13 -16'],
    s:[15,'M13 -15 C7 -20 -3 -12 6 -9 S16 3 1 -1'],
    t:[13,'M6 -23 C4 -11 1 6 12 -2 M1 -15 L12 -16'],
    b:[18,'M3 -27 L2 0 C3 -14 16 -23 15 -11 Q13 2 3 -1'],
    u:[18,'M3 -16 Q-1 4 6 0 Q13 -4 14 -16 Q12 1 17 0'],
    l:[9,'M3 0 C-1 -10 5 -33 7 -26 Q10 -20 2 -11 Q0 2 8 -1'],
    a:[18,'M14 -14 C7 -22 -3 -4 3 0 Q9 3 14 -16 Q12 2 17 -1'],
    n:[18,'M2 -16 L2 0 Q5 -15 12 -16 C18 -17 10 2 17 -1'],
    ' ':[15,'']
  };
  function handwriting(text, x, y, alt = false, scale = 2) {
    let dx = 0;
    const strokes = [...text].map((c,i) => {
      const [width,path] = pen[c];
      const p = `<path transform="translate(${dx} ${Math.sin(i*4.1+(alt?3:0))*1.1}) rotate(${(alt?-1:1)*Math.sin(2*i)*4})" d="${path}"/>`;
      dx += width;
      return path ? p : '';
    }).join('');
    return `<g transform="translate(${x} ${y}) scale(${scale}) skewX(${alt?3:-9})" fill="none" stroke="${alt?'#365993':'#373835'}" stroke-width="${alt?1.9:1.65}" stroke-linejoin="round" stroke-linecap="round">${strokes}</g>`;
  }
  const ring = '<path class="c99-ring" pathLength="1" d="M105 -31 C52 -54 -101 -43 -104 -3 C-107 47 97 45 105 2 C115 -44 -37 -49 -83 -22"/>';
  const names = ['은희','지수','민지','수진','현우'];
  const rows = [['첫 버스','The first bus'],['막차','The last rain'],['푸른 바다','The blue sea']];
  function sheet(b) {
    return `<svg viewBox="0 0 810 815" aria-hidden="true">
      <g class="c99-preprint" fill="#355859">
        <path fill="none" stroke="currentColor" stroke-width="2" d="M38 40 h25 m-12 -12 v25 M747 40h25m-12 -12v25 M38 772h25m-12 -12v25 M747 772h25m-12 -12v25"/>
        <text x="90" y="58" font-size="17" letter-spacing="2">1999</text>
        <text x="90" y="106" font-size="38" font-weight="800" letter-spacing="5">English midterm</text>
        <text x="715" y="57" font-size="18" text-anchor="end">October 22</text>
        <path stroke="#355859" stroke-width="3" d="M45 135H765"/><path stroke="#355859" d="M45 141H765"/>
        ${rows.map(([ko],i)=>`<g transform="translate(0 ${i*191})"><text x="65" y="196" font-size="23" font-family="monospace">0${i+1}.</text><text x="144" y="196" font-size="28" font-weight="700">${ko}</text><path d="M118 274H746 M118 336H746" fill="none" stroke="#94b2b0" stroke-width="1.4"/></g>`).join('')}
        <text x="405" y="780" font-size="17" text-anchor="middle" letter-spacing="4">College English</text>
      </g>
      <g class="c99-writing"><text x="715" y="109" font-size="30" font-weight="700" fill="${b?'#365993':'#373835'}" text-anchor="end">${b?'Ji-su':'Eun-hee'}</text>
        ${rows.map(([,en],i)=>`<g class="c99-row">${handwriting(en,149,263+191*i,b)}<circle class="c99-dot" cx="94" cy="${245+191*i}" r="7" fill="${b?'#365993':'#373835'}"/></g>`).join('')}
      </g>
      ${b?'':`<g transform="translate(482 436)">${ring}</g><g transform="translate(482 498) rotate(-4)">${ring}</g>`}
    </svg>`;
  }
  const train = `<svg class="c99-train" viewBox="0 0 420 184" aria-hidden="true">
    <path fill="#d3e0d5" d="M28 150Q86 45 163 103Q258 32 386 145Z"/>
    <circle cx="320" cy="55" r="37" fill="#e08958"/>
    <g stroke="#254448" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">
      <path d="M41 158H383M83 170H337M47 170h16M353 170h11M102 28H47M84 41H65" fill="none"/>
      <path d="M135 24l29 19 33 -20 -29 -12zM162 42h38" fill="none"/><path d="M84 45h181q50 0 63 45l13 42H84Z" fill="#6b9892"/>
      <path fill="#263f46" d="M92 122H332V140H92z"/>
      ${[118,202,282].map(x=>`<circle cx="${x}" cy="139" r="18" fill="#37525a"/><circle cx="${x}" cy="139" r="7" fill="#92b0a7"/>`).join('')}
      <path fill="#fcf0cb" d="M71 53H278L297 134H71Z"/>
      <path d="M282 53H301Q330 55 345 106L348 122Q349 135 335 135H266Q254 135 257 122L264 70Q266 53 282 53Z" fill="#cf5840"/>
      <path fill="#345560" d="M279 67L304 67Q319 69 332 102H274Z"/>
      <path d="M297 72l-14 23m26 -18 -10 16" stroke="#88b2b3"/>
      <path d="M70 112H256v12H70" fill="#d55a40" stroke="none"/>
      ${[82,124,166].map(x=>`<rect x="${x}" y="69" rx="5" width="29" height="29" fill="#48727c"/><path d="M${x+6} 87l9 -12" stroke="#9cc2c2" stroke-width="3"/>`).join('')}
      <path d="M211 133V66H245V133" fill="#729993"/><rect x="219" y="74" width="18" height="24" rx="2" fill="#30515a"/>
      <circle fill="#ffe8a3" cx="276" cy="119" r="7"/><circle fill="#ffe8a3" cx="329" cy="119" r="7"/>
      <path d="M352 81l18 -14m-12 28 24 -6m-20 20 18 3" stroke="#d6893f"/>
    </g></svg>`;
  const scene = document.createElement('div');
  scene.className = 'c99-scene';
  scene.innerHTML = `<div class="c99-desk"></div>
    <div class="c99-header"><span class="c99-steps" aria-hidden="true"><i></i><i></i></span><strong role="status">Stack the two papers</strong></div>
    <div class="c99-dock"></div>
    <div class="c99-page c99-a" role="button" tabindex="0" aria-label="Eun-hee's paper. Tap to stack.">${sheet(false)}</div>
    <section class="c99-side">
      <div class="c99-ticket"><div class="c99-tickethead"><span>막차</span><span>23:59</span></div>${train}<div class="c99-word">last <b>t</b>rain</div></div>
      <div class="c99-copies">${names.slice(1).map((name,i)=>`<div style="--c99-i:${i};--c99-r:${[1,-1,1.3,-.8][i]}deg"><span>${name}</span><svg viewBox="0 0 310 70" aria-hidden="true">${handwriting('last rain',18,53,!!(i%2),1.75)}<g transform="translate(185 37) scale(.69 .78)">${ring}</g></svg></div>`).join('')}</div>
      <button type="button" class="c99-next">Continue <span>›</span></button>
    </section>
    <div class="c99-page c99-b" tabindex="0" role="button" aria-label="Ji-su's paper. Drag left or tap to stack.">${sheet(true)}</div>
    <div class="c99-guide" aria-hidden="true"><svg viewBox="0 0 220 60"><path d="M206 29 Q135 45 17 28 M45 10L15 28L41 51" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/></svg></div>
    <button type="button" class="c99-hit" aria-label="Circle rain on both papers"></button>
    <div class="c99-hint" role="status"></div>`;
  root.appendChild(scene);
  const el = s => scene.querySelector('.c99-'+s);
  const a = el('a'), b = el('b'), hit = el('hit'), next = el('next');
  const heading = scene.querySelector('strong');
  let step = 0, drag = null, hintTimer, revealTimer, missed = 0;
  function hint() {
    if (!scene.isConnected || step > 1) return;
    scene.classList.add('c99-help');
    el('hint').textContent = step ? '02   ·   Find the missing “t”' : 'Tap either paper, or slide left';
  }
  function waitForHint() { clearTimeout(hintTimer); hintTimer = setTimeout(hint, 7600); }
  function point(e) {
    const box = scene.getBoundingClientRect();
    return [(e.clientX-box.left)*1920/box.width,(e.clientY-box.top)*1080/box.height];
  }
  function place(x,y) { b.style.transform = `translate(${x}px,${y}px)`; }
  function stack() {
    if (step !== 0) return;
    step = 1; drag = null;
    turnSound();
    scene.classList.remove('c99-moving','c99-help');
    scene.classList.add('c99-stacked');
    a.removeAttribute('tabindex'); b.removeAttribute('tabindex');
    for (const paper of [a,b]) { paper.removeAttribute('role'); paper.removeAttribute('aria-label'); }
    place(-652,-32);
    heading.textContent = 'Circle the same mistake';
    waitForHint();
    if (scene.contains(document.activeElement)) hit.focus({preventScroll:true});
  }
  function solve() {
    if (step !== 1) return;
    step = 2; drag = null; clearTimeout(hintTimer);
    scene.classList.remove('c99-help');
    scene.classList.add('c99-solved');
    heading.textContent = 'Four classmates copied Eun-hee';
    beep(659,.12);
    revealTimer = setTimeout(()=>{
      if (!scene.isConnected || step !== 2) return;
      beep(880,.17);
      scene.classList.add('c99-ready');
      if (document.activeElement === hit) next.focus({preventScroll:true});
    },1050);
  }
  function finish() {
    if (step !== 2 || !scene.classList.contains('c99-ready')) return;
    step = 3; clearTimeout(hintTimer); clearTimeout(revealTimer);
    turnSound(); scene.remove(); done();
  }
  next.addEventListener('click', finish);
  hit.addEventListener('click',solve);
  for (const paper of [a,b]) {
    paper.addEventListener('keydown',e=>{
      if ((e.key==='Enter'||e.key===' ') && step===0) { e.preventDefault(); stack(); }
    });
    paper.addEventListener('click', e=>{ if (e.detail===0) stack(); });
  }
  function trace(p) {
    const [x,y] = p;
    if (Math.abs(x-714)<=149 && Math.abs(y-624)<=100) drag.found = true;
    drag.minX=Math.min(x,drag.minX); drag.maxX=Math.max(x,drag.maxX);
    drag.minY=Math.min(y,drag.minY); drag.maxY=Math.max(y,drag.maxY);
  }
  scene.addEventListener('pointerdown',e=>{
    if (step>1 || drag || e.button!==0 || (!step && !e.target.closest('.c99-page'))) return;
    const [x,y] = point(e);
    drag={id:e.pointerId,x,y,minX:x,maxX:x,minY:y,maxY:y,left:a.contains(e.target)};
    scene.setPointerCapture(e.pointerId);
    if (step===0) scene.classList.add('c99-moving'); else trace([x,y]);
  });
  scene.addEventListener('pointermove',e=>{
    if (!drag || e.pointerId!==drag.id) return;
    const [x,y] = point(e);
    if (step===1) { trace([x,y]); return; }
    const dx = Math.max(-740,Math.min(100,drag.left ? drag.x-x : x-drag.x));
    const dy = Math.max(-124,Math.min(60,y-drag.y));
    if (dx < -545 && Math.abs(dy+32)<100) place(-652,-32); else place(dx,dy);
  });
  function release(e) {
    if (!drag || drag.id!==e.pointerId) return;
    const [x,y]=point(e), d=drag;
    if (step===1) trace([x,y]);
    drag=null;
    scene.classList.remove('c99-moving');
    if(e.type!=='pointerup'){ if (!step) place(0,0); return; }
    if (!step) {
      if (Math.hypot(x-d.x,y-d.y)<36 || (d.left ? x-d.x : d.x-x)>190) stack();
      else { place(0,0); hint(); }
    } else if (step===1) {
      if (d.found || (d.minX<714 && d.maxX>714 && d.minY<624 && d.maxY>624)) solve();
      else {
        if (++missed>=2) hint();
        el('ticket').animate?.([{transform:'rotate(-2deg)'},{transform:'rotate(4deg)'},{transform:'rotate(-2deg)'}],{duration:330});
      }
    }
  }
  for (const type of ['pointerup','pointercancel','lostpointercapture']) scene.addEventListener(type,release);
  waitForHint();
}
// The lesson and the walk home share one afternoon. The shop is optional.
function homeward(j,stop,pass){
 const s=state,known=s.flags.metGirl||s.flags.knowsSora||betrayalOf(s)!=null;
 const pay=s.log.filter(v=>v.week===s.week&&v.slot===s.slot&&/^(visit:tutor|tutor[0-9_])/.test(v.id)).reduce((a,v)=>a+(v.d.money||0),0);
 const label=known?'Stop to see So-ra':'Stop at the copy shop';
 view('walk',bg('street')+hud(sceneDate())+'<section class="walkHome"><div class="sceneSign"><h3>After tutoring</h3><span>Daechi-dong · '+won(pay)+' earned</span></div>'+portrait('eunhee','neutral','left')+'<div class="answers paper"><h3>Mido is on my way to the subway.</h3>'+[label,'Keep walking to the subway'].map((t,i)=>btn('walk:'+i,'<span class="bubble">'+(i+1)+'</span>'+t,'answer flex')).join('')+'</div></section>',null,'walkPaint');
 let taking=false;step=n=>{if(taking||![0,1].includes(n))return;taking=true;const el=V.querySelector('.walkHome');el.classList.add(n?'walkOn':'walkIn');for(const b of el.querySelectorAll('button'))b.disabled=true;
 const finish=()=>{if(!el.isConnected)return;if(overlay)return setTimeout(finish,120);const text=n?'Keep walking to the subway':label;const note=n?'Heading home':known?'Visiting So-ra':'At the Mido copy counter';(s.transcript??=[]).push({title:'After tutoring',name:'You chose',text,outcome:note+' · No extra time'});s.pickedResult=note;if(n){s.queue.shift();pass()}else stop()};setTimeout(finish,matchMedia('(prefers-reduced-motion: reduce)').matches?0:n?850:390)};
}
// Untimed desk games. Each activity calls the story once, even after a fast Skip.
function deskGame(root,done,kind){
 const shelving=kind==='shelve',pairs=kind==='pairs';let count=0,busy=false,first=null;
 const mix=items=>{let a=items.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const nouns=[['책','book'],['집','house'],['학교','school'],['기차','train'],['친구','friend'],['꽃','flower']];
 const quiz=mix([['I ___ a blue pencil.','have'],['She ___ a red book.','has'],['We ___ to school.','go'],['He ___ to school.','goes'],['My sister ___ a bike.','has'],['They ___ two rulers.','have']]).slice(0,3);
 const jobs=mix(nouns).slice(0,3);let books=mix(['112','205','237','310','426']);if(books.join()===[...books].sort().join())books.reverse();const total=shelving?5:3;
 const title=shelving?'Shelve the returns':pairs?'Match the flashcards':'Help Dong-hyeon';
 const hint=shelving?'Tap the books from lowest to highest number.':pairs?'Pick a Korean word and its English meaning.':'Choose the missing word.';
 root.innerHTML=`<section class="deskGame ${kind}"><div class="deskTop"><span>${shelving?'Central Library · Paid shift':pairs?'English · Review':'English · Workbook'}</span><b>0 / ${total}</b></div><h2>${title}</h2><p>${hint}</p><div class="deskItems"></div><div class="deskNote" aria-live="polite"></div></section>`;
 const area=root.querySelector('.deskItems'),note=root.querySelector('.deskNote'),counter=root.querySelector('.deskTop b');
 const buttons=()=>[...area.querySelectorAll('button')];
 function mark(){count++;counter.textContent=count+' / '+total;beep(490+count*67,.15);note.textContent='';if(count===total){busy=true;note.textContent=shelving?'All five books shelved.':'Done!';setTimeout(()=>{if(root.isConnected)done()},900)}}
 function retry(b,txt){turnSound(true);b.classList.remove('tryAgain');void b.offsetWidth;b.classList.add('tryAgain');note.textContent=txt}
 function askWord(){const [q,ans]=quiz[count];area.innerHTML=`<div class="worksheet">${q}</div><div>${mix(['have','has','go','goes']).map(v=>`<button>${v}</button>`).join('')}</div>`;for(let b of buttons())b.onclick=()=>{if(busy)return;if(b.textContent!==ans)return retry(b,'Try a different verb.');busy=true;b.classList.add('rightWord');area.firstChild.textContent=q.replace('___',ans);mark();if(count<total)setTimeout(()=>{if(root.isConnected){busy=false;askWord()}},770)}}
 if(shelving){area.innerHTML=books.map((v,i)=>`<button style="--book:${['#874f34','#2b5347','#965439','#2f4658','#635032'][i]};--rise:${[20,39,6,25,49][i]}px"><em>${['Poems','Seoul','Essays','Stories','History'][i]}</em><span>${v}</span></button>`).join('');for(let b of buttons())b.onclick=()=>{if(busy||b.disabled)return;let n=b.lastChild.textContent;if(n!==[...books].sort()[count])return retry(b,'There’s a smaller number left.');b.disabled=true;b.style.order=count-5;mark()}}
 else if(pairs){area.innerHTML=[0,1].map(col=>`<div>${mix([0,1,2]).map(v=>`<button data-col="${col}" data-key="${v}">${jobs[v][col]}</button>`).join('')}</div>`).join('');for(let b of buttons())b.onclick=()=>{if(busy||b.disabled)return;if(!first||first.dataset.col===b.dataset.col){first?.classList.remove('marked');first=b;b.classList.add('marked');return}if(first.dataset.key!==b.dataset.key)return retry(b,'Those two have different meanings.');first.disabled=b.disabled=true;first.classList.remove('marked');first=null;mark()}}
 else askWord();
}
