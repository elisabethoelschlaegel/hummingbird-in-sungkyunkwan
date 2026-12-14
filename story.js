window.STORY={
start:{money:100000,gpa:3,heart:6,jisim:0,family:0},
places:{
class:['Toegye Hall','퇴계인문관',367,197,'GPA +0.05','m','class'],library:['Central library','중앙도서관',856,209,'GPA +0.10  ♥ −½','manw','reading'],cafeteria:['Cafeteria','학생식당',564,429,'Meal stamp +1','maw','dining'],hall:['Myeongnyundang','明倫堂 · Lecture hall',1175,446,'♥ +½','maw','season'],shrine:['Daeseongjeon','大成殿 · Shrine',1285,802,'♥ +½','maw','shrine'],club:['Sketch club','미술 동아리',736,610,'♥ +½','anw','club'],home:['Lodgings','숙소',790,829,'♥ +½','anw','dorm'],gate:['Main gate','정문',1370,591,'Call home','anw','street'],karaoke:['Back-gate noraebang','노래방',176,470,'₩ −10,000  ♥ +1','nw','karaoke'],cafe:['Coffee shop','다방',435,716,'₩ −2,000  ♥ +½','anw','cafe'],pc:['PC bang','피시방',185,840,'₩ −3,000  ♥ +½','anw','pc'],station:['Hyehwa station','혜화역',1042,978,'Call home','anw','street'],tutor:['Daechi-dong','대치동',0,0,'₩ +20,000','a','tutor']},
credit:'Based on <i>House of Hummingbird</i> (벌새, Beolsae), written and directed by Kim Bora, 2018. A non-commercial class project by Elisabeth Oelschlägel.',title:'Hummingbird in Sungkyunkwan',
menu:[['new','New game'],['continue','Continue'],['chapters','Start from a chapter'],['endings','Endings'],['field','Field notes'],['board','Photo board'],['settings','Settings'],['credits','Credits']],
months:['SEP','OCT','NOV','DEC'],short:['morning','afternoon','night','weekend'],
};
Object.assign(window.STORY,{
weeks:[['SEP',1,'1–4 September','first',null,'room',null],['SEP',2,'20–25 September',null,'tutor',null,'harvest'],['OCT',1,'4–9 October',null,null,null,'shop'],['OCT',2,'18–23 October',null,null,null,'copy'],['NOV',1,'1–6 November',null,null,'birthday',null],['NOV',2,'15–20 November','sick',null,null,'visit'],['DEC',1,'13–18 December',null,null,null,'bridge']],
gaps:['','Two weeks pass. The glue on the poster dries.','The shop shutters come down before midnight again.','A week passes. The library runs out of chairs.','A week passes. Someone turns on the heating.','The last leaves stick to our shoes.','Three weeks pass. The first snow melts on the steps.'],
monthNames:['September','October','November','December'],
housing:{dorm:['Shared room','자취방',100000,25000,'One roommate. Cook your own meals.'],hasuk:['Hasuk','하숙집',80000,20000,'A boarding house with meals. The gate shuts at eleven.'],goshiwon:['Goshiwon','고시원',120000,25000,'A tiny study room. Lose half a heart every other week.']},
items:{sketchbook:['Young-ji’s sketchbook','An unfinished page at the club.'],ricecakes:['Rice cakes from the shop','Enough for three.'],dictionary:['Hanja dictionary','A little help in Hanmun reading.'],english:['English vocabulary book','A little help in College English.'],card:['A phone card','One more chance to call home.'],photo:['A family photo','Once, when I am down to one heart.']},
cast:{eunhee:['Eun-hee','은희','First year · Confucian and Oriental Studies'],suhee:['Su-hee','수희','Her older sister'],daehoon:['Dae-hoon','대훈','Her older brother'],mother:['Mother','어머니 · Eomeoni','Runs the rice cake shop'],father:['Father','아버지 · Abeoji','Runs the mill'],hyejin:['Hye-jin','혜진','Keeps a PCS phone close'],migyeong:['Mi-gyeong','미경','Came to Seoul with one brown coat'],jiyeong:['Ji-yeong','지영','Shares her English class'],han:['Professor Han','한 교수 · Han gyosu','Eun-hee’s new Hanmun professor at SKKU, 1999'],yun:['Professor Yun','윤 교수 · Yun gyosu','College English'],dong:['Dong-hyeon','동현','Fifteen. A desk by the window.'],sora:['So-ra','소라','Fourteen. Draws in the shop.'],seonu:['Seon-u','선우','Sketch club sunbae · senior']},
rules:{max:{heart:10,gpa:4.5,jisim:5,family:5},min:{heart:0,gpa:0,jisim:0,family:-5},danger:{money:20000,gpa:1.8,heart:2},fail:{heart:0,money:0,gpa:1.2},failNames:{heart:'burnout',money:'money',gpa:'grades'},gradeStep:.5,courseBonus:.5,stampGoal:5,clubGoal:2,mentorGoal:3,joinLast:3,seen:3,top:4,low:2.5,proud:2,quiet:-2,pack:3,firstTutor:1,firstMonth:[0,2,4,6],anniversary:3,exams:[3,6]},
actions:{work:{heart:-1},examStress:{heart:-1},shelve:{money:10000,heart:-2},class:{gpa:.05},skip:{gpa:-.25},library:{gpa:.1,heart:-1},home:{heart:1},cafeteria:{},hall:{heart:1},shrine:{heart:1},club:{heart:1},karaoke:{money:-10000,heart:2},pc:{money:-3000,heart:1},cafe:{money:-2000,heart:1},gate:{},station:{},tutor:{money:20000},milk:{money:-1000,heart:1},hand:{heart:1},stamp:{heart:1},sun:{heart:1},lonely:{heart:-1},late:{gpa:-.1},focus:{gpa:-.3},rescue:{heart:2},drill:{heart:-1},truth:{jisim:1},cakes:{jisim:1},phone:{money:-100},ward:{heart:1}},
rest:['home','hall','shrine','club','karaoke','pc','cafe'],
choices:{dinner:[['Promise to make them proud.',{family:2,heart:-1}],['Tell them I want to draw.',{heart:1,family:-2,jisim:1}],['Keep eating.',{heart:-1}]],tutor:[['Start the timer. Drill him.',{money:5000,heart:-1}],['Ask him what he wants to do.',{}]],girl:[['Sit down. Ask to see the next drawing.',{jisim:1}],['Point out the time. Her class starts soon.',{}]],harvest:[['Stay for the holiday.',{money:30000,family:2,heart:-1}],['Catch the night bus back.',{jisim:1,family:-2,heart:1}]],shop:[['Pull on an apron.',{money:20000,family:1,heart:-1}],['Say I have to study.',{family:-1,gpa:.05}]],copy:[['Meet Ji-yeong outside.',{heart:-1,jisim:1}],['Let my name stay on the copies.',{heart:-2,gpa:-.2}],['Take the receipt to Professor Yun.',{heart:-1}]],birthday:[['Go with them.',{money:-10000,heart:3,jisim:1,gpa:-.1}],['Take my books to the library.',{gpa:.1,heart:-1}]],sick:[['Get up. Go now.',{gpa:-.25,family:1,jisim:1}],['Stay until the end of class.',{gpa:.05,heart:-2,family:-1}]],bridge:[['I still draw the backs of people’s heads.',{}],['I met someone who draws rooms.',{}],['Today my sister waited for me.',{}]],call:[['Tell her how tired I am.',{family:-1,jisim:1}],['Ask about tomorrow’s orders.',{family:1}]],lamp:[['Ask her what happened.',{jisim:1,heart:-1}],['Find a broom.',{}]],curfew:[['Cover for her.',{jisim:1,heart:-1}],['Tell the truth.',{family:1}]],jacket:[['Order a club jacket.',{money:-20000,jisim:1}],['Borrow one for the photograph.',{}]],open:[['Show them the page.',{jisim:1}],['Turn to a clean sheet.',{}]]},
endings:{money:['Back to the shop','₩ 0','I can’t afford to stay. I’ll work at the shop for now.','money'],grades:['Academic warning','GPA 1.2','I got a warning. I need to talk to my professor.','gpa'],burnout:['Burnout','HEART 0','I’m too tired to go to class. I need a break.','heart'],passed:['Semester passed','合格 · Passed','I passed. I can come back next semester.'],hummingbird:['Hummingbird','','Eun-hee becomes Dong-hyeon’s Young-ji.']},
conditions:['Pass the semester','Give Dong-hyeon 3 untimed lessons','Join the sketch club'],
epilogue:['I came top of the class. I wish I had someone to tell.','I barely passed. I’m glad my friends are here.','My friends are waiting to celebrate with me.','I want a few minutes to myself before I call home.','Dad wants to put my grades up in the shop.','Mother asks if I can come early tomorrow.','Mum hardly said a word when I called.'],
proverb:'相識滿天下 知心能幾人 · Many people know your face, but how many know your heart?',
grades:[[4.5,'A+'],[4,'A0'],[3.5,'B+'],[3,'B0'],[2.5,'C+'],[2,'C0'],[1.5,'D+'],[1,'D0'],[0,'F']],courses:[['漢文講讀 · Hanmun reading',.3,'dictionary'],['儒學槪論 · Introduction to Confucian Studies',0,null],['大學英語 · College English',-.3,'english']],
photos:[['01_eunma','Eunma Apartment','은마아파트','Eunma Apateu','PROLOGUE','Dinner table','Eunma was one of several apartment filming sites. Remember the wrong door?','Five years later, the order of seats still tells her where she belongs.','The wrong door. The long corridor.'],['02_ricecake','Family rice cake shop','훼밀리떡집','Hwemilli Tteokjip','SEP','Chuseok at the shop','Filmed in Munjeong-dong; in the story, the family’s shop in Daechi-dong.','Who gets to go home when a family works through the holiday?','Rice flour on the sleeves of a whole family.'],['03_mido','Mido arcade','미도상가','Mido Sangga','OCT','The copied notes','Caught shoplifting, Ji-suk gives the shopkeeper Eun-hee’s home phone number.','In 1999, Ji-yeong blames Eun-hee for the copies.','Ji-suk gives the shopkeeper Eun-hee’s home number.'],['04_hospital','National Police Hospital','경찰병원','Gyeongchal Byeongwon','NOV','Su-hee gets sick','A filming location in Garak-dong. The film’s exact ward is unconfirmed.','This time it’s Su-hee in bed. Her illness is part of the game’s story.','For once the ward meant quiet.'],['05_bridge','Seongsu Bridge','성수대교','Seongsu Daegyo','DEC','The bridge','At dawn in 1994, the sisters and Su-hee’s boyfriend look out from Apgujeong.','In December 1999, the sisters return at dusk. Cars cross the rebuilt span.','Three figures by the Han at dawn.']].map(([file,place,placeKo,roman,chapter,event,a,b,memory])=>({id:file.slice(0,2),file,place,placeKo,roman,chapter,event,date:'2026',focus:'50% 50%',notes:[a,b],memory})),
scenes:{},smallEvents:[],
titles:{dinner:'Dinner table',bye:'Saying goodbye',first:'First class',room:'Moving in',tutor:'Tutoring a Daechi kid',harvest:'Chuseok at the shop',shop:'Saturday shift',mid:'Midterms',copy:'The copied notes',birthday:'Karaoke or library',sick:'Su-hee gets sick',visit:'Visit the hospital',final:'Finals',bridge:'The bridge',girl:'A page for So-ra',ward:'At the ward',end:'Your ending'},
messages:{1004:'Su-hee sent me an angel.',8282:'Mother · Hurry, hurry.',1021:'Su-hee · It’s today.',486:'I love you.'},
tip:['A morning away from class costs 0.25 GPA.','Choose a pin. Grey pins show when to come back.','A late night before an exam costs 0.10 GPA at karaoke or the PC room.','A free weekend. There’s time for one place.'],
});
Object.assign(window.STORY,{
smallEvents:[['poster','cafeteria',s=>s.week===0],['rite','shrine',s=>s.week===0],['mentor','hall',()=>true],['festival','karaoke',s=>s.week===2&&s.slot===2],['lamp','home',s=>s.chapter==='OCT'&&s.slot===2],['curfew','home',s=>s.week===4],['call','station gate',()=>true],['stamp','cafeteria',()=>true],['phone','cafe',()=>true],['office','class',s=>s.flags.reported],['memory','club',s=>s.items.includes('sketchbook')&&s.flags.clubJoined],['jacket','club',s=>s.flags.clubJoined]].map(([scene,place,test])=>({scene,place,if:test})),
rooms:{dorm:'our room',hasuk:'the boarding house',goshiwon:'the kitchen'},
smallTitles:{poster:'Still life, Thursdays',rite:'Seokjeon Daeje',mentor:'Under the ginkgos',festival:'The festival',lamp:'The glass lamp',curfew:'The late return',call:'A call home',stamp:'A square of ink',phone:'The new phone',office:'Office hours',memory:'The sketchbook',jacket:'The club jacket',open:'A place at the table',returnClub:'Another page',closedClub:'After sign-ups',loan:'The borrowed notes'},
statLabels:{money:'₩',heart:'♥',gpa:'GPA'},
sceneBg:{dinner:'dinner',bye:'dinner',first:'toegye',room:'dorm',cakes:'dorm',tutor:'tutor',girl:'copy',harvest:'shop',shop:'shop',loan:'class',mid:'class',copy:'copy',birthday:'library',birthday_0:'karaoke',birthday_1:'reading',sick:'class',sick_0:'street',ward:'ward',visit:'ward',final:'class',bridge:'bridge',shop_1:'reading',shop_0:'shop',copy_2:'class',harvest_1:'street'},
diaries:['The paper on my wall curls at the corners.','There is rice flour under my thumbnail.','The copy machine keeps going in my head.','I rewrote a page so I could sleep.','I can hear them sing through two walls.','My sister has started complaining about the food again.','On the bridge, our breath turns white.'],
thresholdNotes:{money:'Check next week’s rent.',heart:'One heart left. Take time to rest.',gpa:'The game ends at 1.20 GPA or below.'},
limits:{minCost:0,fee:100,mark:5,warnHeart:2,photoBonus:2},
closed:{m:'Morning only',maw:'Daytime only',anw:'After lunch',nw:'Opens at night',a:'Afternoons only'},
preview:{class:'Toegye Hall of Humanities · Class',hall:'Myeongnyundang · The ginkgos',shrine:'Daeseongjeon · The shrine',station:'Hyehwa station · Payphone',gate:'Main gate · Payphone'},
extraText:{lesson:['He works against the timer. His knee shakes beneath the desk.','We leave a little time for the things he wants to ask.'],copied:['I saw her at this machine the Saturday I helped at the shop.','So-ra tells me which Saturday Ji-yeong came in.']},
});
// SCRIPT: editable lines and stable replay keys
window.STORY.scenes={
 "dinner": {
  "title": "Dinner table",
  "chapter": "PROLOGUE",
  "week": null,
  "slot": null,
  "place": null,
  "bg": "dinner",
  "lines": [
   {
    "id": "dinner:0",
    "who": "mother",
    "face": "neutral",
    "text": "Su-hee, move those boxes. Your sister needs a seat."
   },
   {
    "id": "dinner:1",
    "who": "",
    "face": "neutral",
    "text": "Our kitchen is tiny. Even the shop crates have to fit in here."
   },
   {
    "id": "dinner:2",
    "who": "",
    "face": "neutral",
    "text": "Su-hee, my older sister, slides two boxes under the table."
   },
   {
    "id": "dinner:3",
    "who": "daehoon",
    "face": "neutral",
    "text": "Just sit at the other end."
   },
   {
    "id": "dinner:4",
    "who": "eunhee",
    "face": "neutral",
    "text": "Of course Dae-hoon gets the best seat, next to Dad.",
    "thought": true
   },
   {
    "id": "dinner:5",
    "who": "",
    "face": "neutral",
    "text": "There’s barely room for my knees."
   },
   {
    "id": "dinner:6",
    "who": "suhee",
    "face": "neutral",
    "text": "Sit sideways, Eun-hee. Like this."
   },
   {
    "id": "dinner:7",
    "who": "",
    "face": "neutral",
    "text": "Mother sets down the soup. She’s still wearing her shop apron."
   },
   {
    "id": "dinner:8",
    "who": "mother",
    "face": "neutral",
    "text": "Who left your admission letter by the soup?"
   },
   {
    "id": "dinner:9",
    "who": "father",
    "face": "neutral",
    "text": "I did. Eun-hee picked it up at the university."
   },
   {
    "id": "dinner:10",
    "who": "suhee",
    "face": "smile",
    "text": "Dad, you’ve read it three times!"
   },
   {
    "id": "dinner:11",
    "who": "father",
    "face": "neutral",
    "text": "Eun-hee, what’s your major again?"
   },
   {
    "id": "dinner:12",
    "who": "",
    "face": "neutral",
    "text": "I picked it up at the university."
   },
   {
    "id": "dinner:13",
    "who": "",
    "face": "neutral",
    "text": "유학·동양학부 (Yuhak·Dongyanghakbu). I read the name slowly."
   },
   {
    "id": "dinner:14",
    "who": "eunhee",
    "face": "neutral",
    "text": "Confucian and Oriental Studies. We read old books and talk about them."
   },
   {
    "id": "dinner:15",
    "who": "mother",
    "face": "smile",
    "text": "My little girl got into university."
   },
   {
    "id": "dinner:16",
    "who": "",
    "face": "neutral",
    "text": "Mother smiles. Then she starts picking the bones out of the fish."
   },
   {
    "id": "dinner:17",
    "who": "mother",
    "face": "neutral",
    "text": "Eun-hee, give your brother the bigger piece."
   },
   {
    "id": "dinner:18",
    "who": "",
    "face": "neutral",
    "text": "Dae-hoon reaches over. I pull my arm back."
   },
   {
    "id": "dinner:19",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "He used to hit me. I still watch his hands."
   },
   {
    "id": "dinner:20",
    "who": "father",
    "face": "neutral",
    "text": "How will we pay for it?"
   },
   {
    "id": "dinner:21",
    "who": "",
    "face": "neutral",
    "text": "Su-hee stops eating."
   },
   {
    "id": "dinner:22",
    "who": "father",
    "face": "neutral",
    "text": "We can afford one semester. How do we pay for the next?"
   },
   {
    "id": "dinner:23",
    "who": "mother",
    "face": "neutral",
    "text": "I could take more orders."
   },
   {
    "id": "dinner:24",
    "who": "father",
    "face": "tense",
    "text": "You already get up at four."
   },
   {
    "id": "dinner:25",
    "who": "suhee",
    "face": "neutral",
    "text": "Eun-hee could tutor kids after class."
   },
   {
    "id": "dinner:26",
    "who": "daehoon",
    "face": "neutral",
    "text": "If her grades are good enough."
   },
   {
    "id": "dinner:27",
    "who": "eunhee",
    "face": "neutral",
    "text": "I want to tell them about my comics.",
    "thought": true
   },
   {
    "id": "dinner:28",
    "who": "father",
    "face": "neutral",
    "text": "What do you want to do at university, Eun-hee?"
   },
   {
    "id": "dinner:29",
    "who": "",
    "face": "neutral",
    "text": "Everyone looks at me."
   }
  ]
 },
 "dinner_0": {
  "title": "Dinner table",
  "chapter": "PROLOGUE",
  "week": null,
  "slot": null,
  "place": null,
  "bg": "dinner",
  "lines": [
   {
    "id": "dinner_0:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "I’ll make you proud. I promise."
   },
   {
    "id": "dinner_0:1",
    "who": "father",
    "face": "smile",
    "text": "Good. I’m glad."
   },
   {
    "id": "dinner_0:2",
    "who": "mother",
    "face": "neutral",
    "text": "I’ll put your letter somewhere safe."
   },
   {
    "id": "dinner_0:3",
    "who": "",
    "face": "neutral",
    "text": "Mum puts it in the kitchen cupboard."
   },
   {
    "id": "dinner_0:4",
    "who": "suhee",
    "face": "neutral",
    "text": "You can breathe now, Eun-hee."
   },
   {
    "id": "dinner_0:5",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I mean it. I wish Dad had asked me alone."
   }
  ]
 },
 "dinner_1": {
  "title": "Dinner table",
  "chapter": "PROLOGUE",
  "week": null,
  "slot": null,
  "place": null,
  "bg": "dinner",
  "lines": [
   {
    "id": "dinner_1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "I want to draw comics."
   },
   {
    "id": "dinner_1:1",
    "who": "father",
    "face": "neutral",
    "text": "Your mum’s taking extra shifts. How will drawing help?"
   },
   {
    "id": "dinner_1:2",
    "who": "eunhee",
    "face": "tense",
    "text": "I can work too, Dad."
   },
   {
    "id": "dinner_1:3",
    "who": "",
    "face": "neutral",
    "text": "For a moment all I hear is the sound of chopsticks."
   },
   {
    "id": "dinner_1:4",
    "who": "suhee",
    "face": "neutral",
    "text": "How many pages have you drawn?"
   },
   {
    "id": "dinner_1:5",
    "who": "eunhee",
    "face": "neutral",
    "text": "Eleven."
   },
   {
    "id": "dinner_1:6",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "Twelve if I count the one with the funny faces."
   }
  ]
 },
 "dinner_2": {
  "title": "Dinner table",
  "chapter": "PROLOGUE",
  "week": null,
  "slot": null,
  "place": null,
  "bg": "dinner",
  "lines": [
   {
    "id": "dinner_2:0",
    "who": "",
    "face": "neutral",
    "text": "I take a mouthful of rice. Then another."
   },
   {
    "id": "dinner_2:1",
    "who": "father",
    "face": "neutral",
    "text": "We’ll talk again before the fall."
   },
   {
    "id": "dinner_2:2",
    "who": "mother",
    "face": "neutral",
    "text": "Pass me her bowl. She needs more rice."
   },
   {
    "id": "dinner_2:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "I’m full."
   },
   {
    "id": "dinner_2:4",
    "who": "",
    "face": "neutral",
    "text": "Mother gives me another spoonful anyway."
   },
   {
    "id": "dinner_2:5",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I wonder if anyone heard me."
   }
  ]
 },
 "bye": {
  "title": "Saying goodbye",
  "chapter": "PROLOGUE",
  "week": null,
  "slot": null,
  "place": null,
  "bg": "dinner",
  "lines": [
   {
    "id": "bye:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "August already. Will I miss taking the train from home?",
    "thought": true
   },
   {
    "id": "bye:1",
    "who": "",
    "face": "neutral",
    "text": "Su-hee gives me her old bag."
   },
   {
    "id": "bye:2",
    "who": "suhee",
    "face": "neutral",
    "text": "A landlady called from Myeongnyun-dong. A student needs a roommate."
   },
   {
    "id": "bye:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "Did you say yes?"
   },
   {
    "id": "bye:4",
    "who": "suhee",
    "face": "neutral",
    "text": "No. I left her number by the phone."
   },
   {
    "id": "bye:5",
    "who": "",
    "face": "neutral",
    "text": "I can still see her name stitched inside the bag."
   },
   {
    "id": "bye:6",
    "who": "mother",
    "face": "neutral",
    "text": "What if you don’t want to share?"
   },
   {
    "id": "bye:7",
    "who": "suhee",
    "face": "neutral",
    "text": "There’s a hasuk with meals, or a little room at a goshiwon."
   },
   {
    "id": "bye:8",
    "who": "",
    "face": "neutral",
    "text": "Dae-hoon yells for a clean towel."
   },
   {
    "id": "bye:9",
    "who": "mother",
    "face": "neutral",
    "text": "How long is Dae-hoon home for?"
   },
   {
    "id": "bye:10",
    "who": "suhee",
    "face": "neutral",
    "text": "Too long. You can have my bag, Eun-hee."
   },
   {
    "id": "bye:11",
    "who": "",
    "face": "neutral",
    "text": "I fold my shirts the way my sister does."
   },
   {
    "id": "bye:12",
    "who": "eunhee",
    "face": "neutral",
    "text": "언니 (eonni), will you still wake up early without me?"
   },
   {
    "id": "bye:13",
    "who": "suhee",
    "face": "neutral",
    "text": "I hope not. I’ve been turning off your alarm all spring."
   },
   {
    "id": "bye:14",
    "who": "",
    "face": "neutral",
    "text": "She tries to close the bag. The zip gets stuck."
   },
   {
    "id": "bye:15",
    "who": "suhee",
    "face": "neutral",
    "text": "Here’s my bag. There’s room for three more things."
   },
   {
    "id": "bye:16",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "Where should I live this semester?"
   }
  ]
 },
 "first": {
  "title": "First class",
  "chapter": "SEP",
  "week": 1,
  "slot": "morning",
  "place": null,
  "bg": "toegye",
  "lines": [
   {
    "id": "first:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Half an hour early. Just my luck.",
    "thought": true
   },
   {
    "id": "first:1",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "My first Hanmun class. We’ll read old books written in Chinese characters."
   },
   {
    "id": "first:2",
    "who": "jiyeong",
    "face": "neutral",
    "text": "I’m Ji-yeong. Can I borrow a pencil? Mine broke."
   },
   {
    "id": "first:3",
    "who": "",
    "face": "neutral",
    "text": "Our new teacher, Professor Han, draws a table on the board."
   },
   {
    "id": "first:4",
    "who": "han",
    "face": "neutral",
    "text": "In today’s story, a family sits down for dinner."
   },
   {
    "id": "first:5",
    "who": "han",
    "face": "neutral",
    "text": "The oldest son sits beside his father."
   },
   {
    "id": "first:6",
    "who": "",
    "face": "neutral",
    "text": "I draw him next to his father."
   },
   {
    "id": "first:7",
    "who": "han",
    "face": "neutral",
    "text": "Where would you sit, Eun-hee?"
   },
   {
    "id": "first:8",
    "who": "eunhee",
    "face": "neutral",
    "text": "At the other end. With my sister."
   },
   {
    "id": "first:9",
    "who": "",
    "face": "neutral",
    "text": "I look down. I’ve drawn our kitchen."
   },
   {
    "id": "first:10",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "That’s our kitchen. Even the boxes are there."
   },
   {
    "id": "first:11",
    "who": "",
    "face": "neutral",
    "text": "Ji-yeong gives my pencil back. She’s sharpened it."
   },
   {
    "id": "first:12",
    "who": "jiyeong",
    "face": "neutral",
    "text": "You draw, right? There’s a sketch club poster by the cafeteria."
   },
   {
    "id": "first:13",
    "who": "jiyeong",
    "face": "smile",
    "text": "Look. The hand has six fingers."
   },
   {
    "id": "first:14",
    "who": "eunhee",
    "face": "neutral",
    "text": "A free afternoon before I meet my housemates.",
    "thought": true
   },
   {
    "id": "first:15",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I have time to visit one place before dinner."
   }
  ]
 },
 "room": {
  "title": "Moving in",
  "chapter": "SEP",
  "week": 1,
  "slot": "night",
  "place": null,
  "bg": "dorm",
  "lines": [
   {
    "id": "room:lodging",
    "who": "eunhee",
    "face": "neutral",
    "text": "{lodging}",
    "thought": true
   },
   {
    "id": "room:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "A moth? How did it get in here?",
    "thought": true
   },
   {
    "id": "room:1",
    "who": "hyejin",
    "face": "neutral",
    "text": "Quick, pass me the cup. I’ll catch it."
   },
   {
    "id": "room:2",
    "who": "migyeong",
    "face": "tense",
    "text": "Wait! Let’s open the window instead."
   },
   {
    "id": "room:3",
    "who": "",
    "face": "neutral",
    "text": "The moth flies out the window."
   },
   {
    "id": "room:4",
    "who": "hyejin",
    "face": "smile",
    "text": "I’m Hye-jin. That’s Mi-gyeong. You’re Eun-hee, right?"
   },
   {
    "id": "room:5",
    "who": "eunhee",
    "face": "neutral",
    "text": "How did you know my name?"
   },
   {
    "id": "room:6",
    "who": "migyeong",
    "face": "neutral",
    "text": "Hye-jin knows everyone. You’ll see."
   },
   {
    "id": "room:7",
    "who": "",
    "face": "neutral",
    "text": "Hye-jin’s phone rings. I only have a pager."
   },
   {
    "id": "room:8",
    "who": "hyejin",
    "face": "neutral",
    "text": "My friends just called from the bakery. Want anything?"
   },
   {
    "id": "room:9",
    "who": "migyeong",
    "face": "neutral",
    "text": "A cream bun! Wait, how much is it?"
   },
   {
    "id": "room:10",
    "who": "hyejin",
    "face": "neutral",
    "text": "It’s fine. Dad gave me coupons."
   },
   {
    "id": "room:11",
    "who": "",
    "face": "neutral",
    "text": "Hye-jin takes the call by the window."
   },
   {
    "id": "room:12",
    "who": "migyeong",
    "face": "neutral",
    "text": "I brought my winter coat all the way from Gwangju."
   },
   {
    "id": "room:13",
    "who": "migyeong",
    "face": "neutral",
    "text": "Mum said Seoul would be cold. I’m melting."
   },
   {
    "id": "room:14",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "We just met. We’re already laughing."
   }
  ]
 },
 "cakes": {
  "title": "cakes",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "dorm",
  "lines": [
   {
    "id": "cakes:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Rice cakes from our shop. One each."
   },
   {
    "id": "cakes:1",
    "who": "migyeong",
    "face": "smile",
    "text": "The bean ones! My dad loves these."
   },
   {
    "id": "cakes:2",
    "who": "",
    "face": "neutral",
    "text": "Hye-jin breaks hers in half, still on the phone."
   },
   {
    "id": "cakes:3",
    "who": "hyejin",
    "face": "smile",
    "text": "Here, Mi-gyeong. You can have the bun too."
   }
  ]
 },
 "tutor": {
  "title": "Tutoring a Daechi kid",
  "chapter": "SEP",
  "week": 2,
  "slot": "afternoon",
  "place": "tutor",
  "bg": "tutor",
  "lines": [
   {
    "id": "tutor:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "I’m here to tutor Dong-hyeon. His hallway’s bigger than our kitchen.",
    "thought": true
   },
   {
    "id": "tutor:1",
    "who": "",
    "face": "neutral",
    "text": "His mum puts a timer on the desk."
   },
   {
    "id": "tutor:2",
    "who": "",
    "face": "neutral",
    "text": "She checks it against the clock."
   },
   {
    "id": "tutor:3",
    "who": "dong",
    "face": "neutral",
    "text": "Mum times every lesson."
   },
   {
    "id": "tutor:4",
    "who": "eunhee",
    "face": "neutral",
    "text": "How many tutors do you have?"
   },
   {
    "id": "tutor:5",
    "who": "dong",
    "face": "neutral",
    "text": "Does my swimming coach count?"
   },
   {
    "id": "tutor:6",
    "who": "",
    "face": "neutral",
    "text": "He’s fifteen. His feet barely fit under the desk."
   },
   {
    "id": "tutor:7",
    "who": "",
    "face": "neutral",
    "text": "He opens his English workbook."
   },
   {
    "id": "tutor:8",
    "who": "",
    "face": "neutral",
    "text": "He’s drawn little gears next to every wrong answer."
   },
   {
    "id": "tutor:9",
    "who": "eunhee",
    "face": "neutral",
    "text": "I like those gears you drew. Do they turn?"
   },
   {
    "id": "tutor:10",
    "who": "dong",
    "face": "neutral",
    "text": "If I move this one a bit."
   },
   {
    "id": "tutor:11",
    "who": "",
    "face": "neutral",
    "text": "He rubs a hole in the page."
   },
   {
    "id": "tutor:12",
    "who": "dong",
    "face": "neutral",
    "text": "Mum wants a whole page done in three minutes."
   },
   {
    "id": "tutor:13",
    "who": "",
    "face": "neutral",
    "text": "His mum points at her watch. Three fingers."
   },
   {
    "id": "tutor:14",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I know that look. At fourteen, I was always afraid of getting it wrong. Young-ji let me take my time."
   },
   {
    "id": "tutor:15",
    "who": "dong",
    "face": "neutral",
    "text": "Do we have to use the timer?"
   }
  ]
 },
 "tutor_0": {
  "title": "Tutoring a Daechi kid",
  "chapter": "SEP",
  "week": 2,
  "slot": "afternoon",
  "place": "tutor",
  "bg": "tutor",
  "lines": [
   {
    "id": "tutor_0:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Yes. Three minutes. Ready?"
   },
   {
    "id": "tutor_0:1",
    "who": "",
    "face": "neutral",
    "text": "He stops writing. The timer ticks."
   },
   {
    "id": "tutor_0:2",
    "who": "dong",
    "face": "tense",
    "text": "Wait, can I try again?"
   },
   {
    "id": "tutor_0:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "Time’s up for today. We’ll try again next time."
   },
   {
    "id": "tutor_0:4",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I wish I’d given him another try."
   }
  ]
 },
 "tutor_1": {
  "title": "Tutoring a Daechi kid",
  "chapter": "SEP",
  "week": 2,
  "slot": "afternoon",
  "place": "tutor",
  "bg": "tutor",
  "lines": [
   {
    "id": "tutor_1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "No. Show me how the gears work."
   },
   {
    "id": "tutor_1:1",
    "who": "dong",
    "face": "neutral",
    "text": "Hold the ruler here."
   },
   {
    "id": "tutor_1:2",
    "who": "",
    "face": "neutral",
    "text": "He draws a line between the two gears."
   },
   {
    "id": "tutor_1:3",
    "who": "dong",
    "face": "neutral",
    "text": "See? Turn one and the other turns too."
   },
   {
    "id": "tutor_1:4",
    "who": "eunhee",
    "face": "neutral",
    "text": "Will you show me the rest next week? We can leave the timer off."
   }
  ]
 },
 "girl": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "I need a pencil. I’ll try the shop in Mido arcade.",
    "thought": true
   },
   {
    "id": "girl:1",
    "who": "",
    "face": "neutral",
    "text": "A girl by the copier is drawing on scrap paper."
   },
   {
    "id": "girl:2",
    "who": "sora",
    "face": "neutral",
    "text": "My parents are out. You can pay me."
   },
   {
    "id": "girl:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "The girl behind the counter drew all this?",
    "thought": true
   },
   {
    "id": "girl:4",
    "who": "eunhee",
    "face": "neutral",
    "text": "Did you draw the shop?"
   },
   {
    "id": "girl:5",
    "who": "sora",
    "face": "neutral",
    "text": "{introDraw}"
   },
   {
    "id": "girl:6",
    "who": "",
    "face": "neutral",
    "text": "A note about her after-school class hangs above the cash register."
   },
   {
    "id": "girl:7",
    "who": "sora",
    "face": "neutral",
    "text": "I’ve got a few minutes before hagwon. Want to see another one?"
   }
  ]
 },
 "girl_0": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl_0:0",
    "who": "",
    "face": "neutral",
    "text": "I pull up the other stool."
   },
   {
    "id": "girl_0:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "Can I see the next one?"
   },
   {
    "id": "girl_0:2",
    "who": "sora",
    "face": "neutral",
    "text": "Sure. Could you move a bit? I’m drawing the shelves behind you."
   },
   {
    "id": "girl_0:3",
    "who": "",
    "face": "neutral",
    "text": "Oh, my knees were in her picture."
   }
  ]
 },
 "girl_1": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl_1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "It’s nearly six already."
   },
   {
    "id": "girl_1:1",
    "who": "sora",
    "face": "tense",
    "text": "Thanks! I’d better get my bag."
   },
   {
    "id": "girl_1:2",
    "who": "",
    "face": "neutral",
    "text": "She’s back before I can put the pencils away."
   },
   {
    "id": "girl_1:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I hope she finishes that drawing."
   }
  ]
 },
 "harvest": {
  "title": "Chuseok at the shop",
  "chapter": "SEP",
  "week": 2,
  "slot": "weekend",
  "place": null,
  "bg": "shop",
  "lines": [
   {
    "id": "harvest:0",
    "who": "",
    "face": "neutral",
    "text": "September 23. I missed the smell of our shop."
   },
   {
    "id": "harvest:1",
    "who": "",
    "face": "neutral",
    "text": "Mother writes the last customer’s name on the foggy glass with her finger."
   },
   {
    "id": "harvest:2",
    "who": "mother",
    "face": "neutral",
    "text": "Two boxes for her. Take your watch off before you start."
   },
   {
    "id": "harvest:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "Tomorrow’s 추석 (Chuseok), the harvest holiday. Our busiest day.",
    "thought": true
   },
   {
    "id": "harvest:4",
    "who": "",
    "face": "neutral",
    "text": "Su-hee presses her thumb into the dough."
   },
   {
    "id": "harvest:5",
    "who": "suhee",
    "face": "neutral",
    "text": "Half a spoon of sesame for each 송편 (songpyeon)."
   },
   {
    "id": "harvest:6",
    "who": "eunhee",
    "face": "neutral",
    "text": "I know."
   },
   {
    "id": "harvest:7",
    "who": "suhee",
    "face": "smile",
    "text": "Careful! That one’s about to split."
   },
   {
    "id": "harvest:8",
    "who": "",
    "face": "neutral",
    "text": "We lay the 송편 (songpyeon), little rice cakes, on pine needles."
   },
   {
    "id": "harvest:9",
    "who": "",
    "face": "neutral",
    "text": "Dad and Dae-hoon watch TV in the back."
   },
   {
    "id": "harvest:10",
    "who": "father",
    "face": "neutral",
    "text": "Any broken ones for us?"
   },
   {
    "id": "harvest:11",
    "who": "",
    "face": "neutral",
    "text": "Su-hee looks down at the one I made."
   },
   {
    "id": "harvest:12",
    "who": "eunhee",
    "face": "smile",
    "text": "Don’t."
   },
   {
    "id": "harvest:13",
    "who": "",
    "face": "neutral",
    "text": "She puts my rice cake safely in the middle of the tray."
   },
   {
    "id": "harvest:14",
    "who": "mother",
    "face": "neutral",
    "text": "Leave room for the steam."
   },
   {
    "id": "harvest:15",
    "who": "",
    "face": "neutral",
    "text": "The last customer comes back for a box she left behind."
   },
   {
    "id": "harvest:16",
    "who": "mother",
    "face": "neutral",
    "text": "Mr Kim just ordered twelve more rice cakes."
   },
   {
    "id": "harvest:17",
    "who": "father",
    "face": "neutral",
    "text": "I’ll make those. You can go home."
   },
   {
    "id": "harvest:18",
    "who": "",
    "face": "neutral",
    "text": "He turns down the television so we can hear the order."
   },
   {
    "id": "harvest:19",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I can draw our table from memory. Even the gaps between the chairs."
   },
   {
    "id": "harvest:20",
    "who": "mother",
    "face": "neutral",
    "text": "Su-hee, wash the greens when we get home."
   },
   {
    "id": "harvest:21",
    "who": "mother",
    "face": "neutral",
    "text": "Eun-hee, can you help make pancakes tomorrow?"
   },
   {
    "id": "harvest:22",
    "who": "eunhee",
    "face": "neutral",
    "text": "I told the girls I’d be back tonight."
   },
   {
    "id": "harvest:23",
    "who": "",
    "face": "neutral",
    "text": "The lid rattles. Mother folds a cloth around the handle."
   },
   {
    "id": "harvest:24",
    "who": "mother",
    "face": "tense",
    "text": "If you can’t stay, Su-hee has to start an hour earlier."
   },
   {
    "id": "harvest:25",
    "who": "daehoon",
    "face": "neutral",
    "text": "Turn it up again. I missed what he said."
   },
   {
    "id": "harvest:26",
    "who": "",
    "face": "neutral",
    "text": "Su-hee wipes the glass of my watch on her apron."
   },
   {
    "id": "harvest:27",
    "who": "suhee",
    "face": "neutral",
    "text": "You can still catch the bus."
   }
  ]
 },
 "harvest_0": {
  "title": "Chuseok at the shop",
  "chapter": "SEP",
  "week": 2,
  "slot": "weekend",
  "place": null,
  "bg": "shop",
  "lines": [
   {
    "id": "harvest_0:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "I’ll stay. Wake me when you get up."
   },
   {
    "id": "harvest_0:1",
    "who": "mother",
    "face": "neutral",
    "text": "Thanks. Here’s your pay. We start cooking at four tomorrow."
   },
   {
    "id": "harvest_0:2",
    "who": "",
    "face": "neutral",
    "text": "Mum slips an envelope into my apron pocket."
   },
   {
    "id": "harvest_0:3",
    "who": "",
    "face": "neutral",
    "text": "We finish the last tray. The TV is off."
   },
   {
    "id": "harvest_0:4",
    "who": "",
    "face": "neutral",
    "text": "Next morning, my first pancake sticks."
   },
   {
    "id": "harvest_0:5",
    "who": "suhee",
    "face": "neutral",
    "text": "Stuck to the pan again? I’ll eat that one."
   },
   {
    "id": "harvest_0:6",
    "who": "eunhee",
    "face": "neutral",
    "text": "It’s Chuseok morning. Dad and Dae-hoon bow at 차례 (charye). We’re still in the kitchen.",
    "thought": true
   },
   {
    "id": "harvest_0:7",
    "who": "",
    "face": "neutral",
    "text": "Mother turns the fish. I hold the plate for her."
   },
   {
    "id": "harvest_0:8",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "How come we’re always in the kitchen?"
   },
   {
    "id": "harvest_0:9",
    "who": "suhee",
    "face": "neutral",
    "text": "Who would make breakfast if we sat down too?"
   }
  ]
 },
 "harvest_1": {
  "title": "Chuseok at the shop",
  "chapter": "SEP",
  "week": 2,
  "slot": "weekend",
  "place": null,
  "bg": "street",
  "lines": [
   {
    "id": "harvest_1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "I’m going back. I promised the girls we’d have breakfast together."
   },
   {
    "id": "harvest_1:1",
    "who": "mother",
    "face": "tense",
    "text": "Su-hee, set the alarm for three."
   },
   {
    "id": "harvest_1:2",
    "who": "",
    "face": "neutral",
    "text": "I wait. Su-hee keeps folding rice cakes."
   },
   {
    "id": "harvest_1:3",
    "who": "",
    "face": "neutral",
    "text": "From the bus, I see her wipe the window with her sleeve."
   },
   {
    "id": "harvest_1:4",
    "who": "",
    "face": "neutral",
    "text": "Hye-jin and Mi-gyeong are awake when I get in."
   },
   {
    "id": "harvest_1:5",
    "who": "hyejin",
    "face": "neutral",
    "text": "We kept the light on. Did you eat?"
   },
   {
    "id": "harvest_1:6",
    "who": "eunhee",
    "face": "neutral",
    "text": "Su-hee has to get up at three because I left."
   },
   {
    "id": "harvest_1:7",
    "who": "migyeong",
    "face": "neutral",
    "text": "Do you want to talk about it?"
   },
   {
    "id": "harvest_1:8",
    "who": "eunhee",
    "face": "neutral",
    "text": "Can I just sit here with you?"
   },
   {
    "id": "harvest_1:9",
    "who": "",
    "face": "neutral",
    "text": "Mi-gyeong pulls a chair over with her foot."
   }
  ]
 },
 "loan": {
  "lines": [
   {
    "id": "loan:0",
    "who": "jiyeong",
    "text": "Eun-hee, can I borrow your English notes?",
    "face": "neutral"
   },
   {
    "id": "loan:1",
    "who": "eunhee",
    "text": "Sure. My jokbo is in there too. It’s a set of past exams.",
    "face": "neutral"
   },
   {
    "id": "loan:2",
    "who": "jiyeong",
    "text": "Can I borrow that too?",
    "face": "neutral"
   },
   {
    "id": "loan:3",
    "who": "eunhee",
    "text": "Yes. I wrote my answers on the page with no date.",
    "face": "neutral"
   },
   {
    "id": "loan:4",
    "who": "eunhee",
    "text": "Please don’t share it.",
    "face": "neutral"
   },
   {
    "id": "loan:5",
    "who": "jiyeong",
    "text": "I promise. I’ll bring it back on Monday.",
    "face": "smile"
   }
  ]
 },
 "shop": {
  "lines": [
   {
    "id": "shop:0",
    "who": "mother",
    "text": "Eun-hee, can you work tomorrow?",
    "face": "neutral"
   },
   {
    "id": "shop:1",
    "who": "mother",
    "text": "We’ve got a new order. Sixty boxes for a wedding.",
    "face": "neutral"
   },
   {
    "id": "shop:2",
    "who": "eunhee",
    "text": "Tomorrow? My English midterm is coming up.",
    "face": "neutral"
   },
   {
    "id": "shop:3",
    "who": "mother",
    "text": "I know. I can pay you for the shift.",
    "face": "neutral"
   }
  ]
 },
 "shop_0": {
  "lines": [
   {
    "id": "shop_0:0",
    "who": "mother",
    "text": "Thanks for coming. When’s your English exam?",
    "face": "neutral"
   },
   {
    "id": "shop_0:1",
    "who": "eunhee",
    "text": "October 22. I still have a lot to study.",
    "face": "neutral"
   },
   {
    "id": "shop_0:2",
    "who": "mother",
    "text": "Pack this last box. Then you can go.",
    "face": "neutral"
   },
   {
    "id": "shop_0:3",
    "who": "mother",
    "text": "Could you get packing tape at Mido on your way home?",
    "face": "neutral"
   }
  ]
 },
 "shop_1": {
  "lines": [
   {
    "id": "shop_1:0",
    "who": "eunhee",
    "text": "Sorry, Mum. I need tomorrow to study.",
    "face": "neutral"
   },
   {
    "id": "shop_1:1",
    "who": "mother",
    "text": "All right. I’ll ask the neighbour.",
    "face": "neutral"
   },
   {
    "id": "shop_1:2",
    "who": "eunhee",
    "text": "I can finally study. I hope Mum found someone.",
    "face": "neutral",
    "thought": true
   }
  ]
 },
 "mid": {
  "lines": [
   {
    "id": "mid:0",
    "who": "yun",
    "text": "English midterm. Write your student number on both pages.",
    "face": "neutral"
   },
   {
    "id": "mid:1",
    "who": "eunhee",
    "text": "“The last train.” I’ve already translated this page.",
    "face": "neutral",
    "thought": true
   },
   {
    "id": "mid:2",
    "who": "eunhee",
    "text": "It was in the notes I lent Ji-yeong.",
    "face": "neutral",
    "thought": true
   },
   {
    "id": "mid:3",
    "who": "eunhee",
    "text": "That undated page in my jokbo was this year’s test. Even the questions match.",
    "face": "neutral",
    "thought": true
   },
   {
    "id": "mid:4",
    "who": "yun",
    "text": "Time’s up. Eun-hee, Ji-yeong, stay behind.",
    "face": "neutral"
   }
  ]
 },
 "copy": {
  "lines": [
   {
    "id": "copy:0",
    "who": "eunhee",
    "text": "{askShop}",
    "face": "neutral"
   },
   {
    "id": "copy:1",
    "who": "sora",
    "text": "{introShop}",
    "face": "neutral"
   },
   {
    "id": "copy:2",
    "who": "eunhee",
    "text": "{copied}",
    "face": "neutral"
   },
   {
    "id": "copy:3",
    "who": "sora",
    "text": "A girl ordered four copies. Let’s check the receipt book.",
    "face": "neutral"
   },
   {
    "id": "copy:4",
    "who": "sora",
    "text": "Here. October 9. Ji-yeong. Four copies.",
    "face": "neutral"
   },
   {
    "id": "copy:5",
    "who": "eunhee",
    "text": "Ji-yeong! Why did you tell him it was me?",
    "face": "tense"
   },
   {
    "id": "copy:6",
    "who": "jiyeong",
    "text": "My friends asked for the answers. I gave them copies.",
    "face": "tense"
   },
   {
    "id": "copy:7",
    "who": "jiyeong",
    "text": "When he asked, I panicked. I’m sorry.",
    "face": "tense"
   },
   {
    "id": "copy:8",
    "who": "eunhee",
    "text": "Now I could lose marks for what you did.",
    "face": "tense"
   }
  ]
 },
 "copy_0": {
  "lines": [
   {
    "id": "copy_0:0",
    "who": "eunhee",
    "text": "Tell Professor Yun the truth. I’ll go with you.",
    "face": "tense"
   },
   {
    "id": "copy_0:1",
    "who": "jiyeong",
    "text": "Will you still sit with me in class?",
    "face": "tense"
   },
   {
    "id": "copy_0:2",
    "who": "eunhee",
    "text": "I don’t know. First we tell him.",
    "face": "neutral"
   },
   {
    "id": "copy_0:3",
    "who": "jiyeong",
    "text": "Okay. I’ll tell him I made the copies.",
    "face": "tense"
   }
  ]
 },
 "copy_1": {
  "lines": [
   {
    "id": "copy_1:0",
    "who": "eunhee",
    "text": "I won’t show him the receipt.",
    "face": "neutral"
   },
   {
    "id": "copy_1:1",
    "who": "jiyeong",
    "text": "But he’ll lower your grade.",
    "face": "tense"
   },
   {
    "id": "copy_1:2",
    "who": "eunhee",
    "text": "I know. Give me my notebook back.",
    "face": "tense"
   }
  ]
 },
 "copy_2": {
  "lines": [
   {
    "id": "copy_2:0",
    "who": "eunhee",
    "text": "I’m taking this receipt to Professor Yun.",
    "face": "neutral"
   },
   {
    "id": "copy_2:1",
    "who": "jiyeong",
    "text": "Eun-hee, wait.",
    "face": "tense"
   },
   {
    "id": "copy_2:2",
    "who": "eunhee",
    "text": "You let him think I cheated. I’m done.",
    "face": "tense"
   }
  ]
 },
 "birthday": {
  "title": "Karaoke or library",
  "chapter": "NOV",
  "week": 1,
  "slot": "night",
  "place": null,
  "bg": "library",
  "lines": [
   {
    "id": "birthday:0",
    "who": "",
    "face": "neutral",
    "text": "Outside the library, Mi-gyeong shows me her paper flower."
   },
   {
    "id": "birthday:1",
    "who": "hyejin",
    "face": "smile",
    "text": "We made three before she liked one."
   },
   {
    "id": "birthday:2",
    "who": "migyeong",
    "face": "neutral",
    "text": "It’s my birthday. I can be picky."
   },
   {
    "id": "birthday:3",
    "who": "",
    "face": "neutral",
    "text": "She pins one on my coat too."
   },
   {
    "id": "birthday:4",
    "who": "hyejin",
    "face": "neutral",
    "text": "Let’s fold a flower for Mi-gyeong. It’s her birthday."
   },
   {
    "id": "birthday:5",
    "who": "hyejin",
    "face": "neutral",
    "text": "Bring your books. Leave them with our coats."
   },
   {
    "id": "birthday:6",
    "who": "eunhee",
    "face": "neutral",
    "text": "Tonight? My paper’s due tomorrow."
   },
   {
    "id": "birthday:7",
    "who": "migyeong",
    "face": "neutral",
    "text": "How much have you finished?"
   },
   {
    "id": "birthday:8",
    "who": "eunhee",
    "face": "neutral",
    "text": "I still need a beginning and an ending."
   },
   {
    "id": "birthday:9",
    "who": "migyeong",
    "face": "smile",
    "text": "That’s the hard part."
   },
   {
    "id": "birthday:10",
    "who": "",
    "face": "neutral",
    "text": "She pulls a strip of paper out of her sleeve."
   },
   {
    "id": "birthday:11",
    "who": "migyeong",
    "face": "neutral",
    "text": "Come to karaoke for one song. We can sing together."
   },
   {
    "id": "birthday:12",
    "who": "hyejin",
    "face": "neutral",
    "text": "She’s picked a duet. I can’t do the low part."
   },
   {
    "id": "birthday:13",
    "who": "",
    "face": "neutral",
    "text": "She slips the list under my pen."
   }
  ]
 },
 "birthday_0": {
  "title": "Karaoke or library",
  "chapter": "NOV",
  "week": 1,
  "slot": "night",
  "place": null,
  "bg": "karaoke",
  "lines": [
   {
    "id": "birthday_0:0",
    "who": "",
    "face": "neutral",
    "text": "I sing the low part. Mi-gyeong sings both parts anyway."
   },
   {
    "id": "birthday_0:1",
    "who": "hyejin",
    "face": "smile",
    "text": "You’re holding the microphone backwards."
   },
   {
    "id": "birthday_0:2",
    "who": "migyeong",
    "face": "smile",
    "text": "Give it here. I want to try that."
   },
   {
    "id": "birthday_0:3",
    "who": "",
    "face": "neutral",
    "text": "We miss the opening twice because we can’t stop laughing."
   },
   {
    "id": "birthday_0:4",
    "who": "",
    "face": "neutral",
    "text": "I finish my paper on the floor. Everyone else is asleep."
   },
   {
    "id": "birthday_0:5",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "It’s midnight. I still have to finish my paper."
   }
  ]
 },
 "birthday_1": {
  "title": "Karaoke or library",
  "chapter": "NOV",
  "week": 1,
  "slot": "night",
  "place": null,
  "bg": "reading",
  "lines": [
   {
    "id": "birthday_1:0",
    "who": "",
    "face": "neutral",
    "text": "I give the list back and go to the library."
   },
   {
    "id": "birthday_1:1",
    "who": "migyeong",
    "face": "neutral",
    "text": "Go finish your paper. I’ll make you a flower too."
   },
   {
    "id": "birthday_1:2",
    "who": "",
    "face": "neutral",
    "text": "At nine I finish the last paragraph."
   },
   {
    "id": "birthday_1:3",
    "who": "",
    "face": "neutral",
    "text": "I have time to copy the whole thing out neatly."
   },
   {
    "id": "birthday_1:4",
    "who": "eunhee",
    "face": "neutral",
    "text": "Who’s that in the library window?",
    "thought": true
   },
   {
    "id": "birthday_1:5",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "Oh, it’s my reflection. I’m still wearing the flower."
   }
  ]
 },
 "sick": {
  "title": "Su-hee gets sick",
  "chapter": "NOV",
  "week": 2,
  "slot": "morning",
  "place": null,
  "bg": "class",
  "lines": [
   {
    "id": "sick:0",
    "who": "",
    "face": "neutral",
    "text": "My pager goes off in Professor Han’s class."
   },
   {
    "id": "sick:1",
    "who": "",
    "face": "neutral",
    "text": "Professor Han stops writing."
   },
   {
    "id": "sick:2",
    "who": "han",
    "face": "neutral",
    "text": "Eun-hee, your pager’s going off. There’s a phone downstairs."
   },
   {
    "id": "sick:3",
    "who": "",
    "face": "neutral",
    "text": "I run downstairs to the payphone."
   },
   {
    "id": "sick:4",
    "who": "",
    "face": "neutral",
    "text": "Someone puts Mum on the phone."
   },
   {
    "id": "sick:5",
    "who": "mother",
    "face": "tense",
    "text": "Eun-hee, it’s your sister. Su-hee’s in hospital."
   },
   {
    "id": "sick:6",
    "who": "eunhee",
    "face": "tense",
    "text": "Can she talk?"
   },
   {
    "id": "sick:7",
    "who": "mother",
    "face": "neutral",
    "text": "No. It’s appendicitis. She’s in surgery."
   },
   {
    "id": "sick:8",
    "who": "mother",
    "face": "neutral",
    "text": "She went to work even though it hurt."
   },
   {
    "id": "sick:9",
    "who": "",
    "face": "neutral",
    "text": "I press a finger into my other ear."
   },
   {
    "id": "sick:10",
    "who": "eunhee",
    "face": "neutral",
    "text": "Which hospital?"
   },
   {
    "id": "sick:11",
    "who": "mother",
    "face": "neutral",
    "text": "National Police Hospital. I’m at the front desk."
   },
   {
    "id": "sick:12",
    "who": "mother",
    "face": "neutral",
    "text": "Can you write that down?"
   },
   {
    "id": "sick:13",
    "who": "",
    "face": "neutral",
    "text": "I write the hospital’s name on my wrist."
   },
   {
    "id": "sick:14",
    "who": "mother",
    "face": "neutral",
    "text": "Dad went to open the shop."
   },
   {
    "id": "sick:15",
    "who": "mother",
    "face": "tense",
    "text": "I’m holding her shoes. Where do I put them?"
   },
   {
    "id": "sick:16",
    "who": "eunhee",
    "face": "neutral",
    "text": "Mum, should I come now?"
   },
   {
    "id": "sick:17",
    "who": "mother",
    "face": "neutral",
    "text": "I know you have class. It’s up to you."
   },
   {
    "id": "sick:18",
    "who": "",
    "face": "neutral",
    "text": "Back in class, someone gives me a copy of their notes."
   },
   {
    "id": "sick:19",
    "who": "",
    "face": "neutral",
    "text": "She slides it across to me."
   },
   {
    "id": "sick:20",
    "who": "han",
    "face": "neutral",
    "text": "Hand in your translation before you leave today."
   },
   {
    "id": "sick:21",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "If I leave now, I’ll miss the assignment."
   }
  ]
 },
 "sick_0": {
  "title": "Su-hee gets sick",
  "chapter": "NOV",
  "week": 2,
  "slot": "morning",
  "place": null,
  "bg": "street",
  "lines": [
   {
    "id": "sick_0:0",
    "who": "",
    "face": "neutral",
    "text": "I put the notes away and stand up."
   },
   {
    "id": "sick_0:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "It’s my sister. I have to go."
   },
   {
    "id": "sick_0:2",
    "who": "han",
    "face": "neutral",
    "text": "Don’t forget your coat."
   },
   {
    "id": "sick_0:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "National Police Hospital. How many more stops?",
    "thought": true
   },
   {
    "id": "sick_0:4",
    "who": "",
    "face": "neutral",
    "text": "Mum’s sitting there with a shoe in each hand."
   },
   {
    "id": "sick_0:5",
    "who": "mother",
    "face": "neutral",
    "text": "How did you get here so fast?"
   },
   {
    "id": "sick_0:6",
    "who": "eunhee",
    "face": "tense",
    "text": "I was scared, Mum."
   },
   {
    "id": "sick_0:7",
    "who": "",
    "face": "neutral",
    "text": "She puts them down so I can sit."
   }
  ]
 },
 "sick_1": {
  "title": "Su-hee gets sick",
  "chapter": "NOV",
  "week": 2,
  "slot": "morning",
  "place": null,
  "bg": "class",
  "lines": [
   {
    "id": "sick_1:0",
    "who": "",
    "face": "neutral",
    "text": "I set my bag down and start the translation."
   },
   {
    "id": "sick_1:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "How am I supposed to focus on this?",
    "thought": true
   },
   {
    "id": "sick_1:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "I got the first word wrong.",
    "thought": true
   },
   {
    "id": "sick_1:3",
    "who": "",
    "face": "neutral",
    "text": "When I hand in my sheet, Professor Han turns it over."
   },
   {
    "id": "sick_1:4",
    "who": "han",
    "face": "neutral",
    "text": "Eun-hee, you forgot to write your name."
   },
   {
    "id": "sick_1:5",
    "who": "eunhee",
    "face": "neutral",
    "text": "Class is over. Please pick up, Mum.",
    "thought": true
   },
   {
    "id": "sick_1:6",
    "who": "mother",
    "face": "neutral",
    "text": "The operation went well. Su-hee’s resting now."
   },
   {
    "id": "sick_1:7",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I’m relieved. I still wish I’d gone."
   }
  ]
 },
 "ward": {
  "title": "At the ward",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "ward",
  "lines": [
   {
    "id": "ward:0",
    "who": "",
    "face": "neutral",
    "text": "That afternoon, I sit by Su-hee’s bed."
   },
   {
    "id": "ward:1",
    "who": "mother",
    "face": "neutral",
    "text": "The surgery went well. Let her sleep."
   },
   {
    "id": "ward:2",
    "who": "",
    "face": "neutral",
    "text": "I draw her bed. Our coats are on my lap."
   },
   {
    "id": "ward:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "When I was fourteen, my hospital ward was quieter than home."
   },
   {
    "id": "ward:4",
    "who": "",
    "face": "neutral",
    "text": "Su-hee opens one eye."
   },
   {
    "id": "ward:5",
    "who": "suhee",
    "face": "neutral",
    "text": "When you draw me, make sure you get my hair right."
   },
   {
    "id": "ward:6",
    "who": "",
    "face": "neutral",
    "text": "I find them wrapped in paper."
   }
  ]
 },
 "visit_go": {
  "title": "Visit the hospital",
  "chapter": "NOV",
  "week": 2,
  "slot": "weekend",
  "place": null,
  "bg": "ward",
  "lines": [
   {
    "id": "visit_go:0",
    "who": "",
    "face": "neutral",
    "text": "Saturday. Su-hee’s already dressed when I get to the hospital."
   },
   {
    "id": "visit_go:1",
    "who": "suhee",
    "face": "neutral",
    "text": "I can go home! Help me with this button?"
   },
   {
    "id": "visit_go:2",
    "who": "",
    "face": "neutral",
    "text": "I fasten the one at her waist."
   },
   {
    "id": "visit_go:3",
    "who": "mother",
    "face": "neutral",
    "text": "Give me the bag. You two wait here."
   },
   {
    "id": "visit_go:4",
    "who": "",
    "face": "neutral",
    "text": "Mother goes to the desk with Su-hee’s papers."
   },
   {
    "id": "visit_go:5",
    "who": "",
    "face": "neutral",
    "text": "She reaches for my notebook."
   },
   {
    "id": "visit_go:6",
    "who": "suhee",
    "face": "neutral",
    "text": "What did you draw when I was in bed on Monday?"
   },
   {
    "id": "visit_go:7",
    "who": "",
    "face": "neutral",
    "text": "I show her the drawing of her bed."
   },
   {
    "id": "visit_go:8",
    "who": "suhee",
    "face": "smile",
    "text": "Is that my ear?"
   },
   {
    "id": "visit_go:9",
    "who": "eunhee",
    "face": "neutral",
    "text": "You kept rolling over."
   },
   {
    "id": "visit_go:10",
    "who": "suhee",
    "face": "neutral",
    "text": "I was trying to see you."
   },
   {
    "id": "visit_go:11",
    "who": "",
    "face": "neutral",
    "text": "She looks at the page again."
   },
   {
    "id": "visit_go:12",
    "who": "suhee",
    "face": "neutral",
    "text": "You always get my hair right."
   },
   {
    "id": "visit_go:13",
    "who": "suhee",
    "face": "neutral",
    "text": "Next time you draw me, let me look at you."
   },
   {
    "id": "visit_go:14",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I write her words under the drawing."
   },
   {
    "id": "visit_go:15",
    "who": "",
    "face": "neutral",
    "text": "Mother calls us from the lift."
   },
   {
    "id": "visit_go:16",
    "who": "",
    "face": "neutral",
    "text": "Su-hee holds my arm until we’re outside."
   },
   {
    "id": "visit_go:17",
    "who": "",
    "face": "neutral",
    "text": "Then she asks for her earrings."
   }
  ]
 },
 "visit_stay": {
  "title": "Visit the hospital",
  "chapter": "NOV",
  "week": 2,
  "slot": "weekend",
  "place": null,
  "bg": "ward",
  "lines": [
   {
    "id": "visit_stay:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "My first visit. Is Su-hee still asleep?",
    "thought": true
   },
   {
    "id": "visit_stay:1",
    "who": "",
    "face": "neutral",
    "text": "Mother is picking the white threads off a tangerine."
   },
   {
    "id": "visit_stay:2",
    "who": "mother",
    "face": "neutral",
    "text": "She’s doing better. She can go home today."
   },
   {
    "id": "visit_stay:3",
    "who": "",
    "face": "neutral",
    "text": "She doesn’t look up."
   },
   {
    "id": "visit_stay:4",
    "who": "eunhee",
    "face": "neutral",
    "text": "I brought her clean socks."
   },
   {
    "id": "visit_stay:5",
    "who": "mother",
    "face": "neutral",
    "text": "Put them with the others."
   },
   {
    "id": "visit_stay:6",
    "who": "",
    "face": "neutral",
    "text": "There are five pairs in the drawer."
   },
   {
    "id": "visit_stay:7",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I remember the quiet of my own hospital stay at fourteen."
   },
   {
    "id": "visit_stay:8",
    "who": "",
    "face": "neutral",
    "text": "I sit down and draw the back of her head."
   },
   {
    "id": "visit_stay:9",
    "who": "",
    "face": "neutral",
    "text": "Mother puts half the tangerine on my knee."
   },
   {
    "id": "visit_stay:10",
    "who": "",
    "face": "neutral",
    "text": "I finish the pillow. Visiting hours are nearly over."
   },
   {
    "id": "visit_stay:11",
    "who": "",
    "face": "neutral",
    "text": "At the door I hear my sister clear her throat."
   },
   {
    "id": "visit_stay:12",
    "who": "suhee",
    "face": "neutral",
    "text": "Did you get my good side?"
   },
   {
    "id": "visit_stay:13",
    "who": "eunhee",
    "face": "neutral",
    "text": "I thought you were asleep."
   },
   {
    "id": "visit_stay:14",
    "who": "suhee",
    "face": "neutral",
    "text": "Next time you draw me, let me look at you."
   },
   {
    "id": "visit_stay:15",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I write her words under the drawing."
   },
   {
    "id": "visit_stay:16",
    "who": "",
    "face": "neutral",
    "text": "She turns towards me. The pillow has left a crease on her cheek."
   },
   {
    "id": "visit_stay:17",
    "who": "",
    "face": "neutral",
    "text": "I sit back down."
   }
  ]
 },
 "final": {
  "title": "Finals",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "class",
  "lines": [
   {
    "id": "final:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "{finals}",
    "thought": true
   },
   {
    "id": "final:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "Hanmun first. Then Confucian Studies and English.",
    "thought": true
   },
   {
    "id": "final:2",
    "who": "han",
    "face": "neutral",
    "text": "If the line has two meanings, write both."
   },
   {
    "id": "final:3",
    "who": "",
    "face": "neutral",
    "text": "There’s only room for one answer, so I turn the paper sideways."
   },
   {
    "id": "final:4",
    "who": "",
    "face": "neutral",
    "text": "By the second exam, the windows have steamed over."
   },
   {
    "id": "final:5",
    "who": "eunhee",
    "face": "neutral",
    "text": "Explain a family ceremony. I’ll use Chuseok.",
    "thought": true
   },
   {
    "id": "final:6",
    "who": "",
    "face": "neutral",
    "text": "I draw our table to remember who sits where."
   },
   {
    "id": "final:7",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I can picture everyone at the table. Except Mum. She was cooking."
   },
   {
    "id": "final:8",
    "who": "eunhee",
    "face": "neutral",
    "text": "English. Last one.",
    "thought": true
   },
   {
    "id": "final:9",
    "who": "yun",
    "face": "neutral",
    "text": "Student numbers on both sheets, please."
   },
   {
    "id": "final:10",
    "who": "eunhee",
    "face": "neutral",
    "text": "A new English passage. What a relief.",
    "thought": true
   },
   {
    "id": "final:11",
    "who": "",
    "face": "neutral",
    "text": "I start with the shortest one."
   },
   {
    "id": "final:12",
    "who": "",
    "face": "neutral",
    "text": "I hand in my paper."
   },
   {
    "id": "final:13",
    "who": "",
    "face": "neutral",
    "text": "Downstairs, someone is asking what everyone got for number six."
   },
   {
    "id": "final:14",
    "who": "",
    "face": "neutral",
    "text": "I button my coat and go outside."
   }
  ]
 },
 "bridge": {
  "title": "The bridge",
  "chapter": "DEC",
  "week": 1,
  "slot": "weekend",
  "place": null,
  "bg": "bridge",
  "lines": [
   {
    "id": "bridge:0",
    "who": "",
    "face": "neutral",
    "text": "Saturday. Su-hee’s waiting by the river in Apgujeong."
   },
   {
    "id": "bridge:1",
    "who": "",
    "face": "neutral",
    "text": "She has her work shoes in a little cloth bag."
   },
   {
    "id": "bridge:2",
    "who": "suhee",
    "face": "neutral",
    "text": "You said you’d be here at four."
   },
   {
    "id": "bridge:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "Sorry I’m late. The bus took forever."
   },
   {
    "id": "bridge:4",
    "who": "suhee",
    "face": "neutral",
    "text": "I know. I saw three come the other way."
   },
   {
    "id": "bridge:5",
    "who": "",
    "face": "neutral",
    "text": "We walk along the Han River towards Seongsu Bridge."
   },
   {
    "id": "bridge:6",
    "who": "",
    "face": "neutral",
    "text": "Cars cross the rebuilt bridge with their headlights on."
   },
   {
    "id": "bridge:7",
    "who": "",
    "face": "neutral",
    "text": "The wind keeps lifting one corner of her collar."
   },
   {
    "id": "bridge:8",
    "who": "eunhee",
    "face": "neutral",
    "text": "Does your side still hurt?"
   },
   {
    "id": "bridge:9",
    "who": "suhee",
    "face": "neutral",
    "text": "No. I’m back at work full time."
   },
   {
    "id": "bridge:10",
    "who": "suhee",
    "face": "neutral",
    "text": "Now it’s my feet that hurt."
   },
   {
    "id": "bridge:11",
    "who": "",
    "face": "neutral",
    "text": "We sit on a bench. She tucks the bag under it."
   },
   {
    "id": "bridge:12",
    "who": "",
    "face": "neutral",
    "text": "I find my hospital sketch and read Su-hee’s words."
   },
   {
    "id": "bridge:13",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "Next time you draw me, let me look at you."
   },
   {
    "id": "bridge:14",
    "who": "eunhee",
    "face": "neutral",
    "text": "You said you wanted to face me next time. Can I draw you now?"
   },
   {
    "id": "bridge:15",
    "who": "suhee",
    "face": "smile",
    "text": "Sure. I’m already sitting down."
   },
   {
    "id": "bridge:16",
    "who": "",
    "face": "neutral",
    "text": "She turns. For a while I can only draw her collar."
   },
   {
    "id": "bridge:17",
    "who": "suhee",
    "face": "neutral",
    "text": "Can I blink?"
   },
   {
    "id": "bridge:18",
    "who": "eunhee",
    "face": "smile",
    "text": "Please do."
   },
   {
    "id": "bridge:19",
    "who": "",
    "face": "neutral",
    "text": "By the time I get to her mouth, the smile has gone."
   },
   {
    "id": "bridge:20",
    "who": "",
    "face": "neutral",
    "text": "A letter falls out of my notebook."
   },
   {
    "id": "bridge:21",
    "who": "suhee",
    "face": "neutral",
    "text": "Is that a letter?"
   },
   {
    "id": "bridge:22",
    "who": "eunhee",
    "face": "neutral",
    "text": "It’s for Young-ji. She was my teacher when I was fourteen."
   },
   {
    "id": "bridge:23",
    "who": "eunhee",
    "face": "neutral",
    "text": "I wanted to thank her for the sketchbook.",
    "thought": false
   },
   {
    "id": "bridge:24",
    "who": "eunhee",
    "face": "neutral",
    "text": "Young-ji died when this bridge collapsed five years ago.",
    "thought": true
   },
   {
    "id": "bridge:25",
    "who": "suhee",
    "face": "neutral",
    "text": "Do you want me to read it?"
   },
   {
    "id": "bridge:26",
    "who": "eunhee",
    "face": "neutral",
    "text": "Maybe later."
   },
   {
    "id": "bridge:27",
    "who": "",
    "face": "neutral",
    "text": "She turns towards the water and sits on her hands."
   },
   {
    "id": "bridge:28",
    "who": "",
    "face": "neutral",
    "text": "I flatten the note against the cover of my book."
   },
   {
    "id": "bridge:29",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "What else would I tell her today?"
   }
  ]
 },
 "bridge_0": {
  "title": "The bridge",
  "chapter": "DEC",
  "week": 1,
  "slot": "weekend",
  "place": null,
  "bg": "bridge",
  "lines": [
   {
    "id": "bridge_0:0",
    "who": "",
    "face": "neutral",
    "text": "Su-hee tips her head to see what I’ve written."
   },
   {
    "id": "bridge_0:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "Look at me, Su-hee. I want to finish your drawing."
   },
   {
    "id": "bridge_0:2",
    "who": "",
    "face": "neutral",
    "text": "I fold the letter and start drawing her smile again."
   },
   {
    "id": "bridge_0:3",
    "who": "",
    "face": "neutral",
    "text": "This time she shows her teeth."
   }
  ]
 },
 "bridge_1": {
  "title": "The bridge",
  "chapter": "DEC",
  "week": 1,
  "slot": "weekend",
  "place": null,
  "bg": "bridge",
  "lines": [
   {
    "id": "bridge_1:0",
    "who": "",
    "face": "neutral",
    "text": "I fold the note along its old creases."
   },
   {
    "id": "bridge_1:1",
    "who": "suhee",
    "face": "neutral",
    "text": "What are you drawing down there?"
   },
   {
    "id": "bridge_1:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "The bench. I want to draw your work shoes too."
   },
   {
    "id": "bridge_1:3",
    "who": "",
    "face": "neutral",
    "text": "She nudges the little cloth bag out where I can see it."
   }
  ]
 },
 "bridge_2": {
  "title": "The bridge",
  "chapter": "DEC",
  "week": 1,
  "slot": "weekend",
  "place": null,
  "bg": "bridge",
  "lines": [
   {
    "id": "bridge_2:0",
    "who": "",
    "face": "neutral",
    "text": "I show Su-hee what I just wrote."
   },
   {
    "id": "bridge_2:1",
    "who": "",
    "face": "neutral",
    "text": "She reads it twice, then folds it carefully in half."
   },
   {
    "id": "bridge_2:2",
    "who": "suhee",
    "face": "neutral",
    "text": "Of course I waited for you. I knew you’d come."
   },
   {
    "id": "bridge_2:3",
    "who": "",
    "face": "neutral",
    "text": "She runs a nail along the fold and hands it back."
   }
  ]
 },
 "class0": {
  "title": "Toegye Hall",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "class",
  "bg": "class",
  "lines": [
   {
    "id": "class0:0",
    "who": "",
    "face": "neutral",
    "text": "Professor Han leaves a blank in the middle of the sentence."
   },
   {
    "id": "class0:1",
    "who": "han",
    "face": "neutral",
    "text": "Who’s going home in this sentence?"
   },
   {
    "id": "class0:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "The son."
   },
   {
    "id": "class0:3",
    "who": "han",
    "face": "neutral",
    "text": "What if it’s the mother instead?"
   },
   {
    "id": "class0:4",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "Then the whole last line changes."
   }
  ]
 },
 "class1": {
  "title": "Toegye Hall",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "class",
  "bg": "class",
  "lines": [
   {
    "id": "class1:0",
    "who": "",
    "face": "neutral",
    "text": "Professor Yun hands back our English exercises face down."
   },
   {
    "id": "class1:1",
    "who": "yun",
    "face": "neutral",
    "text": "Here’s your homework. Your mark is at the top."
   },
   {
    "id": "class1:2",
    "who": "",
    "face": "neutral",
    "text": "A boy holds his sheet up to the window."
   },
   {
    "id": "class1:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I’ll check my grade when I’m alone."
   }
  ]
 },
 "class2": {
  "title": "Toegye Hall",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "class",
  "bg": "class",
  "lines": [
   {
    "id": "class2:0",
    "who": "",
    "face": "neutral",
    "text": "A piece of chalk snaps in Professor Han’s hand."
   },
   {
    "id": "class2:1",
    "who": "han",
    "face": "neutral",
    "text": "Where did I stop?"
   },
   {
    "id": "class2:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "Three different answers. Which page are we on?",
    "thought": true
   },
   {
    "id": "class2:3",
    "who": "han",
    "face": "smile",
    "text": "Never mind. Let’s start that sentence again."
   }
  ]
 },
 "library0": {
  "title": "Central library",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "library",
  "bg": "reading",
  "lines": [
   {
    "id": "library0:0",
    "who": "",
    "face": "neutral",
    "text": "Someone erased a whole paragraph of notes in the margin."
   },
   {
    "id": "library0:1",
    "who": "",
    "face": "neutral",
    "text": "I tilt the book until I can see the marks the pencil left."
   },
   {
    "id": "library0:2",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "Ten minutes on one sentence. I need a break."
   }
  ]
 },
 "library1": {
  "title": "Central library",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "library",
  "bg": "reading",
  "lines": [
   {
    "id": "library1:0",
    "who": "",
    "face": "neutral",
    "text": "The girl opposite me ties up her hair with a rubber band."
   },
   {
    "id": "library1:1",
    "who": "",
    "face": "neutral",
    "text": "We both turn a page at the same time."
   },
   {
    "id": "library1:2",
    "who": "",
    "face": "neutral",
    "text": "Then she turns two more."
   },
   {
    "id": "library1:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "My neck hurts."
   }
  ]
 },
 "library2": {
  "title": "Central library",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "library",
  "bg": "reading",
  "lines": [
   {
    "id": "library2:0",
    "who": "",
    "face": "neutral",
    "text": "I copy the English words onto slips of paper."
   },
   {
    "id": "library2:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "Do I still remember these words?",
    "thought": true
   },
   {
    "id": "library2:2",
    "who": "",
    "face": "neutral",
    "text": "I shuffle them under the desk."
   },
   {
    "id": "library2:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I’ll remember these three."
   }
  ]
 },
 "cafeteria0": {
  "title": "Cafeteria",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "cafeteria",
  "bg": "dining",
  "lines": [
   {
    "id": "cafeteria0:0",
    "who": "",
    "face": "neutral",
    "text": "The woman with the ladle sees me looking into the pot."
   },
   {
    "id": "cafeteria0:1",
    "who": "",
    "face": "neutral",
    "text": "She fishes out another potato."
   },
   {
    "id": "cafeteria0:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "I like the sound that stamp makes.",
    "thought": true
   }
  ]
 },
 "cafeteria1": {
  "title": "Cafeteria",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "cafeteria",
  "bg": "dining",
  "lines": [
   {
    "id": "cafeteria1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Every chair has a bag on it. Where is everyone?",
    "thought": true
   },
   {
    "id": "cafeteria1:1",
    "who": "",
    "face": "neutral",
    "text": "I sit at the end next to a red bag."
   },
   {
    "id": "cafeteria1:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "I guess I’m eating alone.",
    "thought": true
   }
  ]
 },
 "cafeteria2": {
  "title": "Cafeteria",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "cafeteria",
  "bg": "dining",
  "lines": [
   {
    "id": "cafeteria2:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Someone left an egg to save this seat.",
    "thought": true
   },
   {
    "id": "cafeteria2:1",
    "who": "",
    "face": "neutral",
    "text": "A boy comes running back for it."
   },
   {
    "id": "cafeteria2:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "I guess I’ll find another table.",
    "thought": true
   },
   {
    "id": "cafeteria2:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I bow too."
   }
  ]
 },
 "hall0": {
  "title": "Myeongnyundang",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "hall",
  "bg": "season",
  "lines": [
   {
    "id": "hall0:0",
    "who": "",
    "face": "neutral",
    "text": "I sit where I can see both ginkgo trees."
   },
   {
    "id": "hall0:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "Can I fit both trees in one photo?",
    "thought": true
   },
   {
    "id": "hall0:2",
    "who": "",
    "face": "neutral",
    "text": "He takes another step."
   },
   {
    "id": "hall0:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "I’ll have to step back.",
    "thought": true
   }
  ]
 },
 "hall1": {
  "title": "Myeongnyundang",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "hall",
  "bg": "season",
  "lines": [
   {
    "id": "hall1:0",
    "who": "",
    "face": "neutral",
    "text": "A row of sparrows sits along the roof of the old lecture hall."
   },
   {
    "id": "hall1:1",
    "who": "",
    "face": "neutral",
    "text": "I count the gaps between them."
   },
   {
    "id": "hall1:2",
    "who": "",
    "face": "neutral",
    "text": "One hops sideways and closes a gap."
   },
   {
    "id": "hall1:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I could sit here for a while."
   }
  ]
 },
 "hall2": {
  "title": "Myeongnyundang",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "hall",
  "bg": "season",
  "lines": [
   {
    "id": "hall2:0",
    "who": "",
    "face": "neutral",
    "text": "I try to draw the spot where the ginkgo trunk splits in two."
   },
   {
    "id": "hall2:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "Why can’t I get that branch right?",
    "thought": true
   },
   {
    "id": "hall2:2",
    "who": "",
    "face": "neutral",
    "text": "I turn the paper upside down."
   },
   {
    "id": "hall2:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "There. Now the bend looks right."
   }
  ]
 },
 "shrine0": {
  "title": "Daeseongjeon",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "shrine",
  "bg": "shrine",
  "lines": [
   {
    "id": "shrine0:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "It’s so quiet here.",
    "thought": true
   },
   {
    "id": "shrine0:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "I can hear a broom on the other side.",
    "thought": true
   },
   {
    "id": "shrine0:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "I can hear myself breathe.",
    "thought": true
   }
  ]
 },
 "shrine1": {
  "title": "Daeseongjeon",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "shrine",
  "bg": "shrine",
  "lines": [
   {
    "id": "shrine1:0",
    "who": "",
    "face": "neutral",
    "text": "Outside the shrine, a little boy starts walking on tiptoe."
   },
   {
    "id": "shrine1:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "Does everyone try to tiptoe here?",
    "thought": true
   },
   {
    "id": "shrine1:2",
    "who": "",
    "face": "neutral",
    "text": "They go by holding hands."
   }
  ]
 },
 "shrine2": {
  "title": "Daeseongjeon",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "shrine",
  "bg": "shrine",
  "lines": [
   {
    "id": "shrine2:0",
    "who": "",
    "face": "neutral",
    "text": "I stop at the edge of the courtyard."
   },
   {
    "id": "shrine2:1",
    "who": "",
    "face": "neutral",
    "text": "The wind lifts the hair off the back of my neck."
   },
   {
    "id": "shrine2:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "My ears are cold.",
    "thought": true
   }
  ]
 },
 "club0": {
  "title": "Sketch club",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "club",
  "bg": "club",
  "lines": [
   {
    "id": "club0:0",
    "who": "seonu",
    "face": "neutral",
    "text": "Anyone want to model for us? Just your hand."
   },
   {
    "id": "club0:1",
    "who": "",
    "face": "neutral",
    "text": "I put mine on the table."
   },
   {
    "id": "club0:2",
    "who": "",
    "face": "neutral",
    "text": "Six people start drawing my hand at once."
   },
   {
    "id": "club0:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "What am I supposed to do with my thumb?"
   }
  ]
 },
 "club1": {
  "title": "Sketch club",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "club",
  "bg": "club",
  "lines": [
   {
    "id": "club1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "We’re drawing the same kettle. Why do ours look so different?",
    "thought": true
   },
   {
    "id": "club1:1",
    "who": "seonu",
    "face": "smile",
    "text": "Where’s the dent?"
   },
   {
    "id": "club1:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "It’s facing you."
   },
   {
    "id": "club1:3",
    "who": "",
    "face": "neutral",
    "text": "We trade stools."
   }
  ]
 },
 "club2": {
  "title": "Sketch club",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "club",
  "bg": "club",
  "lines": [
   {
    "id": "club2:0",
    "who": "",
    "face": "neutral",
    "text": "Seon-u peels a long curl of wood off a pencil."
   },
   {
    "id": "club2:1",
    "who": "seonu",
    "face": "neutral",
    "text": "Try the side of your pencil for hair."
   },
   {
    "id": "club2:2",
    "who": "",
    "face": "neutral",
    "text": "I try it on a sketch of the back of someone’s head."
   },
   {
    "id": "club2:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I can draw a whole fringe in one stroke."
   }
  ]
 },
 "home0": {
  "title": "Lodgings",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "home",
  "bg": "dorm",
  "lines": [
   {
    "id": "home0:0",
    "who": "",
    "face": "neutral",
    "text": "I take off my socks and lie down on the floor."
   },
   {
    "id": "home0:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "My socks are too tight.",
    "thought": true
   },
   {
    "id": "home0:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "Just five more minutes.",
    "thought": true
   }
  ]
 },
 "home1": {
  "title": "Lodgings",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "home",
  "bg": "dorm",
  "lines": [
   {
    "id": "home1:0",
    "who": "",
    "face": "neutral",
    "text": "I wash a handkerchief in the basin."
   },
   {
    "id": "home1:1",
    "who": "",
    "face": "neutral",
    "text": "The water goes grey, then clear."
   },
   {
    "id": "home1:2",
    "who": "",
    "face": "neutral",
    "text": "I press the handkerchief flat against the tile with both hands."
   },
   {
    "id": "home1:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I miss hanging the washing outside with Mum."
   }
  ]
 },
 "home2": {
  "title": "Lodgings",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "home",
  "bg": "dorm",
  "lines": [
   {
    "id": "home2:0",
    "who": "",
    "face": "neutral",
    "text": "I put on a cassette and turn the volume down."
   },
   {
    "id": "home2:1",
    "who": "",
    "face": "neutral",
    "text": "The tape runs out halfway through a song."
   },
   {
    "id": "home2:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "I know every song on this tape.",
    "thought": true
   },
   {
    "id": "home2:3",
    "who": "",
    "face": "neutral",
    "text": "I leave the tape where it stopped."
   }
  ]
 },
 "gate0": {
  "title": "Main gate",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "gate",
  "bg": "street",
  "lines": [
   {
    "id": "gate0:0",
    "who": "",
    "face": "neutral",
    "text": "At the main gate I dial the shop from a payphone."
   },
   {
    "id": "gate0:1",
    "who": "mother",
    "face": "neutral",
    "text": "Hold on. I’ve got flour on my hands."
   },
   {
    "id": "gate0:2",
    "who": "",
    "face": "neutral",
    "text": "She puts the receiver down beside the mill."
   },
   {
    "id": "gate0:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I can tell by the sound when the mill is about to stop."
   }
  ]
 },
 "gate1": {
  "title": "Main gate",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "gate",
  "bg": "street",
  "lines": [
   {
    "id": "gate1:0",
    "who": "",
    "face": "neutral",
    "text": "As I talk to Father, I notice a knot in the phone cord."
   },
   {
    "id": "gate1:1",
    "who": "father",
    "face": "neutral",
    "text": "Still climbing that hill every day?"
   },
   {
    "id": "gate1:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "Only on the way up."
   },
   {
    "id": "gate1:3",
    "who": "",
    "face": "neutral",
    "text": "There’s a small cough at the other end."
   },
   {
    "id": "gate1:4",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I think he laughed."
   }
  ]
 },
 "gate2": {
  "title": "Main gate",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "gate",
  "bg": "street",
  "lines": [
   {
    "id": "gate2:0",
    "who": "",
    "face": "neutral",
    "text": "I ring home. A bus pulls up by the gate."
   },
   {
    "id": "gate2:1",
    "who": "mother",
    "face": "neutral",
    "text": "I hear a bus. Are you on your way home?"
   },
   {
    "id": "gate2:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "No, I’m still here by the gate."
   },
   {
    "id": "gate2:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "I wonder where everyone’s going.",
    "thought": true
   }
  ]
 },
 "karaoke0": {
  "title": "Back-gate noraebang",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "karaoke",
  "bg": "karaoke",
  "lines": [
   {
    "id": "karaoke0:0",
    "who": "",
    "face": "neutral",
    "text": "The microphone smells of someone’s hand cream."
   },
   {
    "id": "karaoke0:1",
    "who": "",
    "face": "neutral",
    "text": "I pick a song I know all the way through."
   },
   {
    "id": "karaoke0:2",
    "who": "",
    "face": "neutral",
    "text": "Halfway in, I shut my eyes."
   },
   {
    "id": "karaoke0:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "How did I forget my favourite part?"
   }
  ]
 },
 "karaoke1": {
  "title": "Back-gate noraebang",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "karaoke",
  "bg": "karaoke",
  "lines": [
   {
    "id": "karaoke1:0",
    "who": "",
    "face": "neutral",
    "text": "There’s a tambourine wedged behind the sofa."
   },
   {
    "id": "karaoke1:1",
    "who": "",
    "face": "neutral",
    "text": "I shake it once during the long piano part."
   },
   {
    "id": "karaoke1:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "Was that an answer from next door?",
    "thought": true
   }
  ]
 },
 "karaoke2": {
  "title": "Back-gate noraebang",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "karaoke",
  "bg": "karaoke",
  "lines": [
   {
    "id": "karaoke2:0",
    "who": "",
    "face": "neutral",
    "text": "I lower the key by two steps."
   },
   {
    "id": "karaoke2:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "I can finally hit that note!",
    "thought": true
   },
   {
    "id": "karaoke2:2",
    "who": "",
    "face": "neutral",
    "text": "I hold the note until the video starts over."
   }
  ]
 },
 "cafe0": {
  "title": "Coffee shop",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "cafe",
  "bg": "cafe",
  "lines": [
   {
    "id": "cafe0:0",
    "who": "",
    "face": "neutral",
    "text": "The coffee comes in a cup with a thin gold rim."
   },
   {
    "id": "cafe0:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "All the gold’s worn off the rim.",
    "thought": true
   },
   {
    "id": "cafe0:2",
    "who": "",
    "face": "neutral",
    "text": "I turn the handle and drink from there."
   }
  ]
 },
 "cafe1": {
  "title": "Coffee shop",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "cafe",
  "bg": "cafe",
  "lines": [
   {
    "id": "cafe1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "I wonder who she’s waiting for.",
    "thought": true
   },
   {
    "id": "cafe1:1",
    "who": "",
    "face": "neutral",
    "text": "She takes the pins out of her hair one by one."
   },
   {
    "id": "cafe1:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "She’s been looking at the door for ten minutes.",
    "thought": true
   }
  ]
 },
 "cafe2": {
  "title": "Coffee shop",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "cafe",
  "bg": "cafe",
  "lines": [
   {
    "id": "cafe2:0",
    "who": "",
    "face": "neutral",
    "text": "I draw the sugar bowl on a paper napkin."
   },
   {
    "id": "cafe2:1",
    "who": "",
    "face": "neutral",
    "text": "A drop of coffee spreads across the lid I’ve drawn."
   },
   {
    "id": "cafe2:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "Please stop there…",
    "thought": true
   },
   {
    "id": "cafe2:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "Oh no. Coffee all over the sugar bowl."
   }
  ]
 },
 "pc0": {
  "title": "PC bang",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "pc",
  "bg": "pc",
  "lines": [
   {
    "id": "pc0:0",
    "who": "",
    "face": "neutral",
    "text": "A boy beside me is playing StarCraft."
   },
   {
    "id": "pc0:1",
    "who": "",
    "face": "neutral",
    "text": "He hits the keys with his left hand without looking down."
   },
   {
    "id": "pc0:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "Can I type my name without looking?",
    "thought": true
   },
   {
    "id": "pc0:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "Almost."
   }
  ]
 },
 "pc1": {
  "title": "PC bang",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "pc",
  "bg": "pc",
  "lines": [
   {
    "id": "pc1:0",
    "who": "",
    "face": "neutral",
    "text": "I open the paint program and try drawing with the mouse."
   },
   {
    "id": "pc1:1",
    "who": "",
    "face": "neutral",
    "text": "My first line goes straight up the wall of a house."
   },
   {
    "id": "pc1:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "I meant to draw a roof. That looks like a chimney.",
    "thought": true
   },
   {
    "id": "pc1:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "Maybe it just needs smoke.",
    "thought": true
   }
  ]
 },
 "pc2": {
  "title": "PC bang",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "pc",
  "bg": "pc",
  "lines": [
   {
    "id": "pc2:0",
    "who": "",
    "face": "neutral",
    "text": "The man at the counter hands me a pair of headphones."
   },
   {
    "id": "pc2:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "These headphones only work on one side.",
    "thought": true
   },
   {
    "id": "pc2:2",
    "who": "",
    "face": "neutral",
    "text": "I put the good side over the ear nearest the boys."
   },
   {
    "id": "pc2:3",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "At least I can’t hear the boys next to me."
   }
  ]
 },
 "station0": {
  "title": "Hyehwa station",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "station",
  "bg": "street",
  "lines": [
   {
    "id": "station0:0",
    "who": "",
    "face": "neutral",
    "text": "A train pulls into Hyehwa station below me while I’m calling home."
   },
   {
    "id": "station0:1",
    "who": "mother",
    "face": "neutral",
    "text": "What was that?"
   },
   {
    "id": "station0:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "The train on Line Four."
   },
   {
    "id": "station0:3",
    "who": "mother",
    "face": "neutral",
    "text": "I thought you were running the bath."
   }
  ]
 },
 "station1": {
  "title": "Hyehwa station",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "station",
  "bg": "street",
  "lines": [
   {
    "id": "station1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Dad’s still taking orders.",
    "thought": true
   },
   {
    "id": "station1:1",
    "who": "",
    "face": "neutral",
    "text": "He repeats the address slowly."
   },
   {
    "id": "station1:2",
    "who": "",
    "face": "neutral",
    "text": "I trace the address with my finger on the payphone shelf."
   },
   {
    "id": "station1:3",
    "who": "father",
    "face": "neutral",
    "text": "All right, Eun-hee. I’m back."
   }
  ]
 },
 "station2": {
  "title": "Hyehwa station",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": "station",
  "bg": "street",
  "lines": [
   {
    "id": "station2:0",
    "who": "",
    "face": "neutral",
    "text": "The woman waiting for the phone has a suitcase between her feet."
   },
   {
    "id": "station2:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "Mum, someone’s waiting for the phone."
   },
   {
    "id": "station2:2",
    "who": "mother",
    "face": "neutral",
    "text": "Just tell me what you ate."
   },
   {
    "id": "station2:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "Rice. What else did I eat?",
    "thought": false
   }
  ]
 },
 "tutor0": {
  "title": "Tutoring a Daechi kid",
  "chapter": "SEP",
  "week": 2,
  "slot": "afternoon",
  "place": "tutor",
  "bg": "tutor",
  "lines": [
   {
    "id": "tutor0:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Did you make that paper propeller?"
   },
   {
    "id": "tutor0:1",
    "who": "dong",
    "face": "neutral",
    "text": "It turns if you blow here."
   },
   {
    "id": "tutor0:2",
    "who": "",
    "face": "neutral",
    "text": "His mother looks in from the hall."
   },
   {
    "id": "tutor0:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "{lesson}",
    "thought": true
   },
   {
    "id": "tutor0:4",
    "who": "",
    "face": "neutral",
    "text": "When she shuts the door, the propeller turns a little."
   }
  ]
 },
 "tutor1": {
  "title": "Tutoring a Daechi kid",
  "chapter": "SEP",
  "week": 2,
  "slot": "afternoon",
  "place": "tutor",
  "bg": "tutor",
  "lines": [
   {
    "id": "tutor1:0",
    "who": "",
    "face": "neutral",
    "text": "Dong-hyeon has drawn a small wheel in the margin of every page."
   },
   {
    "id": "tutor1:1",
    "who": "dong",
    "face": "neutral",
    "text": "Look. Flip the pages."
   },
   {
    "id": "tutor1:2",
    "who": "",
    "face": "neutral",
    "text": "As I flip the pages, the wheels spin all the way to chapter six."
   },
   {
    "id": "tutor1:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "{lesson}",
    "thought": true
   }
  ]
 },
 "tutor2": {
  "title": "Tutoring a Daechi kid",
  "chapter": "SEP",
  "week": 2,
  "slot": "afternoon",
  "place": "tutor",
  "bg": "tutor",
  "lines": [
   {
    "id": "tutor2:0",
    "who": "",
    "face": "neutral",
    "text": "Dong-hyeon’s mother sets down two plates of sliced pear."
   },
   {
    "id": "tutor2:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "Do these pieces fit together?"
   },
   {
    "id": "tutor2:2",
    "who": "dong",
    "face": "neutral",
    "text": "Like gears. See?"
   },
   {
    "id": "tutor2:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "{lesson}",
    "thought": true
   },
   {
    "id": "tutor2:4",
    "who": "",
    "face": "neutral",
    "text": "When I leave, my pear is still there."
   }
  ]
 },
 "poster": {
  "title": "Still life, Thursdays",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "poster:0",
    "who": "",
    "face": "neutral",
    "text": "A hand sticks out from behind the cafeteria noticeboard."
   },
   {
    "id": "poster:1",
    "who": "seonu",
    "face": "neutral",
    "text": "Can you hold this sketch club poster for me?"
   },
   {
    "id": "poster:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "A sketch club? Here?",
    "thought": true
   },
   {
    "id": "poster:3",
    "who": "",
    "face": "neutral",
    "text": "Someone has drawn a bowl of noodles in blue ink."
   },
   {
    "id": "poster:4",
    "who": "eunhee",
    "face": "neutral",
    "text": "You drew noodles but forgot the chopsticks."
   },
   {
    "id": "poster:5",
    "who": "seonu",
    "face": "smile",
    "text": "Here’s my pen. Add them!"
   },
   {
    "id": "poster:6",
    "who": "",
    "face": "neutral",
    "text": "Seon-u, a senior in the club, holds out the pen."
   },
   {
    "id": "poster:7",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I’d better draw them beside the bowl."
   }
  ]
 },
 "rite": {
  "title": "Seokjeon Daeje",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "rite:0",
    "who": "",
    "face": "neutral",
    "text": "Two students by the shrine are practising a bow."
   },
   {
    "id": "rite:1",
    "who": "",
    "face": "neutral",
    "text": "One has to start again. His sleeve catches on his watch."
   },
   {
    "id": "rite:2",
    "who": "han",
    "face": "neutral",
    "text": "They’re practising for the autumn ceremony."
   },
   {
    "id": "rite:3",
    "who": "han",
    "face": "neutral",
    "text": "석전대제 (Seokjeon Daeje). It honours Confucius and other teachers."
   },
   {
    "id": "rite:4",
    "who": "",
    "face": "neutral",
    "text": "I watch from the edge of the courtyard."
   },
   {
    "id": "rite:5",
    "who": "",
    "face": "neutral",
    "text": "The student takes off his watch and puts it in his shoe."
   },
   {
    "id": "rite:6",
    "who": "eunhee",
    "face": "neutral",
    "text": "How do they all move at the same time?",
    "thought": true
   }
  ]
 },
 "mentor": {
  "title": "Under the ginkgos",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "mentor:0",
    "who": "",
    "face": "neutral",
    "text": "Professor Han finds me drawing the people under the ginkgos."
   },
   {
    "id": "mentor:1",
    "who": "han",
    "face": "neutral",
    "text": "Do you know all the people you’re drawing?"
   },
   {
    "id": "mentor:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "Only the backs of their heads."
   },
   {
    "id": "mentor:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "Young-ji taught me this when I was fourteen.",
    "thought": true
   },
   {
    "id": "mentor:4",
    "who": "",
    "memoryLabel": "Remembering Young-ji · 1994",
    "face": "neutral",
    "text": "相識滿天下 知心能幾人 · Many people know your face, but how many know your heart?"
   },
   {
    "id": "mentor:5",
    "who": "eunhee",
    "face": "neutral",
    "text": "My old teacher sent me a sketchbook once."
   },
   {
    "id": "mentor:6",
    "who": "han",
    "face": "neutral",
    "text": "Do you still show her your drawings?"
   },
   {
    "id": "mentor:7",
    "who": "",
    "face": "neutral",
    "text": "I turn the pencil over in my hand."
   },
   {
    "id": "mentor:8",
    "who": "eunhee",
    "face": "neutral",
    "text": "She died the year I was fourteen."
   },
   {
    "id": "mentor:wait",
    "who": "",
    "face": "neutral",
    "text": "Professor Han sits down beside me. We watch the students pass."
   },
   {
    "id": "mentor:9",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "지심 (jisim) · 知心 · People who know my heart."
   }
  ]
 },
 "festival": {
  "title": "The festival",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "festival:0",
    "who": "",
    "face": "neutral",
    "text": "The festival now stretches beyond the back gate."
   },
   {
    "id": "festival:1",
    "who": "",
    "face": "neutral",
    "text": "A student in a white shirt is singing into a borrowed microphone."
   },
   {
    "id": "festival:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "That microphone cord’s too short.",
    "thought": true
   },
   {
    "id": "festival:3",
    "who": "",
    "face": "neutral",
    "text": "He waves us closer."
   },
   {
    "id": "festival:4",
    "who": "",
    "face": "neutral",
    "text": "For the last verse we’re close enough to see his shoes."
   },
   {
    "id": "festival:5",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "Did the singer write the lyrics on his shoes?"
   }
  ]
 },
 "lamp": {
  "title": "The glass lamp",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "lamp:0",
    "who": "",
    "face": "neutral",
    "text": "At the house, Hye-jin is still holding her phone when Mi-gyeong walks in."
   },
   {
    "id": "lamp:1",
    "who": "migyeong",
    "face": "tense",
    "text": "You told Mum I was here?"
   },
   {
    "id": "lamp:2",
    "who": "hyejin",
    "face": "neutral",
    "text": "I thought you’d want to talk to her."
   },
   {
    "id": "lamp:3",
    "who": "migyeong",
    "face": "tense",
    "text": "I waited outside for an hour so she’d stop calling."
   },
   {
    "id": "lamp:4",
    "who": "hyejin",
    "face": "tense",
    "text": "Then tell her to stop calling me!"
   },
   {
    "id": "lamp:5",
    "who": "",
    "face": "neutral",
    "text": "Mi-gyeong grabs the glass lamp and smashes it on the floor."
   },
   {
    "id": "lamp:6",
    "who": "",
    "face": "neutral",
    "text": "A piece of glass slides right up to my heel."
   },
   {
    "id": "lamp:7",
    "who": "",
    "face": "neutral",
    "text": "Nobody moves until the phone rings again."
   }
  ]
 },
 "lamp_0": {
  "title": "The glass lamp",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "lamp_0:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Mi-gyeong. What happened at home?"
   },
   {
    "id": "lamp_0:1",
    "who": "migyeong",
    "face": "tense",
    "text": "Can I sit with you a bit first?"
   },
   {
    "id": "lamp_0:2",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "They’re laughing over breakfast. Mum and Dad do that after fights too."
   }
  ]
 },
 "lamp_1": {
  "title": "The glass lamp",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "lamp_1:0",
    "who": "",
    "face": "neutral",
    "text": "I find a broom. Hye-jin holds the dustpan with both hands."
   },
   {
    "id": "lamp_1:1",
    "who": "",
    "face": "neutral",
    "text": "By breakfast the two of them are laughing over a fried egg."
   },
   {
    "id": "lamp_1:2",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "They’re laughing at breakfast. I’m still checking for glass."
   }
  ]
 },
 "curfew": {
  "title": "The late return",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "curfew:0",
    "who": "",
    "face": "neutral",
    "text": "The front door clicks shut late at night."
   },
   {
    "id": "curfew:1",
    "who": "",
    "face": "neutral",
    "text": "Hye-jin comes up the stairs carrying her shoes."
   },
   {
    "id": "curfew:2",
    "who": "hyejin",
    "face": "neutral",
    "text": "I got in late last night. I waited with a friend who missed her bus."
   },
   {
    "id": "curfew:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "{lateQuestion}",
    "thought": true
   },
   {
    "id": "curfew:4",
    "who": "hyejin",
    "face": "tense",
    "text": "{lateReply}"
   },
   {
    "id": "curfew:5",
    "who": "",
    "face": "neutral",
    "text": "She slips past me in her socks."
   },
   {
    "id": "curfew:6",
    "who": "",
    "face": "neutral",
    "text": "I can hear the cap coming off a pen."
   }
  ]
 },
 "curfew_0": {
  "title": "The late return",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "curfew_0:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "It was me. I went downstairs to check the door."
   },
   {
    "id": "curfew_0:1",
    "who": "",
    "face": "neutral",
    "text": "I hear them write my name. Hye-jin puts her hand on my back."
   },
   {
    "id": "curfew_0:2",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I lie awake imagining the phone ringing at our shop."
   }
  ]
 },
 "curfew_1": {
  "title": "The late return",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "curfew_1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "It was Hye-jin. She was helping a friend."
   },
   {
    "id": "curfew_1:1",
    "who": "",
    "face": "neutral",
    "text": "She sits on the step and fastens the buckles on her shoes."
   },
   {
    "id": "curfew_1:2",
    "who": "hyejin",
    "face": "neutral",
    "text": "I’ll explain what happened myself."
   }
  ]
 },
 "call": {
  "title": "A call home",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "call:0",
    "who": "",
    "face": "neutral",
    "text": "I call home from the payphone. Mother answers on the fourth ring."
   },
   {
    "id": "call:1",
    "who": "mother",
    "face": "neutral",
    "text": "Hi, Eun-hee. I was just about to page you."
   },
   {
    "id": "call:2",
    "who": "",
    "face": "neutral",
    "text": "I hear her put it down."
   },
   {
    "id": "call:3",
    "who": "mother",
    "face": "neutral",
    "text": "We need help at the shop tomorrow."
   },
   {
    "id": "call:4",
    "who": "eunhee",
    "face": "neutral",
    "text": "Oh."
   },
   {
    "id": "call:5",
    "who": "mother",
    "face": "neutral",
    "text": "Are you getting sick?"
   },
   {
    "id": "call:6",
    "who": "mother",
    "face": "neutral",
    "text": "Did you sleep at all?"
   }
  ]
 },
 "call_0": {
  "title": "A call home",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "call_0:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Mum, I’m tired even when I wake up."
   },
   {
    "id": "call_0:1",
    "who": "mother",
    "face": "tense",
    "text": "I’m tired too. Let’s talk about work another time."
   },
   {
    "id": "call_0:2",
    "who": "",
    "face": "neutral",
    "text": "She stays on the line until the payphone warns us our time is almost up."
   }
  ]
 },
 "call_1": {
  "title": "A call home",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "call_1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "How many orders for tomorrow?"
   },
   {
    "id": "call_1:1",
    "who": "mother",
    "face": "neutral",
    "text": "Six. Wait, let me get the book."
   },
   {
    "id": "call_1:2",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "Mum sounds happier talking about work."
   }
  ]
 },
 "stamp": {
  "title": "A square of ink",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "stamp:0",
    "who": "",
    "face": "neutral",
    "text": "The stamp leaves half a circle on my meal card."
   },
   {
    "id": "stamp:1",
    "who": "",
    "face": "neutral",
    "text": "Professor Han is behind me in line."
   },
   {
    "id": "stamp:2",
    "who": "han",
    "face": "neutral",
    "text": "Back in Joseon, students signed in at meals."
   },
   {
    "id": "stamp:3",
    "who": "han",
    "face": "neutral",
    "text": "Breakfast and dinner. Both counted as one day."
   },
   {
    "id": "stamp:4",
    "who": "eunhee",
    "face": "neutral",
    "text": "What if you slept in?"
   },
   {
    "id": "stamp:5",
    "who": "han",
    "face": "smile",
    "text": "You’d have to make up that day."
   },
   {
    "id": "stamp:6",
    "who": "",
    "face": "neutral",
    "text": "The woman at the counter takes my card back."
   },
   {
    "id": "stamp:7",
    "who": "",
    "face": "neutral",
    "text": "She stamps it again, right over the first mark."
   }
  ]
 },
 "phone": {
  "title": "The new phone",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "phone:0",
    "who": "",
    "face": "neutral",
    "text": "Hye-jin sets her new PCS phone in my palm."
   },
   {
    "id": "phone:1",
    "who": "hyejin",
    "face": "neutral",
    "text": "Want to try my new phone?"
   },
   {
    "id": "phone:2",
    "who": "",
    "face": "neutral",
    "text": "There’s a little bit of clear film left on the screen."
   },
   {
    "id": "phone:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "Who calls you on this?"
   },
   {
    "id": "phone:4",
    "who": "hyejin",
    "face": "neutral",
    "text": "Dad. He always wants to know where I am."
   },
   {
    "id": "phone:5",
    "who": "",
    "face": "neutral",
    "text": "It rings before I can hand it back."
   },
   {
    "id": "phone:6",
    "who": "hyejin",
    "face": "smile",
    "text": "See?"
   },
   {
    "id": "phone:7",
    "who": "",
    "face": "neutral",
    "text": "She lets it ring."
   }
  ]
 },
 "office": {
  "title": "Office hours",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "office:0",
    "who": "",
    "face": "neutral",
    "text": "Professor Han catches up with me outside her office."
   },
   {
    "id": "office:1",
    "who": "han",
    "face": "neutral",
    "text": "There’s an extra page in your homework."
   },
   {
    "id": "office:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "Oh no. My drawing of the girl tying her hair.",
    "thought": true
   },
   {
    "id": "office:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "I’m sorry."
   },
   {
    "id": "office:4",
    "who": "han",
    "face": "neutral",
    "text": "I like your drawing. Did she ever get her hair up?"
   },
   {
    "id": "office:5",
    "who": "",
    "face": "neutral",
    "text": "I turn the page over. I drew her three more times on the back."
   },
   {
    "id": "office:6",
    "who": "han",
    "face": "smile",
    "text": "You even drew the hair tie on her wrist."
   },
   {
    "id": "office:7",
    "who": "",
    "face": "neutral",
    "text": "She points to the one with both elbows out."
   },
   {
    "id": "office:8",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "I nearly threw that one away."
   }
  ]
 },
 "memory": {
  "title": "The sketchbook",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "memory:0",
    "who": "",
    "face": "neutral",
    "text": "The cloth at the spine of my sketchbook has worn through."
   },
   {
    "id": "memory:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "Young-ji sent me this sketchbook when I was fourteen.",
    "thought": true
   },
   {
    "id": "memory:2",
    "who": "",
    "face": "neutral",
    "text": "I open it flat and rest my hand on the paper."
   },
   {
    "id": "memory:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "What did she say? One finger at a time.",
    "thought": true
   },
   {
    "id": "memory:4",
    "who": "",
    "face": "neutral",
    "text": "My ring finger still takes the little one with it."
   },
   {
    "id": "memory:5",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "It’s easier when I take it slowly."
   }
  ]
 },
 "jacket": {
  "title": "The club jacket",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "jacket:0",
    "who": "",
    "face": "neutral",
    "text": "Seon-u spreads a black club jacket across two chairs."
   },
   {
    "id": "jacket:1",
    "who": "seonu",
    "face": "neutral",
    "text": "Last call for club jackets."
   },
   {
    "id": "jacket:2",
    "who": "",
    "face": "neutral",
    "text": "I run a nail along the edge of a white felt letter."
   },
   {
    "id": "jacket:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "Do we need a jacket for the club photo?"
   },
   {
    "id": "jacket:4",
    "who": "seonu",
    "face": "neutral",
    "text": "You can wear mine. I’m taking the photo."
   },
   {
    "id": "jacket:5",
    "who": "eunhee",
    "face": "neutral",
    "text": "I can’t even see my fingers in these sleeves.",
    "thought": true
   },
   {
    "id": "jacket:6",
    "who": "seonu",
    "face": "neutral",
    "text": "If you order one, we can get the right size."
   }
  ]
 },
 "jacket_0": {
  "title": "The club jacket",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "jacket_0:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Put me down for a small."
   },
   {
    "id": "jacket_0:1",
    "who": "",
    "face": "neutral",
    "text": "Seon-u writes my name and asks me to check the spelling."
   },
   {
    "id": "jacket_0:2",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "My name. Right there on the list."
   }
  ]
 },
 "jacket_1": {
  "title": "The club jacket",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "jacket_1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Could I wear yours, then?"
   },
   {
    "id": "jacket_1:1",
    "who": "seonu",
    "face": "smile",
    "text": "Of course. Watch out for the pins in the pocket."
   },
   {
    "id": "jacket_1:2",
    "who": "",
    "face": "neutral",
    "text": "I turn the cuffs up twice for the photograph."
   }
  ]
 },
 "open": {
  "title": "A place at the table",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "open:0",
    "who": "",
    "face": "neutral",
    "text": "A stool stands in the doorway of the sketch club."
   },
   {
    "id": "open:1",
    "who": "seonu",
    "face": "neutral",
    "text": "Welcome to sketch club. Mind the shoe holding the door open."
   },
   {
    "id": "open:2",
    "who": "",
    "face": "neutral",
    "text": "Seon-u wedges a shoe under the door and slides me the stool."
   },
   {
    "id": "open:3",
    "who": "seonu",
    "face": "neutral",
    "text": "Want to join? Sign here."
   },
   {
    "id": "open:4",
    "who": "",
    "face": "neutral",
    "text": "I sign below a row of names, each in different handwriting."
   },
   {
    "id": "open:5",
    "who": "",
    "face": "neutral",
    "text": "My sketchbook falls open to a half-finished drawing of our kitchen."
   },
   {
    "id": "open:6",
    "who": "",
    "face": "neutral",
    "text": "The table is there. So are the backs of three chairs."
   },
   {
    "id": "open:7",
    "who": "seonu",
    "face": "neutral",
    "text": "Is that your kitchen? Can we see?"
   }
  ]
 },
 "open_0": {
  "title": "A place at the table",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "open_0:0",
    "who": "",
    "face": "neutral",
    "text": "I turn the book around."
   },
   {
    "id": "open_0:1",
    "who": "seonu",
    "face": "neutral",
    "text": "Where do you sit?"
   },
   {
    "id": "open_0:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "Here. That’s my bowl."
   }
  ]
 },
 "open_1": {
  "title": "A place at the table",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "open_1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "I’d rather draw something new."
   },
   {
    "id": "open_1:1",
    "who": "seonu",
    "face": "neutral",
    "text": "Sure. What do you want to draw?"
   },
   {
    "id": "open_1:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "That shoe by the door.",
    "thought": false
   }
  ]
 },
 "returnClub": {
  "title": "Another page",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "returnClub:0",
    "who": "",
    "face": "neutral",
    "text": "There’s a stool for me between two easels."
   },
   {
    "id": "returnClub:1",
    "who": "seonu",
    "face": "neutral",
    "text": "Draw each other. No looking at the paper!"
   },
   {
    "id": "returnClub:2",
    "who": "",
    "face": "neutral",
    "text": "I watch Seon-u’s face and feel for the edge of my paper."
   },
   {
    "id": "returnClub:3",
    "who": "seonu",
    "face": "neutral",
    "text": "You can look now."
   },
   {
    "id": "returnClub:4",
    "who": "eunhee",
    "face": "neutral",
    "text": "Oops. Both your ears are on one side.",
    "thought": true
   },
   {
    "id": "returnClub:5",
    "who": "seonu",
    "face": "neutral",
    "text": "You forgot mine altogether!"
   },
   {
    "id": "returnClub:6",
    "who": "eunhee",
    "face": "smile",
    "text": "Fine. You can have one of yours back."
   }
  ]
 },
 "closedClub": {
  "title": "After sign-ups",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": null,
  "lines": [
   {
    "id": "closedClub:0",
    "who": "",
    "face": "neutral",
    "text": "The list on the sketch club door has a line across the bottom."
   },
   {
    "id": "closedClub:1",
    "who": "seonu",
    "face": "neutral",
    "text": "We stopped taking new members in October."
   },
   {
    "id": "closedClub:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "I saw the poster."
   },
   {
    "id": "closedClub:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "Oh. Too late.",
    "thought": true
   },
   {
    "id": "closedClub:4",
    "who": "seonu",
    "face": "neutral",
    "text": "We’re packing up. You can sit a minute if you like."
   },
   {
    "id": "closedClub:5",
    "who": "",
    "face": "neutral",
    "text": "I sit on the step while they wash out the jars."
   },
   {
    "id": "closedClub:6",
    "who": "eunhee",
    "face": "neutral",
    "thought": true,
    "text": "The water looks like milk tea."
   }
  ]
 },
 "girl1": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl1:0",
    "who": "",
    "face": "neutral",
    "text": "So-ra is drawing the back room of the stationery shop."
   },
   {
    "id": "girl1:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "She even drew the boxes on the top shelf.",
    "thought": true
   },
   {
    "id": "girl1:2",
    "who": "eunhee",
    "face": "neutral",
    "text": "Where’s your desk?"
   },
   {
    "id": "girl1:3",
    "who": "sora",
    "face": "neutral",
    "text": "You can’t see it. I sat there to draw this."
   },
   {
    "id": "girl1:4",
    "who": "",
    "face": "neutral",
    "text": "Her watch alarm rings. She presses the watch against her skirt."
   },
   {
    "id": "girl1:5",
    "who": "sora",
    "face": "neutral",
    "text": "I drew the view from under my desk, too."
   }
  ]
 },
 "girl1_0": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl1_0:0",
    "who": "",
    "face": "neutral",
    "text": "I pull up the low stool. She turns the page."
   },
   {
    "id": "girl1_0:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "What’s that under the desk?"
   },
   {
    "id": "girl1_0:2",
    "who": "sora",
    "face": "smile",
    "text": "My name. I carved it there when I was eight."
   }
  ]
 },
 "girl1_1": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl1_1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "You’ll have to hurry to class."
   },
   {
    "id": "girl1_1:1",
    "who": "sora",
    "face": "neutral",
    "text": "I know. Could you put the lid on that pen?"
   },
   {
    "id": "girl1_1:2",
    "who": "",
    "face": "neutral",
    "text": "I press until it clicks."
   }
  ]
 },
 "girl2": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl2:0",
    "who": "",
    "face": "neutral",
    "text": "So-ra is making a copy of her drawing on her parents’ copier."
   },
   {
    "id": "girl2:1",
    "who": "",
    "face": "neutral",
    "text": "The paper comes out warm. She’s drawn a classroom with thirty identical desks."
   },
   {
    "id": "girl2:2",
    "who": "sora",
    "face": "neutral",
    "text": "We change seats after every test at the academy."
   },
   {
    "id": "girl2:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "Where would you sit if you could choose?"
   },
   {
    "id": "girl2:4",
    "who": "",
    "face": "neutral",
    "text": "She taps the paper near the wastebasket."
   },
   {
    "id": "girl2:5",
    "who": "sora",
    "face": "neutral",
    "text": "By the window. Want to see my dream classroom?"
   }
  ]
 },
 "girl2_0": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl2_0:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Everyone gets a view of the trains.",
    "thought": true
   },
   {
    "id": "girl2_0:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "Where did you put the teacher?"
   },
   {
    "id": "girl2_0:2",
    "who": "sora",
    "face": "smile",
    "text": "By the window too. She likes trains."
   }
  ]
 },
 "girl2_1": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl2_1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Isn’t it time for class?"
   },
   {
    "id": "girl2_1:1",
    "who": "sora",
    "face": "tense",
    "text": "Oh. We get our new seats today."
   },
   {
    "id": "girl2_1:2",
    "who": "",
    "face": "neutral",
    "text": "She folds the drawing in half and slips it inside her book."
   }
  ]
 },
 "girl3": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl3:0",
    "who": "",
    "face": "neutral",
    "text": "So-ra has drawn a kitchen on the back of a spelling test."
   },
   {
    "id": "girl3:1",
    "who": "sora",
    "face": "neutral",
    "text": "Mum says I drew our kitchen too big."
   },
   {
    "id": "girl3:2",
    "who": "",
    "face": "neutral",
    "text": "I look at the little figure standing at the sink."
   },
   {
    "id": "girl3:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "What did you change?"
   },
   {
    "id": "girl3:4",
    "who": "",
    "face": "neutral",
    "text": "So-ra stretches both arms out between the shelves."
   },
   {
    "id": "girl3:5",
    "who": "sora",
    "face": "neutral",
    "text": "Just one thing. Can you spot it?"
   }
  ]
 },
 "girl3_0": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl3_0:0",
    "who": "",
    "face": "neutral",
    "text": "I sit on the stool. She puts the two kitchen drawings side by side."
   },
   {
    "id": "girl3_0:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "You gave your mum a chair."
   },
   {
    "id": "girl3_0:2",
    "who": "sora",
    "face": "neutral",
    "text": "She peels potatoes standing up all day."
   }
  ]
 },
 "girl3_1": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl3_1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Look at the clock. You’ve got class."
   },
   {
    "id": "girl3_1:1",
    "who": "sora",
    "face": "neutral",
    "text": "Right. Mum has to sign my test first."
   },
   {
    "id": "girl3_1:2",
    "who": "",
    "face": "neutral",
    "text": "She turns the test face up and goes to find her mother."
   }
  ]
 },
 "girl4": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl4:0",
    "who": "",
    "face": "neutral",
    "text": "So-ra has drawn a room with a big dark square in it."
   },
   {
    "id": "girl4:1",
    "who": "",
    "face": "neutral",
    "text": "The side of her hand is black with pencil."
   },
   {
    "id": "girl4:2",
    "who": "sora",
    "face": "neutral",
    "text": "This black square is our window at night."
   },
   {
    "id": "girl4:3",
    "who": "eunhee",
    "face": "neutral",
    "text": "Can you see anything out there?"
   },
   {
    "id": "girl4:4",
    "who": "sora",
    "face": "neutral",
    "text": "No. I can only see my reflection."
   },
   {
    "id": "girl4:5",
    "who": "",
    "face": "neutral",
    "text": "She holds a second sheet behind her back."
   }
  ]
 },
 "girl4_0": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl4_0:0",
    "who": "",
    "face": "neutral",
    "text": "I sit beside her. Two braids appear in the window in her second drawing."
   },
   {
    "id": "girl4_0:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "How did you draw every hair?"
   },
   {
    "id": "girl4_0:2",
    "who": "sora",
    "face": "smile",
    "text": "I cut my eraser to a point. Try it."
   }
  ]
 },
 "girl4_1": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl4_1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "You’ve got a few minutes to get to class."
   },
   {
    "id": "girl4_1:1",
    "who": "sora",
    "face": "neutral",
    "text": "Enough to wash my hands?"
   },
   {
    "id": "girl4_1:2",
    "who": "",
    "face": "neutral",
    "text": "I hold her place in the workbook while she runs to the sink."
   }
  ]
 },
 "girl5": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl5:0",
    "who": "",
    "face": "neutral",
    "text": "So-ra has stapled a little book together at the copy counter."
   },
   {
    "id": "girl5:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "So-ra’s drawn a comic about her shop.",
    "thought": true
   },
   {
    "id": "girl5:2",
    "who": "",
    "face": "neutral",
    "text": "She opens the book. On the first page, a girl sits at a desk."
   },
   {
    "id": "girl5:3",
    "who": "sora",
    "face": "neutral",
    "text": "I have to leave for hagwon soon."
   },
   {
    "id": "girl5:4",
    "who": "",
    "face": "neutral",
    "text": "She runs a finger along the fold to flatten it."
   },
   {
    "id": "girl5:5",
    "who": "sora",
    "face": "neutral",
    "text": "Guess who’s on the next page."
   }
  ]
 },
 "girl5_0": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl5_0:0",
    "who": "",
    "face": "neutral",
    "text": "I sit and turn the page. A girl in a cardigan pulls up a stool."
   },
   {
    "id": "girl5_0:1",
    "who": "eunhee",
    "face": "neutral",
    "text": "Is that how I sit?"
   },
   {
    "id": "girl5_0:2",
    "who": "sora",
    "face": "smile",
    "text": "You always put one foot on that bar."
   },
   {
    "id": "girl5_0:3",
    "who": "",
    "face": "neutral",
    "text": "I look down at my foot."
   }
  ]
 },
 "girl5_1": {
  "title": "A page for So-ra",
  "chapter": null,
  "week": null,
  "slot": null,
  "place": null,
  "bg": "copy",
  "lines": [
   {
    "id": "girl5_1:0",
    "who": "eunhee",
    "face": "neutral",
    "text": "Look at the time. You’d better go."
   },
   {
    "id": "girl5_1:1",
    "who": "sora",
    "face": "neutral",
    "text": "All right. Can you keep my place in the book?"
   },
   {
    "id": "girl5_1:2",
    "who": "",
    "face": "neutral",
    "text": "She goes to put on her coat. I hold the little book open."
   }
  ]
 },
 "errand": {
  "lines": [
   {
    "id": "errand:0",
    "who": "sora",
    "text": "{tape}",
    "face": "neutral"
   },
   {
    "id": "errand:1",
    "who": "eunhee",
    "text": "That’s Ji-yeong at the copier. Is that my notebook?",
    "face": "neutral",
    "thought": true
   }
  ]
 },
 "accuse": {
  "lines": [
   {
    "id": "accuse:0",
    "who": "yun",
    "text": "Four classmates copied the same answer from your notes, Eun-hee.",
    "face": "neutral"
   },
   {
    "id": "accuse:1",
    "who": "yun",
    "text": "Compare your paper with Ji-su’s.",
    "face": "neutral"
   },
   {
    "id": "accuse:2",
    "who": "yun",
    "text": "You all wrote “rain” instead of “train.”",
    "face": "neutral"
   },
   {
    "id": "accuse:3",
    "who": "yun",
    "text": "Your handwriting is on all four copies. Who handed them out?",
    "face": "neutral"
   },
   {
    "id": "accuse:4",
    "who": "jiyeong",
    "text": "Eun-hee did. She gave us the copies.",
    "face": "tense"
   },
   {
    "id": "accuse:5",
    "who": "eunhee",
    "text": "What? I only lent you my notebook.",
    "face": "tense"
   },
   {
    "id": "accuse:6",
    "who": "yun",
    "text": "If you shared the answers, I’ll have to lower your grade.",
    "face": "neutral"
   },
   {
    "id": "accuse:7",
    "who": "eunhee",
    "text": "{shopkeeper}",
    "face": "neutral",
    "thought": true
   }
  ]
 },
 "verdict0": {
  "lines": [
   {
    "id": "verdict0:0",
    "who": "jiyeong",
    "text": "I made the copies. Eun-hee asked me not to share them.",
    "face": "tense"
   },
   {
    "id": "verdict0:1",
    "who": "yun",
    "text": "Eun-hee, you didn’t share the answers. Your grade won’t change.",
    "face": "neutral"
   }
  ]
 },
 "verdict1": {
  "lines": [
   {
    "id": "verdict1:0",
    "who": "yun",
    "text": "Eun-hee, did you give them the answers?",
    "face": "neutral"
   },
   {
    "id": "verdict1:1",
    "who": "eunhee",
    "text": "Yes. I did.",
    "face": "tense"
   },
   {
    "id": "verdict1:2",
    "who": "yun",
    "text": "Then I have to lower your grade.",
    "face": "neutral"
   },
   {
    "id": "verdict1:3",
    "who": "eunhee",
    "text": "I lost marks for something Ji-yeong did.",
    "face": "neutral",
    "thought": true
   }
  ]
 },
 "verdict2": {
  "lines": [
   {
    "id": "verdict2:0",
    "who": "eunhee",
    "text": "Here’s the receipt. Ji-yeong made the copies.",
    "face": "neutral"
   },
   {
    "id": "verdict2:1",
    "who": "yun",
    "text": "The others said she handed them out. This confirms it. Your grade won’t change.",
    "face": "neutral"
   },
   {
    "id": "verdict2:2",
    "who": "yun",
    "text": "I’ll talk to Ji-yeong.",
    "face": "neutral"
   }
  ]
 },
 "after0": {
  "lines": [
   {
    "id": "after0:0",
    "who": "jiyeong",
    "text": "I saved you a seat. Is that okay?",
    "face": "tense"
   },
   {
    "id": "after0:1",
    "who": "eunhee",
    "text": "Yes. But I’m keeping my notes this time.",
    "face": "neutral"
   }
  ]
 },
 "after1": {
  "lines": [
   {
    "id": "after1:0",
    "who": "jiyeong",
    "text": "I’m sorry about your grade. Can I sit here?",
    "face": "tense"
   },
   {
    "id": "after1:1",
    "who": "eunhee",
    "text": "I’d rather sit alone today.",
    "face": "tense"
   }
  ]
 },
 "after2": {
  "lines": [
   {
    "id": "after2:0",
    "who": "han",
    "text": "Eun-hee, is everything all right? You’re sitting alone again.",
    "face": "neutral"
   },
   {
    "id": "after2:1",
    "who": "eunhee",
    "text": "Ji-yeong hasn’t been back since I showed Professor Yun the receipt.",
    "face": "tense"
   },
   {
    "id": "after2:2",
    "who": "han",
    "text": "Come by my office after class if you want to talk.",
    "face": "neutral"
   }
  ]
 }
};
window.STORY.shots={"prologue":["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06.jpg","07.jpg","08.jpg","09.jpg","10.jpg","11.jpg"],"end_money":["01.jpg","02.jpg","03_02_ricecake.jpg","04.jpg","05.jpg"],"end_grades":["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg"],"end_burnout":["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg"],"end_passed":["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06_01_eunma.jpg","07.jpg"],"end_hummingbird":["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06.jpg","07.jpg","08_05_bridge.jpg","09.jpg"]};
window.STORY.captions={"prologue":["Today I take the Suneung, Korea’s university entrance exam.","Mother was up before five making my lunch.","She wrote my name on the lid.","My first choice is Sungkyunkwan University in Seoul.","One last answer. Then I put my pen down.","All I can think about is getting in.","After weeks of waiting, I went to campus to check the results.","I found my number on the list. 0321. I got in.","I picked up my admission letter at the university.","I took it home. Dad read “Accepted” out loud.","Hummingbird in Sungkyunkwan"],"end_money":["There was a line for the day I’d come back.","I left it blank.","I knew the way here by heart.","Mother tied my apron from behind.","By noon I could fold the paper again."],"end_grades":["The room was empty when I went back.","My name was in the usual place.","I watched the blank space below it.","The stamp came down crooked.","I folded it with the red on the inside."],"end_burnout":["I heard the last bus go by.","The desk was only three steps away.","I couldn’t get up to turn off the lamp.","I remembered Young-ji’s quiet voice.","One finger at a time, she used to say."],"end_passed":["I read it twice. I’d passed.","The snow was already turning blue.","Someone had left flowers by the stone.","One more ring, I thought.","Then I heard the plates in the sink.","I told them I’d passed.","Mother asked when I’d be home."],"end_hummingbird":["At sketch club, I tried drawing Dong-hyeon’s gears.","When I got to Daechi, he was erasing his.","“Mum says I’m too slow.”","For a moment I was fourteen again.","Young-ji used to wait for me to find the words.","“Take your time. Show me where it sticks.”","He slid his pencil over. “You turn this one.”","At the bridge, I knew what to write.","“Today I was the one who waited.”"]};
Object.assign(window.STORY,{
intro:'This story mentions family violence, illness and a real disaster. The Seongsu Bridge collapse is never shown.',synopsis:'Seoul, 1999. Five years after the film, Eun-hee starts her second semester at Sungkyunkwan University.',spring:'She commuted from Daechi-dong all spring.',
photoEvents:{dinner:0,harvest:1,copy:2,sick:3,bridge:4},
codeEvents:{room:1004,shop:8282,sick:8282},
messagesMore:{1004:'삐삐 (ppippi) · Pager codes: 1004 means angel. 8282 means hurry. 486 means I love you.',1021:'',8282:'I need a payphone.'},
durations:{prologue:65,end_money:25,end_grades:25,end_burnout:25,end_passed:35,end_hummingbird:50},
girlChoices:[['Ask what it looks like underneath.','Remind her about class.'],['See where she moved the desks.','Fold it up before class.'],['Ask what she changed.','Tell her to get ready for the academy.'],['Ask about the second sheet.','Leave her a few minutes to wash up.'],['Pull up a stool. Turn the page.','Hold her place while she gets her coat.']],
glossary:[['수능 · Suneung','University entrance exam.'],['추석 · Chuseok','Harvest holiday. Songpyeon are half-moon rice cakes. Charye is a family ancestor rite.'],['족보 · Jokbo','Past exam papers passed down by students.'],['한문 · Hanmun','Classical Chinese texts. Hanja are Chinese characters used in Korean.'],['성균관 · Seonggyungwan','Sungkyunkwan, the royal academy founded in 1398.'],['지심 · Jisim','知心 · Knowing someone’s heart.'],['언니 · Eonni','An older sister, as addressed by a girl or woman.'],['선배 · Sunbae','A senior. Gyosu-nim is a respectful way to address a professor.'],['노래방 · Noraebang','A singing room. PC bang: computer café. Hagwon (학원): private academy.'],['하숙 · Hasuk','A boarding house with meals. 자취방: self-catering room. 고시원: tiny study room.'],['신삼문 · Sinsammun','神三門 · Three-door spirit gate. Dongjae and Seojae: 東齋 西齋 · east and west dormitories.'],['은행 · Eunhaeng','銀杏 · Ginkgo. Both old trees stand within one enclosure.'],['명륜당 · Myeongnyundang','明倫堂 · Lecture hall. Daeseongjeon, 大成殿, is the shrine to Confucius.'],['삐삐 · Ppippi','Pager. 1004 angel · 8282 hurry · 486 I love you.'],['촬영 예정 · Chwaryeong yejeong','Shoot scheduled. Only original fieldwork goes inside the black prints.'],['혜화역 · Hyehwa yeok','Hyehwa station. Jeongmun: main gate. Daechi-dong: the tutoring district.'],['다방 · Dabang','A traditional coffee shop.'],['유학·동양학부 · Yuhak·Dongyanghakbu','Confucian and Oriental Studies.'],['중앙도서관 · Jungang doseogwan','Central library. A dongari (동아리) is a student club.'],['석전대제 · Seokjeon Daeje','釋奠大祭 · A ceremony honoring Confucius.']]
});
window.STORY.diariesPlanner=['One place per slot. There’s a sketch club poster in the cafeteria.','A new pupil in Daechi-dong. I should leave time for the train.','The paper shop shuts early on Saturdays.','Midterms on Friday. A late night out will cost me.','Mi-gyeong has been humming the same eight bars.','I keep checking the clip on my pager.','Finals on Friday. I said I’d meet my sister.'];
window.STORY.lodging={dorm:'Two beds, a desk and a window overlooking the lane.',hasuk:'The landlady has set aside three bowls of rice for the boarders.',goshiwon:'Three separate keys. Through the kitchen wall I can hear someone turn a page.'};

