import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const root=process.env.DOCS_URL||'http://127.0.0.1:33771/docs/';
const entries=JSON.parse(await readFile('src/search-index.json','utf8'));
const browser=await chromium.launch({channel:process.env.CI?'chromium':'msedge'});
try{
 const page=await browser.newPage();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:850});
  await page.goto(root+'guides/risk/');
  await page.waitForLoadState('networkidle');
  await page.evaluate(()=>sessionStorage.clear());
  await page.reload({waitUntil:'networkidle'});
  if(width===390)await page.locator('.navbar__toggle').click();
  const nav=page.locator('.theme-doc-sidebar-menu:visible').last();
  const trading=nav.getByRole('button',{name:'Trading & market data',exact:true});
  assert.equal(await trading.getAttribute('aria-expanded'),'true');
  await nav.getByRole('button',{name:'REST reference',exact:true}).click();
  await nav.getByRole('link',{name:'Account analytics',exact:true}).click();
  await page.waitForURL('**/reference/analytics/');
  await page.waitForLoadState('networkidle');
  if(width===390)await page.locator('.navbar__toggle').click();
  assert.equal(await trading.getAttribute('aria-expanded'),'true');
  await trading.click();
  assert.equal(await trading.getAttribute('aria-expanded'),'false');
  assert.equal(await nav.getByRole('button',{name:'REST reference',exact:true}).getAttribute('aria-expanded'),'true');
  await nav.waitFor({state:'visible',timeout:4000}).catch(async()=>console.log((await page.locator('body').innerText()).slice(0,400)));
  const controls=nav.locator('button.doc-section');
  const count=await controls.count();
  assert(count>=6);
  for(let i=0;i<count;i++){
   const control=controls.nth(i);
   if(await control.getAttribute('aria-expanded')==='false')await control.click();
   assert.equal(await control.getAttribute('aria-expanded'),'true');
  }
  assert.equal(await nav.locator('button[aria-expanded=false]').count(),0);
  const links=await nav.locator('a').evaluateAll(nodes=>nodes.map(n=>n.href));
  assert.equal(new Set(links).size,entries.length);
  await nav.getByRole('link',{name:'Up/Down',exact:true}).click();
  await page.waitForURL('**/guides/up-down/');
  if(width===390)await page.locator('.navbar-sidebar').waitFor({state:'hidden',timeout:3000}).catch(async()=>assert.equal(await page.locator('.navbar-sidebar--show').count(),0));
  await page.getByLabel('Search documentation').fill('BinaryTicket');
  await page.locator('.search-results a').first().click();
  await page.waitForLoadState('networkidle');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  console.log(width,count,'sections',links.length,'links');
 }
 for(const entry of entries){
   const url=root+entry.url.slice(1)+(entry.url==='/'?'':'/');
   const response=await page.goto(url,{waitUntil:'domcontentloaded'});
   assert.equal(response.status(),200,url);
   assert(await page.locator('article h1').count(),url);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),url);
 }
 assert.deepEqual(errors,[]);
 console.log('Verified all',entries.length,'pages');
}finally{await browser.close();}
