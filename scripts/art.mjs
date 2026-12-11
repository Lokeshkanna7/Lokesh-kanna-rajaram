import { writeFileSync } from 'node:fs';

const visuals = {
  market: ['#77acff', '<path d="M40 220L90 192 135 208 180 158 232 173 280 116 325 140 374 103 425 110 478 56 526 72 575 42 627 58 684 29" stroke-width="4"/>'],
  legal: ['#afa0ff', '<path d="M120 68H270V230H120zM450 68H600V230H450zM150 105H238m-88 35h88m-88 35h61m269-70h88m-88 35h88m-88 35h61M270 150h180m-90-40 40 40-40 40-40-40z" stroke-width="4"/>'],
  cricket: ['#f0a6ba', '<ellipse cx="360" cy="151" rx="240" ry="124"/><ellipse cx="360" cy="151" rx="170" ry="91"/><ellipse cx="360" cy="151" rx="101" ry="61"/><rect x="325" y="58" width="70" height="188"/><path d="M325 84h70m-70 130h70" stroke-width="4"/>'],
  pipeline: ['#68ded7', '<path d="M195 152h147m35 0h147M178 103l50 28v58l-50 28-50-28v-58zm182 0 50 28v58l-50 28-50-28v-58zm182 0 50 28v58l-50 28-50-28v-58z" stroke-width="4"/>'],
  vision: ['#a9b9ee', '<path d="M205 225 296 102h129l95 123H205zM167 36h92m-92 0v55m389-55h-92m92 0v55M167 265h92m-92 0v-55m389 55h-92m92 0v-55M225 183h277" stroke-width="4"/><circle cx="272" cy="215" r="13"/><circle cx="450" cy="215" r="13"/>'],
};

for (const [name,[accent,shape]] of Object.entries(visuals)) {
  writeFileSync(new URL(`../public/assets/projects/${name}.svg`,import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300"><defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0v28" fill="none" stroke="${accent}" opacity=".21"/></pattern><radialGradient id="light"><stop stop-color="#1c3555"/><stop offset="1" stop-color="#0a1426"/></radialGradient></defs><rect width="720" height="300" fill="url(#light)"/><rect width="720" height="300" fill="url(#grid)"/><g fill="none" stroke="${accent}" stroke-width="2">${shape}</g></svg>\n`);
}
