import { defineConfig } from 'vite';
import { renderPage } from './src/markup.js';

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/Lokesh-kanna-rajaram/' : '/',
  plugins: [{
    name: 'static-portfolio-content',
    transformIndexHtml: { order: 'pre', handler: html => html.replace('<!-- portfolio -->', renderPage()) },
  }],
}));
