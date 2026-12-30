// Everything below the opening screen: the flavor wall, the menu and the sign-up form.
(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Go up first, then change the can, so the change is seen.
window.goToFlavor=(i,done=()=>{})=>{
  if(calm){scrollTo(0,0);showFlavor(i);done();return}
  scrollTo({top:0,behavior:'smooth'});const t=Date.now(),look=()=>{if(scrollY<innerHeight*.3||Date.now()-t>1600){showFlavor(i);done()}else setTimeout(look,60)};look()};
FLAVORS.forEach((f,i)=>{
  const b=document.createElement('button');b.type='button';b.style.cssText=`--tile:${f.bg};--on:${f.text}`;
  b.innerHTML=`<span class="name">${f.name}</span><span class="note">${f.notes}</span>${f.kind?'<span class="note">Limited edition</span>':''}<img class="star" src="img/fruit/${f.star}.webp" srcset="img/fruit/small/${f.star}.webp 440w,img/fruit/${f.star}.webp 800w" sizes="(max-width:820px) 140px,100vw" alt="" loading="lazy" draggable="false"><img class="can-pic" src="img/cans/${f.id}.webp?can=2" srcset="img/cans/small/${f.id}.webp?can=2 442w,img/cans/${f.id}.webp?can=2 680w" sizes="(max-width:820px) 140px,100vw" alt="" loading="lazy" draggable="false">`;
  // Two more pieces of fruit pop out. They load the first time a card is touched, so they cost nothing until then.
  let pops;const lit=async on=>{
    if(!on||calm){b.classList.remove('lit');b.on=false;return}
    b.on=true;pops=pops||Promise.all(f.fruit.split(' ').map(k=>k.replace(/[~@*].*/,'')).filter((k,j,a)=>k!==f.star&&a.indexOf(k)===j).slice(0,2).map(k=>{const im=new Image();im.src=`img/fruit/${innerWidth<=820?'small/':''}${k}.webp`;im.alt='';im.className='pop';im.draggable=false;b.append(im);return im.decode().catch(()=>{})}));
    await pops;requestAnimationFrame(()=>b.on&&b.classList.add('lit'))};
  b.addEventListener('pointerenter',()=>lit(true));b.addEventListener('pointerleave',e=>e.pointerType==='mouse'&&lit(false));b.addEventListener('focus',()=>b.matches(':focus-visible')&&lit(true));b.addEventListener('blur',()=>lit(false));
  b.onclick=()=>{const up=()=>goToFlavor(i,()=>lit(false));calm||matchMedia('(hover:hover)').matches?up():(lit(true),setTimeout(up,420))};
  $('.wall').append(b);
});
$('.news form').addEventListener('submit',e=>{
  e.preventDefault();const box=$('#email'),out=$('.reply'),ok=box.value.trim()&&box.checkValidity();
  box.setAttribute('aria-invalid',!ok);
  // NOT CONNECTED YET: send box.value to the mailing-list service here, then change this message.
  out.textContent=ok?'This is a preview, so nothing was sent. Sign-ups open at launch.':'Enter an email address like you@example.com.';
  if(!ok)box.focus();
});
})();
