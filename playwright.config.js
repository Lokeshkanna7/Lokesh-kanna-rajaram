import { defineConfig } from '@playwright/test';
import process from 'node:process';

export default defineConfig({
  testDir:'./tests',
  timeout:45000,
  workers:1,
  use:{
    baseURL:'http://127.0.0.1:4173/Lokesh-kanna-rajaram/',
    launchOptions:{
      executablePath:process.env.PORTFOLIO_CHROMIUM || undefined,
      args:['--use-angle=swiftshader','--enable-unsafe-swiftshader'],
    },
  },
  webServer:{
    command:'npm run preview -- --port 4173 --strictPort --bypass-lock',
    url:'http://127.0.0.1:4173/Lokesh-kanna-rajaram/',
    reuseExistingServer:false,
  },
});
