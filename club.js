// The ambassador section: three phones flip through the flavors like a TikTok feed, and a two-step application form.
// On the front phone the can really turns: img/spin has 36 pictures of one full turn per flavor, in one sheet of 9 by 4.
// The feed runs only while it is on screen, and stops flipping once a flavor is picked.
(()=>{
const club=document.querySelector('.club'),$=s=>club.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,EVERY=4400,N=FLAVORS.length;
const front=$('.lead'),bar=$('.time i'),who=$('.who'),form=$('.join'),out=$('.reply');
let at=-1,picked=-1,seen=false,timer,job=0,run,lap=0;
const pic=(src,cls,w,h)=>{const i=new Image(w,h);i.src=src;i.className=cls;i.alt='';i.draggable=false;return i};
const can=f=>{const c=document.createElement('div');c.className='c';c.append(pic(`img/podium/cans/${f.id}.webp?can=4`,'',400,941));return c};
const parts=f=>{const[a=f.star,b=f.star]=[...new Set(f.fruit.split(' ').map(k=>k.replace(/[~@*].*/,'')))].filter(k=>k!==f.star);
  return[can(f),pic(`img/fruit/small/${f.star}.webp`,'f1'),pic(`img/fruit/small/${a}.webp`,'f2'),pic(`img/fruit/small/${b}.webp`,'f3')]};
// the right-hand phone shows what is up next; each phone keeps its own pictures, unpacked before they move
const phones=[[front,0,parts],[$('.mate.l'),5,f=>[can(f)]],[$('.mate.r'),1,f=>[can(f)]]].map(([el,plus,make])=>({el,plus,make,screen:el.querySelector('.screen'),cast:el.querySelector('.cast'),kept:new Map,live:[]}));
const load=(p,i)=>{i=(i+p.plus)%N;if(!p.kept.has(i)){const m=p.make(FLAVORS[i]);p.kept.set(i,Promise.all(m.map(x=>(x.firstChild||x).decode().catch(()=>{}))).then(()=>m))}return p.kept.get(i)};

// ---- the turning can: it stays in the middle of the front phone and spins like a showpiece ----
const small=matchMedia('(max-width:820px),(pointer:coarse)').matches,sheets=new Map;
const sheet=i=>{const id=FLAVORS[i].id;if(calm)return;
  if(!sheets.has(i)){const s={};sheets.set(i,s);s.ready=fetch(`img/spin/${small?'small/':''}${id}.webp?v=4`).then(r=>r.ok?r.blob():Promise.reject()).then(b=>createImageBitmap(b)).then(b=>{if(sheets.get(i)===s)s.pic=b;else b.close()}).catch(()=>{if(sheets.get(i)===s)setTimeout(()=>{if(sheets.get(i)===s){sheets.delete(i);if(i===at)sheet(i)}},1500)})}return sheets.get(i)};
const tidy=()=>sheets.forEach((s,i)=>{if(i!==at&&i!==(at+1)%N){if(s.pic)s.pic.close();sheets.delete(i)}});   // keeps only this can and the next in memory
let looping=0,born=0;
// how many turns it has made after t milliseconds: two that slow down as it comes round to face you, a short rest, then two smooth ones, and so on
const turns=t=>{const n=Math.floor(t/EVERY),k=Math.min(1,(t%EVERY)/(n?3700:3500));return n?2*(k<.5?2*k*k:1-2*(1-k)**2):2*(1-(1-k)**2)};
function spin(now){looping=0;if(!seen||calm||document.hidden||at<0)return;looping=requestAnimationFrame(spin);
  const el=phones[0].can,s=sheets.get(at);if(!el||!s||!s.pic)return;if(!born)born=now;
  const n=Math.round(turns(now-born)*36)%36;if(el.n===n)return;el.n=n;
  let cv=el.querySelector('canvas');if(!cv){cv=document.createElement('canvas');cv.width=s.pic.width/9;cv.height=s.pic.height/4;el.append(cv)}
  if(n){const w=cv.width,h=cv.height,x=cv.getContext('2d',{willReadFrequently:true});x.clearRect(0,0,w,h);x.drawImage(s.pic,n%9*w,(n/9|0)*h,w,h,0,0,w,h)}
  el.classList.toggle('turning',n>0)}   // facing you, it shows the sharp still
const go=()=>{if(!looping)looping=requestAnimationFrame(spin)};

const X='<svg viewBox="0 0 90 182" preserveAspectRatio="none"><path d="M-10 15 100 167M100 15-10 167"/></svg>';
// a swipe: the old video slides up and out, the new one slides in under it, each with its own can. The fruit on the edges swaps softly.
function swipe(p,f,now,wait,still){
  const old=[...p.screen.children],gone=p.live,clip=document.createElement('div'),[c,...fruit]=now;p.live=fruit;p.can=c;c.n=-1;c.classList.remove('turning');
  clip.className='clip';clip.style.setProperty('--c',f.bg);clip.innerHTML=X+X;clip.append(c);p.screen.append(clip);p.cast.append(...fruit);
  if(still){old.forEach(e=>e.remove());gone.forEach(e=>fruit.includes(e)||e.remove());return}
  const o={duration:520,delay:wait,easing:'cubic-bezier(.3,.9,.3,1)',fill:'both'};
  old.forEach(e=>e.animate([{transform:'none'},{transform:'translateY(-101%)'}],o).onfinish=()=>e.remove());clip.animate([{transform:'translateY(101%)'},{transform:'none'}],{...o,fill:'backwards'});
  gone.forEach(e=>{if(fruit.includes(e))return;const a=e.animate([{transform:'none',opacity:1},{transform:'scale(.6)',opacity:0}],{duration:200,easing:'ease-in',fill:'forwards'});a.onfinish=()=>{if(!p.live.includes(e))e.remove();a.cancel()}});
  fruit.forEach((e,n)=>e.animate([{transform:'scale(.5)',opacity:0},{transform:'none',opacity:1}],{duration:420,delay:wait+200+n*70,easing:'cubic-bezier(.2,1.3,.4,1)',fill:'backwards'}))}
async function show(i){
  const me=++job,sets=await Promise.all(phones.map(p=>load(p,i)));if(me!==job||i===at)return;
  const still=at<0||calm;at=i;born=0;$('.tag').textContent=`${FLAVORS[i].name} #Maxxego`;
  phones.forEach((p,n)=>swipe(p,FLAVORS[(i+p.plus)%N],sets[n],n*110,still));if(!still)love(3);
  sheet(i);go();tidy();if(picked<0){phones.forEach(p=>load(p,(i+1)%N));if(seen)sheet((i+1)%N)}}

// hearts float up from the like button
const heart=$('.like svg');
function love(n){if(calm)return;for(let k=0;k<n;k++){const h=heart.cloneNode(true);h.setAttribute('class','love');front.append(h);const x=(Math.random()-.6)*170,r=(Math.random()-.5)*70;
  h.animate([{transform:'scale(.4)',opacity:0},{transform:`translate(${x*.4}%,-120%) rotate(${r}deg) scale(1.15)`,opacity:1,offset:.25},{transform:`translate(${x}%,-560%) rotate(${-r}deg) scale(.8)`,opacity:0}],{duration:1300+Math.random()*500,delay:k*130,easing:'ease-out',fill:'backwards'}).onfinish=()=>h.remove()}}
$('.like').onclick=()=>love(6);

// flip every few seconds, only while it is on screen and nothing is picked yet
function next(){const me=++lap;clearTimeout(timer);if(run){run.cancel();run=null}club.classList.toggle('playing',seen&&!document.hidden);
  if(!seen||calm||document.hidden)return;go();if(picked>=0)return;
  run=bar.animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:EVERY,fill:'forwards'});
  // on a slow connection it stays on this flavor until this can has had its spin and the next one is ready to
  const wait=t=>new Promise(r=>setTimeout(r,t)),here=at;
  timer=setTimeout(async()=>{await Promise.race([Promise.all([sheet(here<0?0:here)?.ready,sheet((at+1)%N)?.ready]),wait(30000)]);await wait(80);if(me!==lap)return;   // a moment for the spin to start
    const left=born?born+3600-performance.now():0;if(left>0)await wait(left);if(me===lap){show((at+1)%N);next()}},EVERY)}
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();sheet(0);show(0)}},{rootMargin:'100% 0px'}).observe(club);
new IntersectionObserver(e=>{const was=seen;seen=e.at(-1).isIntersecting;next();if(seen&&at>=0&&picked<0)sheet((at+1)%N);
  // the first time you see it, the two phones behind fan out
  if(seen&&!was&&!calm&&!club.dataset.met){club.dataset.met=1;born=0;[[phones[1],'rotate(4deg) scale(.8)'],[phones[2],'rotate(4deg) scale(.8)']].forEach(([p,from],n)=>p.el.animate([{transform:from},{transform:getComputedStyle(p.el).transform}],{duration:750,delay:60+n*70,easing:'cubic-bezier(.2,1.4,.4,1)',fill:'backwards'}))}},{threshold:.35}).observe(front);
