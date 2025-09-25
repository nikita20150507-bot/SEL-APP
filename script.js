/* =========================
   NAV / SCREENS
========================= */
const screens = [...document.querySelectorAll('.screen')];
function show(id){ screens.forEach(s => s.classList.toggle('active', s.id === id)); }
document.querySelectorAll('.back').forEach(b => b.addEventListener('click', ()=>show(b.dataset.back)));
document.querySelectorAll('.tile-btn').forEach(b => b.addEventListener('click', ()=>show(b.dataset.target)));

/* =========================
   LIGHT EMOJI BACKGROUND
========================= */
(function mountEmojiBg(){
  document.querySelectorAll('.emoji-bg').forEach(bg=>{
    if(bg.dataset.filled) return;
    const EMOJIS = [];
    for(let i=0;i<18;i++){
      const s=document.createElement('span');
      s.textContent = EMOJIS[i%EMOJIS.length];
      s.style.left = `${Math.random()*100}%`;
      s.style.top  = `${Math.random()*100}%`;
      s.style.setProperty('--r', `${Math.random()*360}deg`);
      bg.appendChild(s);
    }
    bg.dataset.filled = '1';
  });
})();

/* =========================
   DATA SETS
========================= */
/* Would You Rather — 15 */
const WYR = [
  { A:{e:'🗣️', t:'talk to someone you trust'}, B:{e:'🤐', t:'keep your feelings inside'} },
  { A:{e:'🖍️', t:'draw your feelings'},        B:{e:'📖', t:'write about your feelings'} },
  { A:{e:'🚶', t:'take a short walk when upset'}, B:{e:'🧘', t:'take deep breaths'} },
  { A:{e:'🤝', t:'ask a friend for help'},      B:{e:'🙋', t:'ask a teacher for help'} },
  { A:{e:'😀', t:'share good news with family'}, B:{e:'👫', t:'share with friends'} },
  { A:{e:'🛑', t:'stop an argument quickly'},    B:{e:'🧩', t:'find a fair solution together'} },
  { A:{e:'🗣️', t:'use calm words'},             B:{e:'😡', t:'shout when angry'} },
  { A:{e:'👀', t:'notice how others feel'},     B:{e:'💬', t:'ask them how they feel'} },
  { A:{e:'🎭', t:'act out your emotions'},      B:{e:'✍️', t:'write them in a journal'} },
  { A:{e:'🙌', t:'forgive a mistake quickly'},  B:{e:'⏳', t:'wait until later to forgive'} },
  { A:{e:'🗳️', t:'vote to decide in a group'},  B:{e:'🎲', t:'take turns choosing'} },
  { A:{e:'👯', t:'solve it with a partner'},     B:{e:'🧍', t:'solve a problem alone'} },
  { A:{e:'😌', t:'calm down before talking'},   B:{e:'⚡', t:'talk right away when upset'} },
  { A:{e:'❤️', t:'cheer up a friend'},          B:{e:'😊', t:'cheer up yourself first'} },
  { A:{e:'🤔', t:'listen first, then share'},   B:{e:'📣', t:'tell everyone your ideas'} },
];

/* Emotion Spinner — 15 */
const EMOTIONS = [
  {e:'😀', n:'Happy'},{e:'😔', n:'Sad'},{e:'😡', n:'Angry'},{e:'😨', n:'Scared'},{e:'😌', n:'Calm'},
  {e:'😤', n:'Frustrated'},{e:'😳', n:'Embarrassed'},{e:'🥰', n:'Loved'},{e:'🤩', n:'Excited'},{e:'😬', n:'Nervous'},
  {e:'🥺', n:'Lonely'},{e:'🤯', n:'Overwhelmed'},{e:'😎', n:'Confident'},{e:'😴', n:'Tired'},{e:'🤔', n:'Curious'}
];