Object.assign(window.STORY,{handText:'Young-ji’s exercise. One finger at a time.',rescueText:'In the family photo my sister is looking at me.',onboarding:'The gold pins are a place to start. The poster is in the cafeteria.',memoryObjects:['photo','ricecakes','dictionary','card','sketchbook']});
Object.assign(window.STORY,{
  stillFiles:['still_dinner.jpg','still_shop.jpg','still_mido.jpg','still_hospital.jpg','still_bridge.jpg','still_youngji.jpg'],
  remembrance:'A book from Young-ji. The lines I drew inside it.',
  trueDrawing:'For Eun-hee, from Dong-hyeon',
  dailyNames:['Sunday rest','One finger at a time','Banana milk','A family photo','Living costs'],
  radio:{idle:0,bed:.52,mill:.46,street:1.5,library:.76,cafe:1.1,bridge:1.65},
  fixedSchedule:{poster:0,festival:2,curfew:4,illness:5,lastGirl:5},
  firstPage:'I turn the dial until the room goes quiet.',
  rescueText:'In the family photo my sister is looking at me.'
});

// Plain-language scene cues. The weekly rules above are unchanged.
Object.assign(window.STORY,{
 spring:'Spring 1999. I commuted from Daechi-dong every day. For my second semester, September to December, I want a room near campus.',
 synopsis:'Seoul, 18 November 1998. You’re Eun-hee. You love drawing. Today you sit the Suneung, Korea’s university entrance exam.',
 intro:'This imagined continuation of House of Hummingbird follows you into autumn 1999 at SKKU. The story includes family violence, illness and loss.',
 gaps:['I’ve moved to Myeongnyun-dong. My second semester starts today.','Two weeks later. This afternoon I start my first tutoring job.','October. Mother needs help at the shop, and midterms are coming.','Midterms are this week. I need time to study.','November. It’s Mi-gyeong’s birthday. My paper is due tomorrow.','Two weeks later. I’m back in Professor Han’s class.','December. Finals on Friday. I promised to meet Su-hee afterwards.'],
 diaries:['I met Hye-jin and Mi-gyeong. We laughed about a moth.','I taught my first lesson. Then I went home for Chuseok.','Ji-yeong borrowed my notes. I hope I get them back before midterms.','Midterms are over. I keep thinking about the copies with my name on them.','It was Mi-gyeong’s birthday. Tomorrow I have a paper to hand in.','Su-hee is getting better. She’s complaining about the hospital food again.','My exams are over. My sister and I went to the river.'],
 lodging:{dorm:'Tonight I meet my roommate and the girl next door.',hasuk:'I live in a hasuk, a boarding house where we share meals.',goshiwon:'At the goshiwon, each of us has a tiny room. We share a kitchen.'},
 roles:{eunhee:'You',mother:'Your mother',father:'Your father',suhee:'Your older sister',daehoon:'Your older brother',han:'Your Hanmun professor',yun:'Your English professor',hyejin:'Your housemate',migyeong:'Your housemate',jiyeong:'Your classmate',seonu:'Sketch club senior',sora:'A girl who draws',dong:'Your tutoring student'},
 where:{dinner:'At home in Daechi-dong',class:'Toegye Hall · Classroom',toegye:'On campus · Toegye Hall',dorm:'At your lodgings',tutor:'Dong-hyeon’s home',copy:'Mido arcade · Daechi-dong',shop:'Your family’s rice cake shop',library:'Library · After dark',reading:'Central library',ward:'Hospital · Su-hee’s room',bridge:'Han River · Seongsu Bridge',street:'On the street',cafe:'Coffee shop',pc:'PC room',karaoke:'Karaoke room',dining:'Student cafeteria',shrine:'Daeseongjeon · Shrine',club:'Sketch club room'},
 questions:{dinner:'What do you tell your family?',tutor:'How will you teach Dong-hyeon?',girl:'Do you make time for So-ra?',harvest:'Stay to help at home or go back to campus?',shop:'Your mother needs help on Saturday. What do you do?',copy:'Your name is on the copies. How do you respond?',birthday:'Celebrate with Mi-gyeong or study?',sick:'Su-hee is in hospital. Leave class now?',bridge:'What will you write to Young-ji?',call:'What do you say on the phone?',lamp:'How do you help?',curfew:'Will you cover for her?',jacket:'Do you want a club jacket?',open:'Do you show the club your drawing?'},
 locationNotes:['You brought your admission letter home. Your family is waiting for dinner.','Chuseok eve. In Daechi-dong, your family is making rice cakes.','Someone copied your study notes. Your name is on the pages.','Your sister Su-hee is ill. Your mother is trying to reach you.','After finals, you and Su-hee return to the south bank of the Han.'],
 housingHelp:{hasuk:'Boarding house with meals',dorm:'A room shared off campus',goshiwon:'Small private study room'},
 letterStory:'By early February I knew. There was my number, 0321, on the list. I brought the letter home.',
 photoLinks:['Dinner at home','The family shop','The copied notes','A call from home','Back at the river']
});
window.STORY.messages[1004]='Su-hee · A little angel for my sister.';
window.STORY.messagesMore[1004]='On a pager, 1004 sounds like “angel” in Korean. Su-hee is thinking of you.';
window.STORY.messagesMore[8282]='8282 means “hurry.” Find a payphone to call Mother.';
window.STORY.choices.dinner[2][0]='Stay quiet and keep eating.';
window.STORY.choices.copy[0][0]='Confront Ji-yeong about the copies.';
window.STORY.choices.copy[1][0]='Take the blame for the copies.';
window.STORY.choices.harvest[0][0]='Stay to help at the shop.';
window.STORY.choices.shop[0][0]='Work at the shop on Saturday.';
window.STORY.choices.birthday[0][0]='Go to karaoke with my friends.';
window.STORY.choices.sick[0][0]='Leave class and go to the hospital.';




