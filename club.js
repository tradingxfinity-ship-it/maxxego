// The ambassador section: a pretend TikTok feed that flips through the flavors, and the application form.
// The feed runs only while it is on screen, and stops flipping once a flavor is picked.
(()=>{
const club=document.querySelector('.club'),$=s=>club.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,EVERY=3600;
const screen=$('.screen'),cast=$('.cast'),bar=$('.time i'),who=$('.who'),form=$('.join'),out=$('.reply');
let at=-1,picked=false,seen=false,timer,job=0,run,live=[];
const pic=(src,cls,w,h)=>{const i=new Image(w,h);i.src=src;i.className=cls;i.alt='';i.draggable=false;return i};
const cut=f=>[...new Set(f.fruit.split(' ').map(k=>k.replace(/[~@*].*/,'')))].filter(k=>k!==f.star);
const parts=f=>{const[a=f.star,b=f.star]=cut(f);return[pic(`img/fruit/small/${f.star}.webp`,'f1'),pic(`img/podium/cans/${f.id}.webp?can=2`,'c',400,941),pic(`img/fruit/small/${a}.webp`,'f2'),pic(`img/fruit/small/${b}.webp`,'f3')]};
const ready=new Map,load=i=>{if(!ready.has(i)){const p=parts(FLAVORS[i]);ready.set(i,Promise.all(p.map(m=>m.decode().catch(()=>{}))).then(()=>p))}return ready.get(i)};

async function show(i){
  const me=++job,f=FLAVORS[i],now=await load(i);if(me!==job||i===at)return;
  const first=at<0,old=[...screen.children],gone=[...cast.children];at=i;live=now;
  const clip=document.createElement('div');clip.className='clip';clip.style.setProperty('--c',f.bg);
  clip.innerHTML='<svg viewBox="0 0 90 182" preserveAspectRatio="none"><path d="M-10 15 100 167M100 15-10 167"/></svg>';
  screen.append(clip);cast.append(...now);$('.tag').textContent=`${f.name} #MaxxEgo`;
  if(first||calm){old.forEach(e=>e.remove());gone.forEach(e=>now.includes(e)||e.remove())}
  else{
    const o={duration:460,easing:'cubic-bezier(.3,1,.35,1)'};
    clip.animate([{transform:'translateY(100%)'},{transform:'none'}],o).onfinish=()=>old.forEach(e=>e.remove());
    gone.forEach(e=>{if(now.includes(e))return;const a=e.animate([{transform:'none',opacity:1},{transform:'translateY(-60%) scale(.7)',opacity:0}],{duration:240,easing:'ease-in',fill:'forwards'});a.onfinish=()=>{if(!live.includes(e))e.remove();a.cancel()}});
    now.forEach((e,n)=>e.animate([{transform:`translateY(${n===1?70:40}%) rotate(${n%2?-26:70}deg) scale(.3)`,opacity:0},{opacity:1,offset:.25},{transform:'none',opacity:1}],{duration:n===1?620:700,delay:n===1?90:170+n*40,easing:'cubic-bezier(.2,1.35,.4,1)',fill:'backwards'}));
    love(3)}
  load((i+1)%FLAVORS.length)}

// hearts float up from the like button
const heart=$('.like svg');
function love(n){if(calm)return;for(let k=0;k<n;k++){const h=heart.cloneNode(true);h.setAttribute('class','love');$('.phone').append(h);const x=(Math.random()-.6)*170,r=(Math.random()-.5)*70;
  h.animate([{transform:'scale(.4)',opacity:0},{transform:`translate(${x*.4}%,-120%) rotate(${r}deg) scale(1.15)`,opacity:1,offset:.25},{transform:`translate(${x}%,-560%) rotate(${-r}deg) scale(.8)`,opacity:0}],{duration:1300+Math.random()*500,delay:k*130,easing:'ease-out',fill:'backwards'}).onfinish=()=>h.remove()}}
$('.like').onclick=()=>love(6);

// flip every few seconds, only while it is on screen and nothing is picked yet
function next(){clearTimeout(timer);if(run){run.cancel();run=null}if(!seen||calm||document.hidden||picked)return;
  run=bar.animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:EVERY});timer=setTimeout(()=>{show((at+1)%FLAVORS.length);next()},EVERY)}
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();show(0)}},{rootMargin:'100% 0px'}).observe(club);
new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;next()},{threshold:.35}).observe($('.phone'));
document.addEventListener('visibilitychange',next);

// ---- the form ----
const cans=$('.cans');
FLAVORS.forEach((f,i)=>{const l=document.createElement('label');l.style.setProperty('--tile',f.bg);l.title=f.name;
  l.innerHTML=`<input type="radio" name="flavor" value="${f.id}" aria-label="${f.name}"><img src="img/mini/${f.id}.webp?can=2" alt="" width="85" height="230" loading="lazy" draggable="false">`;
  l.firstChild.onchange=()=>{picked=true;$('.mine').textContent=f.name;next();show(i);if(at===i)love(3)};cans.append(l)});
const tok=$('#c-tok'),clean=v=>v.trim().replace(/^.*tiktok\.com\/@?/i,'').replace(/[?/].*$/,'').replace(/^@+/,'');
tok.addEventListener('input',()=>{who.textContent='@'+(clean(tok.value).slice(0,24)||'yourhandle');who.style.setProperty('--fit',Math.min(1,12.5/who.textContent.length));   // long handles get smaller, so they stay on one line
  if(!calm)who.animate([{transform:'scale(1.14) rotate(-3deg)'},{transform:'none'}],{duration:260,easing:'cubic-bezier(.3,1.7,.5,1)'})});
tok.addEventListener('blur',()=>{tok.value=clean(tok.value)});
form.addEventListener('submit',e=>{
  e.preventDefault();tok.value=clean(tok.value);
  const[name,mail,adult]=['#c-name','#c-mail','.adult input'].map($);
  const checks=[[name,name.value.trim(),'Enter your name.'],[tok,/^[\w.]{2,24}$/.test(tok.value),'Enter your TikTok handle, like yourhandle. Letters, numbers, dots and underscores only.'],[mail,mail.value.trim()&&mail.checkValidity(),'Enter an email address like you@example.com.'],
    [cans.querySelector('input'),picked,'Pick your flavor.'],[adult,adult.checked,'You need to be 18 or older to apply.']];
  checks.forEach(([el,ok])=>el.setAttribute('aria-invalid',!ok));
  const bad=checks.find(c=>!c[1]);
  // NOT CONNECTED YET: send the form (name, tiktok, email, flavor) to the client's inbox or form service here, then change this message.
  out.textContent=bad?bad[2]:'This is a preview, so nothing was sent. Applications open at launch.';
  if(bad)bad[0].focus();else love(10)});
})();