/* Positive Choices Match — 25 scenarios (4 options) */
const PCM = [
  {t:'Your friend is playing with a toy you also want. You ask to play, but your friend says no.',
   img:'https://assets.codepen.io/15152117/596E4227-4FED-4345-A8F2-1754E9DF5ADA.jpeg',
   a:['Grab the toy.','Say nothing and feel upset.','Ask kindly to take turns.','Offer another toy to play together.']},
  {t:'Your group is working on a project. One student wants to choose everything. The others feel left out.',
   img:'https://assets.codepen.io/15152117/89BEE31E-768C-4B7A-99FE-B77DDF50D7C2.png',
   a:['Argue loudly and refuse to listen.','Do the work alone and ignore the group.','Suggest sharing jobs fairly.','Listen to everyone’s ideas.']},
  {t:'You can’t find your friends during recess and you feel lonely.',
   img:'https://assets.codepen.io/15152117/5D0AD4B1-9441-48AD-83C5-3A8B8E44330B.png',
   a:['Sit alone and feel angry.','Walk around without asking for help.','Ask another student to join their game.','Invite someone else to play with you.']},
  {t:'You are waiting in line for lunch. Another student jumps in front of you.',
   img:'https://assets.codepen.io/15152117/096DFD38-3BAE-4E0A-8127-5F476FFBBD6B.png',
   a:['Push them back.','Stay quiet but feel upset.','Politely say, “Please go to the back.”','Tell an adult if it keeps happening.']},
  {t:'You forgot to do your homework. The teacher asks for it in class.',
   img:'https://assets.codepen.io/15152117/B5C86444-DEED-4E9E-BD0D-2D2FD2A64886.png',
   a:['Lie and say you did it.','Stay silent and hope no one notices.','Be honest and tell the teacher.','Apologize and promise to do better.']},
  {t:'You find out your friend had a party but didn’t invite you.',
   img:'https://assets.codepen.io/15152117/B56ED08C-2C31-42AA-868C-3508CEE707A1.png',
   a:['Say, “I won’t be your friend anymore.”','Ignore your friend all day.','Tell your friend you felt sad.','Spend time with other friends.']},
  {t:'Another student drops all their books and pencils in the hallway.',
   img:'https://assets.codepen.io/15152117/FB7C994B-D001-4C59-9FCD-75BA15AAFAE6.png',
   a:['Laugh at them.','Walk by without helping.','Stop and pick up some supplies.','Ask, “Do you need help?”']},
  {t:'Someone makes a joke about your clothes and other kids laugh.',
   img:'https://assets.codepen.io/15152117/086F7A3F-19D8-4A98-B81E-5997BC6AAAA6.png',
   a:['Tease them back.','Pretend it didn’t happen but feel hurt.','Say, “That’s not kind.”','Walk away and stay calm.']},
  {t:'Two of your close friends are arguing and they want you to choose sides.',
   img:'https://assets.codepen.io/15152117/7F4FE209-60B9-4A60-8EFE-C31DAF8EED99.png',
   a:['Pick one side and fight with the other.','Stay silent but feel uncomfortable.','Say, “I want to be friends with both.”','Suggest they talk calmly.']},
  {t:'During PE, teams are picking players. You are chosen last.',
   img:'https://assets.codepen.io/15152117/95172FAC-4FA0-4565-B872-745E59A9765A.png',
   a:['Shout, “That’s not fair!”','Stay upset and play without trying.','Remind yourself, “I can still do my best.”','Play kindly with the team anyway.']},
  {t:'Your partner doesn’t want to do any work in your science project.',
   img:'https://assets.codepen.io/15152117/581B1666-1E4C-43E0-9345-1FAD5DE9E18D.png',
   a:['Yell at your partner.','Do all the work alone and feel angry.','Ask your partner politely to join.','Divide the jobs fairly.']},
  {t:'You bump into a student in the hallway and they fall down.',
   img:'https://assets.codepen.io/15152117/4067C718-3211-49E0-87D9-D9B862457370.png',
   a:['Laugh and walk away.','Say nothing and hope they’re okay.','Say, “I’m sorry, are you okay?”','Help them pick up their things.']},
  {t:'A new student is sitting alone at lunch and looks sad.',
   img:'https://assets.codepen.io/15152117/450CC195-D040-41C1-BC97-916CFEB727B9.png',
   a:['Ignore them.','Look at them but do nothing.','Invite them to your table.','Say, “Do you want to play with us?”']},
  {t:'The class is very noisy and you can’t concentrate on your work.',
   img:'https://assets.codepen.io/15152117/641A62D5-AE55-44D0-B779-7CEB47762215.png',
   a:['Yell at everyone to be quiet.','Sit quietly but can’t work.','Ask the group to lower voices.','Move to a quieter space.']},
  {t:'You told your friend a secret, but now everyone knows.',
   img:'https://assets.codepen.io/15152117/4079F327-8AF8-43E3-ADEC-97B6D28B62DF.png',
   a:['Shout, “You’re not my friend anymore!”','Stop talking to them but say nothing.','Tell them calmly how you feel.','Ask them not to share secrets again.']},
  {t:'You really wanted to win a board game, but you lost.',
   img:'https://assets.codepen.io/15152117/B4FB9A91-DF34-4E58-A853-0846A44ED953.png',
   a:['Say, “That’s not fair!”','Stay upset and stop playing.','Say, “Good game.”','Take a deep breath and try again.']},
  {t:'You wanted to be the lead in the play, but the teacher chose another student.',
   img:'https://assets.codepen.io/15152117/5BD169E2-19F0-4700-BD2E-EAA226A325FE.png',
   a:['Refuse to join the play at all.','Do the role but stay upset.','Try your best in your role.','Congratulate the person chosen.']},
  {t:'You don’t have your pencil in class and can’t do the work.',
   img:'https://assets.codepen.io/15152117/4A08994E-834E-4C22-B0F5-788D3CFBF977.png',
   a:['Grab one from someone’s desk.','Sit quietly and do nothing.','Ask politely to borrow one.','Say thank you after borrowing.']},
  {t:'Your group can’t decide which game to play at recess. Everyone wants something different.',
   img:'https://assets.codepen.io/15152117/F41F697E-5A6A-4011-9C09-B1DFB9DEA7E9.png',
   a:['Argue until you win.','Stay silent but feel upset.','Suggest taking turns.','Suggest voting.']},
  {t:'You see a younger student who looks lost in the hallway.',
   img:'https://assets.codepen.io/15152117/38C79667-296A-40D3-A65F-0E28DE75EE63.png',
   a:['Laugh and walk away.','Notice them but say nothing.','Ask, “Do you need help?”','Walk them to the right place.']},
  {t:'Another student blames you for something you didn’t do.',
   img:'https://assets.codepen.io/15152117/E5213045-C5F2-4C3A-8305-B77E12B49A05.png',
   a:['Shout, “It’s not me!”','Stay silent and feel upset.','Calmly say, “I didn’t do that.”','Explain what really happened.']},
  {t:'During class discussion, your partner keeps interrupting you.',
   img:'https://assets.codepen.io/15152117/6D47DFB3-2229-46FE-B496-84E353C9881D.png',
   a:['Interrupt them back.','Stay silent and give up.','Say, “Please let me finish.”','Wait for your turn.']},
  {t:'You see a student cheating in a board game.',
   img:'https://assets.codepen.io/15152117/BDE57689-91D8-4194-9027-5D5C224E7AE0.png',
   a:['Cheat too.','Stay quiet and let it happen.','Say kindly, “Let’s play fair.”','Ask to restart the game.']},
  {t:'You really want to answer the question, but the teacher calls on someone else.',
   img:'https://assets.codepen.io/15152117/45989EC1-5A35-4634-9A49-54289FDE2720.png',
   a:['Shout out your answer anyway.','Cross your arms and feel upset.','Wait patiently.','Listen to your classmate’s answer.']},
  {t:'You don’t understand the math problem and feel frustrated.',
   img:'https://assets.codepen.io/15152117/35769101-76B8-4D54-BE48-99560D37523A.png',
   a:['Give up and stop trying.','Sit quietly and feel upset.','Ask a classmate for help.','Ask the teacher politely.']},
];

