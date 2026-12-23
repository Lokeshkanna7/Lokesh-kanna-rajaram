import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const width of [360,390,430,768,1024,1440,1920]) {
  test(`responsive home and archive at ${width}px`,async ({page})=>{
    await page.setViewportSize({width,height:900});
    await page.goto('./');
    await expect(page.getByRole('heading',{level:1})).toHaveAccessibleName('Hey, I’m Lokesh Kanna Rajaram');
    const overflow=()=>page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
    expect(await overflow()).toBe(false);
    await page.getByRole('link',{name:'View all projects'}).click();
    await expect(page.getByRole('heading',{level:1})).toContainText('Engineering work.');
    expect(await overflow()).toBe(false);
  });
}

test('desktop media scrubs, the profile tilts, and public link targets are correct',async ({page,request})=>{
  await page.setViewportSize({width:1440,height:900});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('response',res=>{if(res.status()>=400) errors.push(res.url());});
  await page.goto('./');
  const video=page.locator('video');
  await expect(video).toHaveClass('is-ready');
  await page.evaluate(()=>window.scrollTo({top:360,behavior:'instant'}));
  await expect.poll(()=>video.evaluate(element=>element.currentTime)).toBeGreaterThan(1);
  const portrait=page.locator('[data-tilt]');
  await portrait.scrollIntoViewIfNeeded();
  await portrait.hover({position:{x:24,y:24}});
  await expect(portrait).toHaveCSS('transform',/matrix3d/);
  await expect(page.getByRole('link',{name:'Email me'})).toHaveAttribute('href','mailto:rajaramlokeshkanna@gmail.com');
  await expect(page.locator('.hero-actions').getByRole('link',{name:'LinkedIn'})).toHaveAttribute('href',/linkedin.com\/in\/lokeshkannarajaram/);
  await expect(page.locator('.hero-actions').getByRole('link',{name:'GitHub'})).toHaveAttribute('href','https://github.com/Lokeshkanna7');
  await page.locator('.nav-resume').click();
  await expect(page).toHaveURL(/\/resume\.html$/);
  const preview=page.getByRole('img');
  await expect(preview).toBeVisible();
  await expect.poll(()=>preview.evaluate(img=>img.naturalWidth)).toBeGreaterThan(0);
  const link=page.getByRole('link',{name:'Open PDF'});
  await expect(link).toHaveAttribute('href','resume.pdf');
  await expect(page.getByRole('link',{name:'Download'})).toHaveAttribute('href','resume.pdf');
  const pdf=await request.get(await link.evaluate(a=>a.href));
  expect((await pdf.body()).subarray(0,4).toString()).toBe('%PDF');
  expect(errors).toEqual([]);
});

test('mobile navigation opens, handles Escape and reaches experience',async ({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('./');
  const trigger=page.getByRole('link',{name:'Open menu'});
  await trigger.click();
  const modal=page.getByRole('dialog');
  await expect(modal.getByRole('button',{name:'Close menu'})).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await modal.getByRole('link',{name:'Experience'}).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(modal).toBeHidden();
});

test('archive filters, survives reload and supports browser Back',async ({page})=>{
  await page.goto('work/');
  await page.getByRole('button',{name:'Research',exact:true}).click();
  await expect(page.locator('.project-row:visible')).toHaveCount(1);
  await expect(page).toHaveURL(/category=Research/);
  await page.reload();
  await expect(page.getByRole('button',{name:'Research',exact:true})).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Generative AI',exact:true}).click();
  await page.goBack();
  await expect(page.locator('.project-row:visible')).toHaveCount(1);
  await page.getByRole('link',{name:'View project',exact:true}).click();
  await expect(page.getByRole('heading',{level:1})).toContainText('ultrasound reconstruction');
  await page.reload();
  await expect(page.getByRole('heading',{name:'System architecture'})).toBeVisible();
});

test('cricket case study has the validated calculator',async ({page})=>{
  await page.goto('work/superr-selector/');
  await expect(page.getByRole('heading',{level:1})).toContainText('SupeRR');
  await page.locator('#recent').fill('0');
  await expect(page.locator('#pressureout')).toContainText('0.660');
});

test('reduced motion and essential accessibility',async ({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('./');
  await expect(page.locator('video')).not.toHaveAttribute('src');
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  expect(result.violations).toEqual([]);
});

test('server-rendered project and contact content is readable without scripting',async ({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,javaScriptEnabled:false});
  await page.goto('work/clausebreaker/');
  await expect(page.getByRole('heading',{level:1})).toContainText('ClauseBreaker');
  await expect(page.getByRole('heading',{name:'System architecture'})).toBeVisible();
  await expect(page.getByRole('link',{name:'Email me'})).toBeVisible();
  await page.goto('./');
  await expect(page.locator('.snowfall')).toBeHidden();
  await page.close();
});

test('failed video leaves the poster and key actions available',async ({page})=>{
  await page.setViewportSize({width:1440,height:900});
  await page.route('**/hero.webm',route=>route.abort());
  await page.goto('./');
  await expect(page.locator('.hero-media picture img')).toBeVisible();
  await expect(page.getByRole('link',{name:'View projects',exact:true})).toBeVisible();
  await expect(page.locator('video')).not.toHaveClass('is-ready');
});

test('sitemap lists working static pages under the GitHub Pages base',async ({request,baseURL})=>{
  const response=await request.get('sitemap.xml');
  expect(response.ok()).toBeTruthy();
  const xml=await response.text();
  const listed=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>new URL(match[1]).pathname);
  expect(listed).toHaveLength(18);
  const checks=await Promise.all(listed.map(path=>request.get(new URL(path,baseURL).href)));
  for(const check of checks){
    expect(check.ok()).toBeTruthy();
    expect(await check.text()).toContain('<h1');
  }
});

