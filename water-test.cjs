const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch()
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 p.setDefaultTimeout(3500)
 p.on('pageerror',e=>{throw e})
 // Fiyatlı metin: ₺ yerine içinde coin ikonu olan öğe. Metin birebir eşleşmeli ve öğede ₺ kalmamalı
 const coin=t=>p.locator(':is(button,small)',{has:p.locator('img.coin3d')}).filter({hasText:new RegExp('^'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$')}).filter({hasNotText:'₺'})
 await p.goto('file://'+process.cwd()+'/Kopuk-Ustasi.html')
 await p.evaluate(()=>{s.seen=1;s.water=.3;s.cash=20;s.last=Date.now();start(0,0,0,180,65);game.stage=2;game.grid.fill(2);selectTool(2)})
 const r=await p.locator('.floor canvas').boundingBox()
 await p.mouse.move(r.x+100,r.y+100);await p.mouse.down()
 for(let i=0;i<120&&!await p.evaluate(()=>game.waiting);i++)await p.mouse.move(r.x+(i%2?100:160),r.y+100,{steps:4})
 await p.mouse.up()
 await p.getByText('Su bitti',{exact:true}).waitFor()
 const state=()=>p.evaluate(()=>[s.water,s.cash,game.done,game.time,game.stage,!!playingTool])
 const snapshot=await state()
 assert.equal(snapshot[0],0);assert(snapshot[2]>0);assert.equal(snapshot[5],false)
 await p.keyboard.press('Escape')
 await p.evaluate(()=>paint(game,300,300,150,0,3))
 await p.waitForTimeout(500);assert.deepEqual(await state(),snapshot)
 // ESKİ: ₺ sembolü coin ikonuyla (img.coin3d) değiştirildiği için bu metin artık yok, test burada zaman aşımına uğruyordu
 // await p.getByText('100 L doldur · 20 ₺').click()
 // YENİ: fiyat metni ₺ olmadan yazılır, yanında coin ikonu bulunur
 await coin('100 L doldur · 20').click()
 assert.deepEqual((await state()).slice(0,3),[100,0,snapshot[2]])
 await p.evaluate(()=>{s.water=0;s.levels[2]=4;game.auto=1;game.last=performance.now()})
 await p.getByText('Su bitti',{exact:true}).waitFor()
 await p.waitForTimeout(600);assert.equal((await state())[2],snapshot[2])
 await p.evaluate(()=>s.last=Date.now()-60001)
 await p.waitForFunction(n=>game.done>n,snapshot[2])
 assert((await state())[0]>0)
 // Sabun da su gibi: bitince iş ve süre durur; satın alınca ya da bekleyince sürer
 await p.evaluate(()=>{s.soap=0;s.cash=40;start(0,0,0,180,65)})
 await p.getByText('Sabun bitti',{exact:true}).waitFor()
 const soap=await state();await p.evaluate(()=>paint(game,300,300,150,0,3))
 await p.waitForTimeout(400);assert.deepEqual(await state(),soap);assert.equal(soap[2],0)
 // ESKİ: ₺ sembolü coin ikonuyla değiştirildiği için fail olur
 // await p.getByText('30 sabun al · 40 ₺').click()
 await coin('30 sabun al · 40').click()
 assert.deepEqual(await p.evaluate(()=>[s.soap,s.cash,game.waiting]),[30,0,false])
 // ESKİ: ₺ sembolü coin ikonuyla değiştirildiği için fail olur
 // await p.evaluate(()=>s.soap=0);await p.getByText('Sabun almak için 40 ₺ gerekli').waitFor()
 await p.evaluate(()=>s.soap=0);await coin('Sabun almak için 40 gerekli').waitFor()
 await p.evaluate(()=>game.freeSoap=Date.now()-1);await p.waitForFunction(()=>!game.waiting&&s.soap===15)
 console.log('manual, pause, refill, automatic, free recovery, soap OK')
 }finally{await b.close()}
})()
