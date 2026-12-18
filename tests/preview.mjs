import { chromium } from '@playwright/test';
const browser = await chromium.launch({channel:'msedge',headless:false});
const first=await browser.newContext();const second=await browser.newContext();
for(const context of [first,second]){const page=await context.newPage();await page.goto('http://127.0.0.1:5173/');await page.getByRole('heading',{name:"Your group chat is dead. This one isn't."}).waitFor();console.log('Homepage rendered in independent browser context');console.log('Logo:',await page.locator('.logo').innerText());await page.screenshot({path:context===first?'tests/homepage-desktop.png':'tests/homepage-second.png'});}
console.log('Browser preview open.');
await new Promise(()=>{});
