import './styles.css';
import { featured } from './profile.js';
import { esc, icon, projectDetails } from './markup.js';

const root = document.documentElement;
const dialog = document.querySelector('#panel');
const content = document.querySelector('#panel-content');
const quick = document.querySelector('#quick');
const status = document.querySelector('#world-status');
const fallback = document.querySelector('#fallback-notice');
let scene;
let pending;
let unavailable = false;
let dialogOpener;
root.classList.add('js');

function showQuick() {
  root.dataset.mode = 'quick';
  scene?.pause();
}

function failWorld() {
  unavailable = true;
  document.querySelector('.world-return').disabled = true;
  scene?.dispose();
  scene = undefined;
  fallback.hidden = false;
  showQuick();
  window.scrollTo(0, 0);
  quick.focus({preventScroll:true});
}

function progress(value) {
  status.querySelector('progress').value = value;
}

async function showWorld() {
  if (unavailable) return;
  root.dataset.mode = 'world';
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  window.scrollTo(0,0);
  if (scene) {
    scene.resume();
    return;
  }
  pending ??= (async () => {
    try {
      progress(30);
      const { startWorld } = await import('./world.js');
      progress(62);
      scene = startWorld({ onSelect: openProject, onFailure: failWorld, onReady: () => {
        progress(100);
        status.hidden = true;
      } });
      if (root.dataset.mode !== 'world') scene.pause();
    } catch (error) {
      console.warn('Portfolio scene could not start', error);
      failWorld();
    }
  })();
  await pending;
}

function openDialog(markup, opener) {
  if (dialog.open) return;
  dialogOpener = opener instanceof HTMLElement ? opener : document.querySelector('.quick-toggle');
  content.innerHTML = markup;
  scene?.clearInput();
  dialog.showModal();
  dialog.querySelector('button').focus();
}

function openProject(project, opener) {
  const image = project.image ? `${project.image}.webp` : `${project.art}.svg`;
  openDialog(`<img src="${import.meta.env.BASE_URL}assets/projects/${image}" alt="">
    <p class="overline">${esc(project.cat)} · ${esc(project.status)}</p>
    <h2 id="panel-title">${esc(project.title)}</h2><p>${esc(project.desc)}</p>
    ${projectDetails(project)}<div class="project-links"><a href="#project-${project.id}">Open in Quick View ${icon('arrow')}</a></div>`,opener);
}

dialog.addEventListener('close', () => {
  if (dialogOpener?.getClientRects().length) dialogOpener.focus({preventScroll:true});
});
document.querySelector('#help').addEventListener('click', event => {
  openDialog('<h2 id="panel-title">Explore the 3D workspace</h2><p>Use WASD, arrow keys or the directional buttons to roll the globe. Select a billboard to see its project, or open a project from the station list.</p><p>Use Reset position to return to the starting point. Quick View contains the full portfolio, including the résumé and work experience.</p>', event.currentTarget);
});
document.querySelector('#reset').addEventListener('click', () => scene?.reset());
document.querySelector('.world-return').addEventListener('click', () => {
  showWorld();
  document.querySelector('.quick-toggle').focus({preventScroll:true});
});
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  if (link.dataset.station && root.dataset.mode === 'world' && scene) {
    event.preventDefault();
    openProject(featured.find(project => project.id === link.dataset.station), link);
    return;
  }
  const id = link.hash.slice(1);
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  if (dialog.open) {
    dialogOpener = undefined;
    dialog.close();
  }
  showQuick();
  if (target.closest('[data-project-card]')?.hidden) {
    search.value = '';
    category.value = '';
    filter();
  }
  if (location.hash !== link.hash) history.pushState(null,'',link.hash);
  target.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});
  target.scrollIntoView();
});
window.addEventListener('hashchange', () => {
  if (location.hash) {
    showQuick();
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
});

const search = document.querySelector('#search');
const category = document.querySelector('#category');
const cards = [...document.querySelectorAll('[data-project-card]')];
document.querySelector('.filter-tools').hidden = false;
function filter() {
  let visible = 0;
  for (const card of cards) {
    card.hidden = Boolean((category.value && card.dataset.category !== category.value) || !card.textContent.toLowerCase().includes(search.value.trim().toLowerCase()));
    if (!card.hidden) visible++;
  }
  document.querySelector('#filter-result').textContent = (search.value || category.value) ? `${visible} project${visible === 1 ? '' : 's'}` : '';
}
search.addEventListener('input',filter);
category.addEventListener('change',filter);
const phase = document.querySelector('#phase');
const wickets = document.querySelector('#wickets');
const recent = document.querySelector('#recent');
function pressure() {
  const value = Math.min(1,+phase.value+.42*Math.min(+wickets.value/7,1)+.28*Math.min(+recent.value/2,1));
  document.querySelector('#wval').value = wickets.value;
  document.querySelector('#rval').value = recent.value;
  document.querySelector('#gauge').value = value;
  document.querySelector('#pressureout').textContent = `${value.toFixed(3)} / ${value >= .55 ? 'High' : 'Normal'} pressure`;
}
for (const input of [phase,wickets,recent]) input.addEventListener('input',pressure);
pressure();

if (root.dataset.mode === 'world') showWorld();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
