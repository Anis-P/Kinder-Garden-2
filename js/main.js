// Mobile menu
document.addEventListener('DOMContentLoaded',()=>{
  const burger=document.querySelector('.burger');
  const links=document.querySelector('.nav-links');
  if(burger){burger.addEventListener('click',()=>links.classList.toggle('open'))}

  // Reveal on scroll
  const io=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Counter animation
  const counters=document.querySelectorAll('.num[data-count]');
  const co=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting)return;
      const el=e.target,target=+el.dataset.count,suffix=el.dataset.suffix||'';
      let cur=0;const step=Math.max(1,Math.ceil(target/60));
      const t=setInterval(()=>{cur+=step;if(cur>=target){cur=target;clearInterval(t)}el.textContent=cur+suffix},25);
      co.unobserve(el);
    })
  },{threshold:.4});
  counters.forEach(c=>co.observe(c));

  // Forms
  document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',e=>{
    e.preventDefault();alert('Thank you! We\'ll be in touch soon. 💜');f.reset();
  }));
});
