const {test,expect}=require('@playwright/test');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
test('seven day-specific Quest links preserve storybook links',async({page})=>{
 const home=pathToFileURL(path.resolve('public/kwanzaa/index.html')).href;
 const titles=['The City of a Thousand Lights','The Mirror Without a Name','The Village Nobody Fixed','The Traveling Golden Coin','The Compass of Purpose','The City Without Color','The Light Beyond the Darkness'];
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(let i=0;i<7;i++){
 await page.goto(home);await expect(page.locator('a.day')).toHaveCount(7);await expect(page.locator('a.quest-link')).toHaveCount(7);
 await page.locator('a.quest-link').nth(i).click();
 await expect(page.locator('#title')).toHaveText(titles[i]);await expect(page.locator('#clues li')).toHaveCount(3);
 await expect(page.locator('#action')).not.toBeEmpty();await expect(page.locator('#storybook')).toHaveAttribute('href','kwanzaa-storybook.html?day='+(i+1));
 await expect(page.locator('#journal textarea')).toHaveCount(3);
 }expect(errors).toEqual([]);
});
