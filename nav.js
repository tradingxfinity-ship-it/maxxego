// The nav bar (its color, the flavor drop-down, the phone menu) and the can in the footer.
(()=>{
const $=s=>document.querySelector(s),bar=$('.bar'),tray=$('.tray'),fl=$('.link[data-for=flavors]'),open=$('.open'),sheet=$('.sheet'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

// The bar takes the color of the section right below it, and marks where you are.
const TONES=[['.hero','hero'],['.shelf','white'],['.lineup','white','flavors'],['.story','sky','story'],['.can','lime'],['.inside','ink','inside'],['.shop','pink'],['.club','yellow','ambassadors'],['.news','red'],['footer','ink']];
let watch;
function look(){
  if(watch)watch.disconnect();const line=bar.offsetHeight+1;
  watch=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const[,tone,at]=TONES.find(t=>e.target.matches(t[0]));
    bar.dataset.tone=tone;document.querySelectorAll('.link').forEach(l=>l.dataset.for===at?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'))}),
    {rootMargin:`-${line}px 0px -${Math.max(0,innerHeight-line-1)}px 0px`});
  TONES.forEach(t=>watch.observe($(t[0])))}
look();let wait;addEventListener('resize',()=>{clearTimeout(wait);wait=setTimeout(look,150)});

// Ten cans to pick from, in the drop-down and in the phone menu.
document.querySelectorAll('.picks').forEach(box=>FLAVORS.forEach((f,i)=>{
  const b=document.createElement('button');b.type='button';b.style.cssText=`--tile:${f.bg};--on-tile:${f.text};--i:${i}`;
  b.innerHTML=`${f.name}<img src="img/mini/${f.id}.webp?can=4" alt="" draggable="false">`;b.onclick=()=>{drop(false);menu(false);goToFlavor(i)};box.append(b)}));

// Those start as the tiny pictures the page already has. The sharp ones come once the page has loaded, or as soon as someone reaches for the bar.
let sharp=false;const sharpen=now=>{if(sharp)return;sharp=true;document.querySelectorAll('.picks').forEach(box=>{if(getComputedStyle(box.closest('.tray,.sheet')).display==='none')return;
  [...box.children].forEach(async(b,i)=>{const src=`img/menu/${FLAVORS[i].id}.webp?can=4`,im=new Image();if(now)im.fetchPriority='high';im.src=src;try{await im.decode();b.querySelector('img').src=src}catch{}})})};
const soon=()=>setTimeout(()=>(window.requestIdleCallback||setTimeout)(()=>sharpen()),1200);
if(document.readyState==='complete')soon();else addEventListener('load',soon);
bar.addEventListener('pointerenter',sharpen,{once:true});bar.addEventListener('pointerdown',sharpen,{once:true});bar.addEventListener('focusin',sharpen,{once:true});

const drop=on=>{if(on)sharpen(true);tray.classList.toggle('down',on);fl.setAttribute('aria-expanded',on)};
let shut;const later=()=>{clearTimeout(shut);shut=setTimeout(()=>drop(false),180)};
[fl,tray].forEach(e=>{e.addEventListener('pointerenter',p=>{if(p.pointerType==='mouse'){clearTimeout(shut);drop(true)}});e.addEventListener('pointerleave',p=>p.pointerType==='mouse'&&later())});
// a mouse already opened it by hovering, so its click goes to the flavors; touch and keyboard open and close it
let by='';fl.addEventListener('pointerdown',e=>by=e.pointerType);
fl.addEventListener('click',e=>{if(e.detail&&by==='mouse'){drop(false);$('#flavors').scrollIntoView()}else drop(!tray.classList.contains('down'))});

function menu(on){
  if(on===bar.classList.contains('menu-on'))return;if(on)sharpen(true);
  bar.classList.toggle('menu-on',on);open.setAttribute('aria-expanded',on);open.firstElementChild.textContent=on?'Close':'Menu';
  document.documentElement.style.overflow=on?'hidden':'';['main','footer'].forEach(s=>$(s).inert=on)}
open.onclick=()=>menu(!bar.classList.contains('menu-on'));
sheet.querySelectorAll('nav a').forEach((a,i)=>{a.style.setProperty('--i',i);a.addEventListener('click',()=>menu(false))});
$('.logo').addEventListener('click',()=>menu(false));
matchMedia('(max-width:820px),(max-aspect-ratio:1/1)').addEventListener('change',()=>{menu(false);drop(false);sharp=false;sharpen()});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(bar.classList.contains('menu-on')){menu(false);open.focus()}if(tray.classList.contains('down')){drop(false);fl.focus()}});
bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!tray.contains(e.relatedTarget)&&e.relatedTarget!==fl)drop(false)});
document.addEventListener('pointerdown',e=>{if(!bar.contains(e.target))drop(false)});

// The small can in the bar and the big one in the footer follow the flavor you picked. Pressing the big one shows the next.
const stand=$('.stand'),small=$('.now');let at=0,job=0;
async function put(i,hop){
  at=(i+FLAVORS.length)%FLAVORS.length;const me=++job,im=new Image();im.src=`img/podium/cans/${FLAVORS[at].id}.webp?can=4`;im.alt='';im.draggable=false;im.width=400;im.height=941;
  if(hop||stand.dataset.near)await im.decode().catch(()=>{});else im.loading='lazy';if(me!==job)return;
  const old=[...stand.children];stand.append(im);
  if(!hop||calm){old.forEach(e=>e.remove());return}
  old.forEach(e=>e.animate([{transform:'none'},{transform:'translateY(-70%) rotate(-40deg) scale(.7)',opacity:0}],{duration:260,easing:'ease-in',fill:'forwards'}).onfinish=()=>e.remove());
  im.animate([{transform:'translateY(110%)'},{transform:'translateY(-9%)',offset:.55,easing:'ease-in'},{transform:'scale(1.05,.95)',offset:.8},{transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.8,.4,1)'})}
stand.onclick=()=>put(at+1,true);
const flavor=i=>{small.src=`img/mini/${FLAVORS[i].id}.webp?can=4`;if(!calm)small.animate([{translate:'0 90%'},{translate:'0 0'}],{duration:450,easing:'cubic-bezier(.2,1.4,.4,1)'});put(i,false)};
addEventListener('flavor',e=>flavor(e.detail));if(window.flavorNow>=0)flavor(flavorNow);   // the first can may be up before this file has loaded
})();
