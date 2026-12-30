(()=>{
const $=s=>document.querySelector(s),root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)');
// Where fruit sits around the can: x, y and size in % of the can's height, tilt, layer. Same order as the fruit lists in flavors.js.
const SPOTS=[[-31,-24,42,-8,'back'],[35,-25,34,8,'back'],[-38,30,35,-4,'front'],[33,30,36,6,'front'],[-61,4,17,-10,'back'],[57,4,15,10,'back']];
let at=-1,busy=0;
const fruitURL=k=>`img/fruit/${k.replace('~','')}.webp`,canURL=f=>`img/hero/${f.id}.webp`;
const shelf=$('.shelf');
FLAVORS.forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.title=f.name;b.setAttribute('aria-label',f.name);b.innerHTML=`<img src="img/mini/${f.id}.webp" alt="" draggable="false"><span>${f.name}</span>`;b.style.cssText=`--tile:${f.bg};--on:${f.text}`;b.onclick=()=>show(i);shelf.append(b)});

function place(f){
  return f.fruit.split(' ').map((k,i)=>{const s=SPOTS[i],m=k.endsWith('~'),im=new Image();im.src=fruitURL(k);im.alt='';im.draggable=false;
    // tall fruit such as a whole pineapple gets extra room
    const s2=/^pineapple-[14]|^whitegrape|^vanilla/.test(k)?s[2]*1.4:s[2];
    im.className=i>3?'side':'';im.style.cssText=`--dx:${s[0]};--dy:${s[1]};--s:${s2};--r:${s[3]}deg;--m:${m?-1:1}`;$('.burst.'+s[4]).append(im);return im});
}
async function show(i,dir){
  i=(i+FLAVORS.length)%FLAVORS.length;if(i===at)return;
  const f=FLAVORS[i],first=at<0,me=++busy;dir=dir||(i>at?1:-1);at=i;
  [...shelf.children].forEach((b,j)=>b.setAttribute('aria-current',j===i));
  const can=new Image();can.src=canURL(f);can.alt=`${f.name} can`;can.draggable=false;
  try{await can.decode()}catch{}
  if(me!==busy)return;
  const oldCans=document.querySelectorAll('.stage img'),oldFruit=document.querySelectorAll('.burst img');
  root.classList.toggle('ready',!first);   // colors fade only when flipping, not on arrival
  root.style.setProperty('--bg',f.bg);root.style.setProperty('--text',f.text);$('meta[name=theme-color]').content=f.bg;
  $('h2').textContent=f.name;$('.notes').textContent=(f.kind?'Limited edition. ':'')+f.notes;
  $('.stage').append(can);const fruit=place(f);
  if(!first||from()>=0)history.replaceState(null,'','#'+f.id);
  if(calm.matches||first){oldCans.forEach(e=>e.remove());oldFruit.forEach(e=>e.remove())}
  else{
    // The old can slides out, the new one lands, and its fruit bursts out from behind it.
    oldCans.forEach(e=>e.animate([{transform:'none',opacity:1},{transform:`translateY(${-dir*135}%) rotate(${-dir*10}deg)`,opacity:1}],{duration:380,easing:'cubic-bezier(.5,0,.9,.5)',fill:'forwards'}).onfinish=()=>e.remove());
    oldFruit.forEach(e=>e.animate([{opacity:1},{opacity:0,scale:.6}],{duration:200,easing:'ease-in',fill:'forwards'}).onfinish=()=>e.remove());
    can.animate([{transform:`translateY(${dir*135}%) rotate(${dir*10}deg)`},{transform:'none'}],{duration:560,easing:'cubic-bezier(.2,1.1,.4,1)'});
    fruit.forEach((e,j)=>e.animate([{transform:'translate(0,0) rotate(-120deg) scale(.15)',opacity:0},{opacity:1,offset:.2},{}],{duration:640,delay:150+j*14,easing:'cubic-bezier(.15,1.2,.35,1)',fill:'backwards'}));
  }
  [1,-1].forEach(d=>{const g=FLAVORS[(i+d+FLAVORS.length)%FLAVORS.length];new Image().src=canURL(g);g.fruit.split(' ').forEach(k=>new Image().src=fruitURL(k))});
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
