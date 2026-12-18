require('fs').mkdirSync('.build',{recursive:true})
const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
p.setDefaultTimeout(4000)
p.on('pageerror',e=>console.log(e))
const tap=t=>p.getByText(t,{exact:true}).last().tap(),snap=async name=>{await p.waitForTimeout(180);await p.screenshot({path:'.build/'+name+'.png'})}
// Oyun saati 3 kat hızlı: aletlerin hız sınırı testi uzatmasın
await p.addInitScript(()=>{const now=performance.now.bind(performance);performance.now=()=>now()*3})
await p.goto('http://localhost:8173');await snap('home')
await tap('Bölümler');await snap('map');await tap('1');await snap('order');await tap('Başla');await p.evaluate(()=>{game.target=1e4});await snap('howto');await tap('Anladım');await snap('wash')
for(let i=0;i<25&&await p.locator('.floor').count();i++){
const r=await p.locator('.floor canvas').boundingBox()
await p.mouse.move(r.x+20,r.y+20);await p.mouse.down()
for(let j=0;j<14&&await p.locator('.floor').count();j++){let y=r.y+r.height*(j+.5)/14;await p.mouse.move(r.x+18,y);await p.mouse.move(r.x+r.width-18,y,{steps:8});if(i===0&&j===3)await snap('foam')}
await p.mouse.up();await p.waitForTimeout(130)
console.log(await p.locator('main').innerText())
}
await p.getByText('Puzzle parçası buldun!',{exact:true}).waitFor();await snap('end');await p.locator('.found').tap();await p.getByText('Eksik parça: Bölüm 2, 3, 4',{exact:true}).waitFor();await snap('piece')
await p.evaluate(()=>{s.stars=[1,1,1,1];collection()});await snap('motifs');await tap('Elibelinde');await p.getByText('Analık, doğurganlık ve bereket',{exact:true}).waitFor();await snap('card');await p.locator('dialog button').first().tap();await tap('Ana menü');await tap('Mağaza');await p.locator('dialog .panel.on .buy').first().tap();await snap('shop');await p.locator('dialog button').first().tap();await p.locator('.wheelbtn').tap();await tap('Ücretsiz çevir');await p.getByText('Harika',{exact:true}).tap({timeout:8000});await p.reload();await p.locator('.wheelbtn').tap();await snap('wheel')
// Süre dolunca bölüm başarısız olur: tekrar oyna aynı bölümü başlatır, ana menü eve döner
await p.evaluate(()=>{closeSheet();order(0)});await tap('Başla');await p.evaluate(()=>{game.time=game.target-.01});await p.getByText('Bölümü geçemedin',{exact:true}).waitFor();await snap('fail')
await tap('Tekrar oyna');await p.locator('.floor').waitFor();await p.evaluate(()=>{game.time=game.target});await p.getByText('Bölümü geçemedin',{exact:true}).waitFor()
await tap('Ana menüye dön');await p.getByText('OYNA',{exact:false}).first().waitFor();await b.close()
})().catch(e=>{console.log(e);process.exit(1)})
