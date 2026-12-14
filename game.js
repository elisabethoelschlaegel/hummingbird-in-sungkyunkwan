'use strict';
const S=window.STORY,$=id=>document.getElementById(id),V=$('view'),M=$('modal');
function fit(){document.documentElement.style.setProperty('--zoom',Math.min(innerWidth/1920,innerHeight/1080))}onresize=fit;fit();
const leaf=`<svg viewBox="0 0 120 120" aria-hidden="true"><path fill="currentColor" d="M60 80 C44 74 14 58 8 22 C26 10 48 10 57 28 L60 40 L63 28 C72 10 94 10 112 22 C106 58 76 74 60 80 Z"/><path stroke="currentColor" stroke-width="3" fill="none" d="M60 80 C60 92 58 104 54 114"/><path stroke="#422e17" fill="none" opacity=".72" d="M21 21L60 80 99 21M40 22L60 80 80 22"/></svg>`,lock=`<svg class="lockIcon" viewBox="0 0 60 64" fill="none" stroke="currentColor" stroke-width="6"><rect x="8" y="27" width="44" height="31" rx="6"/><path d="M17 26V17a13 13 0 0 1 26 0v9"/></svg>`;
// Keep the original housing IDs so older chapter saves still open.
const roomView=(f)=>f!=='dorm'||state.week<0?'':state.housing==='goshiwon'?' singleStudy':state.housing==='hasuk'?' boardingRoom':'';
const btn=(a,t,c='cta',dis=false,extra='')=>`<button class="${c}" data-a="${a}" ${dis?'disabled':''} ${extra}>${t}</button>`,pic=(file,cl='bg')=>`<img class="${cl}" alt="" src="assets/bg/${file}.jpg">`,bg=f=>pic(f,'bg'+roomView(f))+'<div class="shade"></div>',leaves=()=>[42,57,68,74,88,95,51,63,80,90].map((x,i)=>`<i class="drift" style="top:0;left:${x}%;width:${27+i%4*10}px;--d:${17+i%4*2}s;--delay:-${(i*5+3)%19}s">${leaf}</i>`).join(''),won=m=>'₩'+m.toLocaleString('en-US');
const heart=h=>`<span class="hearts">${Array.from({length:5},(_,i)=>`<svg viewBox="0 0 24 22" aria-hidden="true"><path id="h${i}" stroke="currentColor" stroke-width="1.6" d="M12 20L2 10C-2 1 7 -2 12 5C17 -2 26 1 22 10Z" fill="${h>=2*i+2?'currentColor':'none'}"/>${h===2*i+1?'<path fill="currentColor" d="M12 20L2 10C-2 1 7 -2 12 5Z"/>':''}</svg>`).join('')}</span>`;
const pager=(s,large='',code='')=>btn('pager',`<span class="lcd"><span class="spread"><span>${won(s.money)}</span><span>GPA ${s.gpa.toFixed(2)}</span></span><span class="spread small">${heart(s.heart)} ${s.heart/2}/5 <span>▂ ▅ ▇</span></span>${code?`<strong>${code}</strong>`:''}</span>`,'pager '+large,false,'aria-label="Pager and notebook"');
const date=t=>btn('menu','<b>☰</b> '+t,'date');
function showContinue(){
 const save=read('save',null);if(!save)return false;
 if(save.week!==S.weeks.length-1)return true;
 if(meta.finishedSemester)return false;
 // Older builds recorded a new ending only in meta, not in the pre-finale checkpoint.
 return !['passed','hummingbird'].some(k=>meta.endingsFound.includes(k)&&!save.endingsFound?.includes(k)&&Object.keys(meta.read||{}).some(id=>id.startsWith('bridge_')));
}
function openingMenu(){return `<img src="assets/campus/cover.jpg" alt="" class="cover">${leaves()}<div class="banner"><i></i>${leaf}SKKU<small>1398</small></div><div class="titlearea"><h1>${S.title.replace(' in ',' in<br>')}</h1><p class="tag">You got in. Did the pressure stop?</p><div class="startlinks">${S.menu.filter(([a])=>a!=='field'&&(a!=='endings'||meta.endingsFound.length)&&(a!=='continue'||showContinue())&&(a!=='chapters'||(meta.endingsFound.length&&savedMonths().length))).map(([a,t])=>btn(a,a==='continue'?checkpointLabel():a==='chapters'?'Saved months':t,a==='new'?'primary':'')).join('')}</div></div><div class="credit">${S.credit}</div>`;}
const shell=(html,cl='')=>{V.innerHTML=`<section class="screen ${cl}">${html}</section>`};
function talk(name,text,thought=false,step=''){return btn('next',`${thought?'':`<span class="speaker">${name}</span>`}<p>${text}</p><span class="next">${step} &nbsp; ▸</span>`,'talk')}
const mini=()=>`<div class="stripmin">${Array.from({length:5},(_,i)=>`<button class="mini" data-a="detail:${i}" aria-label="${S.photos[i].place}">${photoSrc(i)?`<img src="${photoSrc(i)}" alt="">`:state.photosFound.includes(i)?`<span class="visitedMark">✓</span>`:`<span>${lock}</span>`}</button>`).join('')}</div>`;
function jobPanel(s){
 const tutorNow=s.slot===1&&!fixed(s)&&!closed(s,'tutor',1),shelveNow=canShelve(s);
 function nextShift(kind){
  if(kind==='shelve'&&s.flags.nightJob)return 'Already worked this term';
  if(kind==='tutor'&&!(s.flags.taught||s.flags.metGirl)&&s.week<=1)return 'First lesson · Sep week 2';
  for(let w=s.week;w<S.weeks.length;w++)for(const i of kind==='tutor'?[1]:[2,3]){
   if(w===s.week&&(i<=s.slot||kind==='tutor'&&(s.flags.tutored||s.flags.ward)))continue;
   if(S.weeks[w][3+i])continue;
   const at=i===1?'afternoon':i===2?'night':'weekend';
   if(w===s.week)return 'Free '+at+' · this week';
   return S.weeks[w][0]+' '+S.weeks[w][1]+' · '+(kind==='tutor'&&w===S.fixedSchedule.illness?'if afternoon is free':at);
  }
  return 'No shifts left this term';
 }
 const line=(code,name,place,kind,pay,points,available)=>{
  const fee=points===1?'½':String(points/2),warning=s.heart<=points;
  const msg=available?(warning?'Would cause burnout':place+' · −'+fee+' heart'):nextShift(kind);
  const body=`<span class="jobName">${name}</span><b>+${won(pay)}</b><small>${msg}</small>${available?'<i aria-hidden="true">›</i>':''}`;
  return available?btn(code,body,'paidJob isOpen'+(warning?' lastHeart':'')):`<div class="paidJob later">${body}</div>`;
 };
 return `<section class="workDesk" aria-label="Paid work"><div class="workHead"><strong>Earn money</strong><span>${tutorNow||shelveNow?'1 shift open':'No shift now'}</span></div>`+
 line('go:tutor','Tutoring','Daechi-dong','tutor',A.tutor.money,-A.work.heart-(s.flags.drill?A.drill.heart:0),tutorNow)+
 line('shelve','Library shift','Once per term','shelve',A.shelve.money,-A.shelve.heart,shelveNow)+'</section>';
}
function canShelve(s){return s.week>=0&&!s.end&&(s.slot===2||s.slot===3)&&!fixed(s)&&!s.flags.nightJob}
function weekJobHint(s,key,i){
 if(i<s.slot)return '';
 const pay=key==='harvest'?K.harvest[0][1].money:key==='shop'?K.shop[0][1].money:key==='tutor'?A.tutor.money:0;
 if(pay)return `<small class="shiftHint">${key==='tutor'?'Pay':'Optional shift'} · +${won(pay)}</small>`;
 if(key)return '';
 if(i===1&&!closed(s,'tutor',1))return `<small class="shiftHint">Tutoring · +${won(A.tutor.money)}</small>`;
 if((i===2||i===3)&&!s.flags.nightJob)return `<small class="shiftHint">Library shift · +${won(A.shelve.money)}</small>`;
 return '';
}

