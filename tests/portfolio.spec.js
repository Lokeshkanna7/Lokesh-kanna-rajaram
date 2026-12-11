import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { bounds, integrate, newBall, radius, timeStep } from '../src/physics.js';

async function worldReady(page) {
  await page.goto('./');
  const canvas=page.locator('canvas[data-ready=true]');
  await expect(canvas).toBeVisible();
  return canvas;
}

test('keyboard, position reset and billboard picking on the production path', async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  const failures=[];
  page.on('pageerror',error=>failures.push(error.message));
  page.on('response',response=>{if(response.status()>=400) failures.push(response.url());});
  const canvas=await worldReady(page);
  const initial=await canvas.getAttribute('data-position');
  await page.keyboard.down('ArrowUp');
  await expect(canvas).not.toHaveAttribute('data-position',initial);
  await page.keyboard.up('ArrowUp');
  await page.getByRole('button',{name:'Reset position'}).click();
  await expect(canvas).toHaveAttribute('data-position',initial);
  await page.mouse.move(660,460);
  await expect(canvas).toHaveCSS('cursor','pointer');
  await page.mouse.click(660,460);
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog').getByRole('heading',{level:2})).toContainText('ClauseBreaker');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  expect(failures).toEqual([]);
});

test('station navigation, modal focus, Quick View and pressure calculator', async ({page,request}) => {
  await worldReady(page);
  const link=page.getByRole('link',{name:'SupeRR Selector',exact:true});
  await link.click();
  await expect(page.getByRole('dialog')).toContainText('193,287');
  await page.keyboard.press('Escape');
  await expect(link).toBeFocused();
  await link.click();
  await page.getByRole('link',{name:'Open in Quick View'}).click();
  await expect(page).toHaveURL(/#project-superr-selector$/);
  await expect(page.locator('#project-superr-selector')).toBeFocused();
  await expect(page.getByRole('dialog')).toBeHidden();
  const pdf=await page.getByRole('link',{name:'Resume',exact:true}).first().getAttribute('href');
  const response=await request.get(pdf);
  expect(response.ok()).toBeTruthy();
  expect((await response.body()).subarray(0,4).toString()).toBe('%PDF');
  await page.locator('#recent').fill('0');
  await expect(page.locator('#pressureout')).toContainText('0.660');
  await page.getByRole('searchbox').fill('CineMatchDB');
  await expect(page.locator('#filter-result')).toHaveText('1 project');
  await page.getByRole('button',{name:'3D View'}).click();
  await expect(page.locator('canvas')).toBeVisible();
  await page.getByRole('button',{name:'Controls'}).click();
  await expect(page.getByRole('dialog')).toContainText('WASD');
});

test('touch controls and link access at mobile size', async ({browser,baseURL}) => {
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,baseURL});
  const canvas=await worldReady(page);
  const position=await canvas.getAttribute('data-position');
  const button=page.getByRole('button',{name:'Move left'});
  const box=await button.boundingBox();
  const client=await page.context().newCDPSession(page);
  await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+20,y:box.y+20}]});
  await expect(canvas).not.toHaveAttribute('data-position',position);
  await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await page.getByRole('link',{name:'Quick View',exact:true}).tap();
  await expect(page.getByRole('heading',{name:'Professional experience'})).toBeVisible();
  await page.close();
});

for (const width of [360,390,768,1024,1440,1920]) {
  test(`responsive layout at ${width}px`, async ({page}) => {
    await page.setViewportSize({width,height:width<=390?844:900});
    await worldReady(page);
    const overflow = () => page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    expect(await overflow()).toBe(false);
    await page.getByRole('link',{name:'Quick View',exact:true}).first().click();
    expect(await overflow()).toBe(false);
    await expect(page.getByRole('heading',{name:'Technical skills'})).toBeVisible();
  });
}

test('reduced motion starts on Quick View and passes automated accessibility scan', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('./');
  await expect(page.getByRole('heading',{level:1})).toHaveText('Lokesh Kanna Rajaram');
  await expect(page.locator('canvas')).toHaveCount(0);
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  expect(result.violations).toEqual([]);
});

test('3D interface passes automated accessibility scan', async ({page}) => {
  await worldReady(page);
  const result = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  expect(result.violations).toEqual([]);
});

test('Quick View remains readable with JavaScript disabled', async ({browser,baseURL}) => {
  const page=await browser.newPage({javaScriptEnabled:false,baseURL});
  await page.goto('./');
  await expect(page.getByRole('heading',{name:'Professional experience'})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Technical skills'})).toBeVisible();
  await page.close();
});

test('WebGL initialization failure falls back to usable Quick View', async ({page}) => {
  await page.addInitScript(() => {
    const original=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(type,...args) {
      return type.startsWith('webgl') ? null : original.call(this,type,...args);
    };
  });
  await page.goto('./');
  await expect(page.locator('#fallback-notice')).toBeVisible();
  await expect(page.getByRole('heading',{name:'Professional experience'})).toBeVisible();
});

test('context loss falls back and a failed decorative texture leaves the scene usable', async ({page}) => {
  await page.route('**/globe.webp',route=>route.abort());
  const canvas=await worldReady(page);
  await canvas.evaluate(element=>element.dispatchEvent(new Event('webglcontextlost',{cancelable:true})));
  await expect(page.locator('#fallback-notice')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
});

test('physics is bounded under continuous movement', () => {
  const position=newBall();
  const input=new Set(['right','forward']);
  for(let i=0;i<2500;i++) integrate(position,input,timeStep);
  expect(position.x).toBeLessThanOrEqual(bounds-radius);
  expect(position.z).toBeGreaterThanOrEqual(radius-bounds);
});
