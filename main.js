
const canvas=document.querySelector('#scene'),ctx=canvas.getContext('2d'),button=document.querySelector('#motion');
let scatter=0,scatterTarget=0;
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,angle=0,mx=0,my=0,tx=0,ty=0,last=0;
const points=[];
for(let i=0;
i<17500;
i++){let u=Math.random()*Math.PI*2,v=Math.random()*Math.PI*2,r=.68+.16*Math.cos(3*u),s=.25+.055*Math.sin(5*u);
points.push([(r+s*Math.cos(v))*Math.cos(2*u),(r+s*Math.cos(v))*Math.sin(2*u),s*Math.sin(v)+.37*Math.sin(3*u),Math.random(),Math.random()*2-1,Math.random()*2-1,Math.random()*2-1]);
}function resize(){let d=Math.min(devicePixelRatio||1,2),w=canvas.clientWidth;
canvas.width=Math.round(w*d);
canvas.height=Math.round(w*d)}resize();
addEventListener('resize',resize);
canvas.addEventListener('pointermove',e=>{let b=canvas.getBoundingClientRect();
tx=(e.clientX-b.left)/b.width-.5;
ty=(e.clientY-b.top)/b.height-.5});
canvas.addEventListener('pointerenter',()=>{scatterTarget=1});
canvas.addEventListener('pointerleave',()=>{tx=ty=0;
scatterTarget=0});
function frame(t){let dt=Math.min((t-last)/1000,.05);
last=t;
if(!paused){angle+=dt*.32;
scatter+=(scatterTarget-scatter)*Math.min(1,dt*3);
mx+=(tx-mx)*.05;
my+=(ty-my)*.05}let w=canvas.width,h=canvas.height;
ctx.clearRect(0,0,w,h);
let a=angle+mx,b=.55+my,c=Math.cos(a),s=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
for(let p of points){let X=p[0]+p[4]*scatter*.19,Y=p[1]+p[5]*scatter*.19,Z=p[2]+p[6]*scatter*.19;
let x=X*c+Z*s,z=-X*s+Z*c,y=Y*cb-z*sb;
z=Y*sb+z*cb;
let k=3/(3-z),scale=w*.386*k;
ctx.fillStyle=`rgba(229,49,10,${Math.max(.09,Math.min(.9,.35+z*.3+p[3]*.22))})`;
let size=Math.max(.65,w/355*k);
ctx.fillRect(w/2+x*scale,h/2+y*scale,size,size)}requestAnimationFrame(frame)}requestAnimationFrame(frame);
function label(){button.textContent=motionLabels[language][paused?1:0];
button.setAttribute('aria-pressed',String(paused))}const translations=[["HOME", "ГЛАВНАЯ", "START"],
["WORK", "ПРОЕКТЫ", "PROJEKTY"],
["ABOUT", "ОБО МНЕ", "O MNIE"],
["CONTACT", "КОНТАКТЫ", "KONTAKT"],
["INDEPENDENT CREATOR / 2026", "НЕЗАВИСИМЫЙ АВТОР / 2026", "NIEZALEŻNY TWÓRCA / 2026"],
["Building digital experiences.", "Создаю цифровые проекты.", "Tworzę cyfrowe doświadczenia."],
["Hi, I'm enjoyer. I explore web development, minimal design and interactive experiences.", "Привет, я enjoyer. Изучаю веб-разработку, минималистичный дизайн и интерактивные технологии.", "Cześć, jestem enjoyer. Poznaję tworzenie stron, minimalistyczny design i interaktywne technologie."],
["Explore my work ↘", "Мои проекты ↘", "Zobacz moje projekty ↘"],
["001 / Web development", "001 / Веб-разработка", "001 / Tworzenie stron"],
["002 / Creative design", "002 / Креативный дизайн", "002 / Kreatywny design"],
["003 / Interactive experiences", "003 / Интерактивные проекты", "003 / Interaktywne projekty"],
["FIG. 01 / PARTICLE STUDY", "РИС. 01 / ИССЛЕДОВАНИЕ ЧАСТИЦ", "RYS. 01 / STUDIUM CZĄSTEK"],
["01 / PROJECTS", "01 / ПРОЕКТЫ", "01 / PROJEKTY"],
["Selected work.", "Избранные проекты.", "Wybrane projekty."],
["Personal website", "Личный сайт", "Strona osobista"],
["My first interactive website, built with HTML, CSS and JavaScript.", "Мой первый интерактивный сайт на HTML, CSS и JavaScript.", "Moja pierwsza interaktywna strona stworzona w HTML, CSS i JavaScript."],
["Source repository ↗", "Исходный код ↗", "Kod źródłowy ↗"],
["Architecture concept", "Архитектурный концепт", "Koncepcja architektoniczna"],
["Planned project — a minimalist architecture studio website.", "Будущий проект — минималистичный сайт архитектурной студии.", "Planowany projekt — minimalistyczna strona studia architektonicznego."],
["UPCOMING / NOT YET BUILT", "В ПЛАНАХ / ЕЩЁ НЕ СОЗДАН", "W PLANACH / JESZCZE NIE GOTOWY"],
["02 / ABOUT", "02 / ОБО МНЕ", "02 / O MNIE"],
["Curiosity meets code.", "Любопытство встречается с кодом.", "Ciekawość spotyka kod."],
["I'm learning to build websites that combine clean layouts, thoughtful details and creative interactions.", "Учусь создавать сайты, объединяющие чистый дизайн, продуманные детали и интерактивность.", "Uczę się tworzyć strony łączące przejrzysty układ, dopracowane detale i kreatywne interakcje."],
["Currently exploring", "Сейчас изучаю", "Obecnie poznaję"],
["Creative coding", "Креативное программирование", "Kreatywne programowanie"],
["03 / CONTACT", "03 / КОНТАКТЫ", "03 / KONTAKT"],
["Let’s build something.", "Создадим что-то новое.", "Stwórzmy coś razem."],
["BACK TO TOP ↑", "НАВЕРХ ↑", "NA GÓRĘ ↑"]];
translations[6]=["I’m learning web development through minimal design and interactive experiments.","Изучаю веб-разработку, экспериментирую с минималистичным дизайном и интерактивной графикой.","Uczę się tworzyć strony, eksperymentując z minimalizmem i interaktywną grafiką."];