function mapBody(s,slot){let m=s.chapter,pl=S.places;return `<svg class="roads" width="1500" height="1080" viewBox="0 0 1000 720"><path stroke="#d5c49e" stroke-width="12" d="M936 450Q992 499 835 568T685 676M85 238Q15 351 105 501T293 475" fill="none"/><path stroke="#fff9ed" stroke-dasharray="8 6" stroke-width="2" d="M936 450Q992 499 835 568T685 676M85 238Q15 351 105 501T293 475" fill="none"/></svg><img class="planimg" src="assets/ui/plan.png" alt=""><img class="planimg" src="assets/ui/${m==='OCT'?'foliage':m}.svg" alt="">${Object.keys(pl).filter(k=>k!=='tutor').map(k=>{let [name,ko,x,y,delta,hours]=pl[k],why=closed(s,k,slot);if(!why&&(k==='station'||k==='gate'))delta+=s.items.includes('card')?' · Free':' · '+won(-A.phone.money);if(!why&&slot===0&&k!=='class')delta+=' · GPA −0.25';if(!why&&slot===2&&R.exams.includes(s.week)&&['pc','karaoke'].includes(k))delta+=' · GPA −0.10';if(!why&&k==='library'&&slot===0)delta='GPA −0.15 · ♥ −½';return btn('go:'+k,`<b>${k==='home'?homeName(s):name}</b><small class="kr">${k==='home'?S.housing[s.housing][1]:ko}</small><small class="detail">${why||delta}</small>`,'pin '+(['hall','shrine','class'].includes(k)?'wood ':''),!!why,`style="left:${x}px;top:${y}px"`) }).join('')}<aside class="mapSide"><h2>Seoul campus</h2><p class="slideMark">${slotLabel(s,slot)}</p><div class="mapHelp">${mapPreview(s,slot)}</div>${jobPanel(s)}<div class="mapCount">${state.photosFound.length}/5 places found</div><div style="margin-top:25px" class="col">${extras(s)}</div></aside>${btn('planner','← Planner','tab navback')}`}
const R=S.rules,A=S.actions,K=S.choices,copy=x=>JSON.parse(JSON.stringify(x)),round=x=>Math.round(x*100)/100;
let cache={},disk=true;function read(key,f){try{return JSON.parse(localStorage.getItem('hisk.'+key))??cache[key]??f}catch{disk=false;return cache[key]??f}}function write(key,val){cache[key]=copy(val);try{localStorage.setItem('hisk.'+key,JSON.stringify(val))}catch{disk=false}}
let meta=read('meta',{endingsFound:[],photos:[],read:{}}),settings=read('settings',{big:false,speed:0,music:74,sound:42,mute:false,slides:false,throughout:true});delete settings.voice;if(settings.throughout===undefined)settings.throughout=true;const hasSave=()=>!!read('save',null);
// Old weekly and month saves already log the teaching choice and each completed return.
// Do not count the visit:tutor arrival, or any visits to the copy shop.
function mentored(s){
 const f=s.flags;
 if(f.drill)return 0;
 if(f.mentorLessons!=null)return f.mentorLessons;
 const log=s.log||[];
 if(log.some(e=>e.id==='tutor_0'))return 0;
 const start=f.taught||log.some(e=>e.id==='tutor_1');
 return start?1+log.filter(e=>/^tutor[0-2]$/.test(e.id)).length:0;
}
function fresh(){return {...S.start,week:-1,slot:0,chapter:'PROLOGUE',housing:'dorm',items:[],flags:{mentorLessons:0,girlYoungjiWays:0,clubVisits:0,clubJoined:false,meetings:0,stamps:0,visits:{},pages:[],monthHand:''},eventsSeen:[],photosFound:[],endingsFound:[...meta.endingsFound],log:[],history:[],queue:[],changes:[],end:null,note:''}}
// These dates belong to Eun-hee's class, not an official SKKU timetable.
function slotLabel(s,i=s.slot){
 if(i!==3)return S.short[i];
 return ['weekend','23–24 Sep','8–9 Oct','Fri 22 Oct','weekend','Sat 20 Nov','Fri 17 Dec'][s.week]||S.short[i];
}
function dayOfScene(j,i=0){
 const s=state;
 if(s.slot===3&&s.week===1)return j.id==='harvest_0'&&i>=4?'Fri 24 Sep':'Thu 23 Sep';
 if(s.slot===3&&s.week===2)return j.id==='shop'||(j.id==='shop_1'&&i<2)?'Fri 8 Oct':'Sat 9 Oct';
 if(s.week===3&&s.slot===2)return 'Thu 21 Oct · night';
 if(s.week===5&&s.slot<=1&&['sick','sick_0','sick_1','ward'].includes(j.id))return 'Mon 15 Nov';
 if(s.week===0&&s.slot===0)return 'Wed 1 Sep';
 return slotLabel(s);
}
function diaryDate(s){return ['5 September','26 September','10 October','24 October','7 November','21 November','19 December'][s.week]}
const homeName=s=>S.housing[s.housing][0], keyFor=(s,k)=>k==='call'?k+s.chapter:k,weekData=s=>S.weeks[s.week],prefix=s=>s.week<0?'PROLOGUE':`${s.chapter} · week ${weekData(s)[1]}`, loss=s=>Object.keys(R.fail).find(k=>s[k]<=R.fail[k]),checks=s=>[!loss(s)&&s.week===S.weeks.length-1&&s.flags.crossed,mentored(s)>=R.mentorGoal,s.flags.clubJoined&&s.flags.clubVisits>=R.clubGoal],stats=s=>({money:s.money,gpa:s.gpa,heart:s.heart});
function plus(...ds){let o={};for(let d of ds)for(let [k,v] of Object.entries(d||{}))o[k]=round((o[k]||0)+v);return o}
function change(s,id,label,d={}){let actual={};for(let [k,v] of Object.entries(d)){let pre=s[k];s[k]=round(Math.max(R.min[k]??-Infinity,Math.min(R.max[k]??Infinity,pre+v)));if(s[k]!==pre)actual[k]=round(s[k]-pre)}s.log.push({id,label,d:actual,week:s.week,slot:s.slot});if(Object.keys(actual).length)s.changes.push({id,d:actual,label});if(d.heart<0&&s.heart>0&&s.heart<=R.danger.heart&&s.items.includes('photo')&&!s.flags.rescued){s.flags.rescued=true;change(s,'keepsake',S.dailyNames[3],A.rescue)}let err=loss(s);if(err){s.end=R.failNames[err];s.queue=[]}}
function closed(s,k,i){let hours=S.places[k][5];if(!hours.includes('manw'[i]))return S.closed[hours];if(k==='tutor'&&(!(s.flags.taught||s.flags.metGirl)||s.flags.tutored))return (s.flags.taught||s.flags.metGirl)?'Once a week':'Meet him in SEP 2';let cost=['gate','station'].includes(k)&&!s.items.includes('card')?A.phone.money:A[k]?.money||0;return cost<0&&s.money+cost<=0?'Not enough ₩':''}
function beginWeek(s,index,preset=false){s.week=index;s.slot=0;s.chapter=weekData(s)[0];s.startStats=stats(s);Object.assign(s.flags,{rest:false,small:false,tutored:false,milk:false,exam:false,page:false,ward:false});if(!preset)change(s,'living'+index,homeName(s)+' · weekly living',plus({money:-S.housing[s.housing][3]},s.housing==='goshiwon'&&index%2?A.lonely:{}));s.queue=[]}
function use(s,key){if(key==='milk'&&!s.flags.milk&&s.money+A.milk.money>0){s.flags.milk=true;change(s,key,S.dailyNames[2],A.milk)}else if(key==='hand'&&s.flags.monthHand!==s.chapter){s.flags.monthHand=s.chapter;change(s,key,S.handText,A.hand)}}
const fixed=s=>s.flags.ward&&s.slot===1?'ward':weekData(s)[s.slot+3],examDue=s=>s.slot===3&&R.exams.includes(s.week)&&!s.flags.exam;
function exam(s){s.flags.exam=true;let k=s.week===R.exams[0]?'mid':'final';change(s,k,S.titles[k],plus(A.examStress,s.heart<=R.danger.heart?A.focus:{}));return k}
function job(id,choice='',effect={},opt={}){return {id,choice,effect,...opt}}
function enter(s,k){let f=s.flags,w=s.week,i=s.slot,fixedKey=fixed(s),q=s.queue=[];if(fixedKey){k=fixedKey;if(k==='tutor'){f.tutored=true;change(s,'visit:tutor',S.titles.tutor,A.tutor)}let id=k==='visit'?(f.went?'visit_go':'visit_stay'):k;let eff=k==='first'?A.class:k==='visit'?A.ward:k==='room'&&s.items.includes('ricecakes')?A.cakes:{};q.push(job(id,K[k]?k:'',eff,{base:k}));if(k==='room'&&s.items.includes('ricecakes'))q.push(job('cakes'));if(k==='tutor')q.push(job('girl','girl'));return}
if(closed(s,k,i))throw Error('Closed: '+k);let eff=plus(A[k],i===0&&k!=='class'?A.skip:{},i===2&&R.exams.includes(w)&&['pc','karaoke'].includes(k)?A.late:{});if(S.rest.includes(k))f.rest=true;
if(k==='cafeteria'&&++f.stamps%R.stampGoal===0)eff=plus(eff,A.stamp);
let ev=!f.small&&S.smallEvents.find(e=>e.place.split(' ').includes(k)&&e.if(s)&&!s.eventsSeen.includes(keyFor(s,e.scene)));let id,choice='';let n=f.visits[k]||0;f.visits[k]=n+1;
if(k==='club'&&!f.clubJoined){if(w<=R.joinLast){f.clubJoined=true;id='open';choice='open'}else id='closedClub'}else{if(k==='club'){f.clubVisits++;if(s.items.includes('sketchbook'))eff=plus(eff,A.truth)}if(ev){id=ev.scene;f.small=true;s.eventsSeen.push(keyFor(s,id));choice=K[id]?id:''}else id=k==='club'&&f.clubVisits===1?'returnClub':k+(n%3)}
if(k==='station'||k==='gate'){if(id==='call')choice='call';if(!s.items.includes('card'))eff=plus(eff,A.phone)}if(k==='tutor'){f.tutored=true;eff=plus(eff,A.work,f.drill?A.drill:{})}
if(choice&&Object.keys(eff).length){change(s,'visit:'+k,k==='home'?homeName(s):S.places[k][0],eff);eff={};if(s.end)return}
q.push(job(id,choice,eff,{place:k}));if(k==='tutor')q.push(job(f.meetings?'girl'+Math.min(S.fixedSchedule.lastGirl,f.meetings):'girl','girl',{},{base:'girl'}))}
function nameOf(j,s){return S.titles[j.base||j.id]||S.smallTitles[j.id]||(j.place==='home'?homeName(s):S.preview[j.place]||S.places[j.place]?.[0])||S.titles[j.choice]||j.id}
function options(s,j){let a=K[j.choice]||[];if(j.choice==='bridge'&&mentored(s)>0)a=a.map((o,i)=>i===1?['Dong-hyeon taught me how gears turn.',{}]:o);else if(j.choice==='bridge'&&!s.flags.meetings)a=a.map((o,i)=>i===1?['I’m drawing my sister by the river.',{}]:o);if(j.choice==='girl'&&j.id!=='girl'&&S.girlChoices)a=S.girlChoices[+j.id.slice(-1)-1].map((txt,i)=>[txt,a[i][1]]);return a.map(([text,effects],i)=>({text,effects,i,disabled:effects.money<0&&s.money+effects.money<=0}))}
function resolve(s,n=0){let j=s.queue.shift(),id=j.id,k=j.choice,f=s.flags,o=options(s,j)[n],d=plus(j.effect,o?.effects);if(o?.disabled)throw Error('Unaffordable');if(k==='tutor'){f.drill=n===0;f.taught=true;f.mentorLessons=f.drill?0:1}
else if(j.place==='tutor'&&!f.drill)f.mentorLessons=mentored(s)+1;
if(k==='girl'){f.metGirl=true;f.meetings++;if(!n)f.girlYoungjiWays++}if(k==='sick'){f.went=n===0;f.ward=f.went}if(k==='copy'){f.knowsSora=true;f.reported=n===2;f.betrayal=n}if(k==='shop'){f.helped=!n;if(!n)f.knowsSora=true}if(k==='bridge'){s.note=o.text;f.crossed=true}if(k==='call'){if(f.lastBad&&s.items.includes('card')&&!n)d.family=0;f.lastBad=d.family<0}if(k==='jacket'&&!n)s.items.push('jacket');if(k==='birthday'&&!n)f.rest=true;
change(s,id+(o?'_'+n:''),o?.text||nameOf(j,s),d);return o?id+'_'+n:null}
function sunday(s){if(s.flags.rest&&!s.end)change(s,'sun'+s.week,S.dailyNames[0],A.sun);s.history.push({week:s.week,chapter:s.chapter,...stats(s)});if(s.flags.crossed)s.end=checks(s).every(Boolean)?'hummingbird':'passed'}
// BROWSER
let state=fresh(),screen='title',step,backTo=null,overlay=null,clock=0,timer,typing,pausedFilm=null,loadImages={},readyImages={},audio,roomGain,ambient,mediaKey='',filmDone,slideTimer,filmNode,readSkip=null,currentJob=null,position=0;
const saveMeta=()=>write('meta',meta),labelOf=k=>S.titles[k]||S.smallTitles[k]||'',view=(id,html,next,cl='')=>{stopReader();if(id==='title')autoRead=false;if(['ending','card','title','film','photo','hands','map','choice','walk'].includes(id))$('toast').className='';screen=id;step=next;clearInterval(typing);typing=null;readSkip=null;shell(html,cl);if(id!=='film')toneRoom(id);feedback()},hud=(txt=prefix(state)+' · '+slotLabel(state))=>date(txt)+pager(state),frame=(id,h,next)=>view(id,h,next,'fade'),proofPhoto=i=>state.photosFound.includes(i),photoSrc=i=>proofPhoto(i)?'photos/'+S.photos[i].file+'.jpg':'',countPhotos=()=>state.photosFound.length;