/* Calm strategies — number kept only for popup title */
const CALM = [
  {num:1, e:'🖐️', t:'5 Finger Breathing', how:'Trace each finger: breathe in going up. Breathe out going down. Repeat five times.', why:'It slows your heart rate and brings focus to your body.'},
  {num:2, e:'🔟', t:'Count to Ten',       how:'Count slowly from 1 to 10 before reacting. If needed, count again.',                why:'It creates a pause to choose a calmer response.'},
  {num:3, e:'🚰', t:'Drink Water',        how:'Take slow sips of water. Notice the cool feeling and your breathing.',              why:'It refreshes you and reduces stress sensations.'},
  {num:4, e:'🪑', t:'Take a Break',       how:'Sit in a calm spot for 2 minutes. Notice your breath and relax your shoulders.',    why:'It lowers emotional intensity so you can think.'},
  {num:5, e:'🧸', t:'Stress Toy',         how:'Squeeze for 3 seconds. Release for 3 seconds. Repeat five times.',                 why:'It releases muscle tension safely.'},
  {num:6, e:'📝', t:'Write/Draw',         how:'Write or draw your feelings for 2 minutes. Name at least one emotion.',            why:'It helps your brain process emotions.'},
  {num:7, e:'🚶', t:'Take a Walk',        how:'Walk for 1–2 minutes. Breathe in for 4, out for 4.',                                why:'It burns stress energy and resets attention.'},
  {num:8, e:'🎵', t:'Music',              how:'Play a calm song. Breathe with the beat.',                                         why:'It regulates breathing and mood through rhythm.'},
  {num:9, e:'🗣️', t:'Talk to Adult',     how:'Tell a trusted adult what happened. Say how you feel and what you need.',          why:'It gives support and new options.'},
  {num:10,e:'😌', t:'Self-Talk',          how:'Say: “I can handle this.” Repeat three times.',                                    why:'It replaces negative thoughts with helpful ones.'},
];

/* =========================
   WYR LOGIC
========================= */
const leftEmoji = document.getElementById('leftEmoji');
const rightEmoji = document.getElementById('rightEmoji');
const leftText  = document.getElementById('leftText');
const rightText = document.getElementById('rightText');
const counterBtn= document.getElementById('wyrListBtn');
const listPopup = document.getElementById('wyrListPopup');
const listUl    = document.getElementById('wyrList');
const closeList = document.getElementById('wyrCloseList');