// Performance order. Numbers are spoken lines or thoughts; @ marks playable objects.
Object.assign(window.STORY,{
 "edit": {
  "dinner": [
   0,
   "crates",
   4,
   8,
   9,
   10,
   11,
   "@letter",
   14,
   15,
   17,
   "reach",
   19,
   22,
   23,
   24,
   25,
   27,
   28
  ],
  "dinner_0": [
   0,
   1,
   2,
   5
  ],
  "dinner_1": [
   0,
   1,
   2,
   4,
   5,
   6
  ],
  "dinner_2": [
   1,
   2,
   3,
   "rice",
   5
  ],
  "bye": [
   0,
   "bag",
   2,
   3,
   4,
   6,
   7,
   9,
   10,
   12,
   13,
   15,
   16
  ],
  "first": [
   0,
   1,
   2,
   4,
   5,
   "@table",
   7,
   8,
   10,
   "pencil",
   12,
   13,
   14
  ],
  "room": [
   0,
   1,
   2,
   3,
   "@moth",
   5,
   6,
   7,
   "ring",
   9,
   10,
   11,
   13,
   14,
   15
  ],
  "cakes": [
   0,
   1,
   3
  ],
  "tutor": [
   0,
   "timer",
   3,
   4,
   5,
   "workbook",
   9,
   10,
   12,
   14,
   15
  ],
  "tutor_0": [0,"timer","@words",2,3,4],
  "tutor_1": [
   0,
   1,
   "gears",
   3,
   4
  ],
  "girl": [
   4,
   5,
   "@room",
   7
  ],
  "girl_0": [
   1,
   2
  ],
  "girl_1": [
   0,
   1
  ],
  "harvest": [
   3,
   5,
   "@cakes",
   "tray",
   10,
   16,
   17,
   20,
   21,
   22,
   24,
   27
  ],
  "harvest_0": [
   0,
   1,
   "envelope",
   "@pan",
   5,
   6,
   8,
   9
  ],
  "harvest_1": [
   0,
   1,
   5,
   6,
   7,
   8
  ],
  "loan": [
   0,
   1,
   2,
   3,
   4,
   5
  ],
  "shop": [
   0,
   1,
   2,
   3
  ],
  "shop_0": [
   0,
   1,
   2,
   "@box",
   3
  ],
  "shop_1": [
   0,
   1,
   "pages",
   2
  ],
  "mid": [
   0,
   1,
   2,
   3,
   4
  ],
  "copy": [
   0,
   1,
   2,
   3,
   "@receipt",
   4,
   "receipt",
   "door",
   5,
   6,
   7,
   8
  ],
  "copy_0": [
   0,
   1,
   2,
   3
  ],
  "copy_1": [
   0,
   1,
   2
  ],
  "copy_2": [
   0,
   1,
   2
  ],
  "birthday": [
   4,
   "@flower",
   "flower",
   6,
   7,
   8,
   11,
   12,
   "songs"
  ],
  "birthday_0": [
   "mic",
   1,
   2,
   5
  ],
  "birthday_1": [
   1,
   "pages",
   4,
   5
  ],
  "sick": [
   2,
   "@phone",
   5,
   6,
   7,
   8,
   10,
   11,
   12,
   "wrist",
   16,
   17,
   "notes",
   20,
   21
  ],
  "sick_0": [
   1,
   2,
   3,
   "slippers",
   5,
   6
  ],
  "sick_1": [
   1,
   2,
   4,
   5,
   6,
   7
  ],
  "ward": [
   1,
   "bed",
   3,
   5
  ],
  "visit_go": [
   1,
   "@buttons",
   6,
   "bedPage",
   8,
   9,
   10,
   12,
   13,
   "@write"
  ],
  "visit_stay": [
   0,
   2,
   4,
   5,
   7,
   "bed",
   12,
   13,
   14,
   "@write"
  ],
  "final": [
   1,
   2,
   5,
   7,
   8,
   0,
   9,
   10,
   "notes"
  ],
  "bridge": [
   2,
   3,
   4,
   8,
   9,
   10,
   "bedPage",
   13,
   14,
   15,
   17,
   18,
   "@sister",
   "fallLetter",
   21,
   22,
   23,
   24,
   25,
   26,
   29
  ],
  "bridge_0": [
   1,
   "foldLetter"
  ],
  "bridge_1": [
   "foldLetter",
   1,
   2
  ],
  "bridge_2": [
   "giveLetter",
   2
  ],
  "class0": [
   1,
   2,
   3,
   4
  ],
  "class1": [
   "notes",
   1,
   3
  ],
  "class2": [
   "chalk",
   1,
   2,
   3
  ],
  "library0": [
   "pages",
   2
  ],
  "library1": [
   "pages",
   3
  ],
  "library2": [1,"@pairs",3],
  "cafeteria0": [
   "stamp",
   2
  ],
  "cafeteria1": [
   0,
   2
  ],
  "cafeteria2": [
   0,
   2
  ],
  "hall0": [
   "leaf",
   1,
   3
  ],
  "hall1": [
   "birds",
   3
  ],
  "hall2": [
   1,
   3
  ],
  "shrine0": [
   0,
   1,
   2
  ],
  "shrine1": [
   "shoes",
   1
  ],
  "shrine2": [
   "leaf",
   2
  ],
  "club0": [
   0,
   "pencil",
   3
  ],
  "club1": [
   0,
   1,
   2
  ],
  "club2": [
   1,
   3
  ],
  "home0": [
   1,
   2
  ],
  "home1": [
   "leaf",
   3
  ],
  "home2": [
   "tape",
   2
  ],
  "gate0": [
   1,
   3
  ],
  "gate1": [
   1,
   2,
   4
  ],
  "gate2": [
   1,
   2,
   3
  ],
  "karaoke0": [
   "mic",
   3
  ],
  "karaoke1": [
   "music",
   2
  ],
  "karaoke2": [
   "mic",
   1
  ],
  "cafe0": [
   "coffee",
   1
  ],
  "cafe1": [
   0,
   2
  ],
  "cafe2": [
   "spill",
   2,
   3
  ],
  "pc0": [
   2,
   3
  ],
  "pc1": [
   2,
   3
  ],
  "pc2": [
   1,
   3
  ],
  "station0": [
   1,
   2,
   3
  ],
  "station1": [
   0,
   3
  ],
  "station2": [
   1,
   2,
   3
  ],
  "tutor0": [0,1,"@words",3],
  "tutor1": [
   1,
   "gears",
   3
  ],
  "tutor2": [
   1,
   2,
   3
  ],
  "poster": [
   1,
   2,
   4,
   5,
   7
  ],
  "rite": [
   2,
   3,
   6
  ],
  "mentor": [
   1,
   2,
   3,
   4,
   5,
   6,
   8,
   "leaf",
   10
  ],
  "festival": [
   "mic",
   2,
   5
  ],
  "lamp": [
   1,
   2,
   3,
   4,
   "lamp",
   "ring"
  ],
  "lamp_0": [
   0,
   1,
   2
  ],
  "lamp_1": [
   "@sweep",
   2
  ],
  "curfew": [
   "shoes",
   2,
   3,
   4
  ],
  "curfew_0": [
   0,
   2
  ],
  "curfew_1": [
   0,
   2
  ],
  "call": [
   1,
   3,
   4,
   5,
   6
  ],
  "call_0": [
   0,
   1
  ],
  "call_1": [
   0,
   1,
   2
  ],
  "stamp": [
   2,
   3,
   4,
   5,
   "stamp"
  ],
  "phone": [
   1,
   3,
   4,
   "ring",
   6
  ],
  "office": [
   1,
   2,
   3,
   4,
   "pages",
   6,
   8
  ],
  "memory": [
   1,
   3,
   "@finger",
   5
  ],
  "jacket": [
   1,
   3,
   4,
   5,
   6
  ],
  "jacket_0": [
   0,
   2
  ],
  "jacket_1": [
   0,
   1
  ],
  "open": [
   1,
   3,
   "@sign",
   "kitchen",
   7
  ],
  "open_0": [
   1,
   2
  ],
  "open_1": [
   "pages",
   0,
   1,
   2
  ],
  "returnClub": [
   1,
   "pencil",
   3,
   4,
   5,
   6
  ],
  "closedClub": [
   1,
   2,
   3,
   4,
   6
  ],
  "girl1": [
   1,
   2,
   3,
   5
  ],
  "girl1_0": [
   "pages",
   1,
   2
  ],
  "girl1_1": [
   0,
   1
  ],
  "girl2": [
   "copier",
   2,
   3,
   5
  ],
  "girl2_0": [
   0,
   1,
   2
  ],
  "girl2_1": [
   0,
   1
  ],
  "girl3": [
   1,
   3,
   5
  ],
  "girl3_0": [
   1,
   2
  ],
  "girl3_1": [
   0,
   1
  ],
  "girl4": [
   2,
   3,
   4
  ],
  "girl4_0": [
   1,
   2
  ],
  "girl4_1": [
   0,
   1
  ],
  "girl5": [
   1,
   3,
   5
  ],
  "girl5_0": [
   "pages",
   1,
   2
  ],
  "girl5_1": [
   0,
   1
  ],
  "errand": [
   0,
   "copier",
   1
  ],
  "accuse": [
   0,
   "slip",
   1,
   "@compare",
   2,
   3,
   4,
   5,
   6,
   7
  ],
  "verdict0": [
   0,
   1
  ],
  "verdict1": [
   0,
   1,
   2,
   3
  ],
  "verdict2": [
   0,
   1,
   2
  ],
  "after0": [
   0,
   1
  ],
  "after1": [
   0,
   1
  ],
  "after2": [
   0,
   1,
   2
  ]
 },
 "extraOnly": {
  "dinner": [
   4,
   15,
   23,
   24
  ],
  "bye": [
   0,
   9,
   10,
   12,
   13
  ],
  "first": [
   0,
   13
  ],
  "room": [
   13,
   14
  ],
  "tutor": [
   4,
   5
  ],
  "girl": [],
  "harvest": [
   10,
   20
  ],
  "harvest_0": [
   8,
   9
  ],
  "copy": [],
  "birthday": [
   12
  ],
  "sick": [
   8,
   12
  ],
  "visit_go": [
   8,
   9,
   10
  ],
  "visit_stay": [
   4,
   5,
   7
  ],
  "final": [],
  "bridge": [
   4,
   10,
   13
  ],
  "shrine0": [
   1
  ],
  "mid": [],
  "loan": [],
  "shop": [],
  "class2": [
   2
  ],
  "sick_1": [
   2,
   4
  ],
  "shop_1": [],
  "tutor_0": [
   4
  ],
  "shop_0": [],
  "errand": [],
  "accuse": [],
  "copy_0": [],
  "copy_1": [],
  "copy_2": [],
  "verdict0": [],
  "verdict1": [],
  "verdict2": [],
  "after0": [],
  "after1": [],
  "after2": [],
  "dinner_0": [],
  "dinner_1": [],
  "dinner_2": [],
  "cakes": [],
  "tutor_1": [],
  "girl_0": [],
  "girl_1": [],
  "harvest_1": [],
  "birthday_0": [],
  "birthday_1": [],
  "sick_0": [],
  "ward": [],
  "bridge_0": [],
  "bridge_1": [],
  "bridge_2": [],
  "class0": [],
  "class1": [],
  "library0": [],
  "library1": [],
  "library2": [],
  "cafeteria0": [],
  "cafeteria1": [],
  "cafeteria2": [],
  "hall0": [],
  "hall1": [],
  "hall2": [],
  "shrine1": [],
  "shrine2": [],
  "club0": [],
  "club1": [],
  "club2": [],
  "home0": [],
  "home1": [],
  "home2": [],
  "gate0": [],
  "gate1": [],
  "gate2": [],
  "karaoke0": [],
  "karaoke1": [],
  "karaoke2": [],
  "cafe0": [],
  "cafe1": [],
  "cafe2": [],
  "pc0": [],
  "pc1": [],
  "pc2": [],
  "station0": [],
  "station1": [],
  "station2": [],
  "tutor0": [],
  "tutor1": [],
  "tutor2": [],
  "poster": [],
  "rite": [],
  "mentor": [],
  "festival": [],
  "lamp": [],
  "lamp_0": [],
  "lamp_1": [],
  "curfew": [],
  "curfew_0": [],
  "curfew_1": [],
  "call": [],
  "call_0": [],
  "call_1": [],
  "stamp": [],
  "phone": [],
  "office": [],
  "memory": [],
  "jacket": [],
  "jacket_0": [],
  "jacket_1": [],
  "open": [],
  "open_0": [],
  "open_1": [],
  "returnClub": [],
  "closedClub": [],
  "girl1": [],
  "girl1_0": [],
  "girl1_1": [],
  "girl2": [],
  "girl2_0": [],
  "girl2_1": [],
  "girl3": [],
  "girl3_0": [],
  "girl3_1": [],
  "girl4": [],
  "girl4_0": [],
  "girl4_1": [],
  "girl5": [],
  "girl5_0": [],
  "girl5_1": []
 },
 "choices": {
  "dinner": [
   [
    "Promise to make them proud.",
    {
     "family": 2,
     "heart": -1
    }
   ],
   [
    "Tell them I want to draw.",
    {
     "heart": 1,
     "family": -2,
     "jisim": 1
    }
   ],
   [
    "Stay quiet and keep eating.",
    {
     "heart": -1
    }
   ]
  ],
  "tutor": [
   [
    "Start the test.",
    {
     "money": 5000,
     "heart": -1
    }
   ],
   [
    "Ask about the gears.",
    {}
   ]
  ],
  "girl": [
   [
    "Ask to see more.",
    {
     "jisim": 1
    }
   ],
   [
    "Remind her about class.",
    {}
   ]
  ],
  "harvest": [
   [
    "Stay and help.",
    {
     "money": 30000,
     "family": 2,
     "heart": -1
    }
   ],
   [
    "Take the bus back.",
    {
     "jisim": 1,
     "family": -2,
     "heart": 1
    }
   ]
  ],
  "shop": [
   [
    "Help at the shop.",
    {
     "money": 20000,
     "family": 1,
     "heart": -1
    }
   ],
   [
    "Stay and study.",
    {
     "family": -1,
     "gpa": 0.05
    }
   ]
  ],
  "copy": [
   [
    "Ask Ji-yeong to confess.",
    {
     "heart": -1,
     "jisim": 1
    }
   ],
   [
    "Take the blame.",
    {
     "heart": -2,
     "gpa": -0.2
    }
   ],
   [
    "Give Professor Yun the receipt.",
    {
     "heart": -1
    }
   ]
  ],
  "birthday": [
   [
    "Go to karaoke.",
    {
     "money": -10000,
     "heart": 3,
     "jisim": 1,
     "gpa": -0.1
    }
   ],
   [
    "Study at the library.",
    {
     "gpa": 0.1,
     "heart": -1
    }
   ]
  ],
  "sick": [
   [
    "Go to the hospital now.",
    {
     "gpa": -0.25,
     "family": 1,
     "jisim": 1
    }
   ],
   [
    "Stay in class.",
    {
     "gpa": 0.05,
     "heart": -2,
     "family": -1
    }
   ]
  ],
  "bridge": [
   [
    "I still draw the backs of people’s heads.",
    {}
   ],
   [
    "I met someone who draws rooms.",
    {}
   ],
   [
    "Today my sister waited for me.",
    {}
   ]
  ],
  "call": [
   [
    "Tell her how tired I am.",
    {
     "family": -1,
     "jisim": 1
    }
   ],
   [
    "Ask about tomorrow’s orders.",
    {
     "family": 1
    }
   ]
  ],
  "lamp": [
   [
    "Ask her what happened.",
    {
     "jisim": 1,
     "heart": -1
    }
   ],
   [
    "Find a broom.",
    {}
   ]
  ],
  "curfew": [
   [
    "Cover for her.",
    {
     "jisim": 1,
     "heart": -1
    }
   ],
   [
    "Tell the truth.",
    {
     "family": 1
    }
   ]
  ],
  "jacket": [
   [
    "Order a jacket.",
    {
     "money": -20000,
     "jisim": 1
    }
   ],
   [
    "Borrow one.",
    {}
   ]
  ],
  "open": [
   [
    "Show my drawing.",
    {
     "jisim": 1
    }
   ],
   [
    "Start a new drawing.",
    {}
   ]
  ]
 },
 "questions": {
  "dinner": "What do you tell your family?",
  "tutor": "How will you teach Dong-hyeon?",
  "girl": "Do you make time for So-ra?",
  "harvest": "Stay or go?",
  "shop": "Work on Saturday?",
  "copy": "Ji-yeong blamed you. What do you do?",
  "birthday": "Celebrate with Mi-gyeong or study?",
  "sick": "Su-hee is in hospital. Leave class now?",
  "bridge": "What will you write to Young-ji?",
  "call": "What do you say on the phone?",
  "lamp": "How do you help?",
  "curfew": "Will you cover for her?",
  "jacket": "Do you want a club jacket?",
  "open": "Show them your drawing?"
 },
 "lodging": {
  "dorm": "Two beds, one desk. My new roommate’s here, and so is the girl next door.",
  "hasuk": "The landlady says the three of us will eat together downstairs.",
  "goshiwon": "Three little rooms off one corridor. I can hear every word through the wall."
 },
 "girlChoices": [
  [
   "Ask about the drawing.",
   "Remind her about class."
  ],
  [
   "See the next drawing.",
   "Let her get ready."
  ],
  [
   "Look at the kitchen.",
   "Check the time."
  ],
  [
   "Ask for another page.",
   "Let her wash up."
  ],
  [
   "Turn the page.",
   "Hold her place."
  ]
 ],
 "extraText": {
  "lesson": [
   "That timer always makes me nervous.",
   "I wait. He has another question, and this time he asks it."
  ],
  "copied": [
   "Was it Ji-yeong? I saw her here when I bought tape.",
   "Do you remember who it was?"
  ]
 },
 "gaps": [
  "I’ve moved to Myeongnyun-dong. My second semester starts today.",
  "My first tutoring lesson is this afternoon. Chuseok is on Friday.",
  "October. Less than three weeks until my English midterm.",
  "My English midterm is on Friday.",
  "November. I still don’t know where to sit in English.",
  "Two weeks later. I’m back in Professor Han’s class.",
  "December. Finals on Friday. I promised to meet Su-hee afterwards."
 ],
 "sceneBg": {
  "dinner": "dinner",
  "bye": "dinner",
  "first": "toegye",
  "room": "dorm",
  "cakes": "dorm",
  "tutor": "tutor",
  "girl": "copy",
  "harvest": "shop",
  "shop": "street",
  "loan": "class",
  "mid": "class",
  "copy": "copy",
  "birthday": "library",
  "birthday_0": "karaoke",
  "birthday_1": "reading",
  "sick": "class",
  "sick_0": "street",
  "ward": "ward",
  "visit": "ward",
  "final": "class",
  "bridge": "bridge",
  "shop_1": "reading",
  "shop_0": "shop",
  "copy_2": "copy",
  "harvest_1": "street",
  "errand": "copy",
  "accuse": "class",
  "copy_0": "copy",
  "copy_1": "copy",
  "verdict0": "class",
  "verdict1": "class",
  "verdict2": "class",
  "after0": "class",
  "after1": "class",
  "after2": "class"
 },
 "smallTitles": {
  "poster": "Still life, Thursdays",
  "rite": "Seokjeon Daeje",
  "mentor": "Under the ginkgos",
  "festival": "The festival",
  "lamp": "The glass lamp",
  "curfew": "The late return",
  "call": "A call home",
  "stamp": "A square of ink",
  "phone": "The new phone",
  "office": "Office hours",
  "memory": "The sketchbook",
  "jacket": "The club jacket",
  "open": "A place at the table",
  "returnClub": "Another page",
  "closedClub": "After sign-ups",
  "loan": "The borrowed notes",
  "errand": "A stop for tape",
  "accuse": "After the English midterm",
  "verdict0": "Professor Yun’s office",
  "verdict1": "Professor Yun’s office",
  "verdict2": "Professor Yun’s office",
  "after0": "Back in class",
  "after1": "Back in class",
  "after2": "Back in class"
 },
 "locationNotes": [
  "You brought your admission letter home. Your family is waiting for dinner.",
  "Chuseok eve. In Daechi-dong, your family is making rice cakes.",
  "Who made four copies of my answers?",
  "Your sister Su-hee is ill. Your mother is trying to reach you.",
  "After finals, you and Su-hee return to the south bank of the Han."
 ],
 "diaries": [
  "I met Hye-jin and Mi-gyeong. We laughed about a moth.",
  "I taught my first lesson. Then I went home for Chuseok.",
  "Ji-yeong borrowed my notes. I hope I get them back before midterms.",
  "Midterms are over. I keep thinking about the copies with my name on them.",
  "Mi-gyeong’s birthday. I finished my paper just in time.",
  "Su-hee’s going home. I want to draw her again.",
  "My exams are over. My sister and I went to the river."
 ],
 "branchNotes": {
  "shop": [
   "I packed the last box. At Mido, I saw Ji-yeong by the copier.",
   "I spent Saturday studying. Mum had to find someone else."
  ],
  "copy": [
   "Ji-yeong told the truth. My grade is safe. I still don’t trust her.",
   "I took the blame. My grade went down.",
   "The receipt cleared my name. I haven’t heard from Ji-yeong."
  ],
  "finals": [
   "Ji-yeong’s beside me. This time we each have our own notes.",
   "I can’t get those midterm points back. I can still do well today.",
   "Ji-yeong’s seat is still empty."
  ]
 },
 "messagesMore": {
  "1004": "On a pager, 1004 sounds like “angel” in Korean. Su-hee is thinking of you.",
  "1021": "",
  "8282": "8282 means “hurry.”"
 },
 "results": {
  "dinner": [
   "Dad approves",
   "You spoke up",
   "You stayed quiet"
  ],
  "tutor": [
   "Timed lessons",
   "No timer · He showed you how"
  ],
  "girl": [
   "So-ra shared her drawing",
   "So-ra left for class"
  ],
  "harvest": [
   "Holiday shift",
   "Back to campus"
  ],
  "shop": [
   "Paid wedding order",
   "Studied for the midterm"
  ],
  "copy": [
   "Ji-yeong confessed · Grade unchanged",
   "You took the blame · Grade lowered",
   "Receipt cleared you · Grade unchanged"
  ],
  "birthday": [
   "Karaoke",
   "Library"
  ],
  "sick": [
   "Left class",
   "Stayed in class"
  ],
  "bridge": [
   "Letter updated",
   "Letter updated",
   "Letter updated"
  ],
  "call": [
   "You opened up",
   "You asked about work"
  ],
  "lamp": [
   "You listened",
   "You helped clean up"
  ],
  "curfew": [
   "You covered for her",
   "You told the truth"
  ],
  "jacket": [
   "Jacket ordered",
   "Jacket borrowed"
  ],
  "open": [
   "Drawing shared",
   "New page · No stat change"
  ]
 }
});