// Music files use standard HTML audio so they can stream directly from file://.
// The first click unlocks media. Keep the playhead when a film or a pause interrupts it.
let scorePlayer, currentCue='', previewMusic=false, slidesCue='', scoreProblem='', scoreTarget=0, fadeHandle=0;
const volume=()=>settings.mute?0:Math.sqrt(settings.music/100);
function initAudio(){
 if(!scorePlayer){scorePlayer=new Audio();scorePlayer.loop=true;scorePlayer.preload='auto';
 scorePlayer.addEventListener('error',()=>{scoreProblem='Music file unavailable';musicStatus()});
 scorePlayer.addEventListener('playing',()=>{scoreProblem='';musicStatus()})}
 if(audio){if(audio.state!=='running')audio.resume().catch(()=>{});return}
 try{audio=new (window.AudioContext||window.webkitAudioContext)();let buffer=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate),d=buffer.getChannelData(0);let last=0;for(let i=0;i<d.length;i++){last=.955*last+.045*(Math.random()*2-1);d[i]=last}ambient=audio.createBufferSource();ambient.buffer=buffer;ambient.loop=true;roomGain=audio.createGain();roomGain.gain.value=0;ambient.connect(roomGain).connect(audio.destination);ambient.start()}catch{audio=null}
}
function musicStatus(){const label=$('nowPlaying'),button=$('listen');if(!label)return;
 label.textContent=settings.mute?'Muted':!settings.music?'Volume is zero':scoreProblem||(scoreTarget>0?(currentCue==='blue-window'?'Blue Window':'Paper Wings'):'Music ready');
 if(button){button.textContent=previewMusic?'Stop preview':'Test music';button.disabled=!!(settings.mute||!settings.music)}
}
function playScore(cue,level){
 if(!scorePlayer)return;const player=scorePlayer,target=volume()*level,switched=cue!==currentCue;
 if(!target){clearInterval(fadeHandle);scoreTarget=0;player.volume=0;player.pause();musicStatus();return}
 if(switched){currentCue=cue;scoreProblem='';player.src='assets/sound/'+cue+'.mp3'}
 if(switched||player.paused||target!==scoreTarget){clearInterval(fadeHandle);scoreTarget=target;
 if(switched||player.paused){player.volume=target;const pending=player.play();if(pending)pending.catch(e=>{if(e.name==='NotAllowedError'&&scoreTarget>0){scoreProblem='Click Test music';musicStatus()}})}
 else {let t=0,start=player.volume;fadeHandle=setInterval(()=>{player.volume=Math.max(0,Math.min(1,start+(target-start)*++t/12));if(t>=12)clearInterval(fadeHandle)},20)}}musicStatus()
}
function toneRoom(k){
 const quiet=settings.mute||k==='film'||k==='title';if(audio){roomGain.gain.setTargetAtTime(quiet?0:settings.sound*.00095,audio.currentTime,.12);ambient.playbackRate.value=({dorm:.55,shop:.45,library:.8,street:1.5,cafe:1.1,bridge:1.65})[mediaKey]||.9}
 if(previewMusic)return playScore('paper-wings',1);
 if(k==='film')return playScore(slidesCue,slidesCue?1:0);
 if(k==='title'||(k==='message'&&state.flags.pages.at(-1)===1021))return playScore('',0);
 const event=currentJob?.base||currentJob?.id||mediaKey;
 const storyBeat=['scene','choice','photo','hands','motion'].includes(k),endingBeat=k==='ending'||k==='card';
 const soft=storyBeat&&['copy','sick','visit','ward','lamp'].includes(event)||endingBeat&&['burnout','money','grades'].includes(state.end);
 const main=endingBeat||['intro','month','photo'].includes(k)||(storyBeat&&(event in S.photoEvents||['visit','ward'].includes(event)));
 playScore(soft?'blue-window':'paper-wings',main ? 1 : settings.throughout ? .48 : 0)
}
function beep(hz=840,dur=.085){if(!audio||settings.mute||!settings.sound)return;let g=audio.createGain(),o=audio.createOscillator();o.type=hz<200?'triangle':'sine';o.frequency.value=hz;g.gain.value=settings.sound*.0013;g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+dur);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+dur)}
function toast(msg){clearTimeout(timer);$('toast').innerHTML=msg;$('toast').className='show';timer=setTimeout(()=>$('toast').className='',3100)}
const fmt=(k,n)=>`${k==='money'?'₩':k==='heart'?'♥ ':'GPA '}${n>0?'+':n<0?'−':''}${k==='money'?Math.abs(n).toLocaleString('en-US'):k==='heart'?Math.abs(n)/2:Math.abs(n).toFixed(2)}`,visible=d=>Object.keys(S.statLabels).filter(k=>d[k]).map(k=>fmt(k,d[k])).join(' · ');
function feedback(){let arr=state.changes.splice(0);let result=state.pickedResult;delete state.pickedResult;if(!arr.length&&!result)return;let d=plus(...arr.map(x=>x.d)),warn=Object.keys(R.danger).find(k=>d[k]<0&&state[k]<=R.danger[k]),hidden=d.jisim||d.family,txt=visible(d);if(result){txt='<b>'+result+'</b>'+(txt?' · '+txt:'')}else if(arr.length===1&&arr[0].id?.startsWith('living'))txt='Weekly rent · '+txt;if(!result&&txt&&arr.length===1&&(['shelve','mid','final'].includes(arr[0].id)||arr[0].id?.startsWith('visit:')||/^tutor[0-9]$/.test(arr[0].id)))txt=arr[0].label+' · '+txt;if(arr.some(e=>e.label===S.items.photo[0]))txt+='<p>'+S.rescueText+'</p>';if(hidden&&!result)txt+=`<div class="pen">${d.jisim?'Someone knows you a little better.':d.family>0?'Your family feels closer.':'Things are tense at home.'}</div>`;if(warn)txt+='<p>'+S.thresholdNotes[warn]+'</p>';if(txt){beep(warn?380:hidden?660:970);if(hidden)setTimeout(()=>beep(990,.21),150);toast(txt)}}
function mapPreview(s,slot){return '<div class="freePick"><img src="assets/bg/'+s.chapter+'.jpg" alt=""><b>'+Object.keys(S.places).filter(k=>!closed(s,k,slot)).length+' places open</b></div>'}
function showPin(e){const pin=e.target.closest('[data-a^="go:"]');if(!pin||pin.disabled)return;const k=pin.dataset.a.slice(3),tile=V.querySelector('.freePick');if(!tile||tile.dataset.current===k)return;tile.dataset.current=k;const file=S.places[k][6];tile.firstElementChild.className=roomView(file);tile.firstElementChild.src='assets/bg/'+(file==='season'?state.chapter:file)+'.jpg';tile.lastElementChild.textContent=k==='home'?homeName(state):S.places[k][0]}
V.addEventListener('pointerover',showPin);V.addEventListener('focusin',showPin);
const milkArt='<svg viewBox="0 0 80 90"><path d="M21 17H56L68 47L61 79Q41 86 16 79L10 47Z" fill="#f9cf56" stroke="#71502f" stroke-width="2"/><path d="M21 18L13 44L64 44L55 18Z" fill="#ffe485"/><path d="M10 46H68L66 60H12Z" fill="#2b6645"/><path d="M18 11H59V20H18Z" fill="#395339"/><path d="M28 10L27 1L7 4" stroke="#b55539" stroke-width="4" fill="none"/><path d="M23 29L19 40M17 63L19 75" stroke="#fff3ad" stroke-width="5"/></svg>',handArt='<svg viewBox="0 0 80 90"><path d="M24 83L14 62L4 44Q1 35 10 37L22 48L15 16Q15 8 23 12L31 39L30 7Q34 0 39 7L42 37L47 10Q51 4 56 11L53 42L63 23Q70 18 71 27L65 59Q64 73 53 84Z" fill="#e7ac76" stroke="#703e2d" stroke-width="2.6"/><path d="M23 49Q41 48 40 65M34 46L50 44" fill="none" stroke="#965439" stroke-width="2"/></svg>';
const extras=s=>{let full=s.heart>=R.max.heart,milk=s.flags.milk?'Used this week':s.money+A.milk.money<=0?'Too little cash':full?'Hearts full':'₩1,000 · +½ heart',calm=s.flags.monthHand===s.chapter?'Used this month':full?'Hearts full':'Free · +½ heart';return btn('milk',milkArt+'<b>Banana milk</b><span>'+milk+'</span>','tab recovery',full||s.money+A.milk.money<=0||s.flags.milk,'title="Once per week"')+btn('hand',handArt+'<b>Stretch fingers</b><span>'+calm+'</span>','tab recovery',full||s.flags.monthHand===s.chapter,'title="Once per month"')};
function guide(){let s=state;dialog(heading('How to play')+`<div class="guideText"><p>Get Eun-hee through December. Her pager doubles as your game dashboard.</p><p><b>Each week:</b> four turns cover selected days. Grey places are closed.</p><p><b>Money:</b> rent comes out at the start of each playable week. Stay above ₩0.</p><p><b>Work:</b> Under Earn money, tutor on a free afternoon or shelve books once per term on a free night or weekend. Tap the rent forecast for your history.</p><p><b>Grades:</b> Class and library visits help. At 1.20 GPA or below, the game ends. This is a game rule, not SKKU policy.</p><p><b>Hearts:</b> Exams and repeat lessons use half a heart. Timed repeat lessons use a whole heart. Rest at home or see friends. At zero, you burn out. Milk and Young-ji’s finger exercise restore half a heart without using a time slot.</p><p><b>Photos:</b> reaching a story event marks the place as found. Open a print on the Photo board. Flip it to see Lisa at the location, or choose Map &amp; field notes.</p></div>`,'popup playGuide')}
function posterView(){dialog(heading('Sketch club')+`<div class="posterView"><img src="assets/bg/club.jpg" alt="The art room"><p class="pen">Bring a pencil. We’ll save you a seat.</p></div><p>Choose Sketch club on a free afternoon, night or weekend. Join by the end of October. Return twice to get to know the group.</p>`)}
function titleVisits(){
 const saved=read('save',null),visits=saved?.photosFound??[];
 if(!saved||showContinue())return visits;
 if(Array.isArray(meta.finishedVisits))return meta.finishedVisits;
 // Old saves stop at Monday. The bridge is mandatory before both full endings.
 return [...new Set([...visits,S.photoEvents.bridge])];
}
function title(initial=false){stopReader();endMedia();const visits=initial?titleVisits():state.photosFound??[];state=fresh();state.photosFound=[...visits];currentJob=lineReader=null;view('title',openingMenu(),start)}
function start(){state=fresh();frame('intro',bg('SEP')+`<div class="paper intro"><h2>${S.title}</h2><p class="pen green">${S.synopsis}</p><p>${S.intro}</p><div class="flex">${btn('title','Back','tab')}${btn('next','Suneung, the letter ▸')}</div></div>`,()=>film('prologue',()=>{state.queue=[job('dinner','dinner')];nextJob()}))}
function card(line,after,bgfile='dinner',titleText=''){frame('time',bg(bgfile)+`<div class="veil"></div><div class="timebox"><h2>${titleText}</h2><p class="pen">${line}</p>${btn('next','Continue ▸','tab')}</div>`,after)}
function housing(){frame('housing',bg('dinner')+`<div class="paper selection"><h2>Saying goodbye</h2><p class="pen">Off campus in Myeongnyun-dong. Rent comes out each playable week.</p><div class="col">${Object.entries(S.housing).map(([k,[name,ko,cost,rent,desc]],i)=>btn('house:'+k,`<span class="bubble">${i+1}</span><span><strong>${name} · ${ko}</strong><br>${desc}</span><b>${won(cost)} to start<br>${won(rent)} / week</b>`,'answer flex')).join('')}</div></div>`)}
function packing(){let s=state;view('pack',bg('dinner')+`<div class="paper selection"><h2>Saying goodbye</h2><p class="pen">Pick three items to help you this semester. &nbsp; ${s.items.length}/${R.pack}</p><div class="grid2">${Object.entries(S.items).map(([k,[name,desc]],i)=>btn('item:'+k,`<span class="bubble">${s.items.includes(k)?'✓':i+1}</span><img class="keepsake" alt="" src="assets/ui/${k}.svg"><span><strong>${name}</strong><br><small>${desc}</small></span>`,'flex answer '+(s.items.includes(k)?'selected':''),s.items.length>=R.pack&&!s.items.includes(k))).join('')}</div><div class="spread">${btn('housing','← Housing','tab')}${btn('packed','Close the bag ▸','cta',s.items.length!==R.pack)}</div></div>`)}
function saveWeek(){let s=state;delete meta.finishedSemester;delete meta.finishedVisits;s.endingsFound=[...meta.endingsFound];write('save',s);if(weekData(s)[1]===1){let cs=read('chapters',{});cs[s.chapter]=copy(s);write('chapters',cs)}saveMeta()}
function weekStart(i,pre=false){let s=state;beginWeek(s,i,pre);if(s.end)return ending();saveWeek();weekIntro()}
function weekIntro(){$('toast').className='';let s=state,mi=S.months.indexOf(s.chapter),w=weekData(s);if(w[1]===1)frame('month',bg(s.chapter)+`<div class="veil light"></div>${s.chapter==='DEC'?'':leaves()}<div class="monthblock"><h1>${s.chapter}</h1><p>${S.monthNames[mi]} 1999</p><p class="pen">${S.gaps[s.week]}</p>${btn('next','Open the week ▸','tab')}</div>`+pager(s),planner);else card(S.gaps[s.week],planner,s.chapter,w[2])}
const leadPencil=`<svg class="leadPencil" viewBox="0 0 220 51" aria-hidden="true"><g transform="translate(1 5)"><path d="M0 20L48 1H204Q218 2 218 20Q218 39 204 39H48Z" fill="#edc89b" stroke="#483427" stroke-width="2"/><path d="M0 20L17 13L17 27Z" fill="#28322e"/><path d="M48 1H177V39H48Q55 34 47 28Q53 21 48 13Q55 8 48 1" fill="#f3b91a"/><path d="M48 28H177V39H48Z" fill="#b7641e"/><path d="M48 4H177V11H48Z" fill="#ffe284"/><path d="M189 2H207Q218 5 218 20T207 38H189Z" fill="#d68068"/><rect x="173" y="1" width="21" height="38" fill="#a8977c"/><path d="M176 4H192V10H176Z" fill="#fff0d7"/><path d="M178 2V38M189 2V38" stroke="#715c42" stroke-width="2"/></g></svg>`;
function betrayalOf(s){const found=s.log.find(e=>/^copy_[012]$/.test(e.id));return s.flags.betrayal??(found?+found.id.at(-1):undefined)}
function planner(){let s=state,w=weekData(s);if(s.end)return ending();if(s.slot===0&&s.week===2&&!s.flags.loanShown){s.flags.loanShown=true;return lines(job('loan'),planner)}if(s.slot===0&&s.week===4&&!s.flags.fallout&&betrayalOf(s)!=null){s.flags.fallout=true;return lines(job('after'+betrayalOf(s)),planner)}if(s.week===R.anniversary&&s.slot===2&&!s.flags.page){s.flags.page=true;return pageMessage(1021,planner)}let l=w.slice(3);if(s.flags.ward)l[1]='ward';let k=fixed(s),rent=S.housing[s.housing][3],pts=s.flags.stamps%R.stampGoal;
 let slots=l.map((key,i)=>{let done=i<s.slot,now=i===s.slot,ex=i===3&&R.exams.includes(s.week)?S.titles[s.week===R.exams[0]?'mid':'final']+' → ':'';return `<div class="slotrow ${now?'active':done?'done':''}"><span class="grad">${slotLabel(s,i)}</span><span>${ex}${key?labelOf(key):'Free time'}${weekJobHint(s,key,i)}</span><b>${done?'✓':now?'→':'○'}</b></div>`}).join('');
 let place=examDue(s)?'class':k?({first:'class',room:'dorm',tutor:'tutor',harvest:'shop',shop:'shop',copy:'copy',birthday:'karaoke',sick:'class',ward:'ward',visit:'ward',bridge:'bridge'})[k]:s.chapter;
 let character=examDue(s)?'yun':k&&({room:'hyejin',first:'han',tutor:'dong',harvest:'mother',shop:'mother',birthday:'migyeong',sick:'han',visit:'suhee',ward:'suhee',copy:'jiyeong',bridge:'suhee'})[k];
 let action=examDue(s)?(s.week===R.exams[0]?'Take midterms':'Take finals'):k?labelOf(k):'Choose a place';
 view('planner',bg(s.chapter)+`<div class="veil light"></div>${hud()}${forecast(s)}<div class="book guideBook visualBook"><div class="leafpage"><h2>${w[2]}</h2><div class="weekline">${['PROLOGUE',...S.months].map(x=>`<span class="${x===s.chapter?'now':''}">${x}</span>`).join('')}</div>${slots}<div class="spread bookLinks">${btn('history','History','tab')}${btn('board',`Found · ${state.photosFound.length}/5`,'tab')}</div></div><div class="leafpage ruled${k?'':' workPageRight'}">${btn('slot',`<div class="hopCard"><img class="hopBg${roomView(place)}" alt="" src="assets/bg/${place||s.chapter}.jpg">${character?portrait(character,k==='sick'||k==='copy'?'neutral':'smile','peek'):'<img class="hopMap" alt="" src="assets/ui/plan.png">'}<div class="hopDate">${slotLabel(s)}</div></div><span>${action} &nbsp; ▸</span>`,'nextStop')}
 ${k?'':jobPanel(s)}<div class="paidLine"><span class="paperLink">${s.log.some(v=>v.id==='living'+s.week)?'Rent paid ✓':'Weekly rent'} · ${won(rent)}</span><span class="paperLink stamps">Meals ${Array.from({length:5},(_,i)=>`<i class="${i<pts?'got':''}"></i>`).join('')} → ½ ♥</span></div>
 <div class="restRow">${extras(s)}</div></div></div>`,openSlot)}

