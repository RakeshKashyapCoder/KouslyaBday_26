'use strict';

/* ══════════════════════════════════════════
   DATA
══════════════════════════════════════════ */
const WHY = [
  ['🛡️','You saved me from wrong decisions — even when I was convinced they were brilliant ideas.'],
  ['💡','You gave advice when I needed it most, not when it was easy to give.'],
  ['🫂','You cared when I pretended everything was fine. You always saw through it.'],
  ['🔍','You saw problems before I did. Somehow. Every time.'],
  ['⭐','You always wanted the best for me, even when I didn\'t want it for myself.'],
  ['🧭','You became someone whose opinion genuinely matters to me. That\'s rare.'],
];

const CRIMES = [
  ['Crime #1','Being shorter than my patience.'],
  ['Crime #2','Giving me advice I hate hearing because it turns out you\'re right.'],
  ['Crime #3','Always being right. Suspiciously, consistently, annoyingly right.'],
  ['Crime #4','Caring too much. This is a crime. I\'m filing it.'],
  ['Crime #5','Making me realize my plans are terrible. Every single time.'],
  ['Crime #6','Being emotionally unavailable for nonsense but available for every crisis.'],
];

const THINGS = [
  "You're proof that height and authority are completely unrelated.",
  "You can detect bad decisions before they happen. Like a GPS for terrible choices.",
  "You somehow became my mummy without any legal paperwork.",
  "Your lectures are longer than university courses. And somehow more useful.",
  "You care too much. It is suspicious. I am watching you.",
  "You have a PhD in saying 'I told you so.' First class honours.",
  "You somehow know I'm wrong before I even finish explaining my plan.",
  "You can win arguments using pure, devastating, undeniable facts.",
  "You are annoyingly, unreasonably, impressively responsible.",
  "You never stop caring. Even when I give you every reason to.",
  "You remember things I forget. Conveniently. Against me.",
  "You always check if I'm okay. Even when you already know I'm not.",
  "You have elite-level patience. You need it. For me.",
  "You somehow tolerate me.",
  "That's honestly the most impressive thing on this list.",
  "Good things come in small packages.",
  "Extremely small packages.",
  "Very, very small packages.",
  "Almost microscopic packages, if we're being precise.",
  "Fine. I'll stop before I get kicked.",
  "Your advice has saved me more times than I'll ever admit out loud.",
  "You make people feel safe. That's a gift. A real one.",
  "You show up when it matters. Every time. Without being asked.",
  "You make life genuinely better for everyone around you.",
  "You deserve more appreciation than you get.",
  "Despite every roast on this list — you are one of the best people I've ever met.",
];

const REASONS = [
  "You always know how to make me laugh 😂",
  "You never judge me, even when you absolutely should.",
  "You listen — not to respond, but to actually understand.",
  "You remember every small thing I tell you.",
  "You show up — even when I say 'it's okay, don't worry.'",
  "You tell me the truth, even when it's not what I want to hear.",
  "You've been my calm in every storm.",
  "You make even ordinary days feel worth remembering.",
  "You believe in me on days I don't believe in myself.",
  "You never make me feel like a burden.",
  "You check on me without me asking.",
  "You make me want to be a better person.",
  "You have the best reactions to everything. Always.",
  "You've seen me at my worst and stayed anyway.",
  "You never hold grudges. You just move forward.",
  "Talking to you always makes things feel lighter.",
  "You have wisdom that makes no sense for your age.",
  "You make me feel genuinely seen and understood.",
  "You are the most loyal person I know.",
  "Your friendship is one of the best things that happened to me.",
  "You somehow manage to be both annoying and irreplaceable.",
  "You roast me back. It keeps things fair.",
  "You've made September 2022 one of the best moments of my life.",
  "You are proof that some friendships are just meant to be.",
  "You're my favourite person to complain about everything with.",
  "You are the kind of friend people spend a lifetime looking for. I found you in 2022. Lucky me. 💜",
];

const PHOTO_CAPS = ['That smile 💜','Best moment ever 🌸','Us being us ✨','No caption needed 💫','Pure joy 😊','Forever memories 💜'];
const SECTIONS   = ['s1','s2','s3','s4','s5','s6','s7','s8','s9','s10'];
const EMOJIS     = ['💜','💜','💜','✨','💫','🌸'];

