(()=>{
const $=s=>document.querySelector(s),root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)');
// The frozen throw: seven places around the tipped can, in % of the can's height.
// x, y, size, turn, layer, blur (near and far pieces go soft), spin (how far a flat slice is turned away from you), axis of that spin.
const SPOTS=[
 [-19,-27,48,-28,'back',0,38,'1,.5,0'],
 [31,-3,44,24,'back',0,34,'.4,1,0'],
 [17,35,35,38,'front',0,40,'1,-.6,0'],
 [-33,9,31,-52,'front',0,30,'.6,1,0'],
 [47,-37,19,64,'back',.25,48,'1,.3,0'],
 [-49,-45,11,-80,'back',.7,50,'.5,1,0'],
 [-53,42,27,-24,'front',.75,42,'1,1,0']];
// Flat slices get an edge in the color of their rind and spin in space.
const RIND={bloodorange:'#C9630F',kiwi:'#5E4A20',lime:'#5F8F1A',pineapple:'#D9921B'};
// the shadow, blur and edge of one piece; u = 1% of the can's height
const PAD=6.5,look=(k,s,slice,u)=>{const n=x=>`calc(${u}*${x})`;return[slice&&`drop-shadow(${n(.5)} ${n(.7)} 0 ${RIND[k.split('-')[0]]})`,s[5]&&`blur(${n(s[5])})`,s[4]==='front'&&`drop-shadow(0 ${n(1)} ${n(2.4)} rgba(26,15,31,.4))`].filter(Boolean).join(' ')};
window.HERO={SPOTS,PAD,look};   // for paint.mjs
let at=-1,busy=0;
// Phones and tablets get smaller pictures with the shadow and blur painted in (3d/podium/paint.mjs makes them).
// iPhones draw a white box when blur() and drop-shadow() are used together on a moving picture, so there must be no filters here on touch screens.
const phone=matchMedia('(max-width:820px),(pointer:coarse)'),narrow=matchMedia('(max-width:560px)'),size=()=>phone.matches?'small/':'';
const fruitURL=(f,k,i)=>phone.matches?`img/hero/painted/${f.id}-${i}.webp?can=2`:`img/fruit/${k.replace(/[~@*].*/,'')}.webp`,canURL=f=>`img/hero/${phone.matches?'painted/':''}${f.id}.webp?can=2`,dropsURL=f=>`img/drops/${size()}${f.id}.webp`;
const pieces=f=>f.fruit.split(' ').slice(0,narrow.matches?4:9);   // narrow screens have no room for the outer three
// Every picture has a see-through corner. If the corner is solid, or there is no picture at all, it came out blank: get it again, and leave it out if that fails too.
const dot=document.createElement('canvas');dot.width=dot.height=1;const peek=dot.getContext('2d',{willReadFrequently:true});
const sound=im=>{if(!im.naturalWidth)return false;try{peek.clearRect(0,0,1,1);peek.drawImage(im,0,0,2,2,0,0,1,1);return peek.getImageData(0,0,1,1).data[3]<200}catch{return true}};
async function unpack(im){const src=im.src;for(let n=0;n<3;n++){if(n)im.src=src+(src.includes('?')?'&':'?')+'again='+n;await im.decode().catch(()=>{});if(sound(im)){im.style.visibility='';return}im.style.visibility='hidden'}}
async function unpackAll(list){if(!phone.matches)return Promise.all(list.map(unpack));for(const im of list)await unpack(im)}   // phones: one at a time
const shelf=$('.shelf');
FLAVORS.forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.title=f.name;b.setAttribute('aria-label',f.name);b.innerHTML=`<img src="img/mini/${f.id}.webp?can=2" alt="" draggable="false"><span>${f.name}</span>`;b.style.cssText=`--tile:${f.bg};--on:${f.text}`;b.onclick=()=>show(i);shelf.append(b)});

