const {test,expect}=require('@playwright/test');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
test('all 21 pages, seven questions and candle continuity without GIFs',async({page})=>{const errors=[];const gifs=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.url().endsWith('.gif'))gifs.push(r.url())});await page.goto(pathToFileURL(path.resolve('public/kwanzaa/kwanzaa-storybook.html')).href);for(let i=0;i<21;i++){await expect(page.locator('#counter')).toHaveText('Day '+(Math.floor(i/3)+1)+' of 7 · Page '+(i%3+1)+' of 3');await expect(page.locator('#story')).not.toBeEmpty();await expect(page.locator('.candle.lit')).toHaveCount(Math.floor(i/3)+1);if(i%3===2)await expect(page.locator('#question')).toBeVisible();else await expect(page.locator('#question')).toBeHidden();if(i<20)await page.locator('#next').click();}await expect(page.locator('#next')).toBeDisabled();await page.locator('#prev').click();await expect(page.locator('#counter')).toHaveText('Day 7 of 7 · Page 2 of 3');await page.locator('#days button').first().click();await expect(page.locator('#prev')).toBeDisabled();expect(errors).toEqual([]);expect(gifs).toEqual([]);});

test('homepage offers seven working day links and return navigation',async({page})=>{const home=pathToFileURL(path.resolve('public/kwanzaa/index.html')).href;await page.goto(home);await expect(page.locator('a.day')).toHaveCount(7);for(let i=0;i<7;i++){await page.goto(home);await page.locator('a.day').nth(i).click();await expect(page.locator('#counter')).toHaveText('Day '+(i+1)+' of 7 · Page 1 of 3');await page.locator('a[href="index.html"]').click();await expect(page.locator('a.day')).toHaveCount(7);}});

test('AI audio persists across reload and whole story advances',async({page})=>{
 const fs=require('node:fs');let calls=0;
 await page.route('https://garveyfrontend.onrender.com/kwanzaa/kwanzaa-storybook.html',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('public/kwanzaa/kwanzaa-storybook.html','utf8')}));
 await page.route('https://garveybackend.onrender.com/api/kwanzaa/audio/*',r=>{calls++;return r.fulfill({contentType:'audio/mpeg',headers:{'access-control-allow-origin':'*'},body:Buffer.from('mock audio')})});
 await page.addInitScript(()=>{window.Audio=class{play(){queueMicrotask(()=>setTimeout(()=>this.onended?.(),50));return Promise.resolve()}pause(){}}});
 const url='https://garveyfrontend.onrender.com/kwanzaa/kwanzaa-storybook.html';
 await page.goto(url);await page.locator('#read').click();await expect(page.locator('#speechStatus')).toHaveText('Reading complete.');expect(calls).toBe(1);
 await page.reload();await page.locator('#read').click();await expect(page.locator('#speechStatus')).toHaveText('Reading complete.');expect(calls).toBe(1);
 await page.locator('#whole').click();await expect(page.locator('#speechStatus')).toHaveText('Reading complete.');expect(calls).toBe(3);await expect(page.locator('#counter')).toHaveText('Day 1 of 7 · Page 3 of 3');
});