function openSlot(){if(examDue(state))return runExam();if(fixed(state)){enter(state);return nextJob()}campus()}
function campus(){view('map',mapBody(state,state.slot)+hud()+forecast(state))}
function pageMessage(code,done){state.flags.pages.push(code);beep();frame('message',bg(code===1004?'library':code===1021?'OCT':state.week===S.fixedSchedule.illness?'class':'street')+date(prefix(state)+' · '+(code===1021?'21 October':slotLabel(state)))+`<div class="nightmsg">${pager(state,'large',code)}<div class="pen">${S.messages[code]}</div><p>${S.messagesMore[code]}</p></div><div class="tools">${btn('next','Continue ▸','tab')}</div>`,done)}
function nextJob(){let s=state;if(s.end)return ending();if(!s.queue.length){if(s.week<0){if(s.flags.saidBye)return housing();s.flags.saidBye=true;return card(S.spring,()=>{s.queue=[job('bye')];nextJob()},'toegye')}return advance()}let j=s.queue[0],id=j.id;currentJob=j;let runLine=()=>lines(j,()=>j.choice?ask(j):settle(j));if(id==='memory'&&stills[5])return frame('photo','<div class="lined"></div>'+hud(sceneDate())+'<div class="diptych">'+memory(5)+'<div class="col"><p class="pen">'+S.remembrance+'</p>'+btn('next','Continue ▸')+'</div></div>',runLine);let flow=()=>S.codeEvents[id]?pageMessage(S.codeEvents[id],runLine):runLine();if(j.choice==='girl')return homeward(j,flow,nextJob);if(id in S.photoEvents)photoEvent(S.photoEvents[id],flow);else flow()}
const bgFor=(j,i=0)=>{let key=S.sceneBg[j.id]||S.sceneBg[j.base]||S.scenes[j.id]?.bg||S.places[j.place]?.[6]||'dorm';if(j.id==='first'&&i>1)key='class';if(j.id==='sick'&&i>=3&&i<18)key='street';if(j.id==='sick_1')key=i<5?'class':'street';if(j.id==='sick_0')key=i<3?'class':i===3?'street':'ward';if(j.id==='shop')key='street';if(j.id==='harvest_0')key=i<4?'shop':'dinner';if(j.id==='birthday')key='dorm';if(j.id==='birthday_1'&&i<4)key='dorm';if(j.id==='ward'||j.id==='visit_go'||j.id==='visit_stay')key='ward';if(j.id==='harvest_1'&&i>=5)key='dorm';if(j.id==='shop_1'&&i<2)key='street';if(j.id==='call_0'||j.id==='call_1')key='street';if(j.id==='harvest_1'&&i<5)return 'shop';if(j.id==='festival')return 'karaoke';if(key==='season')return state.chapter;if(j.place==='library'&&i===0&&state.slot===2)return 'library';return key};
let sceneIndex=0;
const sceneDate=(j=currentJob,i=sceneIndex)=>state.week<0?'PROLOGUE · '+(state.flags.saidBye?'August':'February')+' 1999':prefix(state)+' · '+(j?dayOfScene(j,i):slotLabel(state));
function portrait(who,face='neutral',cl=''){return who?`<img alt="${S.cast[who][0]}" class="bust ${cl}" src="assets/characters/${who}_${face}.webp" onerror="this.hidden=true">`:''}
// Rereading never executes a second choice or repeats a stat change.
let lineReader=null,autoRead=false,readTimer=0,readTicket=0;
function stopReader(){clearTimeout(readTimer);readTicket++}
function turnSound(back=false){if(!audio||!settings.sound||settings.mute)return;
 const t=audio.currentTime,g=audio.createGain(),f=audio.createBiquadFilter(),sound=audio.createBufferSource(),len=Math.round(audio.sampleRate*.115),buf=audio.createBuffer(1,len,audio.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<len;i++){let x=i/len;d[i]=(Math.random()*2-1)*(.53+.47*Math.cos(15*x))*(1-x)}
 sound.buffer=buf;f.type='bandpass';f.Q.value=.6;f.frequency.setValueAtTime(back?2600:1100,t);f.frequency.exponentialRampToValueAtTime(back?1000:3450,t+.095);g.gain.value=settings.sound*.0056;g.gain.exponentialRampToValueAtTime(.0001,t+.12);sound.connect(f).connect(g).connect(audio.destination);sound.start();
 const o=audio.createOscillator(),v=audio.createGain();o.type='sine';o.frequency.value=back?408:604;o.frequency.exponentialRampToValueAtTime(back?294:730,t+.033);v.gain.value=settings.sound*.0015;v.gain.exponentialRampToValueAtTime(.0001,t+.067);o.connect(v).connect(audio.destination);o.start();o.stop(t+.07)
}
function startReader(){stopReader();if(!lineReader||screen!=='scene'||overlay||document.hidden)return;let r=lineReader,token=readTicket;
 const later=ms=>{clearTimeout(readTimer);if(autoRead)readTimer=setTimeout(()=>{if(token!==readTicket||screen!=='scene'||document.hidden||overlay)return;turnSound();step?.()},ms)};
 const ms=Math.max(2150,900+r.txt.split(/\s+/).length*365,r.txt.length*settings.speed/2+1050);later(ms);
}
function setRead(){autoRead=!autoRead;syncReader();startReader()}
function syncReader(){const b=V.querySelector('[data-a="auto"]');if(b){b.textContent=autoRead?'Auto on':'Auto off';b.setAttribute('aria-pressed',String(autoRead))}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopReader();else if(screen==='scene')startReader()});
function logPage(){let log=state.transcript||[];const old=state.log.find(e=>/^copy_[012]$/.test(e.id));if(old){const n=+old.id.at(-1),outcome=S.results.copy[n]+' · '+visible(old.d);const saved=log.find(l=>l.name==='You chose'&&(l.text===old.label||l.title==='Jokbo betrayal'));if(saved&&!saved.outcome)saved.outcome=outcome;else if(!saved)log=[{title:'October · English midterm',name:'You chose',text:old.label,outcome},...log]}dialog(heading('Story so far')+`<div class="history">${log.length?log.map((e,i)=>`${e.title!==log[i-1]?.title?`<h3>${e.title}</h3>`:''}<p><b>${e.name}</b> &nbsp; ${e.text}${e.outcome?`<small class="historyResult">${e.outcome}</small>`:''}</p>`).join(''):'<p>'+S.letterStory+'</p>'}</div><div class="spread">${btn('letter','Replay the letter ▸','tab')}</div>`,'popup logPage');let area=M.querySelector('.history');area.scrollTop=area.scrollHeight}
function showLetter(){let n=0;dialog(heading(S.titles.letter||'Suneung, the letter')+'<div class="letterRoll"></div><div class="spread">'+btn('history','← History','tab')+btn('close','Return to game')+'</div>','popup reelPage');const roll=M.querySelector('.letterRoll');function shot(){roll.innerHTML='<button class="shotRoll" aria-label="Next picture"><img alt="'+S.captions.prologue[n+6]+'" src="videos/shots/prologue/'+S.shots.prologue[n+6]+'"></button><div class="rollDots">'+[0,1,2,3].map(i=>'<button aria-label="Shot '+(i+1)+'" class="'+(i===n?'here':'')+'"></button>').join('')+'</div>';
 const go=i=>{clearTimeout(roll.timer);turnSound(i<n);n=i;shot()};roll.firstChild.onclick=()=>go((n+1)%4);roll.querySelectorAll('.rollDots button').forEach((b,i)=>b.onclick=()=>go(i));if(n<3)roll.timer=setTimeout(()=>{if(roll.isConnected&&!document.hidden)go(n+1)},3600)}shot()}
function portraitPair(arr,i,j){let l=arr[i],who=l.who,other='',face='neutral',context=j.base||j.id;
 // Keep both sides of the conversation in view while the speaker changes.
 for(let d=0;d<arr.length&&!other;d++)for(let n of [i-d,i+d]){let a=arr[n];if(!a||!a.who||a.who==='eunhee'||a.thought)continue;if(bgFor(j,n)!==bgFor(j,i))continue;other=a.who;face=a.face;break}
 if(l.memoryLabel)other='';if(context==='room'&&i<2)other='hyejin';
 const hard=['sick','copy','lamp','visit_stay','sick_1','ward'].includes(context)||context==='dinner'&&i>=17;
 if(hard&&face==='neutral'&&other!=='han')face='tense';const me=who==='eunhee'?l.face:hard?'tense':(context==='room'&&i>=4||context==='cakes'?'smile':'neutral');
 const speaker=who&&!l.thought?who:'eunhee',distant=['gate','station'].includes(j.place)||context==='shop'&&['shop','shop_1'].includes(j.id)||context==='sick'&&other==='mother'&&j.id!=='sick_0';
 const actor=(p,expression,left)=>`<div class="actor ${left?'near':'far'} ${speaker===p?'speaking':'listening'} ${!other?'alone':''} ${!left&&distant?'atPhone':''}">${portrait(p,expression)}${!left&&distant?'<span>On the phone</span>':''}</div>`;
 return actor('eunhee',me,true)+(other?actor(other,face,false):'')}