test('winter artwork changes with scroll and snowfall can be paused',async ({page})=>{
  await page.goto('./');
  const scenes=page.locator('.winter-scenes');
  await expect(page.locator('.hero-cartoon')).toBeVisible();
  await expect(scenes).toHaveAttribute('data-scene','hero');
  for (const [section,shot] of [['#about','workshop'],['#experience','summit'],['#about','workshop']]) {
    await page.locator(section).evaluate(element=>element.scrollIntoView({behavior:'instant'}));
    await expect(scenes).toHaveAttribute('data-scene',shot);
    await expect(scenes.locator(`[data-shot="${shot}"]`)).toHaveClass(/loaded/);
  }
  await page.getByRole('button',{name:'Pause snow'}).click();
  await expect(page.locator('.snowfall i').first()).toHaveCSS('animation-play-state','paused');
  await page.getByRole('button',{name:'Resume snow'}).click();
  await expect(page.locator('.snowfall i').first()).toHaveCSS('animation-play-state','running');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.locator('.snowfall')).toBeHidden();
});

test('Fitness Agent is featured first with a working cover and case study',async ({page,request})=>{
  await page.goto('./');
  const first=page.locator('#projects .project-row').first();
  await expect(first.getByRole('heading')).toHaveText('AI Fitness Agent');
  const cover=await request.get(await first.locator('img').getAttribute('src'));
  expect(cover.ok()).toBeTruthy();
  expect(cover.headers()['content-type']).toContain('image/');
  await expect(first.getByRole('link',{name:'GitHub'})).toHaveAttribute('href','https://github.com/Lokeshkanna7/Fitness-Agent');
  await first.getByRole('link',{name:'View project'}).click();
  await expect(page.getByRole('heading',{level:1})).toHaveText('AI Fitness Agent');
  await page.goto('work/');
  await expect(page.locator('.project-row').first().getByRole('heading')).toHaveText('AI Fitness Agent');
});


test('updated homepage highlights experience and featured FDE work',async ({page})=>{
  await page.goto('./');
  await expect(page.locator('#about h2')).toContainText('AI & Data,');
  await expect(page.locator('#about .lead')).toContainText('AI and Data professional');
  await expect(page.locator('#about p strong')).toHaveText(['infrastructure analytics','biomedical deep learning','manufacturing computer vision','generative AI']);
  await expect(page.locator('#experience h2')).toContainText('Research.');
  await expect(page.locator('#research h3')).toHaveText('Research Scientist');
  await expect(page.locator('#education h3').nth(0)).toHaveText('Master’s in Data Science');
  await expect(page.locator('#education h3').nth(1)).toHaveText('Bachelor’s in Geoinformatics');
  await expect(page.locator('#projects .project-row h3')).toHaveText(['AI Fitness Agent','ClauseBreaker','SparkShelf','Ultrasound Reconstruction','FlowCount']);
  await expect(page.locator('#projects .project-row').first()).toHaveAttribute('data-category','Forward Deployed Engineering (FDE)');
  await page.goto('work/');
  await page.getByRole('button',{name:'Forward Deployed Engineering (FDE)',exact:true}).click();
  await expect(page.locator('.project-row:visible h3')).toHaveText('AI Fitness Agent');
});


test('ultrasound research and FlowCount have distinct project covers',async ({page,request})=>{
  await page.goto('./');
  for(const [name,asset] of [['Ultrasound Reconstruction','ultrasound-reconstruction.webp'],['FlowCount','flowcount.webp']]) {
    const row=page.locator('#projects .project-row').filter({has:page.getByRole('heading',{name,exact:true})});
    const url=await row.locator('img').getAttribute('src');
    expect(url).toContain(asset);
    const response=await request.get(url);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()['content-type']).toContain('image/');
  }
  await page.goto('work/vehicle-counter/');
  await expect(page.getByRole('heading',{level:1})).toHaveText('FlowCount — Vehicle Detection & Counting');
  await expect(page.locator('.case-media img')).toHaveAttribute('src',/flowcount\.webp$/);
  await page.goto('work/ultrasound-reconstruction/');
  await expect(page.locator('.case-media img')).toHaveAttribute('src',/ultrasound-reconstruction\.webp$/);
});