document.addEventListener('visibilitychange',next);

// ---- the form ----
const cans=$('.cans'),[one,two]=club.querySelectorAll('.step'),tok=$('#c-tok'),name=$('#c-name'),mail=$('#c-mail'),adult=$('.adult input');
FLAVORS.forEach((f,i)=>{const l=document.createElement('label');l.style.setProperty('--tile',f.bg==='#FFD60A'?'#fff':f.bg);l.title=f.name;
  l.innerHTML=`<input type="radio" name="flavor" value="${f.id}" aria-label="${f.name}"><img src="img/mini/${f.id}.webp?can=4" srcset="img/mini/${f.id}.webp?can=4 2x,img/menu/${f.id}.webp?can=4 3x" alt="" width="85" height="230" loading="lazy" draggable="false">`;
  l.firstChild.onchange=()=>{picked=i;$('.mine').textContent=f.name;out.textContent='';sheet(i);next();at===i?(born=0,love(3)):show(i)};cans.append(l)});
const clean=v=>v.trim().replace(/^.*tiktok\.com\/@?/i,'').replace(/[?/].*$/,'').replace(/^@+/,'');
tok.addEventListener('input',()=>{const t=clean(tok.value).slice(0,24)||'yourhandle';who.textContent='@'+t;$('.handle').classList.remove('bad');
  // long handles get smaller, so they stay on one line
  who.style.setProperty('--fit',Math.min(1,12.5/(t.length+1)));$('.handle').style.setProperty('--fit',Math.min(1,15/(t.length+1)));
  if(!calm)who.animate([{transform:'scale(1.14) rotate(-3deg)'},{transform:'none'}],{duration:260,easing:'cubic-bezier(.3,1.7,.5,1)'})});
