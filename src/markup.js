import { credentials, education, experience, featured, profile, projects, skills } from './profile.js';

const paths = {
  orbit: '<circle cx="12" cy="12" r="6"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-40 12 12)"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  arrow: '<path d="M5 19 19 5M7 5h12v12"/>',
  reset: '<path d="M3 12a9 9 0 1 1 3 6.7M3 5v7h7"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1 .7-1.5 1.2-1.5 2.5m0 3h.01"/>',
  expand: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  left: '<path d="m14 6-6 6 6 6"/>',
  right: '<path d="m10 6 6 6-6 6"/>',
  up: '<path d="m6 14 6-6 6 6"/>',
  down: '<path d="m6 10 6 6 6-6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  file: '<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h8"/>',
  pointer: '<path d="m4 3 14 11-7 1-3 6z"/>',
};

export const icon = name => `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
export const esc = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
const chips = values => `<ul class="chips">${values.map(value => `<li>${esc(value)}</li>`).join('')}</ul>`;
const workLink = (url, label) => `<a href="${esc(url)}">${label} ${icon('arrow')}</a>`;

function pressureDemo() {
  return `<div class="pressure" id="hackathon"><h4>Try the pressure model</h4>
  <label for="phase">Innings phase</label><select id="phase"><option value=".12">Powerplay</option><option value=".22">Middle</option><option value=".36" selected>Death</option></select>
  <label for="wickets">Wickets lost <output id="wval" for="wickets">5</output></label><input id="wickets" type="range" min="0" max="9" value="5">
  <label for="recent">Recent wickets (12 balls) <output id="rval" for="recent">1</output></label><input id="recent" type="range" min="0" max="3" value="1">
  <meter id="gauge" min="0" max="1" value=".8" aria-label="Pressure score"></meter><p id="pressureout" aria-live="polite">0.800 / High pressure</p>
  <p>Pressure uses innings phase, wickets lost and wickets in the previous 12 balls. High pressure starts at 0.55.</p>
  ${workLink(projects.find(project => project.id === 'superr-selector').url + '/blob/main/SupeRR_Selector_RR_IPL_2027_Methodology_and_Auction_Fit.pdf', 'Read the methodology')}</div>`;
}

export function projectDetails(project) {
  const entries = [['Problem',project.problem],['Solution',project.solution],['Engineering challenge',project.challenge],['Results and evidence',project.result],['Limitations',project.limitation]];
  return `${entries.filter(([,value]) => value).map(([label,value]) => `<h4>${label}</h4><p>${esc(value)}</p>`).join('')}
  ${project.steps ? `<h4>System workflow</h4><ol class="pipeline">${project.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>` : ''}
  <div class="project-links">${workLink(project.url, 'GitHub repository')}${project.demo ? workLink(project.demo, 'Live demo') : ''}</div>`;
}

function projectCard(project) {
  return `<article class="project" id="project-${project.id}" data-category="${esc(project.cat)}" data-project-card>
    ${project.image ? `<img src="assets/projects/${project.image}.webp" alt="${esc(project.sign || project.title)} project illustration" loading="lazy" width="800" height="450">` : `<img src="assets/projects/${project.art || 'vision'}.svg" alt="" loading="lazy" width="800" height="450">`}
    <div class="project-body"><p class="overline">${esc(project.cat)}${project.status ? ` · ${esc(project.status)}` : ''}</p>
    <h3><a href="#project-${project.id}">${esc(project.title)}</a></h3><p>${esc(project.desc)}</p>${chips(project.tech)}
    ${project.problem ? `<details><summary>Project details</summary>${projectDetails(project)}</details>` : `<div class="project-links">${workLink(project.url, 'GitHub repository')}</div>`}
    ${project.id === 'superr-selector' ? pressureDemo() : ''}</div></article>`;
}

const entry = item => `<article><div class="entry-head"><div><h3>${esc(item.title)}</h3><p>${esc(item.affiliation)}</p></div><span class="overline">${esc(item.dates)}</span></div>
  ${item.points ? `<ul>${item.points.map(point => `<li>${esc(point)}</li>`).join('')}</ul>${chips(item.stack)}` : `<p>${esc(item.detail)}</p>`}</article>`;

export function renderPage() {
  const structured = JSON.stringify({'@context':'https://schema.org','@type':'ProfilePage',url:profile.site,mainEntity:{'@type':'Person',name:profile.name,url:profile.site,sameAs:[profile.github,profile.linkedin],jobTitle:'AI Engineer and Data Scientist',alumniOf:education.map(item => ({'@type':'Organization',name:item.affiliation}))}});
  const projectOrder = [...featured, ...projects.filter(project => !featured.includes(project))];
  return `<script type="application/ld+json">${structured.replaceAll('<','\\u003c')}</script>
  <a class="skip" href="#quick">Skip to portfolio content</a>
  <header class="topbar">
    <a href="./" class="brand"><span class="brand-mark">${icon('orbit')}</span><span>LOKESH<span class="brand-rest"> RAJARAM</span></span></a>
    <nav aria-label="Main navigation"><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="${profile.resume}" target="_blank" rel="noopener">Resume ${icon('arrow')}</a></nav>
    <div class="top-actions"><a class="quick-toggle" href="#quick">${icon('grid')} Quick View</a><button class="world-return" type="button">${icon('orbit')} 3D View</button></div>
  </header>
  <main>
    <section class="world" aria-label="Interactive 3D portfolio">
      <div id="viewport" class="viewport" aria-hidden="true"></div>
      <div class="scene-layer">
        <div class="identity">
          <p class="overline location"><span></span>${profile.location} <i></i> Interactive portfolio</p>
          <h1>Lokesh Kanna<br><strong>Rajaram</strong></h1>
          <p class="world-role">AI Engineer <span>·</span> ML Engineer <span>·</span> Data Scientist</p>
          <p class="subtitle">${profile.tagline}</p>
          <a class="explore" href="#projects">Explore projects ${icon('arrow')}</a>
        </div>
        <aside class="destinations" aria-label="3D project destinations"><p class="overline"><span class="signal"></span> Project stations</p>
          ${featured.map(project => `<a href="#project-${project.id}" data-station="${project.id}" style="--station:${project.accent}"><i></i>${project.sign}${icon('arrow')}</a>`).join('')}
        </aside>
        <div class="scene-message" id="world-status" role="status"><span>Preparing the 3D world</span><progress max="100" value="15" aria-label="Scene loading progress"></progress></div>
        <div class="hud">
          <div class="hud-group movement">
            <div class="keypad" aria-label="Directional movement">
              ${[['up','W','forward'],['left','A','left'],['down','S','back'],['right','D','right']].map(([arrow,key,direction]) => `<button type="button" data-move="${direction}" aria-label="Move ${direction} (${key})"><span>${key}</span>${icon(arrow)}</button>`).join('')}
            </div>
            <div class="move-copy"><strong>Move globe</strong><span>WASD or arrow keys</span></div>
          </div>
          <div class="hud-group scene-actions">
            <button type="button" id="reset" title="Reset position" aria-label="Reset position">${icon('reset')}</button>
            <button type="button" id="help" title="Controls" aria-label="Controls">${icon('help')}</button>
          </div>
        </div>
        <div class="scene-footer"><div><span class="signal"></span><span>3D WORKSPACE</span></div><div><a href="${profile.github}">GitHub ${icon('arrow')}</a><a href="${profile.linkedin}">LinkedIn ${icon('arrow')}</a></div></div>
      </div>
    </section>
    <div id="quick" class="quick" tabindex="-1">
      <div id="fallback-notice" role="status" hidden>3D rendering is unavailable. The full portfolio is available below.</div>
      <section class="quick-intro" id="home"><div><p class="overline">${profile.location}</p><h1>${profile.name}</h1><p class="world-role">${profile.headline}</p><p class="subtitle">${profile.tagline}</p><div class="project-links"><a class="explore" href="${profile.resume}" target="_blank" rel="noopener">${icon('file')} Resume</a>${workLink(profile.github,'GitHub')}${workLink(profile.linkedin,'LinkedIn')}</div></div><img src="${profile.portrait}" alt="Lokesh Kanna Rajaram" width="240" height="280"></section>
      <nav class="quick-links" aria-label="Quick View sections"><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#research">Research</a><a href="#education">Education</a><a href="#certifications">Certifications</a><a href="#contact">Contact</a></nav>
      <section id="about"><h2>About</h2><p class="section-copy">${profile.bio}</p></section>
      <section id="experience"><h2>Professional experience</h2><div class="timeline">${experience.map(entry).join('')}</div></section>
      <section id="projects"><h2>Projects</h2><div class="filter-tools" hidden><label for="search">Search projects<input type="search" id="search" placeholder="Search by name or technology"></label><label for="category">Category<select id="category"><option value="">All projects</option>${[...new Set(projects.map(project => project.cat))].map(category => `<option>${esc(category)}</option>`).join('')}</select></label></div><p id="filter-result" role="status"></p><div class="projects">${projectOrder.map(projectCard).join('')}</div></section>
      <section id="skills"><h2>Technical skills</h2><div class="skill-grid">${Object.entries(skills).map(([name,values]) => `<article><h3>${esc(name)}</h3>${chips(values)}</article>`).join('')}</div></section>
      <section id="research"><h2>Research</h2><p class="section-copy">Sparse-array ultrasound reconstruction at the University at Buffalo’s SMILE Lab. The workflow combines RF/IQ preprocessing, CNN channel recovery and delay-and-sum beamforming, evaluated with DSSIM and SSIM.</p><a href="#experience">View the research experience ${icon('arrow')}</a></section>
      <section id="education"><h2>Education</h2><div class="timeline">${education.map(entry).join('')}</div></section>
      <section id="certifications"><h2>Certifications</h2><ul class="credentials">${credentials.map(([title,url,note]) => `<li>${url ? workLink(url, esc(title)) : esc(title)}${note ? ` · ${esc(note)}` : ''}</li>`).join('')}</ul></section>
      <section id="contact"><h2>Contact</h2><div class="project-links">${workLink('mailto:' + profile.email, profile.email)}${workLink(profile.linkedin,'LinkedIn')}${workLink(profile.github,'GitHub')}${workLink(profile.kaggle,'Kaggle')}${workLink(profile.leetcode,'LeetCode')}<a href="${profile.resume}">Resume ${icon('file')}</a></div></section>
    </div>
  </main>
  <dialog id="panel" aria-labelledby="panel-title"><form method="dialog"><button class="close" aria-label="Close dialog">${icon('close')}</button></form><div id="panel-content"></div></dialog>`;
}