function lines(j,done){const original=S.scenes[j.id]?.lines||[],track=S.edit[j.id],arr=track.filter(t=>typeof t!=='number'||settings.fullText||!S.extraOnly[j.id]?.includes(t)).map(t=>typeof t==='string'?{motion:t}:original[t]),s=state,played=new Set();let i=0,furthest=-1;currentJob=j;sceneIndex=0;
 const displayLine=()=>{if(i>=arr.length){stopReader();return done()}let l=arr[i];if(l.motion){let pos=i++;const go=()=>displayLine(),kind=l.motion;let neighbor=arr.slice(i).find(t=>!t.motion)||arr.slice(0,pos).reverse().find(t=>!t.motion);sceneIndex=kind==='envelope'?1:Math.max(0,original.indexOf(neighbor));const loc=bgFor(j,sceneIndex);if(kind.startsWith('@')){if(played.has(pos))return go();played.add(pos);return handsOn(kind.slice(1),loc,go)}return playMotion(kind,loc,j,go)}let txt=l.text.replace('{tape}',s.flags.metGirl?'Packing tape? It’s by the copier.':'Hi, I’m So-ra. The packing tape is by the copier.').replace('{shopkeeper}',s.flags.metGirl||s.flags.knowsSora?'Maybe So-ra saw who made the copies at Mido.':'I’ll ask at Mido. Half our class makes copies there.').replace('{askShop}',s.flags.metGirl||s.flags.knowsSora?'So-ra, did anyone copy this page here?':'Excuse me. Did anyone copy this page here?').replace('{introShop}',s.flags.metGirl||s.flags.knowsSora?'Yes. I remember the shoes you drew in the corner.':'Yes. I’m So-ra. I was here that day.').replace('{introDraw}',s.flags.knowsSora||betrayalOf(s)!=null?'Yes! That’s the view from my stool.':'Yes! I’m So-ra. I drew the shop from my stool.').replace('{finals}',S.branchNotes.finals[betrayalOf(s)]||'One last exam.').replace('{lodging}',S.lodging[s.housing]).replace('{room}',S.rooms[s.housing]).replace('{lateQuestion}',({dorm:'The landlady heard the gate. She wants to know who came in so late.',hasuk:'The landlady had to unlock the gate after eleven. She’s asking who it was.',goshiwon:'The manager heard the door last night. He wants to know who woke everyone.'})[s.housing]).replace('{lateReply}',s.housing==='goshiwon'?'Please don’t tell him. He’s already warned me about the noise.':'Please don’t tell her. She knows my mum.').replace('{lesson}',s.flags.drill?S.extraText.lesson[0]:[S.extraText.lesson[1],'He used to hide the drawings in the margins. Now he opens there first.','He’s explaining it again, more slowly this time. I’m the one catching up.'][Math.min(2,Math.max(0,mentored(s)-1))]).replace('{copied}',S.extraText.copied[s.flags.helped?0:1]);const prev=meta.read[l.id],who=l.who,place=bgFor(j,original.indexOf(l)),sceneName=nameOf(j,s),where=place==='dorm'?homeName(s)+' · Myeongnyun-dong':S.where[place]||'Myeongnyundang · Under the ginkgos';mediaKey=j.base||j.id;
 sceneIndex=original.indexOf(l);let label=l.memoryLabel||(l.thought?'Eun-hee · Thinking':who?S.cast[who][0]+(who==='mother'||who==='father'?'':' · '+S.roles[who]):'Eun-hee');
 if(i>furthest){(s.transcript??=[]).push({title:sceneName,name:label.split(' · ')[0],text:txt});furthest=i}
 lineReader={txt,who,index:i,back:()=>{autoRead=false;let prev=i-1;while(prev>=0&&arr[prev].motion)prev--;if(prev>=0){i=prev;displayLine()}else logPage()},last:()=>{autoRead=false;i=arr.length-1;while(i>0&&arr[i].motion)i--;displayLine()}};
 let fly=j.id==='room'&&original.indexOf(l)<4?`<span class="moth" aria-hidden="true"><i></i><i></i></span>`:'';
 const buttons=`<div class="lineButtons">${arr.slice(0,i).some(t=>!t.motion)||s.transcript?.length>1?btn('previous','← Back','lineTab'):''}${btn('auto','Auto off','lineTab')}${prev?btn('skipread','Skip read ▸','lineTab'):''}</div>`;
 const side=j.id==='first'&&original.indexOf(l)>=12?btn('poster','See the poster','prop'):'';
 const endLabel=i===arr.length-1?(j.choice?'Choose':'Continue'):'Next';
 view('scene',bg(place)+hud(sceneDate())+`<div class="sceneSign"><h3>${sceneName}</h3><span>${where}</span></div>`+portraitPair(original,original.indexOf(l),j)+fly+side+btn('next',`<span class="speaker">${label}</span><p>${txt}</p><span class="next">${arr.slice(0,i+1).filter(t=>!t.motion).length} / ${arr.filter(t=>!t.motion).length} &nbsp; ${endLabel} ▸</span>`,'talk'+(l.thought?' innerVoice':''))+buttons,()=>{meta.read[l.id]=1;i++;displayLine()},'storyStage');
 syncReader();startReader();readSkip=()=>{autoRead=false;while(i<arr.length&&(meta.read[arr[i].id]||arr[i].motion&&!arr[i].motion.startsWith('@')))i++;displayLine()};if(settings.speed&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let el=V.querySelector('.talk p'),n=1;el.textContent='';typing=setInterval(()=>{el.textContent=txt.slice(0,n+=2);if(n>=txt.length){clearInterval(typing);typing=null}},settings.speed);typingText=txt}};displayLine()}