tok.addEventListener('blur',()=>{tok.value=clean(tok.value)});
const turn=on=>{one.classList.toggle('here',!on);one.classList.toggle('done',on);two.classList.toggle('here',on);one.inert=on;two.inert=!on;out.textContent='';(on?name:tok).focus({preventScroll:true})};
$('.again').onclick=()=>turn(false);
// marks what is missing, says what to do about the first one, and puts the cursor there
const check=list=>{list.forEach(([el,ok])=>el.setAttribute('aria-invalid',!ok));$('.handle').classList.toggle('bad',tok.getAttribute('aria-invalid')==='true');const bad=list.find(x=>!x[1]);out.textContent=bad?bad[2]:'';if(bad)bad[0].focus();return!bad};
form.addEventListener('submit',e=>{e.preventDefault();
  if(one.classList.contains('here')){tok.value=clean(tok.value);
    if(!check([[tok,/^[\w.]{2,24}$/.test(tok.value),'Enter your TikTok handle. Letters, numbers, dots and underscores only.'],[cans.querySelector('input'),picked>=0,'Pick your flavor.']]))return;
    $('.you').textContent='@'+tok.value;turn(true);love(6);return}
  if(!check([[name,name.value.trim(),'Enter your name.'],[mail,mail.value.trim()&&mail.checkValidity(),'Enter an email address like you@example.com.'],[adult,adult.checked,'You need to be 18 or older to apply.']]))return;
  // NOT CONNECTED YET: send the form (tiktok, flavor, name, email) to the client's inbox or form service here, then change this message.
  out.textContent='This is a preview, so nothing was sent. Applications open at launch.';love(10)});
})();
