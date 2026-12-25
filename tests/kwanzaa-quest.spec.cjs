const {test,expect}=require('@playwright/test');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
test('seven day-specific Quest links preserve storybook links',async({page})=>{
 const home=pathToFileURL(path.resolve('public/kwanzaa/index.html')).href;
 const titles=['The City of a Thousand Lights','The Mirror Without a Name','The Village Nobody Fixed','The Traveling Golden Coin','The Compass of Purpose','The City Without Color','The Light Beyond the Darkness'];
 const assets=require('../public/kwanzaa/images/puzzles/manifest.json').assets;
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(let i=0;i<7;i++){
 await page.goto(home);await expect(page.locator('a.day')).toHaveCount(7);await expect(page.locator('a.quest-link')).toHaveCount(7);
 await page.locator('a.quest-link').nth(i).click();
 await expect(page.locator('#title')).toHaveText(titles[i]);await expect(page.locator('#clues li')).toHaveCount(3);
 await expect(page.locator('#story')).toBeVisible();await expect(page.locator('#hunt')).toBeHidden();await page.locator('#puzzleStart').click();await expect(page.locator('.puzzle-piece')).toHaveCount(4);for(let target=0;target<4;target++){const order=await page.locator('.puzzle-piece').evaluateAll(bs=>bs.map(b=>{const [x,y]=b.style.backgroundPosition.split(' ').map(parseFloat);return (x===100?1:0)+(y===100?2:0)}));const pos=order.indexOf(target);if(pos!==target){await page.locator('.puzzle-piece').nth(target).click();await page.locator('.puzzle-piece').nth(pos).click()}}await expect(page.locator('#hunt')).toBeVisible();await expect(page.locator('#puzzleFull')).toBeVisible();await expect(page.locator('#puzzleFull')).toHaveAttribute('src','images/puzzles/'+assets[i].file);await expect.poll(()=>page.locator('#puzzleFull').evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);await expect(page.locator('#action')).not.toBeEmpty();await expect(page.locator('#storybook')).toHaveAttribute('href','kwanzaa-storybook.html?day='+(i+1));
 await expect(page.locator('#journal textarea')).toHaveCount(3);
 }expect(errors).toEqual([]);
});
