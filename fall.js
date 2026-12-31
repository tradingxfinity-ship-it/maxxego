// The two cans in "Big energy. Short list." turn, drop as you scroll and land on the podium in "Where to buy".
// Each can is 36 rendered pictures of one full turn (img/turn/<flavor>-00…35.webp); the scroll position picks the picture.
(()=>{
const box=document.querySelector('.fall'),bar=document.querySelector('.bar'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,N=36,small=innerWidth<=820,CW=small?320:480,CH=Math.round(CW*1000/480);   // phones draw smaller pictures, which look the same there and use half the memory
const clamp=v=>Math.max(0,Math.min(1,v)),mix=(a,b,t)=>a+(b-a)*t,soft=t=>t*t*(3-2*t);
const cans=[...box.querySelectorAll('.duo i')].map((from,k)=>{
  const id=from.dataset.can,cv=document.createElement('canvas');cv.width=CW;cv.height=CH;cv.className='faller';cv.setAttribute('aria-hidden','true');box.append(cv);
  return{id,from,cv,k,roll:+from.dataset.roll,to:box.querySelector(`.podium [data-can="${id}"]`),ctx:cv.getContext('2d'),pics:[],files:[],got:0,last:-1}});
const landed=box.querySelector('.landed');
if(!calm)box.classList.add('ready');
let s0=0,s1=1,now=-1,goal=0,ticking=false;
function at(el){let x=0,y=0,e=el;while(e&&e!==box){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return{x:x+el.offsetWidth/2,y:y+el.offsetHeight/2,h:el.offsetHeight}}
function measure(){
  const top=box.getBoundingClientRect().top+scrollY,b=bar.offsetHeight,vh=innerHeight,duo=box.querySelector('.duo'),shop=box.querySelector('.shop'),d=at(duo),pod=box.querySelector('.podium'),q=at(pod);
  cans.forEach(c=>{c.a=at(c.from);c.b=at(c.to)});
  s0=top+Math.max(-b,d.y+d.h/2-vh)+vh*.05;                                  // both cans are fully on screen
  s1=top+Math.max(Math.min(shop.offsetTop-b,q.y+q.h/2-vh)-vh*.07,s0-top+vh*.45); // the podium is fully on screen
  s1=Math.min(s1,document.documentElement.scrollHeight-vh-2);
  cans.forEach(c=>c.last=-1);aim();if(now<0)now=goal;paint()}
const aim=()=>goal=calm?0:clamp((scrollY-s0)/(s1-s0));
function pic(c,f){for(let d=0;d<N;d++)for(const j of[f-d,f+d]){const p=c.pics[j];if(p)return p}}
const spin=q=>-18+378*soft(q);   // the same turn the pictures were rendered with
function turn(x,p,by){   // slide the label round the can by the last few degrees, so the turn is smooth between pictures
  // k = drawn pixels per unit. Strips start and end on whole pixels, or Safari leaves thin lines between them.
  const mid=239,R=172,k=CW/480,W=6,A=Math.round((mid-R)*k),B=Math.round((mid+R-2)*k);by=Math.max(-.2,Math.min(.2,by));x.clearRect(0,0,CW,CH);
  const g=p.width/480,ph=p.height;
  const from=d=>{const u=Math.max(-1,Math.min(1,(d-mid)/R));return mid+R*Math.sin(Math.asin(u)-by*(1-Math.abs(u)**5))};
  x.drawImage(p,0,0,A/k*g,ph,0,0,A,CH);x.drawImage(p,B/k*g,0,(480-B/k)*g,ph,B,0,CW-B,CH);
  for(let a=A;a<B;a+=W){const w=Math.min(W,B-a),l=from(a/k),r=from((a+w)/k);x.drawImage(p,l*g,0,Math.max(r-l,.5)*g,ph,a,0,w,CH)}}
function land(c){   // a small bounce, and the knock sets the shop signs swinging
  c.to.animate([{translate:'0 0',scale:'1.035 .955',easing:'ease-out'},{translate:'0 -4.5%',scale:'.985 1.015',offset:.32,easing:'ease-in'},{translate:'0 0',scale:'1.02 .975',offset:.6,easing:'ease-out'},{translate:'0 -1.1%',scale:'1 1',offset:.8,easing:'ease-in'},{translate:'0 0',scale:'1 1'}],{duration:620});
  const s=box.querySelectorAll('.signs li')[c.k];if(s)s.animate([0,10,-8,5.5,-3.5,2,-1,0].map(d=>({rotate:(c.k?-d:d)+'deg',easing:'ease-in-out'})),{duration:2100})}
function paint(){
  cans.forEach(c=>{
    const q=clamp((now-c.k*.09)/.91),e=soft(q),h=mix(c.a.h,c.b.h,e)*(1+.06*Math.sin(Math.PI*q)),done=q>=1&&!calm;
    c.cv.style.transform=`translate(${mix(c.a.x,c.b.x,e)-h*.24}px,${mix(c.a.y,c.b.y,mix(q,e,.55))-h/2}px) rotate(${c.roll*(1-e)+(c.k?-1:1)*16*Math.sin(Math.PI*q)*(1-q)}deg)`;
    c.cv.style.width=h*.48+'px';c.cv.style.height=h+'px';
    if(done!==c.done){c.to.classList.toggle('here',done);if(done&&c.done===false)land(c);c.done=done}c.cv.style.visibility=done?'hidden':'visible';
    const f=q*(N-1);if(Math.abs(f-c.last)<.01)return;
    const i=Math.round(f),p=pic(c,i);if(!p)return;
    if(c.got===N)c.last=f;
    turn(c.ctx,p,(spin(f/(N-1))-spin(c.pics.indexOf(p)/(N-1)))*Math.PI/180)
  });
  landed.style.opacity=calm?1:clamp((now-.86)/.14)}
function tick(){now+=(goal-now)*.2;if(Math.abs(goal-now)<.0006)now=goal;paint();if(now!==goal)requestAnimationFrame(tick);else ticking=false}
const go=()=>{aim();if(!ticking&&now!==goal){ticking=true;requestAnimationFrame(tick)}};
let run=0;
function load(){const mine=++run;   // unpack the pictures in the background, a few at a time, so scrolling never waits for them
  const jobs=[];(calm?[0]:[0,35,18,9,27,4,13,22,31].concat([...Array(N).keys()])).forEach(i=>cans.forEach(c=>{if(!jobs.some(j=>j[0]===c&&j[1]===i))jobs.push([c,i])}));
  const breathe=()=>new Promise(r=>setTimeout(r,small?24:8));
  const next=async()=>{const j=mine===run&&jobs.shift();if(!j)return;const[c,i]=j;
    // the first picture is shown standing still, so phones get that one at full size
    try{if(c.pics[i])return next();
      const file=c.files[i]||await(await fetch(`img/turn/${small&&i?'small/':''}${c.id}-${String(i).padStart(2,'0')}.webp?can=3`)).blob(),p=await createImageBitmap(file);
      if(mine!==run){p.close();return}
      if(small)c.files[i]=file;c.pics[i]=p;c.got++;
      if(!ticking&&i===Math.round(clamp((now-c.k*.09)/.91)*(N-1))){c.last=-1;paint()}}catch{}
    await breathe();next()};
  for(let k=0;k<2;k++)next()}
// Phones hand the memory back when this part is far away. The small files are kept, so coming back needs no download.
function drop(){run++;cans.forEach(c=>{c.pics.forEach((p,i)=>{if(i&&i!==N-1){p.close();delete c.pics[i];c.got--}})})}
new IntersectionObserver((e,o)=>{if(e.at(-1).isIntersecting){if(!small)o.disconnect();load()}else if(small)drop()},{rootMargin:'220% 0px'}).observe(box);
new ResizeObserver(measure).observe(document.body);addEventListener('resize',measure);addEventListener('scroll',go,{passive:true});measure();
})();
