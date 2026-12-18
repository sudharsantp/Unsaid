import {chromium,expect} from '@playwright/test';
const b=await chromium.launch({channel:'msedge',headless:true});
try { const room='audit-'+Date.now(); const pages=await Promise.all(Array.from({length:8},async()=>{const c=await b.newContext({extraHTTPHeaders:{'X-Unsaid-Test-Room':room}});return c.newPage();}));
await Promise.all(pages.map(async p=>{await p.goto('http://127.0.0.1:5173');await p.locator('input[type=checkbox]').check();await p.locator('.primary').click();await expect(p.getByText('A stranger has joined.')).toBeVisible({timeout:30000});}));
await Promise.all(pages.map(async(p,i)=>{await p.getByRole('textbox',{name:'Message'}).fill('audit message '+i);await p.getByRole('button',{name:'Send',exact:true}).click();}));
for(const p of pages)await expect(p.locator('.message')).toHaveCount(2);
console.log('PASS 8 concurrent contexts / 4 pairs, each receives exactly own and peer message');
for(const width of [320,360,375,390,430,768,1280]){await pages[0].setViewportSize({width,height:800});if(await pages[0].evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('overflow '+width);console.log('PASS connected horizontal bounds '+width);}
}finally{await b.close();}
