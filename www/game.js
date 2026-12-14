const $=s=>document.querySelector(s),app=$('#app'),sheet=$('#sheet'),I=k=>icons[k],coin='<i class="coin">₺</i>'
const day=()=>new Date().toDateString(), today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000)
const s=Object.assign({cash:250,levels:[0,0,0,0],stars:[],water:100,soap:50,energy:100,health:100,last:Date.now(),jobs:0,xp:0,sound:true,truck:0,decor:0,streak:0},JSON.parse(localStorage.kopuk||'{}'))
const save=()=>localStorage.kopuk=JSON.stringify(s)
const total=()=>s.stars.reduce((a,b)=>a+(b||0),0),tier=()=>[0,4,9,14,24,39].filter(x=>s.jobs>=x).length-1
const places=['Evin bahçesi','Küçük dükkân','Atölye','Profesyonel tesis','Fabrika','Şirket merkezi']
const tools=['spray-can','brush-cleaning','droplets','wind'],names=['Köpük','Fırça','Su','Kurut']
const gear=[['Sabun','Sprey','Köpük tabancası','Köpük makinesi','Otomatik dozaj'],['El fırçası','Saplı fırça','Döner fırça','Elektrikli makine','Robot fırça'],['Kova','Hortum','Basınçlı su','Pompa','Su jeti'],['Güneş','Vantilatör','Hava üfleyici','Sıkma makinesi','Kurutma tüneli']]
const types=['Anadolu','Turkuaz kilim','Modern','Lale bahçesi','Saray','Ege kilimi','Mozaik','Rozet','Bergama','Yörük','Geometrik','Yıldız']
const stains=['Çamur','Kahve','Boya','Çimen','Salça','Kakao'],clients=['Ayşe Hanım','Mehmet Bey','Zeynep Hanım','Ali Bey','Ece Hanım','Hasan Bey']
const btn=(label,action,cls='')=>'<button class="'+cls+'" onclick="'+action+'">'+label+'</button>'
const row=(a,b,c='')=>'<div class="row"><div>'+a+'<small>'+c+'</small></div>'+b+'</div>'
const balance=()=>'<span class="pill">'+coin+s.cash.toLocaleString('tr-TR')+'</span>'
let ctx,game=null,zone=0,timeout,locked=false
document.addEventListener('click',e=>{
 if(e.target.closest('button')&&!locked)cue('click')
})
function closeSheet(){if(locked||game?.waiting)return;sheet.close();if(game)game.last=performance.now()}
sheet.oncancel=e=>{e.preventDefault();closeSheet()}
function modal(title,body){
 sheet.innerHTML='<div class="bar"><h2>'+title+'</h2>'+btn(I('x'),'closeSheet()')+'</div>'+body
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0
}
function note(t){$('#toast').textContent=t;clearTimeout(timeout);timeout=setTimeout(()=>$('#toast').textContent='',2700)}
function refresh(){
 let now=Date.now(),minutes=Math.floor((now-s.last)/60000)
 if(minutes>0){s.water=Math.min(100,s.water+minutes*2);s.energy=Math.min(100,s.energy+minutes*3);s.last+=minutes*60000}
 if(s.worker){let count=Math.min(24,Math.floor((now-s.worker)/600000));if(count>0){s.due=(s.due||0)+count*(10+rank()*5);s.worker=now;s.due=Math.min(s.due,600)}}
 save()
}
const rank=()=>Math.min(2,Math.floor(s.xp/5))
function home(){
 game=null;closeSheet();refresh();app.className=''
 app.innerHTML='<div class="bar">'+balance()+btn(I('settings'),'settings()')+'</div><div class="center brand"><h1>Köpük Ustası</h1><p>Halıları köpükle, pırıl pırıl yap!</p></div><div class="hero"></div>'+
 btn(I('play')+' OYNA','order(next())','primary')+
 '<div class="pair">'+btn(I('map')+' Bölümler','mapView()')+btn(I('store')+' Mağaza','shop()')+'</div>'+
 btn(I('users')+' '+places[tier()]+' · Sv. '+(s.jobs+1)+(s.due?' • '+s.due+' ₺':''),'business()')+
 btn(I('gift')+'<div>'+(s.spin===day()?'Günlük çark çevrildi':'Günlük çark hazır')+'<small>'+(s.spin===day()?'Yarın tekrar gel':'Her gün bir ücretsiz ödül')+'</small></div><b>'+(s.spin===day()?'Gör':'Çevir')+'</b>','wheel()','teal reward')
 displayRug(s.jobs%12,true)
 for(let [x,y,d] of [[3,63,24],[88,17,14],[93,24,32],[10,12,30],[7,71,10],[90,78,18]])$('.hero').insertAdjacentHTML('beforeend','<i class="bubble" style="left:'+x+'%;top:'+y+'%;--s:'+d+'px"></i>')
}
function settings(){modal('Ayarlar',btn(I(s.sound?'volume-2':'volume-x')+(s.sound?' Ses açık':' Ses kapalı'),'s.sound=!s.sound;save();settings()')+'<p>Önce sabunu halının tamamına sür. Sonra fırçala, durula ve kurut. İlerleme çubuğu dört aşamayı birlikte gösterir.</p><p>Her tamamlanan sipariş bir yıldız verir. Süre hedefini tutturursan ve köpüğü tasarruflu kullanırsan birer yıldız daha kazanırsın.</p><small>İlerlemen bu cihazda saklanır.</small>')}
const prizes=['100 ₺','250 ₺','Sabun','Su','Enerji','2× gelir','1.000 ₺','Altın fırça']
function wheel(){modal('Günlük çark','<div class="center">▼<div id="wheel">'+prizes.map((p,i)=>'<span style="transform:rotate('+45*i+'deg)">'+p+'</span>').join('')+'</div><p>'+s.streak+' günlük seri · 7. gün +500 ₺</p></div>'+(s.spin===day()?row('Bugünkü ödül',s.prize,'Yeni hak gece yarısında'):btn('Ücretsiz çevir','spin()','primary')))}
function spin(){
 if(locked||s.spin===day())return
 cue("wheel");locked=true;sheet.querySelectorAll('button').forEach(b=>b.disabled=true)
 let v=Math.random()*100,i=[25,45,60,75,85,93,98,100].findIndex(x=>v<x)
 $('#wheel').style.transform='rotate('+(1800-i*45)+'deg)'
 s.spin=day();s.streak=s.prev===today()-1?s.streak+1:1;s.prev=today()
 s.prize=prizes[i]
 if(i===2)s.soap+=30
 if(i===3)s.water=100
 if(i===4)s.energy=100
 if(i===5)s.double=Date.now()+900000
 if(i===7){if(s.gold)s.cash+=250;s.gold=true}
 s.cash+=[100,250,0,0,0,0,1000,0][i]+(s.streak%7?0:500);save()
 setTimeout(()=>{locked=false;home();cue('prize');modal('Tebrikler!',row('Ödülün',s.prize,['','','+30 birim','Depo doldu','Enerji doldu','15 dakika','','Fırça düğmesi için özel renk'][i])+(s.streak%7?'':'<p>Seri bonusu +500 ₺</p>')+btn('Harika','closeSheet()','primary'))},3100)
}
const zones=['Ev','Otel','Saray'],limits=[0,18,30]
function openLevel(n){return n<36&&total()>=limits[Math.floor(n/12)]&&(!n||s.stars[n-1])}
function next(){for(let i=0;i<36;i++)if(openLevel(i)&&!s.stars[i])return i;return (s.jobs+1)%Math.min(36,s.stars.length)}
function mapView(z=Math.floor(next()/12)){
 closeSheet();game=null;zone=z;app.className=''
 const pts=Array.from({length:12},(_,i)=>[15+(Math.floor(i/3)%2?2-i%3:i%3)*35+(i===11?16:0),91-i*7.15])
 app.innerHTML='<div class="bar">'+btn(I('chevron-left'),'home()')+'<h2>'+zones[z]+' Haritası</h2><span class="pill">⭐ '+total()+'</span></div><div class="bar">'+s.stars.slice(z*12,z*12+12).filter(Boolean).length+' / 12 halı temizlendi '+balance()+'</div><div class="path"><svg viewBox="0 0 100 100" preserveAspectRatio="none">'+['white','#72afbb'].map((c,i)=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+(i?1:4)+'" stroke-linejoin="round" stroke-dasharray="'+(i?'2 1':'none')+'"/>').join('')+'</svg>'+
 ['Yatak odası','Mutfak','Salon'].map((t,i)=>'<label style="top:'+(1+i*33)+'%">'+t+'</label>').join('')+
 pts.map(([x,y],i)=>{let n=z*12+i;return '<button style="left:'+x+'%;top:'+y+'%" '+(openLevel(n)?'onclick="order('+n+')"':'disabled')+' class="'+(n===next()?'active':'')+'">'+(openLevel(n)?n+1:I('lock'))+'<small>'+'★'.repeat(s.stars[n]||0)+'</small></button>'}).join('')+'</div><div class="pair">'+zones.map((t,i)=>btn('<div>'+t+'<small>'+(total()<limits[i]?limits[i]+' yıldız':i&&!s.stars[i*12-1]?'Önceki alanı bitir':'Açık')+'</small></div>','mapView('+i+')',z===i?'dark':'')).join('')+'</div>'
}
function spend(cost){if(s.cash<cost){$('#funds').textContent='Bunun için '+(cost-s.cash)+' ₺ daha kazan.';return false}s.cash-=cost;return true}
function shop(){
 refresh()
 modal('Mağaza',balance()+'<small id="funds">Geliştirmeler etki alanını büyütür, tüketimi azaltır.</small>'+gear.map((list,i)=>{
 let l=s.levels[i];return row(I(tools[i])+' '+list[l],l===4?'Maks.':btn([150,450,950,1800][l]+' ₺','upgrade('+i+')','teal'),l<4?'Sonraki → '+list[l+1]:'Tam otomatik')}).join('')+
 row('Sabun · '+Math.ceil(s.soap),btn('+30 / 40 ₺','buy(0)','teal'))+row('Su · '+Math.ceil(s.water)+' L',btn('Doldur / 20 ₺','buy(1)','teal'))+row('Enerji · '+s.energy,btn('Yemek / 25 ₺','buy(2)','teal'))+row('Bakım · %'+s.health,btn('Onar / 60 ₺','buy(3)','teal'))+btn('İşletme ve çalışanlar','business()'))
}
function upgrade(i){let l=s.levels[i];if(l<4&&spend([150,450,950,1800][l])){s.levels[i]++;home();shop()}}
function buy(i){let key=['soap','water','energy','health'][i];if(i&&s[key]>=100){$('#funds').textContent='Zaten dolu.';return}if(spend([40,20,25,60][i])){s[key]=i?100:s[key]+30;home();shop()}}
function business(){
 refresh();modal(places[tier()],balance()+'<small id="funds">Seviye '+(s.jobs+1)+' · '+s.jobs+' teslimat · '+total()+' yıldız</small>'+
 (s.worker?row('Ahmet · '+['Çırak','Kalfa','Usta'][rank()],btn('Al '+(s.due||0)+' ₺','collect()','teal'),'Her 10 dk. ayrı siparişten net '+(10+5*rank())+' ₺ kazanır. Birikim sınırı 600 ₺. '+s.xp+' deneyim.')+row('Fırça yardımı',btn(s.help?'Açık':'Kapalı','s.help=!s.help;save();business()','teal'),'İş başına 20 ₺. Her 5 işte terfi, en fazla usta.'):row('Ahmet · Çırak',btn('500 ₺','invest(0)','teal'),'Fırçalamaya yardım eder ve sen yokken sipariş alır.'))+
 row('Servis aracı',s.truck?'Alındı':btn('800 ₺','invest(1)','teal'),'Her sipariş +50 ₺')+row('Ceviz zemin',s.decor?'Alındı':btn('350 ₺','invest(2)','teal'),'Yıkama alanını yenile')+
 row('Günlük görev',s.claim===day()?'Alındı':btn('Al +150 ₺','claim()','teal'),(s.workday===day()?s.count:0)+' / 3 sipariş teslim et')+
 '<small>Su dakikada 2 L, enerji dakikada 3 puan yenilenir. İşletmen 5, 10, 15, 25 ve 40. seviyelerde büyür.</small>')
}
function invest(i){if(spend([500,800,350][i])){if(!i){s.worker=Date.now();s.help=true}else s[i===1?'truck':'decor']=1;home();business()}}
function collect(){s.cash+=s.due||0;s.due=0;home();business()}
function claim(){if(s.workday!==day()||s.count<3){$('#funds').textContent='Önce bugünkü 3 siparişi tamamla.';return}if(s.claim!==day()){s.claim=day();s.cash+=150;home();business()}}
function order(n){
 refresh()
 const motif=(n+s.jobs*4)%12,design=motif===s.previous?(motif+1)%12:motif
 const rain=today()%3===0,stain=(n+s.jobs*4)%6,fee=180+10*n+s.truck*50+(rain?30:0)
 const target=65-Math.min(n,30)
 modal('Yeni sipariş',row(I('phone')+' '+clients[(n+s.jobs*4)%6],fee+' ₺',zones[Math.floor(n/12)]+' · Bölüm '+(n+1))+
 '<div class="hero" style="height:22vh"></div>'+row(types[design]+' halısı',target+' sn',stains[stain]+' lekesi · '+(rain?'Yağmur bonusu +30 ₺':'Güneşli'))+
 '<p>“Halımı tertemiz yapabilir misin?”</p><small>★ Teslim et　★ '+target+' sn içinde bitir　★ En fazla 12 sabun kullan</small>'+
 '<small>Sabun '+Math.ceil(s.soap)+' · Su '+Math.ceil(s.water)+' L · Enerji '+s.energy+(s.worker&&s.help?' · Ahmet −20 ₺':'')+(s.double>Date.now()?' · 2× kazanç':'')+'</small>'+
 btn('Kabul et','start('+[n,design,stain,fee,target].join(',')+')','primary')+btn('Diğer bölümler','mapView()'))
 const preview=rug(design);sheet.querySelector('.hero').append(preview)
}
const hints=['Sabunu halının üzerine yay.','Köpüklü yerleri fırçala, kir kalksın.','Kalan köpüğü suyla durula.','Islak yerleri kurut.']
const clock=t=>[Math.floor(t/60),Math.floor(t%60)].map(x=>String(x).padStart(2,'0')).join(':')
const cols=58,rows=64,size=cols*rows
function start(n,d,stain,fee,target){
 closeSheet();app.className=''
 app.innerHTML='<div class="bar">'+btn(I('pause'),'pause()')+'<div style="flex:1"><small>'+zones[Math.floor(n/12)]+' · '+types[d]+'</small><h2>Bölüm '+(n+1)+'</h2></div><span class="pill dark">'+I('timer')+'<span id="time">00:00</span></span></div><div class="bar"><div class="track"><div id="progress"></div></div><b id="percent"></b></div><div class="floor" '+(s.decor?'style="background-color:#92563f;background-blend-mode:multiply"':'')+'></div><div id="hint" class="pill"></div><div class="tools">'+tools.map((t,i)=>btn(I(t)+names[i]+'<b id="r'+i+'"></b>','selectTool('+i+')')).join('')+'</div>'
 let c=canvas(),base=rug(d),dirty=canvas(),g=dirty.getContext('2d'),rnd=random(n+stain+8)
 g.fillStyle='#36241980';g.fillRect(10,32,580,636)
 for(let i=0;i<65;i++){
 let x=10+rnd()*580,y=32+rnd()*636,r=25+rnd()*94
 let f=g.createRadialGradient(x,y,0,x,y,r),col=['#38200b','#56250e','#254797','#344a0b','#8b210e','#331708'][stain]
 f.addColorStop(0,col+'ef');f.addColorStop(1,col+'00');g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2)
 for(let j=0;j<70;j++){g.fillStyle=col+'aa';g.beginPath();g.arc(x+(rnd()-rnd())*r,y+(rnd()-rnd())*r,1+rnd()*4,0,7);g.fill()}
 }
 positions.fill(0)
 game={n,d,stain,fee,target,c,base,dirty,grid:new Uint8Array(size),stage:0,tool:0,done:0,time:0,last:performance.now(),used:0,auto:0,helper:0,changed:true}
 $('.floor').append(c)
 c.onpointerdown=e=>{if(!game)return;c.setPointerCapture(e.pointerId);game.pointer=e.pointerId;move(e)}
 c.onpointermove=e=>{if(game?.pointer===e.pointerId)move(e)}
 c.onlostpointercapture=()=>{stopToolSound();if(game){save();game.pointer=null;game.point=null;game.changed=true}}
 selectTool(0);tick(game)
}
function selectTool(i){
 stopToolSound()
 let a=game;a.tool=i;a.point=null
 document.querySelectorAll('.tools button').forEach((b,k)=>{b.className=k===i?'active':'';if(k===1&&s.gold)b.style.color='#b47c00'})
 $('#hint').textContent=i===a.stage?gear[i][s.levels[i]]+' · '+hints[i]:'Önce '+names[a.stage]+' aracını seç.'
}
function radius(a){
 let i=a.stage,lv=s.levels[i],weak=i===0&&!s.soap
 return (70+lv*17)*(1-a.n*.006)*(a.stage===1&&a.stain===2?.83:1)*(weak?.64:1)*(s.energy?1:.82)*(lv>=2&&s.health<15?.78:1)*(i===3&&today()%3!==0?1.15:1)
}
function move(e){
 const a=game;if(!a||a.tool!==a.stage||sheet.open)return
 let b=a.c.getBoundingClientRect(),x=(e.clientX-b.left)*W/b.width,y=(e.clientY-b.top)*H/b.height
 let [u,v]=a.point||[x,y],dist=Math.hypot(x-u,y-v),steps=Math.ceil(dist/18)||1
 for(let j=1;j<=steps&&!dry(a);j++)paint(a,u+(x-u)*j/steps,v+(y-v)*j/steps,radius(a),dist/steps)
 if(dry(a)){stopToolSound();return}
 a.point=[x,y];a.changed=true
 if(x>=0&&x<=W&&y>=0&&y<=H)textureSound(a.stage)
 else stopToolSound()
}
function dry(a){return a.stage===2&&s.water<=0}
function refillWater(){
 if(!game?.waiting||s.cash<20||!dry(game))return
 s.cash-=20;s.water=100;resumeRinse(game)
}
function resumeRinse(a){
 a.waiting=false;save();closeSheet();a.changed=true
}
function waterBreak(a){
 stopToolSound();a.pointer=null;a.point=null;a.waiting=true
 draw(a);save()
 modal('Su bitti',balance()+'<p>Durulama ve süre durdu. Depoyu doldurabilir veya suyun yenilenmesini bekleyebilirsin.</p>'+
 (s.cash>=20?btn('100 L doldur · 20 ₺','refillWater()','primary'):'<small>Depoyu doldurmak için 20 ₺ gerekiyor.</small>')+
 '<p id="waterWait"></p>'+btn('Siparişi bırak','home()'))
 sheet.querySelector('button').hidden=true
 sheet.querySelector('button').style.display='none'
}
function paint(a,x,y,r,dist){
 if(dry(a))return
 const efficiency=1+s.levels[a.stage]*.22
 const cellCost=18/(size*efficiency)
 const available=s.water-dist*.00062/efficiency
 const limit=a.stage===2?Math.max(0,Math.floor(available/cellCost)):Infinity
 let count=0
 for(let j=Math.max(0,Math.floor((y-r-32)/10));j<Math.min(rows,(y+r-32)/10);j++)
 for(let i=Math.max(0,Math.floor((x-r-10)/10));i<Math.min(cols,(x+r-10)/10);i++){
 let k=j*cols+i
 if(count<limit&&a.grid[k]===a.stage&&(15+10*i-x)**2+(37+10*j-y)**2<r*r){a.grid[k]++;count++}
 }
 a.done+=count
 const cost=(count/size*9+dist*.00031)/(1+s.levels[a.stage]*.22)
 if(a.stage===0){a.used+=cost;s.soap=Math.max(0,s.soap-cost)}
 if(a.stage===2)s.water=available-count*cellCost<cellCost?0:available-count*cellCost
 a.changed=true
}
function draw(a){
 const g=a.c.getContext('2d');g.clearRect(0,0,W,H);g.drawImage(a.base,0,0)
 g.save();g.beginPath();g.rect(10,32,580,636);g.clip()
 for(let k=0;k<size;k++){
 const v=a.grid[k],x=10+k%cols*10,y=32+Math.floor(k/cols)*10
 if(v<2)g.drawImage(a.dirty,x,y,10,10,x,y,10,10)
 else if(v<4){g.fillStyle=v===2?'#adc4c3af':'#06426679';g.fillRect(x,y,10,10)}
 }
 const rnd=random(321)
 for(let k=0;k<size;k++){
 const v=a.grid[k],p=rnd(),x=10+k%cols*10+10*rnd(),y=32+Math.floor(k/cols)*10+10*rnd()
 if(v===1&&p>.32)foam(g,x,y,6+12*p)
 if(v===2&&p>.86)foam(g,x,y,3+p*5)
 if(v===3&&p>.93){g.fillStyle='#d5f7ffb0';g.beginPath();g.ellipse(x,y,3,6,.3,0,7);g.fill()}
 }
 g.restore()
 if(a.point){g.strokeStyle='#ffffffdf';g.lineWidth=4;g.beginPath();g.arc(...a.point,radius(a),0,7);g.stroke()}
 const percent=Math.floor((a.stage+a.done/size)*25)
 $('#progress').style.width=percent+'%';$('#percent').textContent='%'+percent
 ;[Math.ceil(s.soap),s.energy,Math.ceil(s.water)+'L','∞'].forEach((v,i)=>$('#r'+i).textContent=v)
 if(!s.soap&&!a.stage)$('#hint').textContent='Yedek kaynak açık · Etki alanı küçüldü.'
 a.changed=false
}
function tick(a){
 if(game!==a)return
 const now=performance.now(),dt=Math.min(.2,(now-a.last)/1000);a.last=now
 if(a.waiting){
  const left=Math.ceil((s.last+60000-Date.now())/1000)
  if(left<=0){refresh();if(s.water>0)resumeRinse(a)}
  else $('#waterWait').textContent='Ücretsiz 2 L için '+left+' sn kaldı.'
 }
 if(!sheet.open&&!document.hidden){
 a.time+=dt;$('#time').textContent=clock(a.time)
 const helper=a.stage===1&&s.worker&&s.help
 if(!dry(a)&&(helper||s.levels[a.stage]===4)){
 a.auto+=dt
 if(a.auto>.25){a.auto=0;let k=a.grid.indexOf(a.stage);if(k>=0){textureSound(a.stage,480);paint(a,15+k%cols*10,37+Math.floor(k/cols)*10,helper?45+rank()*14:85,0)}}
 }
 if(a.done>=size*.97){
 stopToolSound();a.stage++;a.grid.fill(a.stage);a.done=0;a.point=null;a.pointer=null;save();cue(a.stage===4?'finish':'stage')
 if(a.stage===4){finish(a);return}
 selectTool(a.stage);a.changed=true
 }
 if(dry(a))waterBreak(a)
 else if(a.changed)draw(a)
 }
 requestAnimationFrame(()=>tick(a))
}
function pause(){stopToolSound();game.pointer=null;game.point=null;modal('Mola',row('Aşama',names[game.stage],hints[game.stage])+'<p>Her aşamada halının en az %97’sini temizle. Son küçük köşeler otomatik tamamlanır.</p>'+btn('Devam et','closeSheet()','primary')+btn('Siparişi bırak','save();home()'))}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&game&&!game.waiting){save();pause()}})
function compare(a){
 const c=$('.hero canvas'),g=c.getContext('2d')
 function before(){g.save();g.beginPath();g.rect(10,32,580,636);g.clip();g.drawImage(a.dirty,0,0);g.restore()}
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);before()}
 c.onlostpointercapture=()=>g.drawImage(a.base,0,0)
}
function finish(a){
 game=null
 const found=s.jobs%4===2?['Yüzük','Bileklik','Anahtar'][Math.floor(s.jobs/4)%3]:null
 const stars=1+Number(a.time<=a.target)+Number(a.used<=12),pay=(a.fee+30*(stars-1))*(s.double>Date.now()?2:1)-(s.worker&&s.help?20:0)+(found?75:0)
 s.stars[a.n]=Math.max(stars,s.stars[a.n]||0);s.jobs++;s.previous=a.d;s.cash+=pay
 s.energy=Math.max(0,s.energy-12+s.levels[1]*2)
 if(s.levels.some(l=>l>=2))s.health=Math.max(0,s.health-5)
 if(s.worker&&s.help)s.xp++
 s.count=s.workday===day()?s.count+1:1;s.workday=day();save()
 app.className='night'
 app.innerHTML='<small>Bölüm '+(a.n+1)+' tamamlandı</small><h1>Pırıl pırıl!</h1><div class="stars">'+'★'.repeat(stars)+'☆'.repeat(3-stars)+'</div><div class="hero"></div>'+ '<small>Öncesini görmek için halıya basılı tut</small>'+row('Süre',clock(a.time)+' / '+clock(a.target))+row('Sabun kullanımı',a.used.toFixed(1)+' / 12')+row('Temizlik','%100')+'<div class="pill gold">'+coin+' +'+pay+' ₺</div>'+btn('Sonraki sipariş '+I('chevron-right'),'order(next())','primary')+'<div class="pair">'+btn('Ana menü','home()')+btn('Bölümler','mapView()')+'</div>'
 displayRug(a.d);compare(a);if(found)note(found+' sahibine teslim edildi. +75 ₺ bahşiş!')
}
home()
if(!window.Capacitor&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('./sw.js').catch(()=>{})