translations[21]=["About me","Обо мне","O mnie"];

translations[26]=["Get in touch","Связаться со мной","Kontakt"];

const motionLabels={en:['Pause motion','Play motion'],ru:['Остановить анимацию','Запустить анимацию'],pl:['Wstrzymaj animację','Wznów animację']};
let language='en';
function setLanguage(lang){if(!['en','ru','pl'].includes(lang))lang='en';
language=lang;
document.documentElement.lang=lang;
document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=translations[Number(el.dataset.i18n)][['en','ru','pl'].indexOf(lang)]);
document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
document.querySelector('#scene').setAttribute('aria-label',({en:'Rotating abstract particle sculpture',ru:'Вращающаяся абстрактная фигура из частиц',pl:'Obracająca się abstrakcyjna rzeźba z cząstek'})[lang]);
label();
try{localStorage.setItem('enjoyer-language',lang)}catch(e){}}document.querySelectorAll('[data-lang]').forEach(el=>el.onclick=()=>setLanguage(el.dataset.lang));
try{setLanguage(localStorage.getItem('enjoyer-language'))}catch{setLanguage('en')};
button.onclick=()=>{paused=!paused;
label()};
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');
observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>{e.classList.add('pending');
observer.observe(e)})}

// Subtle ambient particle field;
// the existing motion control pauses both scenes.
const ambient=document.getElementById('ambient'), ac=ambient.getContext('2d');

let aw=0,ah=0,ax=0,ay=0,px=0,py=0,at=0;

const dust=Array.from({length:95},()=>({x:Math.random(),y:Math.random(),z:Math.random(),phase:Math.random()*6.28}));

function ambientResize(){aw=innerWidth;
ah=innerHeight;
const d=Math.min(devicePixelRatio||1,2);
ambient.width=Math.round(aw*d);
ambient.height=Math.round(ah*d);
ac.setTransform(d,0,0,d,0,0)}
ambientResize();
addEventListener('resize',ambientResize);

addEventListener('pointermove',e=>{ax=e.clientX/aw-.5;
ay=e.clientY/ah-.5});

function ambientFrame(t){const dt=Math.min(.05,(t-(at||t))/1000);
at=t;
ac.clearRect(0,0,aw,ah);
if(!paused){px+=(ax-px)*.035;
py+=(ay-py)*.035}for(const p of dust){if(!paused){p.y=(p.y-dt*(.008+p.z*.016)+1)%1;
p.x=(p.x+dt*.004*Math.sin(p.phase)+1)%1}const x=((p.x*aw+px*24*p.z)%aw+aw)%aw,y=((p.y*ah+py*24*p.z)%ah+ah)%ah;
ac.fillStyle=`rgba(124,75,44,${.10+p.z*.30})`;
ac.beginPath();
ac.arc(x,y,.5+p.z*1.1,0,Math.PI*2);
ac.fill()}requestAnimationFrame(ambientFrame)}
requestAnimationFrame(ambientFrame);


const word=document.querySelector('.wordmark');
addEventListener('scroll',()=>{if(!paused)word.style.transform=`translateX(${Math.min(scrollY,800)*.035}px)`},{passive:true});

const floating=document.querySelector('.floating');
document.querySelectorAll('.card').forEach(card=>{card.addEventListener('pointerenter',e=>{if(paused||e.pointerType==='touch')return;
floating.textContent=card.querySelector('.preview').textContent;
floating.classList.add('visible')});
card.addEventListener('pointermove',e=>{floating.style.left=Math.max(0,Math.min(innerWidth-240,e.clientX+22))+'px';
floating.style.top=Math.max(0,Math.min(innerHeight-145,e.clientY+22))+'px'});
card.addEventListener('pointerleave',()=>floating.classList.remove('visible'))});
button.addEventListener('click',()=>{document.body.classList.toggle('still',paused);
floating.classList.remove('visible')});