let idx = 0;
function renderWYR(i){
  idx = i;
  const pair = WYR[i];
  leftEmoji.textContent = pair.A.e; leftText.textContent = pair.A.t;
  rightEmoji.textContent = pair.B.e; rightText.textContent = pair.B.t;
  counterBtn.textContent = `${i+1} / ${WYR.length}`;
}
document.getElementById('wyrNext').addEventListener('click', ()=> renderWYR((idx+1)%WYR.length));
counterBtn.addEventListener('click', ()=>{
  listUl.innerHTML = '';
  WYR.forEach((p,i)=>{
    const li = document.createElement('li');
    li.textContent = `${i+1}. ${p.A.t}  OR  ${p.B.t}`;
    li.addEventListener('click', ()=>{ renderWYR(i); listPopup.classList.add('hidden'); });
    listUl.appendChild(li);
  });
  listPopup.classList.remove('hidden');
});
closeList.addEventListener('click', ()=> listPopup.classList.add('hidden'));
renderWYR( Math.floor(Math.random()*WYR.length) );

/* =========================
   EMOTION SPINNER
========================= */
const emoEmoji = document.getElementById('emoEmoji');
const emoName  = document.getElementById('emoName');
document.getElementById('emoSpin').addEventListener('click', ()=>{
  const i = Math.floor(Math.random()*EMOTIONS.length);
  emoEmoji.textContent = EMOTIONS[i].e;
  emoName.textContent  = EMOTIONS[i].n;
});

/* =========================
   POSITIVE CHOICES MATCH
========================= */
const pcmImage = document.getElementById('pcmImage');
const pcmTitle = document.getElementById('pcmTitle');
const ansBtns  = [0,1,2,3].map(i => document.getElementById('ans'+i));
function newPCM(){
  const i = Math.floor(Math.random()*PCM.length);
  const card = PCM[i];
  pcmImage.src = card.img;
  pcmTitle.textContent = card.t;
  const toneEmoji = ['🚫','😐','🙂','🤝'];
  card.a.forEach((txt, k)=>{
    ansBtns[k].querySelector('.a-emoji').textContent = toneEmoji[k];
    ansBtns[k].querySelector('.a-text').textContent  = txt;
  });
}
document.getElementById('pcmNew').addEventListener('click', newPCM);
newPCM();

/* =========================
   CALM-DOWN WHEEL (color segments, no numbers)
========================= */
const wheel = document.getElementById('wheel');

/* разноцветные сегменты без цифр */
function buildWheelSegments(){
  const cx=100, cy=100, r=98, seg=360/10;
  const colors=['#ff5a5a','#ff8d1a','#ffd400','#7bd300','#2ec4b6',
                '#4f8cff','#7a5cff','#c964ff','#ff63b6','#ff6c6c'];
  for(let i=0;i<10;i++){
    const start=(i*seg-90)*Math.PI/180, end=((i+1)*seg-90)*Math.PI/180;
    const x1=cx+r*Math.cos(start), y1=cy+r*Math.sin(start);
    const x2=cx+r*Math.cos(end),   y2=cy+r*Math.sin(end);

    const path=document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`);
    path.setAttribute('fill', colors[i]);
    path.setAttribute('stroke','#111'); path.setAttribute('stroke-width','1.5');
    wheel.appendChild(path);
  }
}
buildWheelSegments();

/* popup elements */
const calmDialog=document.getElementById('calmDialog');
const calmEmoji =document.getElementById('calmEmoji');
const calmTitle =document.getElementById('calmTitle');
const calmHow   =document.getElementById('calmHow');
const calmWhy   =document.getElementById('calmWhy');

/* spin logic: выбираем стратегию 1–10, показываем модалку
   (каждое предложение на новой строке) */
document.getElementById('calmSpin').addEventListener('click', ()=>{
  const pick = Math.floor(Math.random()*CALM.length); // 0..9
  const anglePer = 360/10;
  const turns = 3 + Math.random()*2;
  const target = pick*anglePer;

  wheel.animate(
    [{transform:'rotate(0deg)'},{transform:`rotate(${turns*360 + target}deg)`}],
    {duration:1300, easing:'cubic-bezier(.2,.8,.2,1)'}
  );

  setTimeout(()=>{
    wheel.style.transform = `rotate(${target}deg)`;

    const s = CALM[pick];
    calmEmoji.textContent = s.e;
    calmTitle.textContent = `${s.num}. ${s.t}`;
    calmHow.textContent = s.how.replace(/\. /g, '.\n');
    calmWhy.textContent = s.why.replace(/\. /g, '.\n');

    calmDialog.showModal();
  }, 1300);
});