import './styles.css';

const motion=matchMedia('(prefers-reduced-motion: reduce)');
const small=matchMedia('(max-width: 630px)');
const header=document.querySelector('[data-nav]');
const menuButton=document.querySelector('.mobile-menu');
const dialog=document.querySelector('#menu-dialog');

menuButton.addEventListener('click',event=>{
  if (!dialog.showModal) return;
  event.preventDefault();
  dialog.showModal();
  document.body.style.overflow='hidden';
  dialog.querySelector('button').focus();
});
for (const anchor of dialog.querySelectorAll('a')) anchor.addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{
  document.body.style.overflow='';
  if (menuButton.getClientRects().length) menuButton.focus();
});
const mobileNav=matchMedia('(max-width: 1000px)');
mobileNav.addEventListener('change',()=>{if(!mobileNav.matches&&dialog.open) dialog.close();});

const hero=document.querySelector('.hero');
const video=hero?.querySelector('video');
const winterScenes=document.querySelector('.winter-scenes');
const storyStops=winterScenes ? [
  [document.querySelector('#experience'),'summit'],
  [document.querySelector('#about'),'workshop'],
] : [];
const snowControl=document.querySelector('.snow-control');

if (snowControl) {
  document.querySelector('.snowfall').hidden=false;
  snowControl.hidden=false;
  snowControl.addEventListener('click',()=>{
    const paused=document.body.classList.toggle('snow-paused');
    snowControl.textContent=paused?'Resume snow':'Pause snow';
  });
}

function paintWinter() {
  if (!winterScenes) return;
  const active=storyStops.find(([section])=>section.getBoundingClientRect().top < innerHeight*.55)?.[1] || 'hero';
  const shot=winterScenes.querySelector(`[data-shot="${active}"]`);
  if (shot && !shot.hasAttribute('src')) {
    shot.addEventListener('load',()=>shot.classList.add('loaded'),{once:true});
    shot.src=shot.dataset.src;
  }
  if (winterScenes.dataset.scene!==active) winterScenes.dataset.scene=active;
}
let frame=0;

function paint() {
  frame=0;
  paintWinter();
  header.classList.toggle('has-scrolled',scrollY>12);
  if (!video || motion.matches || small.matches || document.hidden || !video.duration || video.seeking) return;
  if (scrollY>hero.offsetHeight+100) return;
  const progress=Math.min(1,Math.max(0,scrollY/(hero.offsetHeight*.85)));
  const target=Math.min(video.duration-.05,progress*video.duration);
  if (Math.abs(video.currentTime-target)>.045) video.currentTime=target;
}

function update() {
  if(!frame) frame=requestAnimationFrame(paint);
}

function configureVideo() {
  if (!video) return;
  if (small.matches || motion.matches || navigator.connection?.saveData) {
    if (video.hasAttribute('src')) {
      video.removeAttribute('src');
      video.classList.remove('is-ready');
      video.load();
    }
  } else if (!video.hasAttribute('src')) {
    video.src=video.dataset.src;
    video.preload='auto';
  }
}

window.addEventListener('scroll',update,{passive:true});
window.addEventListener('resize',update,{passive:true});
if(video){
  if (document.readyState==='complete') configureVideo();
  else window.addEventListener('load',configureVideo,{once:true});
  small.addEventListener('change',configureVideo);
  motion.addEventListener('change',configureVideo);
  video.addEventListener('loadeddata',()=>{
    video.classList.add('is-ready');
    update();
  });
  video.addEventListener('seeked',update);
  video.addEventListener('error',()=>video.classList.remove('is-ready'));
  document.addEventListener('visibilitychange',update);
}
update();

if ('IntersectionObserver' in window) {
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting) {
      entry.target.classList.add('visible');
      reveal.unobserve(entry.target);
    }
  },{threshold:.12});
  document.querySelectorAll('[data-reveal]').forEach(section=>reveal.observe(section));

  if (hero) {
    const navLinks=[...document.querySelectorAll('.desktop-nav a')];
    const sections=navLinks.map(anchor=>anchor.hash && document.getElementById(anchor.hash.slice(1))).filter(Boolean);
    const active=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting) {
        for(const anchor of navLinks) {
          if(anchor.hash==='#'+entry.target.id) anchor.setAttribute('aria-current','location');
          else anchor.removeAttribute('aria-current');
        }
      }
    },{rootMargin:'-20% 0px -52% 0px'});
    sections.forEach(section=>active.observe(section));
  }
}

for (const card of document.querySelectorAll('[data-tilt]')) {
  card.addEventListener('pointermove',event=>{
    if (motion.matches || event.pointerType!=='mouse') return;
    const rect=card.getBoundingClientRect();
    card.style.setProperty('--tilt-x',`${-8*((event.clientY-rect.top)/rect.height-.5)}deg`);
    card.style.setProperty('--tilt-y',`${8*((event.clientX-rect.left)/rect.width-.5)}deg`);
  });
  card.addEventListener('pointerleave',()=>{
    card.style.removeProperty('--tilt-x');
    card.style.removeProperty('--tilt-y');
  });
}

const filters=document.querySelector('.filters');
if(filters){
  filters.hidden=false;
  const buttons=[...filters.querySelectorAll('button')];
  const rows=[...document.querySelectorAll('[data-category]')];
  const status=document.querySelector('.filter-status');
  function filter(value) {
    let shown=0;
    for(const button of buttons) button.setAttribute('aria-pressed',String(button.dataset.filter===value));
    for(const row of rows) {
      row.hidden=value!=='All'&&row.dataset.category!==value;
      if(!row.hidden) shown++;
    }
    status.textContent=value==='All'?'':`${shown} project${shown===1?'':'s'}`;
  }
  function fromUrl() {
    const category=new URL(location.href).searchParams.get('category');
    filter(buttons.some(button=>button.dataset.filter===category)?category:'All');
  }
  for(const button of buttons) button.addEventListener('click',()=>{
    const url=new URL(location.href);
    if(button.dataset.filter==='All') url.searchParams.delete('category');
    else url.searchParams.set('category',button.dataset.filter);
    if (url.href!==location.href) history.pushState(null,'',url);
    filter(button.dataset.filter);
  });
  window.addEventListener('popstate',fromUrl);
  fromUrl();
}

const calculator=document.querySelector('.pressure');
if(calculator){
  const phase=calculator.querySelector('#phase');
  const wickets=calculator.querySelector('#wickets');
  const recent=calculator.querySelector('#recent');
  function pressure() {
    const value=Math.min(1,+phase.value+.42*Math.min(+wickets.value/7,1)+.28*Math.min(+recent.value/2,1));
    calculator.querySelector('#wval').value=wickets.value;
    calculator.querySelector('#rval').value=recent.value;
    calculator.querySelector('#pressureout').textContent=`${value.toFixed(3)} / ${value>=.55?'High':'Normal'} pressure`;
  }
  calculator.addEventListener('input',pressure);
  pressure();
}
