const {test,expect}=require('@playwright/test');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
test('Kwanzaa cascade entrance runs original falling-symbol game',async({page})=>{
 const root=path.resolve('public');
 const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}fs.readFile(file,(err,data)=>{if(err){res.writeHead(404).end();return}res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':/\.jpe?g$/.test(file)?'image/jpeg':file.endsWith('.webp')?'image/webp':'text/html');res.end(data)})});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
 await page.addInitScript(()=>{Math.random=()=>0});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port+'/kwanzaa/index.html');
 await page.getByRole('link',{name:'Play Adinkra Symbol Cascade'}).click();
 await expect(page.locator('#symbolCascade')).toBeVisible();
 await expect(page.locator('.cascade-cell')).toHaveCount(84);
 await expect(page.locator('.cascade-cell .cascade-symbol-art')).toHaveCount(24);
 await expect(page.locator('#cascadeStatus')).toContainText('62 Adinkra designs ready');
 await page.locator('#cascadeSpeed').selectOption('2');
 await page.locator('#cascadeStart').click();
 await expect(page.locator('#cascadeStart')).toHaveText('Pause game');
 await expect.poll(async()=>await page.locator('#cascadeTime').textContent(),{timeout:10000}).not.toBe('Time 0s');
 await expect(page.locator('#cascadeScore')).toHaveText('0');
 await expect(page.locator('.cascade-cell .cascade-symbol-art')).not.toHaveCount(24);
 const pair=await page.locator('.cascade-cell').evaluateAll(cells=>{const seen=new Map();for(let i=0;i<cells.length;i++){const art=cells[i].querySelector('.cascade-symbol-art');if(!art)continue;const key=art.style.backgroundPosition;if(seen.has(key))return [seen.get(key),i];seen.set(key,i)}return []});
 expect(pair).toHaveLength(2);
 await page.locator('.cascade-cell').nth(pair[0]).click();
 await page.locator('.cascade-cell').nth(pair[1]).click();
 await expect(page.locator('#cascadeScore')).toHaveText('20');
 await page.locator('#cascadeReset').click();
 await expect(page.locator('#cascadeStart')).toHaveText('Start game');
 await expect(page.locator('.cascade-cell .cascade-symbol-art')).toHaveCount(24);
 await page.getByRole('link',{name:'Kwanzaa Learning Center'}).click();
 await expect(page.locator('a.day')).toHaveCount(7);
 expect(errors).toEqual([]);
 }finally{await new Promise(resolve=>server.close(resolve))}
});

test('Seven Kwanzaa cards use shared intentional match engine',async({page})=>{
 const root=path.resolve('public');
 const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}fs.readFile(file,(err,data)=>{if(err){res.writeHead(404).end();return}res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':/\.jpe?g$/.test(file)?'image/jpeg':file.endsWith('.webp')?'image/webp':'text/html');res.end(data)})});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
 await page.addInitScript(()=>{Math.random=()=>0});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port+'/kwanzaa/index.html');
 await page.getByRole('link',{name:'Play Kwanzaa Cascade'}).click();
 await expect(page.locator('#symbolCascade')).toBeVisible();
 await expect(page.locator('.cascade-cell')).toHaveCount(84);
 await expect(page.locator('.cascade-cell .cascade-symbol-art')).toHaveCount(24);
 await expect(page.locator('#cascadeStatus')).toContainText('7 Kwanzaa cards ready');
 await page.locator('#cascadeSpeed').selectOption('2');
 await page.locator('#cascadeStart').click();
 await expect(page.locator('#cascadeStart')).toHaveText('Pause game');
 await expect.poll(async()=>await page.locator('#cascadeTime').textContent(),{timeout:10000}).not.toBe('Time 0s');
 await expect(page.locator('#cascadeScore')).toHaveText('0');
 await expect(page.locator('.cascade-cell .cascade-symbol-art')).not.toHaveCount(24);
 const pair=await page.locator('.cascade-cell').evaluateAll(cells=>{const seen=new Map();for(let i=0;i<cells.length;i++){const art=cells[i].querySelector('.cascade-symbol-art');if(!art)continue;const key=art.style.backgroundImage;if(seen.has(key))return [seen.get(key),i];seen.set(key,i)}return []});
 expect(pair).toHaveLength(2);
 await page.locator('.cascade-cell').nth(pair[0]).click();
 await page.locator('.cascade-cell').nth(pair[1]).click();
 await expect(page.locator('#cascadeStatus')).toContainText(' — ');
 await expect(page.locator('#cascadeScore')).toHaveText('20');
 await page.locator('#cascadeReset').click();
 await expect(page.locator('#cascadeStart')).toHaveText('Start game');
 await expect(page.locator('.cascade-cell .cascade-symbol-art')).toHaveCount(24);
 await page.getByRole('link',{name:'Kwanzaa Learning Center'}).click();
 await expect(page.locator('a.day')).toHaveCount(7);
 expect(errors).toEqual([]);
 }finally{await new Promise(resolve=>server.close(resolve))}
});