const wrap=(e,c)=>{const w=document.createElement('i');w.className=c;w.append(e);return w};
function place(f){
  const d=new Image();d.src=dropsURL(f);d.alt='';d.draggable=false;d.className='drops';d.style.cssText='--dx:0;--dy:0;--s:168;--r:0deg;--m:1;--spin:0deg;--axis:1,0,0';
  return [[d,'back']].concat(pieces(f).map((t,i)=>{
    // name, then optionally ~ to mirror, @turn and *size to adjust the spot
    const [,k,flip,turn,size]=t.match(/^([\w-]+)(~?)(?:@(-?\d+))?(?:\*([\d.]+))?$/),s=SPOTS[i],im=new Image();
    const slice=/^(bloodorange-\d|kiwi-1|lime-1|pineapple-2)$/.test(k);
    im.src=fruitURL(f,k,i);im.alt='';im.draggable=false;im.className=(i>3?'side ':'')+(i===5?'far ':'')+(slice?'slice':'');
    im.style.cssText=`--dx:${s[0]};--dy:${s[1]};--s:${s[2]*(size||1)+(phone.matches?2*PAD:0)};--r:${turn??s[3]}deg;--m:${flip?-1:1};--spin:${slice?s[6]:0}deg;--axis:${s[7]};`;if(!phone.matches)im.style.filter=look(k,s,slice,'var(--u)');
    return[im,s[4]]}));
}
let sweep=null,color='';
function paintOver(next,first,dir){   // slide a panel of the new color across, then make it the background
  if(sweep){sweep.cancel();sweep=null}
  if(first||calm.matches){root.style.setProperty('--bg',color=next);return}
  root.style.setProperty('--bg',color);color=next;
  // the nav bar gets the same panel, moved over so the slanted edge runs in one line through both
  const h=$('.hero').offsetHeight,lean=Math.tan(12*Math.PI/180)*(h+$('.bar').offsetHeight)/2,all=[[$('.hero .wash'),0],[$('.bar .wash'),lean]],far=dir*$('.hero .wash').offsetWidth*1.06;
  const runs=all.map(([w,x])=>{w.style.background=next;w.style.visibility='visible';return w.animate([{transform:`translateX(${far+x}px) skewX(-12deg)`},{transform:`translateX(${x}px) skewX(-12deg)`}],{duration:560,easing:'cubic-bezier(.5,0,.25,1)'})});
  sweep={cancel:()=>runs.forEach(r=>r.cancel())};
  runs[0].onfinish=()=>{root.style.setProperty('--bg',next);all.forEach(([w])=>w.style.visibility='hidden');sweep=null}}
function slam(big){
  document.querySelectorAll('.hero .x').forEach(e=>{const s=e.classList.contains('l')?-1:1;
    e.animate(big?[{transform:`translateX(${s*105}%)`,easing:'cubic-bezier(.6,0,1,.7)'},{transform:'none',offset:.5,easing:'ease-out'},{transform:`translateX(${s*2.2}%)`,offset:.68,easing:'ease-in'},{transform:'none'}]
      :[{transform:'none',easing:'ease-out'},{transform:`translateX(${s*5}%)`,offset:.4,easing:'ease-in'},{transform:'none'}],{duration:big?800:520})})}
