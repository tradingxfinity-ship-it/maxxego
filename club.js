// The ambassador section: three phones flip through the flavors like a TikTok feed, and a two-step application form.
// On the front phone the can really turns: img/spin has 36 pictures of one full turn per flavor, in one sheet of 9 by 4.
// The feed runs only while it is on screen, and stops flipping once a flavor is picked.
(()=>{
const club=document.querySelector('.club'),$=s=>club.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,EVERY=3600,N=FLAVORS.length;
const front=$('.lead'),bar=$('.time i'),who=$('.who'),form=$('.join'),out=$('.reply');
let at=-1,picked=-1,seen=false,timer,job=0,run;
const pic=(src,cls,w,h)=>{const i=new Image(w,h);i.src=src;i.className=cls;i.alt='';i.draggable=false;return i};
const can=f=>{const c=document.createElement('div');c.className='c';c.append(pic(`img/podium/cans/${f.id}.webp?can=2`,'',400,941));return c};
const parts=f=>{const[a=f.star,b=f.star]=[...new Set(f.fruit.split(' ').map(k=>k.replace(/[~@*].*/,'')))].filter(k=>k!==f.star);
  return[can(f),pic(`img/fruit/small/${f.star}.webp`,'f1'),pic(`img/fruit/small/${a}.webp`,'f2'),pic(`img/fruit/small/${b}.webp`,'f3')]};
// the right-hand phone shows what is up next; each phone keeps its own pictures, unpacked before they move
const phones=[[front,0,parts],[$('.mate.l'),5,f=>[can(f)]],[$('.mate.r'),1,f=>[can(f)]]].map(([el,plus,make])=>({el,plus,make,screen:el.querySelector('.screen'),cast:el.querySelector('.cast'),kept:new Map,live:[]}));
const load=(p,i)=>{i=(i+p.plus)%N;if(!p.kept.has(i)){const m=p.make(FLAVORS[i]);p.kept.set(i,Promise.all(m.map(x=>(x.firstChild||x).decode().catch(()=>{}))).then(()=>m))}return p.kept.get(i)};

// ---- the turning can ----
const SPINS=['fierce-punch','pineapple-blast'],small=matchMedia('(max-width:820px),(pointer:coarse)').matches,sheets=new Map;
const sheet=i=>{const id=FLAVORS[i].id;if(calm||!SPINS.includes(id))return;
  if(!sheets.has(i)){const s={};sheets.set(i,s);fetch(`img/spin/${small?'small/':''}${id}.webp`).then(r=>r.ok?r.blob():Promise.reject()).then(b=>createImageBitmap(b)).then(b=>{if(sheets.get(i)===s)s.pic=b;else b.close()}).catch(()=>{})}return sheets.get(i)};
const tidy=()=>sheets.forEach((s,i)=>{if(i!==at&&i!==(at+1)%N){if(s.pic)s.pic.close();sheets.delete(i)}});   // keeps only this can and the next in memory
let turnNo=0;
// plays the pictures in the order `steps` gives (0 = tipped forward, 35 = upright and facing you), then shows the sharp still again
function turnCan(el,i,time,wait,step){const me=++turnNo,s=sheet(i);if(!s||!s.pic)return;
  let cv=el.querySelector('canvas');if(!cv){cv=document.createElement('canvas');el.append(cv)}const w=cv.width=s.pic.width/9,h=cv.height=s.pic.height/4,x=cv.getContext('2d');let last=-1,from;
  const draw=t=>{if(me!==turnNo||!s.pic||sheets.get(i)!==s){el.classList.remove('turning');return}from=from??t;const k=Math.min(1,Math.max(0,(t-from-wait)/time)),n=Math.round(step(k)*35);
    if(n!==last){last=n;x.clearRect(0,0,w,h);x.drawImage(s.pic,n%9*w,(n/9|0)*h,w,h,0,0,w,h);el.classList.add('turning')}
    k<1?requestAnimationFrame(draw):el.classList.remove('turning')};requestAnimationFrame(draw)}
// three ways in: up from below, rolled in from the side, tossed up with a flip. All three turn while they move.
const WAYS=[[{transform:'translateY(75%) scale(.35)',opacity:0},{opacity:1,offset:.12},{transform:'translateY(-7%) scale(1.04)',offset:.55,easing:'ease-in-out'},{transform:'none',opacity:1}],
  [{transform:'translateX(-150%) rotate(-300deg)',opacity:0},{opacity:1,offset:.1},{transform:'translateX(9%) rotate(12deg)',offset:.66,easing:'ease-in-out'},{transform:'none',opacity:1}],
  [{transform:'translateY(95%) rotate(-40deg) scale(.7)',opacity:0,easing:'cubic-bezier(.2,.7,.4,1)'},{opacity:1,offset:.1},{transform:'translateY(-24%) rotate(200deg) scale(.86)',offset:.46,easing:'cubic-bezier(.6,0,.7,.6)'},{transform:'translateY(4%) rotate(360deg)',offset:.8,easing:'ease-out'},{transform:'rotate(360deg)',opacity:1}]];
const HOPS=[[{transform:'none'},{transform:'translateY(-9%) scale(1.05)',offset:.45},{transform:'none'}],
  [{transform:'none'},{transform:'translateX(-16%) rotate(-24deg)',offset:.28},{transform:'translateX(20%) rotate(20deg)',offset:.66},{transform:'none'}],
  [{transform:'none',easing:'cubic-bezier(.2,.7,.4,1)'},{transform:'translateY(-22%) rotate(180deg) scale(.86)',offset:.48,easing:'cubic-bezier(.6,0,.8,.7)'},{transform:'translateY(3%) rotate(360deg)',offset:.85},{transform:'rotate(360deg)'}]];
let way=0;const enter=(el,i,wait)=>{const w=way++%3;el.animate(WAYS[w],{duration:1350,delay:wait,easing:'cubic-bezier(.25,.8,.35,1)',fill:'backwards'});turnCan(el,i,1900,wait,k=>k)};
// once a flavor is picked the feed stops, so its can keeps performing on the spot
const again=()=>{const el=phones[0].live[0];if(!el)return;el.animate(HOPS[way++%3],{duration:1700,easing:'ease-in-out'});turnCan(el,at,1900,0,k=>Math.abs(1-2*k));love(2)};

function swipe(p,f,now,wait,still){
  const old=[...p.screen.children],gone=p.live.filter(e=>!now.includes(e)),clip=document.createElement('div');p.live=now;
  clip.className='clip';clip.style.setProperty('--c',f.bg);clip.innerHTML='<svg viewBox="0 0 90 182" preserveAspectRatio="none"><path d="M-10 15 100 167M100 15-10 167"/></svg>';
  p.screen.append(clip);p.cast.append(...now);
  if(still){old.forEach(e=>e.remove());gone.forEach(e=>e.remove());return}
  clip.animate([{transform:'translateY(101%)'},{transform:'none'}],{duration:460,delay:wait,easing:'cubic-bezier(.3,1,.35,1)',fill:'backwards'}).onfinish=()=>old.forEach(e=>e.remove());
  gone.forEach(e=>{const a=e.animate([{transform:'none',opacity:1},{transform:'translateY(-60%) scale(.7)',opacity:0}],{duration:240,delay:wait,easing:'ease-in',fill:'forwards'});a.onfinish=()=>{if(!p.live.includes(e))e.remove();a.cancel()}});
  now.forEach((e,n)=>p===phones[0]&&!n?enter(e,at,wait+90):e.animate([{transform:`translateY(${n?40:60}%) rotate(${n?70-n*45:-22}deg) scale(.3)`,opacity:0},{opacity:1,offset:.25},{transform:'none',opacity:1}],{duration:n?700:620,delay:wait+90+n*50,easing:'cubic-bezier(.2,1.35,.4,1)',fill:'backwards'}))}
async function show(i){
  const me=++job,sets=await Promise.all(phones.map(p=>load(p,i)));if(me!==job||i===at)return;
  const still=at<0||calm;at=i;$('.tag').textContent=`${FLAVORS[i].name} #MaxxEgo`;
  phones.forEach((p,n)=>swipe(p,FLAVORS[(i+p.plus)%N],sets[n],n*110,still));if(!still)love(3);
  tidy();if(picked<0){phones.forEach(p=>load(p,(i+1)%N));if(seen)sheet((i+1)%N)}}

// hearts float up from the like button
const heart=$('.like svg');
function love(n){if(calm)return;for(let k=0;k<n;k++){const h=heart.cloneNode(true);h.setAttribute('class','love');front.append(h);const x=(Math.random()-.6)*170,r=(Math.random()-.5)*70;
  h.animate([{transform:'scale(.4)',opacity:0},{transform:`translate(${x*.4}%,-120%) rotate(${r}deg) scale(1.15)`,opacity:1,offset:.25},{transform:`translate(${x}%,-560%) rotate(${-r}deg) scale(.8)`,opacity:0}],{duration:1300+Math.random()*500,delay:k*130,easing:'ease-out',fill:'backwards'}).onfinish=()=>h.remove()}}
$('.like').onclick=()=>love(6);

// flip every few seconds, only while it is on screen and nothing is picked yet
function next(){clearTimeout(timer);if(run){run.cancel();run=null}club.classList.toggle('playing',seen&&!document.hidden);
  if(!seen||calm||document.hidden)return;if(picked>=0){timer=setTimeout(()=>{again();next()},EVERY);return}
  run=bar.animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:EVERY});timer=setTimeout(()=>{show((at+1)%N);next()},EVERY)}
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();sheet(0);show(0)}},{rootMargin:'100% 0px'}).observe(club);
new IntersectionObserver(e=>{const was=seen;seen=e.at(-1).isIntersecting;next();if(seen&&at>=0&&picked<0)sheet((at+1)%N);
  // the first time you see it, the two phones behind fan out
  if(seen&&!was&&!calm&&!club.dataset.met){club.dataset.met=1;setTimeout(()=>at===0&&picked<0&&again(),700);[[phones[1],'rotate(4deg) scale(.8)'],[phones[2],'rotate(4deg) scale(.8)']].forEach(([p,from],n)=>p.el.animate([{transform:from},{transform:getComputedStyle(p.el).transform}],{duration:750,delay:60+n*70,easing:'cubic-bezier(.2,1.4,.4,1)',fill:'backwards'}))}},{threshold:.35}).observe(front);
document.addEventListener('visibilitychange',next);

// ---- the form ----
const cans=$('.cans'),[one,two]=club.querySelectorAll('.step'),tok=$('#c-tok'),name=$('#c-name'),mail=$('#c-mail'),adult=$('.adult input');
FLAVORS.forEach((f,i)=>{const l=document.createElement('label');l.style.setProperty('--tile',f.bg==='#FFD60A'?'#fff':f.bg);l.title=f.name;
  l.innerHTML=`<input type="radio" name="flavor" value="${f.id}" aria-label="${f.name}"><img src="img/mini/${f.id}.webp?can=2" alt="" width="85" height="230" loading="lazy" draggable="false">`;
  l.firstChild.onchange=()=>{picked=i;$('.mine').textContent=f.name;out.textContent='';sheet(i);next();at===i?again():show(i)};cans.append(l)});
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
