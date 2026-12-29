// Everything below the opening screen: the flavor wall, the crowd of cans and the sign-up form.
(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
FLAVORS.forEach((f,i)=>{
  const b=document.createElement('button');b.type='button';b.style.cssText=`--tile:${f.bg};--on:${f.text}`;
  b.innerHTML=`<span class="name">${f.name}</span><span class="note">${f.notes}</span>${f.kind?'<span class="note">Limited edition</span>':''}<img class="star" src="img/fruit/${f.star}.webp" alt="" loading="lazy" draggable="false"><img src="img/cans/${f.id}.webp" alt="" loading="lazy" draggable="false">`;
  b.onclick=()=>{scrollTo({top:0,behavior:calm?'auto':'smooth'});showFlavor(i)};
  $('.wall').append(b);
});
// Light and dark cans take turns, so neighbours never blend together
['fierce-punch','glacier-rush','pineapple-blast','acai-berry','strawberry-cream','recovery','maxxego-original','tropical-fruit-punch','midnight-rush','peach-mango'].forEach(id=>{
  const im=new Image();im.loading='lazy';im.src=`img/cans/${id}.webp`;im.alt='';$('.crowd').append(im)});
$('.menu').addEventListener('click',e=>{if(e.target.matches('a'))$('.menu').open=false});
$('.news form').addEventListener('submit',e=>{
  e.preventDefault();const box=$('#email'),out=$('.reply'),ok=box.value.trim()&&box.checkValidity();
  box.setAttribute('aria-invalid',!ok);
  // NOT CONNECTED YET: send box.value to the mailing-list service here, then change this message.
  out.textContent=ok?'This is a preview, so nothing was sent. Sign-ups open at launch.':'Enter an email address like you@example.com.';
  if(!ok)box.focus();
});
})();