/* ══════════════════════════════════════════
   HELPERS
══════════════════════════════════════════ */
const $ = id => document.getElementById(id);
const mk = (tag,cls,html='') => { const e=document.createElement(tag); if(cls)e.className=cls; if(html)e.innerHTML=html; return e; };

function spawnHeart(layer, x) {
  const h = mk('span','heart');
  h.textContent = EMOJIS[Math.random()*EMOJIS.length|0];
  const dur = 8 + Math.random()*8;
  h.style.cssText = `left:${x??Math.random()*100}vw;font-size:${12+Math.random()*18}px;animation-duration:${dur}s;animation-delay:${-Math.random()*dur}s`;
  layer.appendChild(h);
  setTimeout(() => h.remove(), (dur+2)*1000);
}

/* ══════════════════════════════════════════
   BUILD DOM
══════════════════════════════════════════ */
$('whyGrid').innerHTML = WHY.map(([ic,tx],i) =>
  `<div class="why-card reveal" style="--d:${.1+i*.1}s"><div class="wi">${ic}</div><p>${tx}</p></div>`).join('');

$('crimesGrid').innerHTML = CRIMES.map(([n,t],i) =>
  `<div class="card tc reveal" style="--d:${.1+i*.05}s;text-align:left"><div class="cn">${n}</div><p style="color:var(--muted);font-size:.94rem">${t}</p></div>`).join('');

$('thingsGrid').innerHTML = THINGS.map((t,i) =>
  `<div class="card tc reveal${i===25?' sp':''}" style="--d:${.05+i*.05}s"><span class="tn">${String(i+1).padStart(2,'0')}</span><p>${t}</p></div>`).join('');

$('reasonsGrid').innerHTML = REASONS.map((r,i) =>
  `<div class="rc reveal${i===25?' wide':''}" style="--d:${.05+i*.05}s"><div class="rf"><span class="rl">Reason ${i+1}</span><span class="ri">💜</span><span class="rh">Hover to reveal</span></div><div class="rb"><p>${r}</p></div></div>`).join('');



/* ══════════════════════════════════════════
   DOT NAV
══════════════════════════════════════════ */
const dotNav = $('dotNav');
SECTIONS.forEach(id => {
  const a = mk('a'); a.href='#'+id; a.dataset.s=id;
  a.onclick = e => { e.preventDefault(); $(id)?.scrollIntoView({behavior:'smooth'}); };
  dotNav.appendChild(a);
});

function syncNav() {
  const mid = scrollY + innerHeight/2;
  SECTIONS.forEach(id => {
    const el = $(id); if(!el) return;
    dotNav.querySelector(`[data-s="${id}"]`)?.classList.toggle('on', el.offsetTop<=mid && el.offsetTop+el.offsetHeight>mid);
  });
}
addEventListener('scroll', syncNav, {passive:true}); syncNav();

/* ══════════════════════════════════════════
   TYPEWRITER
══════════════════════════════════════════ */
const heroSub = $('heroSub');
const TWText  = 'The friend who somehow became my life advisor, therapist, emergency contact, and part-time parent.';
const cursor  = mk('span','cursor');
heroSub.appendChild(cursor);
let ti=0;
(function tw(){ if(ti<TWText.length){ heroSub.insertBefore(document.createTextNode(TWText[ti++]),cursor); setTimeout(tw,36+Math.random()*28); } })();

/* ══════════════════════════════════════════
   HEARTS
══════════════════════════════════════════ */
const HL = $('heartsLayer');
for(let i=0;i<12;i++) setTimeout(()=>spawnHeart(HL), Math.random()*3000);
setInterval(()=>spawnHeart(HL), 700);

