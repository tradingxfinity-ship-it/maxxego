// The two cans in "Big ego. Short list." turn, drop as you scroll and land on the podium in "Where to buy".
// Each can is 36 rendered pictures of one full turn (img/turn/<flavor>-00…35.webp); the scroll position picks the picture.
(()=>{
const box=document.querySelector('.fall'),bar=document.querySelector('.bar'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,N=36;
const clamp=v=>Math.max(0,Math.min(1,v)),mix=(a,b,t)=>a+(b-a)*t,soft=t=>t*t*(3-2*t);
const cans=[...box.querySelectorAll('.duo i')].map((from,k)=>{
  const id=from.dataset.can,cv=document.createElement('canvas');cv.width=480;cv.height=1000;cv.className='faller';cv.setAttribute('aria-hidden','true');box.append(cv);
  return{id,from,cv,k,roll:+from.dataset.roll,to:box.querySelector(`.podium [data-can="${id}"]`),ctx:cv.getContext('2d'),pics:[],last:-1}});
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
function pic(c,f){for(let d=0;d<N;d++)for(const j of[f-d,f+d]){const p=c.pics[j];if(p&&p.complete&&p.naturalWidth)return p}}
const spin=q=>-18+378*soft(q);   // the same turn the pictures were rendered with
function turn(x,p,by){   // slide the label round the can by the last few degrees, so the turn is smooth between pictures
  const mid=239,R=172,W=6;by=Math.max(-.2,Math.min(.2,by));x.clearRect(0,0,480,1000);
  const from=d=>{const u=Math.max(-1,Math.min(1,(d-mid)/R));return mid+R*Math.sin(Math.asin(u)-by*(1-Math.abs(u)**5))};
  x.drawImage(p,0,0,mid-R,1000,0,0,mid-R,1000);x.drawImage(p,mid+R-2,0,480-mid-R+2,1000,mid+R-2,0,480-mid-R+2,1000);
  for(let d=mid-R;d<mid+R-2;d+=W){const w=Math.min(W,mid+R-2-d),l=from(d),r=from(d+w);x.drawImage(p,l,0,Math.max(r-l,.5),1000,d,0,w,1000)}}
function paint(){
  cans.forEach(c=>{
    const q=clamp((now-c.k*.09)/.91),e=soft(q),h=mix(c.a.h,c.b.h,e)*(1+.06*Math.sin(Math.PI*q)),done=q>=1&&!calm;
    c.cv.style.transform=`translate(${mix(c.a.x,c.b.x,e)-h*.24}px,${mix(c.a.y,c.b.y,mix(q,e,.55))-h/2}px) rotate(${c.roll*(1-e)+(c.k?-1:1)*16*Math.sin(Math.PI*q)*(1-q)}deg)`;
    c.cv.style.width=h*.48+'px';c.cv.style.height=h+'px';
    c.to.classList.toggle('here',done);c.cv.style.visibility=done?'hidden':'visible';
    const f=q*(N-1);if(Math.abs(f-c.last)<.01)return;
    const i=Math.round(f),p=pic(c,i);if(!p)return;
    if(c.pics.length===N&&c.pics.every(x=>x.complete))c.last=f;
    turn(c.ctx,p,(spin(f/(N-1))-spin(c.pics.indexOf(p)/(N-1)))*Math.PI/180)
  });
  landed.style.opacity=calm?1:clamp((now-.86)/.14)}
function tick(){now+=(goal-now)*.2;if(Math.abs(goal-now)<.0006)now=goal;paint();if(now!==goal)requestAnimationFrame(tick);else ticking=false}
const go=()=>{aim();if(!ticking&&now!==goal){ticking=true;requestAnimationFrame(tick)}};
function load(){
  cans.forEach(c=>{const get=i=>{const im=new Image();im.onload=()=>{c.last=-1;paint()};im.src=`img/turn/${c.id}-${String(i).padStart(2,'0')}.webp`;c.pics[i]=im};
    get(0);if(!calm)for(let i=1;i<N;i++)get(i)})}
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();load()}},{rootMargin:'150% 0px'}).observe(box);
new ResizeObserver(measure).observe(document.body);addEventListener('resize',measure);addEventListener('scroll',go,{passive:true});measure();
})();
