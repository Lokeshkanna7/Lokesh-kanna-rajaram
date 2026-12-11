import { defineConfig } from 'vite';
import { buildPage, routes } from './src/render.js';
import { resolve } from 'node:path';

export default defineConfig(({command,isPreview})=>{
  const base=command==='build'||isPreview?'/Lokesh-kanna-rajaram/':'/';
  return {
    base,
    plugins:[{
      name:'render-static-home',
      transformIndexHtml:{order:'pre',handler:(html,context)=>context.filename===resolve('index.html')?buildPage({base}):html},
    }],
    build:{rollupOptions:{input:Object.fromEntries(routes().map(({path})=>[path||'home',resolve(path+'index.html')]))}},
  };
});