/* ══════════════════════════════════════════
   PARTICLES
══════════════════════════════════════════ */
(function(){
  const c=$('particles'), ctx=c.getContext('2d');
  const resize=()=>{ c.width=innerWidth; c.height=innerHeight; };
  resize(); addEventListener('resize',resize,{passive:true});
  const pts=Array.from({length:60},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:1+Math.random()*2,dx:(Math.random()-.5)*.3,dy:-.1-Math.random()*.3,a:Math.random()*.5+.1}));
  (function loop(){
    ctx.clearRect(0,0,c.width,c.height);
    pts.forEach(p=>{
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(196,181,253,${p.a})`; ctx.fill();
      p.x+=p.dx; p.y+=p.dy;
      if(p.y<-10){p.y=c.height+10;p.x=Math.random()*c.width;}
      if(p.x<0)p.x=c.width; if(p.x>c.width)p.x=0;
    });
    requestAnimationFrame(loop);
  })();
})();

/* ══════════════════════════════════════════
   CONFETTI
══════════════════════════════════════════ */
(function(){
  const c=$('confetti'),ctx=c.getContext('2d');
  c.width=innerWidth; c.height=innerHeight;
  const COLS=['#8B5CF6','#A78BFA','#C4B5FD','#F9A8D4','#FCD34D','#34D399','#60A5FA'];
  const pp=Array.from({length:140},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height,w:6+Math.random()*10,h:3+Math.random()*6,col:COLS[Math.random()*COLS.length|0],rot:Math.random()*Math.PI*2,rs:(Math.random()-.5)*.14,dy:2+Math.random()*3,dx:(Math.random()-.5)*1.2,a:1}));
  let t0=null;
  (function draw(ts){
    if(!t0)t0=ts; const e=ts-t0;
    ctx.clearRect(0,0,c.width,c.height);
    if(e>4000)pp.forEach(p=>p.a=Math.max(0,1-(e-4000)/1500));
    pp.forEach(p=>{ ctx.save(); ctx.globalAlpha=p.a; ctx.translate(p.x,p.y); ctx.rotate(p.rot); ctx.fillStyle=p.col; ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h); ctx.restore(); p.y+=p.dy; p.x+=p.dx; p.rot+=p.rs; });
    if(e<6000)requestAnimationFrame(draw); else ctx.clearRect(0,0,c.width,c.height);
  })(0);
})();

/* ══════════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════════ */
const revObs = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('on'); }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>revObs.observe(e));

/* ══════════════════════════════════════════
   FRIENDSHIP COUNTER
══════════════════════════════════════════ */
const START = new Date('2022-10-20T00:00:00'), PREV={};
function tick(){
  const now=new Date(), df=now-START, ts=df/1000|0;
  let yr=now.getFullYear()-START.getFullYear(), mo=now.getMonth()-START.getMonth();
  if(mo<0){yr--;mo+=12;} if(now.getDate()<START.getDate()){mo--;if(mo<0){yr--;mo+=11;}}
  const base=new Date(START); base.setFullYear(base.getFullYear()+yr); base.setMonth(base.getMonth()+mo);
  const vals={cY:yr,cMo:mo,cD:Math.floor((now-base)/86400000),cH:Math.floor(ts/3600)%24,cMi:Math.floor(ts/60)%60,cS:ts%60};
  Object.entries(vals).forEach(([id,v])=>{ const el=$(id); if(el&&PREV[id]!==v){el.textContent=v;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');PREV[id]=v;} });
}
tick(); setInterval(tick,1000);

/* ══════════════════════════════════════════
   MOUSE PARALLAX
══════════════════════════════════════════ */
let mx=0,my=0;
addEventListener('mousemove',e=>{mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2;},{passive:true});
(function par(){
  document.querySelectorAll('[data-par]').forEach((el,i)=>{ const d=.012+(i%3)*.007; el.style.transform=`translate(${mx*38*d}px,${my*38*d}px)`; });
  requestAnimationFrame(par);
})();

/* ══════════════════════════════════════════
   SIGNATURE TYPEWRITER
══════════════════════════════════════════ */
const sigEl=$('sig'); let sigDone=false;
new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting&&!sigDone){ sigDone=true; const txt='With love — from your Problem Child ❤️'; let i=0; (function st(){ if(i<txt.length){sigEl.textContent+=txt[i++];setTimeout(st,58+Math.random()*38);} })(); }
}),{threshold:.5}).observe(sigEl);

/* ══════════════════════════════════════════
   FINAL SECTION HEARTS
══════════════════════════════════════════ */
const fhLayer=$('finalHearts');
new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) for(let i=0;i<22;i++) setTimeout(()=>spawnHeart(fhLayer,Math.random()*100+'%'),Math.random()*3500); }),{threshold:.3}).observe($('s10'));

/* ══════════════════════════════════════════
   REASON CARD FLIP (TOUCH)
══════════════════════════════════════════ */
document.querySelectorAll('.rc').forEach(c=>c.addEventListener('click',()=>c.classList.toggle('fl')));

/* ══════════════════════════════════════════
   PHOTO UPLOAD + LIGHTBOX
══════════════════════════════════════════ */
const photos=[];
document.querySelectorAll('.ph-slot').forEach((slot,i)=>{
  const inp=slot.querySelector('.ph-input'), img=slot.querySelector('.ph-img'), ph=slot.querySelector('.ph-ph');
  inp.addEventListener('change',()=>{
    if(!inp.files[0])return;
    const url=URL.createObjectURL(inp.files[0]);
    img.src=url; img.style.display='block'; ph.style.opacity='0';
    slot.style.border='2px solid rgba(139,92,246,.5)';
    const cap=slot.closest('.ph-card')?.querySelector('.ph-cap')?.value||'';
    photos[i]={url,cap};
    img.onclick=()=>openLB(i);
  });
  slot.closest('.ph-card')?.querySelector('.ph-cap')?.addEventListener('input',e=>{ if(photos[i])photos[i].cap=e.target.value; });
});

let lbI=0;
function openLB(i){ const p=photos[i]; if(!p)return; lbI=i; $('lbImg').src=p.url; $('lbCap').textContent=p.cap||''; $('lightbox').style.display='flex'; }
$('lbClose').onclick=$('lbBg').onclick=()=>$('lightbox').style.display='none';
$('lbPrev').onclick=()=>openLB((lbI-1+photos.length)%photos.length);
$('lbNext').onclick=()=>openLB((lbI+1)%photos.length);
addEventListener('keydown',e=>{ if(e.key==='Escape')$('lightbox').style.display='none'; });

/* ══════════════════════════════════════════
   AMBIENT MUSIC
══════════════════════════════════════════ */
let actx=null, gain=null, on=false;
$('musicBtn').addEventListener('click',()=>{
  const btn=$('musicBtn');
  if(!actx){
    actx=new(window.AudioContext||window.webkitAudioContext)();
    gain=actx.createGain(); gain.gain.value=0; gain.connect(actx.destination);
    [[220,.04],[330,.03],[440,.02]].forEach(([f,g])=>{
      const o=actx.createOscillator(); o.type='sine'; o.frequency.value=f;
      const og=actx.createGain(); og.gain.value=g;
      const lfo=actx.createOscillator(); lfo.frequency.value=.12+(f*.0001);
      const lg=actx.createGain(); lg.gain.value=3;
      lfo.connect(lg); lg.connect(o.frequency);
      o.connect(og); og.connect(gain);
      o.start(); lfo.start();
    });
  }
  on=!on;
  gain.gain.cancelScheduledValues(actx.currentTime);
  gain.gain.setTargetAtTime(on?.055:0,actx.currentTime,.6);
  btn.classList.toggle('on',on); btn.textContent=on?'🎵':'🔇';
});

/* ══════════════════════════════════════════
   BIRTHDAY WISH POPUP
══════════════════════════════════════════ */
let wishShown=false;
new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting&&!wishShown){ wishShown=true; setTimeout(()=>$('wishPop').style.display='flex',3200); }
}),{threshold:.5}).observe($('s10'));
$('wishBtn').onclick=()=>{ $('wishPop').style.display='none'; for(let i=0;i<28;i++) setTimeout(()=>spawnHeart(HL),Math.random()*2000); };

/* ══════════════════════════════════════════
   SMOOTH SCROLL
══════════════════════════════════════════ */
document.querySelectorAll('.scroll-to').forEach(a=>a.addEventListener('click',e=>{ e.preventDefault(); document.querySelector(a.getAttribute('href'))?.scrollIntoView({behavior:'smooth'}); }));