let typingText='';function ask(j){if(j.choice==='birthday')return chooseNight(j);if(j.choice==='tutor')return handsOn('lesson','tutor',n=>tap('pick:'+n));let q=S.questions[j.choice]||nameOf(j,state);view('choice',bg(bgFor(j,99))+hud(sceneDate())+portrait('eunhee',j.choice==='copy'||j.choice==='sick'?'tense':'neutral','left')+`<div class="answers paper"><h3>${q}</h3>${j.choice==='sick'?'<p class="hospitalNote">Going now takes the afternoon. Staying leaves it free.</p>':''}${options(state,j).map(o=>{return btn('pick:'+o.i,`<span class="bubble">${o.i+1}</span><span>${o.text}${o.disabled?' · Not enough ₩':''}</span>`,'answer flex',o.disabled)}).join('')}<div class="spread choiceFoot">${btn('previous','← Back to dialogue','tab')}</div></div>`)}
function settle(j,choice=0){const before=stats(state);let next=resolve(state,choice);if(j.choice){const actual=visible(Object.fromEntries(Object.keys(before).map(k=>[k,round(state[k]-before[k])])));let note=S.results[j.choice]?.[choice]||'Choice saved';if(j.choice==='girl'&&choice===1)note='So-ra gets ready for class';state.pickedResult=note;const last=state.transcript?.at(-1);if(last?.name==='You chose')last.outcome=note+(actual?' · '+actual:'');if(state.end){state.lastOutcome=note+(actual?' · '+actual:'');delete state.pickedResult}}if(j.choice==='call')next='call_'+choice;if(state.end)return ending();const after=()=>{if(j.choice==='shop'&&choice===0)return lines(job('errand'),nextJob);if(j.choice==='copy')return lines(job('verdict'+choice),nextJob);nextJob()};if(next&&S.scenes[next])lines({...j,id:next,choice:'',base:j.base||j.id},after);else after()}
function advance(){let s=state;if(++s.slot<4)return planner();sunday(s);if(s.end)return ending();diary()}
function diary(){let s=state,w=weekData(s),diff=Object.fromEntries(Object.keys(s.startStats).map(k=>[k,round(s[k]-s.startStats[k])])),entry=s.log.filter(j=>j.week===s.week&&!j.id.startsWith('visit:')&&!j.id.startsWith('living')&&!j.id.startsWith('sun')).slice(-4).map(j=>j.label).join(' · ');frame('diary',bg('dorm')+`<div class="paper ruled journal"><h2>Sunday · ${diaryDate(s)}</h2><p class="pen">${s.week===2?S.branchNotes.shop[s.flags.helped?0:1]:s.week===3&&betrayalOf(s)!=null?S.branchNotes.copy[betrayalOf(s)]:S.diaries[s.week]}</p><p class="pen">${entry}</p><p class="grad">${visible(diff)||'Quiet week'}${s.flags.rest?' · rested':''}</p>${forecast(s)}${btn('next','Turn the page ▸')}</div>`+pager(s),()=>weekStart(s.week+1))}
function runExam(){let s=state,k=s.week===R.exams[0]?'mid':'final';lines(job(k),()=>{exam(s);if(s.end)return ending();beep(115,.22);frame('report',bg('class')+`<div class="paper intro center">${report(k==='mid'?'mid':'')}<div>${btn('next',k==='mid'?'Meet Professor Yun ▸':'Put it away ▸')}</div></div>`+pager(s),k==='mid'?()=>lines(job('accuse'),openSlot):openSlot)})}
// Only this run unlocks places. Previous all-time photo metadata is never used for play.
const patch=()=>`<div class="patch"><span><span class="count">${countPhotos()}</span>/5</span><small>FOUND</small></div>`;
function printContent(i){const p=S.photos[i];return photoSrc(i)?`<img src="${photoSrc(i)}" alt="${p.place}, Seoul, 2026">`:`<div class="locked">${lock}<span>${p.place}</span><b>Not visited</b></div>`}
function polaroid(i,cl='',open=true){let p=S.photos[i];return `<${open?'button data-a="detail:'+i+'"':'div'} class="polaroid ${cl}"><div class="print" data-pic="${i}">${printContent(i)}</div><div class="caption">${p.placeKo} · ${p.roman}</div></${open?'button':'div'}>`}
function visitPrint(i,develop=false){
 const p=S.photos[i];if(!photoSrc(i))return polaroid(i,'',false);
 return `<button type="button" data-a="turnPrint:${i}" class="visitPrint${develop?' freshPrint':''}" aria-pressed="false" aria-label="Flip photo: ${p.place}, show Lisa’s visit"><span class="paperTurn"><span class="paperFace facePlace"><span class="print">${printContent(i)}</span><span class="visitCaption"><span lang="ko">${p.placeKo}</span><span>${p.roman}</span></span></span><span class="paperFace faceVisit" aria-hidden="true"><span class="print"><img src="photos/${p.file}_back.jpg" alt="Lisa at ${p.place}, Seoul, 2026"></span><span class="visitCaption"><span>Lisa in Seoul</span><span>December 2026</span></span></span></span><span class="turnTab"><svg width="29" height="25" viewBox="0 0 29 25" aria-hidden="true"><path d="M4 13C4 4 24 4 24 13s-16 8-18 4m-4-11 2 7 7-2" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"/></svg><span>Flip photo</span></span></button>`;
}
function turnPrint(i,automatic=false){
 const root=overlay?M:V,card=root.querySelector(`.visitPrint[data-a="turnPrint:${i}"]`);if(!card||!photoSrc(i))return;
 card.dataset.touched='yes';const back=card.classList.toggle('turned');card.setAttribute('aria-pressed',String(back));card.setAttribute('aria-label','Flip photo: '+S.photos[i].place+(back?', show the location':', show Lisa’s visit'));card.querySelector('.facePlace').setAttribute('aria-hidden',String(back));card.querySelector('.faceVisit').setAttribute('aria-hidden',String(!back));card.querySelector('.turnTab span').textContent=back?'Show place':'Flip photo';if(!automatic)turnSound(back);
}
function developVisit(i){
 const card=V.querySelector('.freshPrint');if(!card||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const back=card.querySelector('.faceVisit img');back.decode().then(()=>{setTimeout(()=>{if(card.isConnected&&!overlay&&!card.dataset.touched&&!document.hidden&&screen==='photo')turnPrint(i,true)},4000)}).catch(()=>{});
}
const stills={};
function memory(i){if(stills[i])return '<div class="memory"><div class="memoryStill"><img src="'+stills[i]+'" alt="Memory"><i>’94</i></div><p>1994 · A memory from the film</p></div>';return `<div class="memory"><div><img src="assets/ui/${S.memoryObjects[i]}.svg" class="memobj" alt=""><p class="pen">${S.photos[i].memory}</p><i>’94</i></div><p>1994 · A memory from the film</p></div>`}
function photoEvent(i,after){let p=S.photos[i];if(!state.photosFound.includes(i))state.photosFound.push(i);saveMeta();let ready=!!photoSrc(i);beep(554,.16);setTimeout(()=>{if(screen==='photo')beep(831,.24)},125);frame('photo',`<div class="lined"></div>${hud(sceneDate())}<div class="developing">${visitPrint(i,true)}<span class="inkStamp">${state.photosFound.length}/5 found ✓</span></div><div class="photoInfo newPlace"><div class="visitTrail" aria-label="${state.photosFound.length} of 5 places found">${S.photos.map((p,n)=>`<i class="${state.photosFound.includes(n)?'hasPlace':''} ${n===i?'stampNow':''}">${state.photosFound.includes(n)?'✓':n+1}</i>`).join('')}</div><h2>${p.event}</h2><p class="pen">${p.place}</p><p>${S.locationNotes[i]}</p><div class="explainPhoto">Turn the print over to see Lisa here in 2026.</div><div class="flex">${btn('next',ready?'Then and now ▸':'Start the scene ▸')}</div></div>`,()=>{if(!photoSrc(i))return after();frame('photo',`<div class="lined"></div>${hud(sceneDate())}<div class="diptych">${memory(i)}<div>${visitPrint(i)}<p class="center">${p.date} · ${p.place}</p></div></div><div class="tools">${btn('next',p.event+' ▸')}</div>`,after)});developVisit(i)}
const filmstrip=()=>`<div class="strip">${['gate','ginkgo','lawn','reading','cafe','milk'].map(k=>`<img alt="" src="assets/campus/${k}.png">`).join('')}</div>`;
function board(){dialog(`<div class="spread"><h2>Photo board</h2>${patch()}</div><p class="pen green">Open a print and flip it to see Lisa’s visit.</p><div class="prints">${S.photos.map((p,i)=>`<div>${polaroid(i)}<p class="grad">${p.chapter} · ${photoSrc(i)?'Two photos':state.photosFound.includes(i)?'Found ✓':'Not visited'}</p><h3>${p.event}</h3></div>`).join('')}</div>${filmstrip()}<div class="boardNav">${btn('field','Map & field notes','tab')} ${btn('close','Back')}</div>`,'board full')}
// WGS84 points projected onto the bundled Web Mercator map. Offset the numbered tabs, not the dots.
function fieldSites(){return [
 {
  "lat": 37.4977414,
  "lon": 127.0650701,
  "xy": [
   300.99,
   380.34
  ],
  "road": "212 Samseong-ro, Gangnam-gu, Seoul",
  "ko": "서울특별시 강남구 삼성로 212",
  "scope": "Eunma apartment complex · Daechi-dong",
  "offset": [
   -32,
   -40
  ]
 },
 {
  "lat": 37.4909888,
  "lon": 127.1178591,
  "xy": [
   600.39,
   428.61
  ],
  "road": "24 Jungdae-ro, Songpa-gu, Seoul",
  "ko": "서울특별시 송파구 중대로 24",
  "scope": "Olympic Family Town · Arcade A, 133 (filming site)",
  "offset": [
   -33,
   33
  ]
 },
 {
  "lat": 37.4949882,
  "lon": 127.0664274,
  "xy": [
   308.69,
   400.02
  ],
  "road": "150 Samseong-ro, Gangnam-gu, Seoul",
  "ko": "서울특별시 강남구 삼성로 150",
  "scope": "Hanbo Mido Shopping Arcade · Daechi-dong",
  "offset": [
   37,
   32
  ]
 },
 {
  "lat": 37.4963836,
  "lon": 127.1235089,
  "xy": [
   632.44,
   390.05
  ],
  "road": "123 Songi-ro, Songpa-gu, Seoul",
  "ko": "서울특별시 송파구 송이로 123",
  "scope": "National Police Hospital · Garak-dong",
  "offset": [
   32,
   -33
  ]
 },
 {
  "lat": 37.5339185,
  "lon": 127.0327315,
  "xy": [
   117.58,
   121.66
  ],
  "road": "484 Oksu-dong, Seongdong-gu, Seoul",
  "ko": "서울특별시 성동구 옥수동 484",
  "scope": "Bridge address · Pin: Apgujeong, south bank",
  "offset": [
   43,
   -25
  ]
 }
]}
function fieldAddress(i){
 const {road,ko,scope,lat,lon}=fieldSites()[i];
 const href='https://www.google.com/maps/search/?api=1&query='+lat+'%2C'+lon;
 return `<section class="siteAddress" aria-label="Location and address"><div><strong>${road}</strong><span lang="ko">${ko}</span><small>${scope}</small></div><a href="${href}" target="_blank" rel="noopener noreferrer" title="Open the pinned location in Google Maps (internet required)">${i===4?'Viewpoint':'Google Maps'} ↗</a></section>`;
}
function seoul(i){
 const places=fieldSites();const ink='#164839';
 const labels=[[296,48,'Seongsu-dong'],[119,192,'Apgujeong'],[122,303,'GANGNAM-GU'],[184,418,'Daechi-dong'],[454,284,'Jamsil'],[608,318,'SONGPA-GU'],[505,392,'Garak-dong'],[608,536,'Munjeong-dong'],[383,199,'Han River']];
 return `<div class="fieldAtlas"><div class="geoMap" role="group" aria-label="Five locations in Seoul, South Korea"><img alt="Street map of southeast Seoul and the Han River" src="assets/ui/seoul-field.webp"><svg class="geoOverlay" viewBox="0 0 760 614" aria-hidden="true">
 ${labels.map(([x,y,label],n)=>`<text x="${x}" y="${y}" class="${n===8?'river':n===2||n===5?'district':''}">${label}</text>`).join('')}
 <g transform="translate(714,53)"><circle r="33" fill="#fffbef" stroke="#a79e80"/><text y="-5" class="north">N</text><path d="M0 -1L-10 21L0 15L10 21Z" fill="${ink}"/></g>
 <g transform="translate(20,553)"><rect width="154" height="43" rx="3" fill="#fffbee"/><path d="M12 15v13h64V15" fill="none" stroke="${ink}" stroke-width="4"/><text x="114" y="29" class="scale">1 km</text></g>
 ${places.map(({xy:[x,y],offset:[a,b]},n)=>`<path d="M${x+a} ${y+b}L${x} ${y}" stroke="#fffdf3" stroke-width="8"/><path d="M${x+a} ${y+b}L${x} ${y}" stroke="${ink}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="6" fill="${n===i?'#ffc443':ink}" stroke="white" stroke-width="2"/>`).join('')}</svg>
 ${places.map(({xy:[x,y],offset:[a,b]},n)=>btn('field:'+n,String(n+1),'geoPin',false,`aria-pressed="${n===i}" aria-label="${n+1}. ${S.photos[n].place}" title="${S.photos[n].place}" style="left:${(x+a)*100/760}%;top:${(y+b)*100/614}%"`)).join('')}
 </div><div class="geoCaption"><b>Seoul · 2026</b><span>© OpenStreetMap contributors · OpenFreeMap · © OpenMapTiles</span></div></div>`;
}
function field(i=0){const p=S.photos[i];dialog(`<div class="spread"><h2>Field notes</h2><div class="flex">${btn('board','Photo board','tab')}${btn('close','Back')}</div></div><div class="fieldrow">${S.photos.map((v,k)=>btn('field:'+k,`${k+1}. ${v.place}`,i===k?'cta':'tab',false,`aria-pressed="${i===k}"`)).join('')}</div><div class="fieldpaper">${seoul(i)}<div class="fieldEntry"><h3>${p.place}</h3><p class="fieldKo" lang="ko">${p.placeKo} · ${p.roman}</p>${fieldAddress(i)}<div class="pair">${memory(i)}<div>${polaroid(i)}<p class="center small">${p.date} · ${p.event}</p></div></div>${p.notes.map(t=>`<p class="fieldp">${t}</p>`).join('')}</div></div>`,'full field')}
function detail(i){let p=S.photos[i];dialog(`<div class="flex detailpic">${visitPrint(i)}<div class="col"><h2>${p.place}</h2><p class="grad">${p.chapter} · ${p.event}</p>${fieldAddress(i)}<p>${photoSrc(i)?p.date:state.photosFound.includes(i)?'Place found. Your visit is saved.':'Reach this event to mark the place as found.'}</p>${btn('field:'+i,'Map & field notes')}${btn('board','Photo board','tab')}${btn('close','Back','tab')}</div></div>`,'full')}
function endMedia(){slidesCue='';clearTimeout(slideTimer);if(filmNode){filmNode.onerror=null;filmNode.onended=null;filmNode.pause();filmNode=null}filmDone=null;pausedFilm=null}
function film(key,after){endMedia();filmDone=()=>{endMedia();after()};let list=S.shots[key];let controls=`<div class="filmButtons">${btn('pause','Pause','tab')}${btn('skipfilm','Skip ▸','tab')}</div>`;toneRoom('film');let slide=0,play=true;function slides(){clearTimeout(slideTimer);if(slide>=list.length)return filmDone?.();slidesCue=['end_money','end_burnout','end_grades'].includes(key)?'blue-window':'paper-wings';toneRoom('film');const name=list[slide],idx=S.photos.findIndex(p=>name.includes(p.file)),overlayPic=idx>=0&&photoSrc(idx)?`<img class="insert" alt="${S.photos[idx].place}" src="${photoSrc(idx)}" style="object-position:${S.photos[idx].focus}">`:'';view('film',`<div class="filmstill" style="--length:${S.durations[key]/list.length}s"><img class="bg" src="videos/shots/${key}/${name}" alt="${S.captions[key][slide]}">${overlayPic}</div>`+controls,filmDone,'black');if(play)slideTimer=setTimeout(()=>{slide++;slides()},1000*S.durations[key]/list.length);pausedFilm=()=>{play=!play;if(play)slides();else{slidesCue='';toneRoom('film');clearTimeout(slideTimer);V.querySelector('.filmstill').style.animationPlayState='paused';V.querySelector('[data-a=pause]').textContent='Play'}}}
if(settings.slides||matchMedia('(prefers-reduced-motion: reduce)').matches)return slides();view('film',`<video playsinline preload="auto" class="movie" aria-label="${key==='prologue'?'Suneung, the letter':S.endings[key.slice(4)][0]}"></video>${controls}<div id="playprompt"></div>`,filmDone,'black');let v=filmNode=V.querySelector('video');v.volume=volume();v.onended=filmDone;v.onerror=()=>{if(filmNode!==v)return;filmNode=null;slides()};const playMovie=()=>{if(v!==filmNode)return;$('playprompt').innerHTML='';v.play().catch(e=>{if(filmNode!==v)return;if(e.name==='NotAllowedError'&&after===endCard&&['end_passed','end_hummingbird'].includes(key))return v.onerror?.();if(e.name==='NotAllowedError')$('playprompt').innerHTML=btn('pause','▶ Play','cta bigplay');else v.onerror?.()})};pausedFilm=()=>{if(v.paused)playMovie();else v.pause();V.querySelector('[data-a=pause]').textContent=v.paused?'Play':'Pause'};v.src='videos/'+key+'.mp4';syncPrint(v,key,list);playMovie()}
// Match the original encoder's zoom and black fades, even before rebuilding the standalone movie.
function syncPrint(v,key,list){
 const index=list.findIndex(name=>S.photos.some(p=>name.includes(p.file)));if(index<0)return;
 const i=S.photos.findIndex(p=>list[index].includes(p.file)),src=photoSrc(i);if(!src)return;
 const frames=S.durations[key]*30,first=Math.floor(index*frames/list.length),last=Math.floor((index+1)*frames/list.length)-1;
 const im=new Image();im.className='livePrint';im.alt=S.photos[i].place;im.style.objectPosition=S.photos[i].focus;im.hidden=true;im.src=src;v.after(im);
 const ease=x=>x*x*(3-2*x);
 function sync(t){if(v!==filmNode)return;const f=Math.round(t*30);im.hidden=f<first||f>last;
 if(!im.hidden){const z=ease((f-first)/(last-first)),a=ease(Math.min(1,(f-first)/14,(last-f)/14));
 im.style.transform='scale('+(1+.022*(index%2?1-z:z))+')';im.style.filter='brightness('+a+')'}}
 function tick(_,data){if(v!==filmNode)return;sync(data?.mediaTime??v.currentTime);if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(tick);else requestAnimationFrame(tick)}
 v.addEventListener('seeked',()=>sync(v.currentTime));tick();
}
function report(mode=''){let s=state;return `<div class="report"><h3>${mode==='mid'?'中間考査 · Midterms':'成績表 · Course grades'}</h3><p class="small">Eun-hee &nbsp; / &nbsp; Confucian and Oriental Studies</p>${mode==='mid'?'':S.courses.map(([name,offset,item])=>`<div class="spread"><span>${name}</span><b>${S.grades.find(([v])=>v<=round(s.gpa+offset+(s.items.includes(item)?R.courseBonus:0)))?.[1]||'F'}</b></div>`).join('')}<div class="spread"><b>Game GPA</b><strong>${s.gpa.toFixed(2)} / ${R.max.gpa}</strong></div>${['passed','grades'].includes(mode)?`<div class="seal">${mode==='passed'?'合格<small>Passed</small>':'警告<small>Warning</small>'}</div>`:''}</div>`}
function goals(){let a=checks(state);return `<div class="goals">${S.conditions.map((str,i)=>`<p>${a[i]?'✓':'✗'} &nbsp;${str}</p>`).join('')}</div>`}
// Timers belong to the exact screen, never a later run or a film replay.
function finalePause(ms,next){
 const panel=V.firstElementChild;let left=ms,last=performance.now(),closed=false;
 function advanceFinale(){if(closed||overlay||V.firstElementChild!==panel)return;closed=true;next()}
 function tick(t){if(closed||V.firstElementChild!==panel)return;
   if(!overlay&&!document.hidden)left-=Math.max(0,Math.min(120,t-last));last=t;
   if(left<=0)return advanceFinale();requestAnimationFrame(tick)
 }
 step=advanceFinale;requestAnimationFrame(tick)
}
function ending(){let s=state,k=s.end,[name,code]=S.endings[k];
 const complete=k==='passed'||k==='hummingbird';
 if(complete&&s.flags.crossed&&s.history.at(-1)?.week===S.weeks.length-1&&read('save',null)?.week===s.week){meta.finishedSemester=true;meta.finishedVisits=[...s.photosFound]}
 if(!meta.endingsFound.includes(k))meta.endingsFound.push(k);s.endingsFound=[...meta.endingsFound];saveMeta();s.changes=[];let trueEnd=k==='hummingbird',win=k==='passed';beep(win||trueEnd?130:310,.32);let content=trueEnd?`${leaves()}<div class="win"><h1>${name}</h1>${goals()}</div>`:win?`${bg('DEC')}<div class="intro paper"><h2>${name}</h2>${report('passed')}</div>`:`${bg(s.week>=0?s.chapter:'dinner')}<div class="veil"></div><div class="failure"><div class="grad">Game over</div><div class="pager large"><div class="lcd"><strong>${code}</strong><p>${name}</p></div></div></div>`;frame('ending',content+(s.lastOutcome?'<div class="lastOutcome">'+s.lastOutcome+'</div>':'')+(complete?'':`<div class="tools">${btn('next','Your ending ▸','tab')}</div>`),()=>film('end_'+k,endCard));if(trueEnd)V.firstElementChild.classList.add('gold');if(complete)finalePause(3800,()=>film('end_'+k,endCard))}
function epilogue(s){let a=s.jisim>=R.seen,top=s.gpa>=R.top&&s.jisim<=1;return S.epilogue[top?0:s.gpa<R.low&&a?1:a?2:3]+(top?' '+S.proverb:'')}
function endCard(){let s=state,k=s.end,[name,,line,bad]=S.endings[k],list=bad?s.log.slice().reverse().filter(e=>e.d[bad]<0).sort((a,b)=>a.d[bad]-b.d[bad]).slice(0,3):[],parent=S.epilogue[s.family>=R.proud?4:s.family<=R.quiet?6:5];view('card',`<div class="results"><div class="spread"><h2>${name}</h2><span class="grad">Endings found ${meta.endingsFound.length}/5</span></div><div class="grid2"><div>${report(k==='hummingbird'?'passed':k)}<div class="spread grad"><span>${won(Math.max(0,s.money))}</span>${heart(s.heart)} ${s.heart/2}/5</div>${bad?'':goals()}</div><div class="resultText"><p class="pen">${line}</p>${bad==='money'?moneyRecap(s):bad?`<h3>What led here</h3>${list.map(e=>`<div class="spread cost"><span>${e.label}</span><b>${fmt(bad,e.d[bad])}</b></div>`).join('')}`:`<p class="pen">${epilogue(s)}</p><p class="note">“${s.note}”</p>`}<p class="pen">${parent}</p>${k==='hummingbird'?drawing():''}</div></div></div>`+(bad?`<div class="endNav">${hasSave()?btn('continue','Retry · '+prefix(read('save',null))):''}${btn('title','Title','tab')}${btn('board','Photo board · '+state.photosFound.length+'/5','tab')}</div>`:''),null);if(!bad)finalePause(12000,()=>title())}
function drawing(){return `<svg width="445" height="179" viewBox="0 0 445 179" class="drawing" role="img" aria-label="Dong-hyeon’s drawing of two gears turning together"><g transform="translate(52 -36) scale(.257)"><g transform="translate(490 386) rotate(0)" stroke="#314959" fill="none" stroke-linejoin="round" stroke-width="4"><path d="M163 -29 165 -17 193 -13 193 13 165 17 163 29 161 40 185 54 177 78 149 73 144 83 138 93 156 114 139 134 115 119 107 127 98 134 107 160 85 173 68 152 57 156 46 160 46 187 21 192 12 166 0 166 -12 166 -21 192 -46 187 -46 160 -57 156 -68 152 -85 173 -107 160 -98 134 -107 127 -115 119 -139 134 -156 114 -138 93 -144 83 -149 73 -177 78 -185 54 -161 40 -163 29 -165 17 -193 13 -193 -13 -165 -17 -163 -29 -161 -40 -185 -54 -177 -78 -149 -73 -144 -83 -138 -93 -156 -114 -139 -134 -115 -119 -107 -127 -98 -134 -107 -160 -85 -173 -68 -152 -57 -156 -46 -160 -46 -187 -21 -192 -12 -166 0 -166 12 -166 21 -192 46 -187 46 -160 57 -156 68 -152 85 -173 107 -160 98 -134 107 -127 115 -119 139 -134 156 -114 138 -93 144 -83 149 -73 177 -78 185 -54 161 -40 Z"/><path d="M163 -29 165 -17 193 -13 193 13 165 17 163 29 161 40 185 54 177 78 149 73 144 83 138 93 156 114 139 134 115 119 107 127 98 134 107 160 85 173 68 152 57 156 46 160 46 187 21 192 12 166 0 166 -12 166 -21 192 -46 187 -46 160 -57 156 -68 152 -85 173 -107 160 -98 134 -107 127 -115 119 -139 134 -156 114 -138 93 -144 83 -149 73 -177 78 -185 54 -161 40 -163 29 -165 17 -193 13 -193 -13 -165 -17 -163 -29 -161 -40 -185 -54 -177 -78 -149 -73 -144 -83 -138 -93 -156 -114 -139 -134 -115 -119 -107 -127 -98 -134 -107 -160 -85 -173 -68 -152 -57 -156 -46 -160 -46 -187 -21 -192 -12 -166 0 -166 12 -166 21 -192 46 -187 46 -160 57 -156 68 -152 85 -173 107 -160 98 -134 107 -127 115 -119 139 -134 156 -114 138 -93 144 -83 149 -73 177 -78 185 -54 161 -40 Z" transform="translate(3 -2)" opacity=".38" stroke-width="2"/><circle r="151"/><circle r="26"/><path d="M-9 -26L-10 -150 M8 -26L10 -150" transform="rotate(0)"/><path d="M-9 -26L-10 -150 M8 -26L10 -150" transform="rotate(60)"/><path d="M-9 -26L-10 -150 M8 -26L10 -150" transform="rotate(120)"/><path d="M-9 -26L-10 -150 M8 -26L10 -150" transform="rotate(180)"/><path d="M-9 -26L-10 -150 M8 -26L10 -150" transform="rotate(240)"/><path d="M-9 -26L-10 -150 M8 -26L10 -150" transform="rotate(300)"/></g><g transform="translate(803 463) rotate(6.55)" stroke="#314959" fill="none" stroke-linejoin="round" stroke-width="4"><path d="M123 -28 125 -17 152 -13 152 13 125 17 123 28 120 39 143 54 132 78 105 69 99 79 91 87 105 111 85 127 65 108 55 114 44 118 47 146 21 152 11 125 0 126 -11 125 -21 152 -47 146 -44 118 -55 114 -65 108 -85 127 -105 111 -91 87 -99 79 -105 69 -132 78 -143 54 -120 39 -123 28 -125 17 -152 13 -152 -13 -125 -17 -123 -28 -120 -39 -143 -54 -132 -78 -105 -69 -99 -79 -91 -87 -105 -111 -85 -127 -65 -108 -55 -114 -44 -118 -47 -146 -21 -152 -11 -125 0 -126 11 -125 21 -152 47 -146 44 -118 55 -114 65 -108 85 -127 105 -111 91 -87 99 -79 105 -69 132 -78 143 -54 120 -39 Z"/><path d="M123 -28 125 -17 152 -13 152 13 125 17 123 28 120 39 143 54 132 78 105 69 99 79 91 87 105 111 85 127 65 108 55 114 44 118 47 146 21 152 11 125 0 126 -11 125 -21 152 -47 146 -44 118 -55 114 -65 108 -85 127 -105 111 -91 87 -99 79 -105 69 -132 78 -143 54 -120 39 -123 28 -125 17 -152 13 -152 -13 -125 -17 -123 -28 -120 -39 -143 -54 -132 -78 -105 -69 -99 -79 -91 -87 -105 -111 -85 -127 -65 -108 -55 -114 -44 -118 -47 -146 -21 -152 -11 -125 0 -126 11 -125 21 -152 47 -146 44 -118 55 -114 65 -108 85 -127 105 -111 91 -87 99 -79 105 -69 132 -78 143 -54 120 -39 Z" transform="translate(3 -2)" opacity=".38" stroke-width="2"/><circle r="111"/><circle r="26"/><path d="M-9 -26L-10 -110 M8 -26L10 -110" transform="rotate(0)"/><path d="M-9 -26L-10 -110 M8 -26L10 -110" transform="rotate(60)"/><path d="M-9 -26L-10 -110 M8 -26L10 -110" transform="rotate(120)"/><path d="M-9 -26L-10 -110 M8 -26L10 -110" transform="rotate(180)"/><path d="M-9 -26L-10 -110 M8 -26L10 -110" transform="rotate(240)"/><path d="M-9 -26L-10 -110 M8 -26L10 -110" transform="rotate(300)"/></g><path d="M303 254Q405 109 575 177l-31 -41m31 41l-53 8 M965 540Q903 675 756 636l37 -21m-37 21l30 40" stroke="#954335" stroke-width="6" stroke-linejoin="round" fill="none"/></g><text x="222" y="168" text-anchor="middle" font-size="28" font-family="Pen">${S.trueDrawing}</text></svg>`}
// Menus sit on top of the exact current line.
function dialog(html,cls='popup'){stopReader();syncReader();if(screen==='film'&&!overlay&&filmNode&&!filmNode.paused){filmNode.pause();filmNode.dataset.resume='yes'}overlay=cls;V.inert=true;M.innerHTML=`<div class="scrim"><section role="dialog" aria-modal="true" class="${cls}">${html}</section></div>`;M.querySelector('button:enabled')?.focus({preventScroll:true})}
function closeMenu(){if(previewMusic){previewMusic=false;if(scorePlayer){scorePlayer.pause();scorePlayer.currentTime=0}toneRoom(screen)}overlay=null;V.inert=false;M.innerHTML='';if(screen==='scene'){syncReader();startReader()}if(filmNode?.dataset.resume){delete filmNode.dataset.resume;filmNode.play().catch(()=>{})}}
const back=()=>btn('close','Back','tab'),heading=t=>`<div class="spread"><h2>${t}</h2>${back()}</div>`;
function menu(){dialog(`${heading('Notebook')}<p class="pen">${screen==='title'?S.title:prefix(state)}</p><div class="grid2">${[['guide','How to play'],['history','History'],['board','Photo board'],['glossary','Glossary'],['settings','Settings'],['title','Title']].map(([k,t])=>btn(k,t,'tab')).join('')}</div><p class="small">${disk?'Saved at the start of each week.':'Saves last until this window closes.'} &nbsp; Enter / Space · Continue &nbsp; 1–4 · Choose &nbsp; ← Back &nbsp; Esc · Menu</p>`)}
function notebook(){let s=state;dialog(`${heading('Pager')}<div class="lcd">${won(s.money)} &nbsp; GPA ${s.gpa.toFixed(2)} &nbsp; ${heart(s.heart)} ${s.heart/2}/5</div><div class="pen">${s.flags.pages.slice(-3).map(c=>`${c} · ${S.messages[c]}`).join('<br>')||S.messagesMore[1004]}</div><p>${s.items.map(i=>S.items[i]?.[0]||'Club jacket').join(' · ')}</p><div class="flex">${s.week>=0&&!s.end?extras(s):''}${s.week>=0?btn('rent','Money history','tab'):''}</div>`)}
function gallery(){dialog(`${heading('Endings')}<div class="gallery">${Object.entries(S.endings).map(([k,[t,code]],i)=>{let found=meta.endingsFound.includes(k);return btn('watch:'+k,`<span class="grad">0${i+1}</span><div>${found?leaf:lock}</div><h3>${found?t:'Locked'}</h3><p>${found?'Play film ▸':''}</p>`,'endtile '+(found?'found':''),!found)}).join('')}</div><p class="pen">Endings found ${meta.endingsFound.length}/5</p>`,'full galleryPage')}
function savedMonths(){const ch=read('chapters',{});return S.months.map((m,i)=>[m,i,ch[m]]).filter(([m,i,p])=>p&&p.chapter===m&&p.week===R.firstMonth[i]&&!p.end&&p.log?.some(e=>e.id==='living'+p.week))}
function chapters(){const saves=savedMonths();dialog(heading('Saved months')+'<p>Replay from the first week, after rent. Your weekly checkpoint changes at the next autosave.</p><div class="col">'+saves.map(([m,i,p])=>btn('chapter:'+i,'<span class="grad">'+m+'</span><span>'+homeName(p)+' · '+won(p.money)+' · GPA '+p.gpa.toFixed(2)+' · '+p.heart/2+'/5 hearts</span>','tab savedMonth')).join('')+'</div>')}
function prefs(){dialog(`${heading('Settings')}<div class="tape"><div class="spread grad"><span>A &nbsp; C–60</span>WINTER 1999</div><div class="spools"><i></i><span id="nowPlaying" aria-live="polite">Music ready</span><i></i></div><div class="soundcheck"><button class="tab" id="listen" data-a="listen">Test music</button></div></div><div class="grid2">${['music','sound'].map((k,i)=>`<label>${i?'Sound':'Music & films'}<input type="range" min="0" max="100" value="${settings[k]}" data-pref="${k}"></label>`).join('')}<label>Text speed <select data-pref="speed">${[[0,'Instant'],[26,'Quick'],[58,'Slow']].map(([v,t])=>`<option value="${v}" ${v===settings.speed?'selected':''}>${t}</option>`).join('')}</select></label>${[['big','Larger text · 125%'],['mute','Mute all sound'],['slides','Use captioned slides'],['throughout','Music between events'],['fullText','Extra dialogue']].map(([k,t])=>`<label><input type="checkbox" data-pref="${k}" ${settings[k]?'checked':''}> ${t}</label>`).join('')}</div>`,'popup mixer');musicStatus()}
function applySettings(){document.documentElement.style.setProperty('--size',settings.big?1.25:1);if(filmNode)filmNode.volume=volume();toneRoom(screen)}
M.addEventListener('input',e=>{let a=e.target,k=a.dataset.pref;if(!k)return;initAudio();settings[k]=a.type==='checkbox'?a.checked:+a.value;if(settings.mute||!settings.music)previewMusic=false;write('settings',settings);applySettings();if(k==='sound')beep()});
function glossary(){dialog(heading('Glossary')+`<div class="words">${S.glossary.map(([term,def])=>`<p><b>${term}</b><br>${def}</p>`).join('')}</div>`,'full glossary')}
function storyContext(){dialog(heading('Story &amp; history')+`<div class="guideText">
<p><b>Seoul, 1994.</b> In Kim Bora’s <i>House of Hummingbird</i>, fourteen-year-old Eun-hee draws comics, helps at the family rice cake shop and finds a listener in her Hanmun teacher, Young-ji.</p>
<p><b>Five years later.</b> What if Eun-hee got into Sungkyunkwan University? The entrance exam was on 18 November 1998. Her admission and the events at SKKU and at home in 1999 are imagined.</p>
<p><b>“Winter semester 1999”</b> is the project’s title for the autumn term (2학기), September to December. Seven selected weeks stand in for the semester. The rooms are private lodgings near campus.</p>
<p><b>Playing the story.</b> Class dates, marks, costs and stamps serve the game. The GPA limit is a game rule, not SKKU policy. Dialogue and memories are written for the game, not quoted subtitles.</p>
<p><b>Field notes.</b> Today’s maps help you find the locations. The campus drawing compresses distances. The numbered pins are not exact camera positions.</p>
</div><div class="flex">${btn('credits','Credits','tab')}${btn('field','Field notes','tab')}</div>`,'popup playGuide')}
function credits(){dialog(`${heading('Credits')}<p class="pen">${S.credit}</p><p>Concept, ten field photographs and design system · Elisabeth Oelschlägel<br>K-Culture through Films · SKKU · IKS2053</p><p class="small">Original continuation, illustrations, portraits and sound made with AI and code. No film footage or film soundtrack. Campus photographs: Korea Cultural Heritage Administration, Junganghansik, Christian140, Ho Nguyen Han and KOREA.NET. Seoul plan: SKKU.</p><p class="small">Nanum by NAVER · Graduate by Eduardo Tunni · VT323 by Peter Hull. Full sources and licenses in CREDITS.md.</p><div class="flex">${btn('cast','Character sheet')}${btn('glossary','Glossary','tab')}${btn('context','Story &amp; history','tab')}</div>`)}
function cast(i=0){let ids=Object.keys(S.cast),k=ids[i],[n,kr,role]=S.cast[k];dialog(`${heading('Character sheet')}<div class="castrow"><div class="names">${ids.map((id,index)=>btn('cast:'+index,S.cast[id][0],i===index?'cta':'tab')).join('')}</div><div><h2>${n} · ${kr}</h2><p class="pen">${role}</p><div class="faces">${['neutral','tense','smile'].map(f=>portrait(k,f)).join('')}</div></div></div>`,'full')}
function checkpointLabel(){const p=read('save',null);if(!p||!S.weeks[p.week])return 'Continue';return 'Continue · '+p.chapter+' '+weekData(p)[1]}
function cashSummary(s){const rows=s.log.filter(e=>e.d.money),net=rows.reduce((v,x)=>v+x.d.money,0),start=s.money-net,earned=rows.filter(x=>x.d.money>0).reduce((v,x)=>v+x.d.money,0),rent=rows.filter(x=>/^living/.test(x.id)).reduce((v,x)=>v-x.d.money,0);return {rows,start,earned,rent,other:earned-net-rent}}
function costName(e){const k=e.id.replace(/^visit:/,'');if(/^living/.test(k))return 'Rent · '+e.label.split(' · ')[0];if(/^tutor/.test(k))return e.d.money===5000?'Lesson bonus':'Tutoring';if(/^karaoke|^festival|^birthday_0/.test(k))return 'Karaoke';if(/^cafe|^phone$/.test(k))return 'Coffee shop';if(/^pc\d/.test(k))return 'PC bang';if(/^gate|^station|^call/.test(k))return 'Payphone';return ({harvest_0:'Chuseok shift',shop_0:'Saturday shift',shelve:'Library shift',jacket_0:'Club jacket',milk:'Banana milk'})[k]||e.label}
function signedCash(v){return (v<0?'−':'')+won(Math.abs(v))}
function forecast(s){if(s.week<0||s.end)return '';if(s.week===S.weeks.length-1)return btn('rent','Money history · No more rent','rentForecast');const due=S.housing[s.housing][3],left=s.money-due;return btn('rent',`Next rent ${won(due)} · ${left<0?won(-left)+' short':left===0?'₩0 left · Game over':won(left)+' left'}`,'rentForecast '+(left<=0?'rentLow':''))}
function rentLog(){const s=state,{rows,start,earned,rent,other}=cashSummary(s);let total=start;
 dialog(heading('Money history')+`<div class="accountFacts"><span>Start <b>${won(start)}</b></span><span>Earned <b>+${won(earned)}</b></span><span>Rent <b>−${won(rent)}</b></span><span>Other costs <b>−${won(other)}</b></span></div><div class="accountRows"><div class="accountRow"><b>Week</b><b>Activity</b><b>Change</b><b>Balance</b></div>${rows.map(e=>{total+=e.d.money;let w=S.weeks[e.week];return `<div class="accountRow"><span>${w?w[0]+' '+w[1]:'Start'}</span><span>${costName(e)}</span><strong class="${e.d.money<0?'outflow':''}">${e.d.money>0?'+':''}${signedCash(e.d.money)}</strong><span>${signedCash(total)}</span></div>`}).join('')}</div><div class="spread"><b>${total<0?'Short by '+won(-total):'Balance '+won(total)}</b><small>Rent is charged once per playable week.</small></div>`,'popup accountBook');const box=M.querySelector('.accountRows');box.scrollTop=box.scrollHeight}
function moneyRecap(s){const a=cashSummary(s);return `<div class="lossMath"><h3>${s.money<0?won(-s.money)+' short for rent':'Rent left you with ₩0'}</h3>${[['Starting cash',a.start],['Work',a.earned],['Rent · '+a.rows.filter(e=>/^living/.test(e.id)).length+' weeks',-a.rent],['Other spending',-a.other]].map(([k,n])=>`<div class="spread cost"><span>${k}</span><b>${signedCash(n)}</b></div>`).join('')}${btn('rent','All earnings and expenses ▸','tab')}</div>`}
function nightJob(){const s=state;if(!['map','planner'].includes(screen)||!canShelve(s))return;handsOn('shelve','library',()=>{s.flags.nightJob=true;change(s,'shelve','Library shift',A.shelve);(s.transcript??=[]).push({title:'Library shift',name:'You chose',text:'Shelve library returns.',outcome:visible(s.log.at(-1).d)});if(s.end)return ending();advance()})}
function tap(a){let [k,arg]=a.split(':'),n=Number(arg);initAudio();if(k==='turnPrint')return turnPrint(n);
if(k==='returnLine')return actExit?.();if(k==='rent')return rentLog();if(k==='shelve')return nightJob();if(['next','slot','go','item','house','packed','pick','previous','continue','new','skipfilm','hand','milk','close','planner'].includes(k))turnSound(k==='previous'||k==='close');
if(k==='previous'&&lineReader){if(screen==='choice')return lineReader.last();if(screen==='scene')return lineReader.back()}
if(k==='auto')return setRead();
if(k==='pick'&&currentJob){const op=options(state,currentJob)[n];if(op)(state.transcript??=[]).push({title:nameOf(currentJob,state),name:'You chose',text:op.text})}
if(k==='next'&&typing){clearInterval(typing);typing=null;V.querySelector('.talk p').textContent=typingText;return}if(k==='listen'){previewMusic=!previewMusic;if(scorePlayer){scorePlayer.pause();scorePlayer.currentTime=0}toneRoom(screen);return}let menus={guide,context:storyContext,poster:posterView,letter:showLetter,history:logPage,close:closeMenu,menu,pager:notebook,board,detail:()=>detail(n),field:()=>field(n||0),glossary,settings:prefs,endings:gallery,chapters,credits,cast:()=>cast(n||0)};if(menus[k])return menus[k]();
if(['milk','hand'].includes(k)){use(state,k);if(overlay){feedback();return notebook()}screen==='map'?campus():planner();recoverPulse(k);return}
if(overlay)closeMenu();if(['new','continue','chapter'].includes(k)){currentJob=null;lineReader=null;autoRead=false;endMedia()}switch(k){case 'walk':if(screen==='walk')return step?.(n);break;case 'next':return step?.();case 'new':return start();case 'title':return title();case 'continue':state=read('save',fresh());state.flags.mentorLessons=mentored(state);state.photosFound??=[];state.changes=[];toast('Checkpoint · '+prefix(state)+' · Start of week');return planner();case 'skipread':return readSkip?.();case 'pick':return settle(currentJob,n);case 'house':state.housing=arg;state.money=S.housing[arg][2];return packing();case 'housing':return housing();case 'item':state.items=state.items.includes(arg)?state.items.filter(i=>i!==arg):[...state.items,arg];return packing();case 'packed':if(state.items.length===R.pack){write('chapters',{});return weekStart(0)}break;case 'slot':return openSlot();case 'go':if(['planner','map'].includes(screen)&&!fixed(state)&&!closed(state,arg,state.slot)){enter(state,arg);return nextJob()}break;case 'planner':return planner();case 'skipfilm':return filmDone?.();case 'pause':return pausedFilm?.();case 'chapter':{const p=savedMonths().find(v=>v[1]===n)?.[2];if(!p)return;endMedia();autoRead=false;currentJob=lineReader=null;state=copy(p);state.flags.mentorLessons=mentored(state);state.photosFound??=[];state.changes=[];return weekIntro()}case 'watch':{const oldScreen=screen,oldStep=step,oldRead=readSkip,oldView=document.createDocumentFragment();while(V.firstChild)oldView.appendChild(V.firstChild);return film('end_'+arg,()=>{V.replaceChildren(oldView);screen=oldScreen;step=oldStep;readSkip=oldRead;toneRoom(screen);gallery()})};}}
document.addEventListener('click',e=>{let b=e.target.closest('[data-a]');if(b&&!b.disabled)tap(b.dataset.a)});
document.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;let key=e.key;if(key==='Escape'){e.preventDefault();if(screen==='film'&&!overlay)return pausedFilm?.();return overlay?closeMenu():menu()}if(/INPUT|SELECT/.test(e.target.tagName))return;if(overlay)return;if(screen==='hands'&&/^[0-9]$/.test(key)&&V.querySelector('.telephoneKeys')){e.preventDefault();V.querySelector('[data-digit=\"'+key+'\"]')?.click();return}if(screen==='hands'&&actChoice&&['1','2'].includes(key)){e.preventDefault();return actChoice(+key-1)}if(screen==='hands'&&key==='ArrowLeft'&&actChoice)return actExit?.();if(key==='ArrowLeft'&&['scene','choice'].includes(screen)){e.preventDefault();return tap('previous')}if(/^[1-6]$/.test(key)){let btns=V.querySelectorAll('.answer');if(btns.length)btns[+key-1]?.click()}else if(key==='Enter'||key===' '){if(e.target.closest('button')&&e.target.matches(':focus-visible'))return;e.preventDefault();tap('next')}else if(key==='ArrowRight'&&screen==='scene')tap('next')});
applySettings();title(true);
