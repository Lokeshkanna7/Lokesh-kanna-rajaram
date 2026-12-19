import { credentials, education, experience, profile } from './profile.js';
import { allProjects, approach, filters, principles, projectOrder, selected, stack } from './editorial.js';

const arrows = {
  outward:'<path d="M5 19 19 5M6 5h13v13"/>',
  down:'<path d="M12 4v16m-6-6 6 6 6-6"/>',
  right:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
  left:'<path d="M21 12H4m7-7-7 7 7 7"/>',
  menu:'<path d="M3 8h18M3 16h18"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
};
export const svg = (name) => `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${arrows[name]}</svg>`;
export const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const label = text => `<p class="eyebrow">${text}</p>`;
const link = (href,text,classes='',type='outward') => `<a class="${classes}" href="${esc(href)}">${text}${svg(type)}</a>`;

export function buildPage({route='home',project,base='/'}) {
  const home=base;
  const work=base+'work/';
  const isHome=route==='home';
  const asset = path => base+path;
  const resume = asset(profile.resume);
  const menu = [{text:'About',href:home+'#about'},{text:'Experience',href:home+'#experience'},{text:'Projects',href:work},{text:'Research',href:home+'#research'},{text:'Skills',href:home+'#skills'},{text:'Contact',href:home+'#contact'}];
  const nav = menu.map(({text,href})=>`<a href="${href}"${route==='work'&&text==='Projects'?' aria-current="page"':''}>${text}</a>`).join('');
  const contact = `mailto:${profile.email}`;
  const projectUrl = id => `${work}${id}/`;
  const siteRoute = route==='home'?'':route==='work'?'work/':`work/${project.id}/`;
  const title = project ? `${project.title} | Lokesh Kanna Rajaram` : route==='work' ? 'Project Archive | Lokesh Kanna Rajaram' : 'Lokesh Kanna Rajaram | AI Engineer & Data Scientist';
  const description = project?.desc || (route==='work'?'Applied AI, data engineering, research and analytics projects by Lokesh Kanna Rajaram.':'Lokesh Kanna Rajaram’s portfolio of applied AI, machine learning, data engineering, analytics and research.');
  const structured = project ? {'@context':'https://schema.org','@type':'CreativeWork',name:project.title,description,url:profile.site+siteRoute,creator:{'@type':'Person',name:profile.name,url:profile.site}} : {'@context':'https://schema.org','@type':'WebSite',name:profile.name,url:profile.site,author:{'@type':'Person',name:profile.name,url:profile.site,sameAs:[profile.github,profile.linkedin]}};

  function thumb(p, lazy=true) {
    const path = p.image ? p.image+'.webp' : (p.art || 'vision')+'.svg';
    return `<img src="${asset('assets/projects/'+path)}" width="800" height="450" alt="" ${lazy?'loading="lazy" decoding="async"':''}>`;
  }

  function projectRow(p) {
    return `<article class="project-row"${p.id==='superr-selector'?' id="hackathon"':''} data-category="${esc(p.category)}">
      <a class="project-image" href="${projectUrl(p.id)}" tabindex="-1" aria-hidden="true">${thumb(p)}</a>
      <div class="project-text">${label(esc(p.category))}<h3><a href="${projectUrl(p.id)}">${esc(p.sign)}</a></h3><p>${esc(p.desc)}</p><p class="tech">${p.tech.slice(0,4).map(esc).join(' / ')}</p></div>
      <div class="project-actions">${link(projectUrl(p.id),'View project','text-link')} ${p.url ? link(p.url,'GitHub','muted-link') : ''}</div>
    </article>`;
  }

  function renderFooter() {
    return `<footer class="footer" id="contact"><div class="wrap footer-inner">${label('Contact')}<h2>Let’s build<br><i>something meaningful.</i></h2><p>I’m interested in applied AI, machine learning, data science and data engineering opportunities.</p><div class="contact-actions">${link(contact,'Email me','button primary')}${link(profile.linkedin,'LinkedIn','text-link')}${link(profile.github,'GitHub','text-link')}${link(resume,'Resume','text-link')}</div><div class="footer-meta"><span>${profile.name} · ${profile.location}</span><span>${link(profile.kaggle,'Kaggle','muted-link')} ${link(profile.leetcode,'LeetCode','muted-link')}</span></div></div></footer>`;
  }

  function winterBackground() {
    const scenes = ['workshop', 'summit'].map(name => `<img class="winter-shot" data-shot="${name}" data-src="${asset('assets/cinematic/winter-' + name + '.webp')}" decoding="async" alt="">`).join('');
    const flakes = Array.from({length: 32}, (_, i) => {
      const x = (i * 37 + 11) % 100;
      const size = 2 + (i * 7 % 5);
      const duration = 12 + i * 11 % 13 + i % 7;
      const phase = i * 17 % 23;
      const drift = (i % 2 ? 1 : -1) * (16 + i * 9 % 42);
      return `<i style="--x:${x}%;--size:${size}px;--time:${duration}s;--phase:-${phase}s;--drift:${drift}px"></i>`;
    }).join('');
    return `<div class="winter-scenes" aria-hidden="true" data-scene="hero">${scenes}</div>
      <div class="snowfall" aria-hidden="true" hidden>${flakes}</div>
      <button class="snow-control" type="button" hidden>Pause snow</button>`;
  }

  function homeContent() {
    return `<section class="hero" id="home">
      <div class="hero-media" aria-hidden="true"><picture><source media="(max-width:630px)" srcset="${asset('assets/cinematic/hero-mobile.webp')}"><img fetchpriority="high" src="${asset('assets/cinematic/hero.webp')}" width="1440" height="960" alt=""></picture><video muted playsinline preload="none" data-src="${asset('assets/cinematic/hero.webm')}"></video><img class="hero-cartoon" fetchpriority="high" src="${asset('assets/cinematic/winter-hero.webp')}" width="1254" height="418" alt=""></div>
      <div class="wrap hero-inner"><div class="hero-copy">${label('AI Engineering / Machine Learning / Data Science')}
      <h1 aria-label="Hey, I’m Lokesh Kanna Rajaram"><span class="hero-outline" aria-hidden="true">Hey, I’m</span><span class="hero-name" aria-hidden="true">${[...'Lokesh.'].map((char,i)=>`<span style="--letter:${i}">${char}</span>`).join('')}</span></h1>
      <p class="full-name">${profile.name}</p><p class="hero-intro">I build <em>intelligent systems</em> that turn complex data into practical AI and engineering solutions.</p>
      <div class="hero-actions">${link('#projects','View projects','button primary','right')}${link(resume,'Resume','button secondary')}${link(profile.github,'GitHub','hero-social')}${link(profile.linkedin,'LinkedIn','hero-social')}</div></div>
      <div class="hero-foot">${link('#about','Explore','explore','down')}<span>${profile.location}</span></div></div>
    </section>
    <section class="affiliations" aria-label="Professional and academic background"><div class="wrap"><span class="eyebrow">Professional &amp; academic journey</span><div class="orgs"><span>City of Houston</span><span>University at Buffalo</span><span>Nissha Medical Technologies</span><span>Anna University</span></div></div></section>
    <section class="section wrap about" id="about" data-reveal><div>${label('About')}<h2>AI &amp; Data,<br><i>applied.</i></h2><p class="lead">I’m Lokesh, an AI and Data professional with a Master of Science in Data Science from the University at Buffalo.</p><p>${esc(profile.bio).replace(/infrastructure analytics|biomedical deep learning|manufacturing computer vision|generative AI/g, phrase => `<strong>${phrase}</strong>`)} My work connects machine learning, geospatial analytics and operational reporting with the data pipelines that make them useful.</p>${link('#experience','Professional experience','text-link','down')}</div>
      <figure class="portrait-card" data-tilt><img src="${asset(profile.portrait)}" alt="Lokesh Kanna Rajaram" width="420" height="480" loading="lazy"><figcaption><strong>${profile.name}</strong><span>${profile.location}</span><div>${link(profile.github,'GitHub','muted-link')}${link(profile.linkedin,'LinkedIn','muted-link')}${link(resume,'Resume','muted-link')}</div></figcaption></figure></section>
    <section class="section wrap" id="projects" data-reveal><div class="section-head">${label('Project showcase')}<h2>Selected <i>work.</i></h2><p>Applied AI, data engineering and research, with architecture and implementation details in each case study.</p></div>
      <div class="project-list">${selected.slice(0,5).map(projectRow).join('')}</div>${link(work,'View all projects','button secondary archive-btn','right')}</section>
    <section class="section wrap split" id="experience" data-reveal><div>${label('Experience')}<h2>Work &amp;<br><i>Research.</i></h2></div><div class="experience-list">${experience.map((job,i)=>`<article${i===1?' id="research"':''}><div class="job-header"><img class="job-logo" src="${asset(job.logo)}" width="72" height="72" alt="" loading="lazy" decoding="async"><div><p class="eyebrow">${esc(job.dates)}</p><h3>${esc(job.title)}</h3><p class="job-org">${esc(job.affiliation)}</p></div></div><ul>${job.points.map(point=>`<li>${esc(point)}</li>`).join('')}</ul><p class="tech">${job.stack.map(esc).join(' / ')}</p>${i===1?link(projectUrl('ultrasound-reconstruction'),'Research case study','text-link'):''}</article>`).join('')}</div></section>
    <section class="section wrap split" id="skills" data-reveal><div>${label('Skills')}<h2>Technical<br><i>expertise.</i></h2></div><div class="expertise">${stack.map(([name,desc,tools])=>`<details><summary><span>${name}</span><span>+</span></summary><p>${desc}</p><p class="tech">${tools.split(',').join(' / ')}</p></details>`).join('')}</div></section>
    <section class="skills-strip" aria-label="Technology stack"><div class="skills-track">${[...new Set(stack.flatMap(([, ,tools])=>tools.split(',')))].map(tool=>`<span>${tool}</span>`).join('')}</div></section>
    <section class="section wrap split" id="education" data-reveal><div>${label('Education')}<h2>Academic<br><i>foundations.</i></h2></div><div class="experience-list">${education.map(item=>`<article>${label(esc(item.dates))}<h3>${esc(item.title)}</h3><p class="job-org">${esc(item.affiliation)}</p><p>${esc(item.detail)}</p></article>`).join('')}<article><h3>Certifications</h3><ul>${credentials.map(([name,url,note])=>`<li>${url?link(url,esc(name),'text-link'):esc(name)+(note?' · '+esc(note):'')}</li>`).join('')}</ul></article></div></section>
    <section class="section wrap split" id="principles" data-reveal><div>${label('Engineering principles')}<h2>The difference<br><i>is in the engineering.</i></h2></div><div class="principles">${principles.map(([name,desc])=>`<article><h3>${name}</h3><p>${desc}</p></article>`).join('')}</div></section>
    <section class="section wrap split" id="approach" data-reveal><div>${label('Process')}<h2>From problem<br><i>to production.</i></h2></div><ol class="approach">${approach.map(([name,desc])=>`<li><h3>${name}</h3><p>${desc}</p></li>`).join('')}</ol></section>
    <section class="section wrap split" id="github" data-reveal><div>${label('Open source')}<h2>Code &amp;<br><i>documentation.</i></h2></div><div><p class="lead">Explore public implementations and technical documentation for selected projects.</p><ul class="repo-list">${selected.filter(p=>p.url && p.id!=='stockscope').map(p=>`<li>${link(p.url,esc(p.sign),'text-link')}</li>`).join('')}</ul>${link(profile.github,'Explore my GitHub','button secondary')}</div></section>`;
  }

  function workContent() {
    return `<section class="wrap section archive"><div class="section-head">${label('Project archive')}<h1>Engineering <i>work.</i></h1><p>Public implementations, research and applied analytics.</p></div><div class="filters" role="group" aria-label="Filter by project category" hidden>${filters.map((f,i)=>`<button type="button" aria-pressed="${i===0}" data-filter="${f}">${f}</button>`).join('')}</div><p class="filter-status" role="status"></p><div class="project-list">${projectOrder.map(projectRow).join('')}</div></section>`;
  }

  function pressure() {
    return `<section class="pressure"><h2>Try the pressure model</h2><label for="phase">Innings phase</label><select id="phase"><option value=".12">Powerplay</option><option value=".22">Middle</option><option value=".36" selected>Death</option></select><label for="wickets">Wickets lost <output for="wickets" id="wval">5</output></label><input id="wickets" type="range" min="0" max="9" value="5"><label for="recent">Recent wickets <output for="recent" id="rval">1</output></label><input id="recent" type="range" min="0" max="3" value="1"><p role="status" id="pressureout">0.800 / High pressure</p>${link(project.url+'/blob/main/SupeRR_Selector_RR_IPL_2027_Methodology_and_Auction_Fit.pdf','Read the methodology','text-link')}</section>`;
  }

  function detail(p) {
    const facts = [['Problem',p.problem],['Technical approach',p.solution],['Data sources',p.source],['Engineering challenge',p.challenge],['Evaluation',p.evaluation],['Results and evidence',p.result],['Limitations',p.limitation],['Future improvements',p.future]];
    const next = projectOrder[(projectOrder.indexOf(p)+1)%projectOrder.length];
    return `<article class="wrap section case">${link(work,'All projects','text-link back','left')}${label(`${p.category}${p.status?' / '+p.status:''}`)}<h1>${esc(p.title)}</h1><p class="lead">${esc(p.desc)}</p><p class="tech">${p.tech.map(esc).join(' / ')}</p><div class="case-actions">${p.url?link(p.url,'View on GitHub','button primary'):''}${p.demo?link(p.demo,'Live demo','button secondary'):''}</div>
    <div class="case-media">${thumb(p,false)}</div>${p.coverNote?`<p class="tech">${esc(p.coverNote)}</p>`:''}
    ${p.steps?`<section class="architecture"><h2>System architecture</h2><ol aria-label="Architecture flow">${p.steps.map((step,i)=>`<li><span>${esc(step)}</span>${i===p.steps.length-1?'':svg('right')}</li>`).join('')}</ol></section>`:''}
    <div class="case-body">${facts.filter(([,v])=>v).map(([heading,copy])=>`<section><h2>${heading}</h2><p>${esc(copy)}</p></section>`).join('')}</div>
    ${p.id==='superr-selector'?pressure():''}
    <div class="case-next">${link(projectUrl(next.id),`Next project · ${esc(next.sign)}`,'text-link','right')}</div></article>`;
  }

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0a0908"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${profile.site+siteRoute}">
<meta property="og:type" content="${project?'article':'website'}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${profile.site+siteRoute}"><meta property="og:image" content="${profile.site}assets/cinematic/social.jpg"><meta property="og:image:alt" content="Graphite circuit architecture lit by a copper data path"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset('assets/favicon.svg')}" type="image/svg+xml"><script type="application/ld+json">${JSON.stringify(structured).replaceAll('<','\\u003c')}</script><script type="module" src="/src/main.js"></script></head>
<body${isHome?' class="winter-home"':''}>
<a class="skip" href="#main">Skip to content</a>
<header class="topbar" data-nav>
  <div class="topbar-inner wrap"><a class="wordmark" href="${home}"><span class="mark" aria-hidden="true">LR</span><span class="wordmark-name">Lokesh Rajaram</span></a>
  <nav class="desktop-nav" aria-label="Primary navigation">${nav}</nav>
  ${link(resume,'Resume','button primary nav-resume')}
  <a class="mobile-menu" href="#mobile-nav" aria-label="Open menu">${svg('menu')}</a></div>
</header>
<dialog id="menu-dialog" aria-labelledby="menu-title"><form method="dialog"><button aria-label="Close menu">${svg('close')}</button></form><p id="menu-title" class="eyebrow">Navigation</p><nav aria-label="Mobile navigation">${nav}</nav>${link(resume,'Resume','button primary')}</dialog>
${isHome?winterBackground():''}
<main id="main">${isHome?homeContent():route==='work'?workContent():detail(project)}</main>
${renderFooter()}
<nav id="mobile-nav" class="mobile-fallback wrap" aria-label="Additional navigation">${nav}</nav>
</body></html>`;
}

export function routes() {
  return [{path:'',route:'home'},{path:'work/',route:'work'},...allProjects.map(project=>({path:`work/${project.id}/`,route:'project',project}))];
}
