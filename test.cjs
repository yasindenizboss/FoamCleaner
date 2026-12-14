require('fs').mkdirSync('.build',{recursive:true})
const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
p.setDefaultTimeout(4000)
p.on('pageerror',e=>console.log(e))
const tap=t=>p.getByText(t,{exact:true}).last().tap(),snap=async name=>{await p.waitForTimeout(180);await p.screenshot({path:'.build/'+name+'.png'})}
await p.goto('http://localhost:8173');await snap('home')
await tap('Bölümler');await snap('map');await tap('1');await snap('order');await tap('Kabul et');await snap('wash')
for(let i=0;i<4;i++){
const r=await p.locator('.floor canvas').boundingBox()
await p.mouse.move(r.x+20,r.y+20);await p.mouse.down()
for(let j=0;j<10;j++){let y=r.y+r.height*(j+.5)/10;await p.mouse.move(r.x+18,y);await p.mouse.move(r.x+r.width-18,y,{steps:2});if(i===0&&j===3)await snap('foam')}
await p.mouse.up();await p.waitForTimeout(130)
console.log(await p.locator('main').innerText())
}
await snap('end');await tap('Ana menü');await tap('Mağaza');await tap('150 ₺');await snap('shop');await p.locator('dialog button').first().tap();await tap('Çevir');await tap('Ücretsiz çevir');await tap('Harika');await p.reload();await tap('Gör');await snap('wheel');await b.close()
})().catch(e=>{console.log(e);process.exit(1)})
