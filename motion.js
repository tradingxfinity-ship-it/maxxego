// Things that start when they come into view: the air show's launch and the footer X's. Nothing here runs while it is off screen.
(()=>{
if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
document.documentElement.classList.add('moving');
const once=(el,opt,fn)=>new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();fn()}},opt).observe(el);
const story=document.querySelector('.story'),show=story.querySelector('.show-air');let ready;
once(story,{rootMargin:'120% 0px'},()=>{const all=[...story.querySelectorAll('img')];all.forEach(i=>i.loading='eager');
  // phones unpack them one at a time, which needs far less memory
  ready=innerWidth>820?Promise.all(all.map(i=>i.decode().catch(()=>{}))):all.reduce((p,i)=>p.then(()=>i.decode().catch(()=>{})),Promise.resolve())});
once(show,{threshold:.3},async()=>{await Promise.race([ready,new Promise(r=>setTimeout(r,1500))]);show.classList.add('fly')});
story.classList.add('away');new IntersectionObserver(e=>story.classList.toggle('away',!e.at(-1).isIntersecting)).observe(story);
const mark=document.querySelector('.mark');
once(mark,{threshold:.7},()=>{mark.classList.add('hit');mark.querySelectorAll('.slam').forEach(e=>{const s=e.classList.contains('l')?-1:1;
  e.animate([{transform:`translateX(${s*100}vw)`,easing:'cubic-bezier(.6,0,1,.75)'},{transform:'none',offset:.55,easing:'ease-out'},{transform:`translateX(${s*.09}em)`,offset:.72,easing:'ease-in'},{transform:'none'}],{duration:850})});
  // the hit makes the can jump
  mark.querySelector('.stand').animate([{translate:'0 0',easing:'ease-out'},{translate:'0 -11%',rotate:'7deg',offset:.4,easing:'ease-in'},{translate:'0 0',rotate:'0deg',offset:.75,easing:'ease-out'},{translate:'0 -1.5%',offset:.88,easing:'ease-in'},{translate:'0 0'}],{duration:640,delay:440})});
})();
