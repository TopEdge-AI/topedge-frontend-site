import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM, args:['--use-gl=swiftshader','--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
for (const path of ['/pricing','/features','/customers','/compare','/tools']) {
  await p.goto('https://topedgeai.com'+path, { waitUntil: 'networkidle', timeout: 60000 });
  const secs = await p.evaluate(() => [...document.querySelectorAll('section')].map((s,i)=>({i, id:s.id, cls:(s.className||'').toString().slice(0,60), y:Math.round(s.getBoundingClientRect().top+scrollY), h:Math.round(s.getBoundingClientRect().height), head:(s.querySelector('h1,h2,h3')||{}).innerText?.slice(0,60)})));
  console.log('==',path); for (const s of secs.slice(0,16)) console.log(JSON.stringify(s));
}
await b.close();