// The hero moves on by itself. It waits while it is off screen, in a hidden tab, or while someone is choosing a flavor.
const EVERY=7000,mouse=matchMedia('(hover:hover)');let clock,seen=true,moved=-1e5;
addEventListener('pointermove',e=>moved=e.timeStamp,{passive:true});   // a mouse that is just resting there doesn't hold it
const held=()=>document.hidden||!seen||$('.tray.down,.menu-on,.hero :focus-visible,.shelf :focus-visible')||(mouse.matches&&performance.now()-moved<4000&&$('.arrows:hover,.shelf:hover'));
function wind(){clearTimeout(clock);if(!calm.matches)clock=setTimeout(()=>held()?wind():show(at+1,1,true),EVERY)}
new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;wind()},{threshold:.5}).observe($('#hero'));
document.addEventListener('visibilitychange',wind);calm.addEventListener('change',wind);
async function show(i,dir,auto){
  i=(i+FLAVORS.length)%FLAVORS.length;wind();if(i===at)return;
  $('.flavor').setAttribute('aria-live',auto?'off':'polite');   // screen readers only hear the changes someone asked for
  const f=FLAVORS[i],first=at<0,me=++busy;dir=dir||(i>at?1:-1);at=i;
  [...shelf.children].forEach((b,j)=>b.setAttribute('aria-current',j===i));
  const can=new Image();can.src=canURL(f);can.alt=`${f.name} can`;can.draggable=false;if(phone.matches)can.className='painted';
  const parts=place(f);await unpack(can);if(me!==busy)return;
  await Promise.race([unpackAll(parts.map(p=>p[0])),new Promise(r=>setTimeout(r,400))]);   // unpack the pictures before anything moves
  if(me!==busy)return;
  const oldCans=document.querySelectorAll('.spin'),oldFruit=document.querySelectorAll('.bit');
  root.classList.toggle('ready',!first);   // colors fade only when flipping, not on arrival
  paintOver(f.bg,first,dir);root.style.setProperty('--text',f.text);root.style.setProperty('--pick',f.bg);$('meta[name=theme-color]').content=f.bg;window.flavorNow=i;dispatchEvent(new CustomEvent('flavor',{detail:i}));
  $('.flavor h2').textContent=f.name;$('.notes').textContent=(f.kind?'Limited edition. ':'')+f.notes;
  const body=wrap(can,'spin');$('.stage').append(body);const fruit=parts.map(([e,side])=>{const w=wrap(e,'bit');$('.burst.'+side).append(w);return w});
  if(!auto&&(!first||from()>=0))history.replaceState(null,'','#'+f.id);
  if(calm.matches){oldCans.forEach(e=>e.remove());oldFruit.forEach(e=>e.remove())}
  else{
    // The X's slam together, the old can spins away, the new one spins in and its fruit bursts out from behind it.
    const wait=first?300:0;
    slam(first);
    oldCans.forEach(e=>e.animate([{transform:'none'},{transform:`translateY(${-dir*140}%) rotate(${-dir*150}deg) scale(.8)`}],{duration:400,easing:'cubic-bezier(.5,0,.9,.5)',fill:'forwards'}));
    oldFruit.forEach(e=>e.animate([{transform:'none',opacity:1},{transform:'scale(.3)',opacity:0}],{duration:220,easing:'ease-in',fill:'forwards'}));
    // cleared by a timer: Safari can hold back the "finished" signal, and the old pictures would pile up in memory
    setTimeout(()=>[...oldCans,...oldFruit].forEach(e=>e.remove()),440);
    body.animate([{transform:`translateY(${dir*130}%) rotate(${dir*330}deg) scale(.55)`},{transform:'none'}],{duration:900,delay:wait,easing:'cubic-bezier(.16,1.12,.3,1)',fill:'backwards'});
    fruit.forEach((e,j)=>e.animate([{transform:`rotate(${dir*-70}deg) scale(.05)`,opacity:0},{opacity:1,offset:.15},{transform:'none',opacity:1}],{duration:800,delay:wait+240+j*22,easing:'cubic-bezier(.15,1.3,.35,1)',fill:'backwards'}));
    $('.flavor').animate([{transform:`translateX(${dir*36}px)`,opacity:0},{transform:'none',opacity:1}],{duration:420,delay:wait+120,easing:'cubic-bezier(.2,.9,.3,1)',fill:'backwards'});
  }
  [1,-1].forEach(d=>{const g=FLAVORS[(i+d+FLAVORS.length)%FLAVORS.length];new Image().src=canURL(g);new Image().src=dropsURL(g);pieces(g).forEach((k,j)=>new Image().src=fruitURL(g,k,j))});
}
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>show(at+ +b.dataset.step,+b.dataset.step));
addEventListener('keydown',e=>{if(scrollY>innerHeight*.6||e.target.matches('input'))return;const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();show(at+d,d)}});
let x0=null,y0;const hero=$('#hero');
hero.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});
addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)show(at+(dx<0?1:-1),dx<0?1:-1)});
addEventListener('pointercancel',()=>x0=null);
const from=()=>FLAVORS.findIndex(f=>'#'+f.id===location.hash);
addEventListener('hashchange',()=>{if(from()>=0)show(from())});
show(Math.max(0,from()));
window.showFlavor=show;
})();
