const $=s=>document.querySelector(s),app=$('#app'),sheet=$('#sheet'),I=k=>icons[k]
const A=k=>'<img class="art" src="'+art[k]+'" alt="" draggable="false">',coin='<img class="art coin3d" src="'+art.coin+'" alt="₺" draggable="false">'
const toolArt=['foam','brush','water','dry']
const day=()=>new Date().toDateString(), today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000)
const s=Object.assign({cash:250,levels:[0,0,0,0],stars:[],water:100,soap:50,energy:100,health:100,last:Date.now(),jobs:0,xp:0,sound:true,truck:0,decor:0,streak:0},JSON.parse(localStorage.kopuk||'{}'))
const save=()=>localStorage.kopuk=JSON.stringify(s)
const total=()=>s.stars.reduce((a,b)=>a+(b||0),0),tier=()=>[0,4,9,14,24,39].filter(x=>s.jobs>=x).length-1
const places=['Evin bahçesi','Küçük dükkân','Atölye','Profesyonel tesis','Fabrika','Şirket merkezi']
const tools=['spray-can','brush-cleaning','droplets','wind'],names=['Köpük','Fırça','Su','Kurut']
const gear=[['Sabun','Sprey','Köpük tabancası','Köpük makinesi','Otomatik dozaj'],['El fırçası','Saplı fırça','Döner fırça','Elektrikli makine','Robot fırça'],['Kova','Hortum','Basınçlı su','Pompa','Su jeti'],['Güneş','Vantilatör','Hava üfleyici','Sıkma makinesi','Kurutma tüneli']]
const types=['Uşak halısı','Turkuaz kilim','Modern halı','Lale desenli halı','Hereke halısı','Ege kilimi','Mozaik halı','Madalyonlu halı','Bergama halısı','Yörük kilimi','Geometrik halı','Yıldızlı kilim']
const stains=['Çamur','Kahve','Boya','Çimen','Salça','Kakao'],clients=['Ayşe Hanım','Mehmet Bey','Zeynep Hanım','Ali Bey','Ece Hanım','Hasan Bey']
const btn=(label,action,cls='')=>'<button class="'+cls+'" onclick="'+action+'">'+label+'</button>'
const row=(a,b,c='')=>'<div class="row"><div>'+a+'<small>'+c+'</small></div>'+b+'</div>'
const balance=()=>'<span class="pill">'+coin+s.cash.toLocaleString('tr-TR')+'</span>'
const card=(icon,title,sub,right='',extra='')=>'<div class="card">'+(icon?'<span class="ico">'+icon+'</span>':'')+'<div class="txt"><b>'+title+'</b>'+(sub?'<small>'+sub+'</small>':'')+extra+'</div>'+right+'</div>'
const price=(cost,action,label='')=>btn(label+cost.toLocaleString('tr-TR')+' ₺',action,'buy'+(s.cash<cost?' poor':''))
const meter=(v,low=false)=>'<i class="meter'+(low?' low':'')+'"><b style="width:'+Math.max(0,Math.min(100,v))+'%"></b></i>'
const dots=(n,max=5)=>'<span class="dots">'+Array.from({length:max},(_,i)=>'<i class="'+(i<n?'on':'')+'"></i>').join('')+'</span>'
const toggle=(on,action)=>'<button class="switch'+(on?' on':'')+'" aria-pressed="'+!!on+'" onclick="'+action+'"><i></i></button>'
const done=()=>'<span class="badge ok">'+I('check')+'Alındı</span>'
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
 '<div class="pair">'+btn(A('map')+' Bölümler','mapView()')+btn(A('store')+' Mağaza','shop()')+'</div>'+
 btn(A('worker')+'<div>İşletme<small>'+places[tier()]+'</small></div>'+(s.due?'<b>+'+s.due+' ₺</b>':''),'business()','reward biz')+
 btn(A('gift')+'<div>'+'Günlük çark<small>'+(s.spin===day()?'Yarın yeni hak':'Ücretsiz ödül hazır')+'</small></div><b>'+(s.spin===day()?'Gör':'Çevir')+'</b>','wheel()','teal reward')
 displayRug(s.jobs%12,true)
 for(let [x,y,d] of [[3,63,24],[88,17,14],[93,24,32],[10,12,30],[7,71,10],[90,78,18]])$('.hero').insertAdjacentHTML('beforeend','<i class="bubble" style="left:'+x+'%;top:'+y+'%;--s:'+d+'px"></i>')
}
const goals=time=>'<div class="goals">'+[['Bitir','Teslim et'],['Süre','≤ '+time],['Sabun','≤ 12']].map(([a,b])=>'<span>'+A('star')+'<small>'+a+'</small><b>'+b+'</b></span>').join('')+'</div>'
const facts=list=>'<div class="facts">'+list.map(([label,value])=>'<div><small>'+label+'</small><b>'+value+'</b></div>').join('')+'</div>'
function settings(){modal('Ayarlar',card(A(s.sound?'sound':'mute'),'Ses',s.sound?'Açık':'Kapalı',toggle(s.sound,'s.sound=!s.sound;save();settings()'))+
 '<h3>Nasıl oynanır?</h3><div class="steps">'+tools.map((t,i)=>'<div><span class="ico">'+A(toolArt[i])+'</span><b>'+names[i]+'</b><i>'+(i+1)+'</i></div>').join('')+'</div>'+
 '')}
const prizes=['100 ₺','250 ₺','Sabun','Su','Enerji','2× gelir','1.000 ₺','Altın fırça']
const prizeIcons=['coin','coin','soap','water','energy','double','moneybag','gold']
const odds=[25,20,15,15,10,8,5,2],sliceColors=['#f8d9b8','#a6ead6','#f8d9b8','#a6ead6','#f8d9b8','#a6ead6','#ffd268','#ffe08a']
function wheel(){
 const spun=s.spin===day(),st=s.streak%7||(s.streak?7:0),k=prizes.indexOf(s.prize)
 modal('Günlük çark','<div class="wheelbox"><i class="pointer"></i><div id="wheel" style="background:conic-gradient(from -22.5deg,'+sliceColors.map((c,i)=>c+' '+45*i+'deg '+45*(i+1)+'deg').join(',')+')">'+prizes.map((p,i)=>'<span style="transform:rotate('+45*i+'deg)">'+A(prizeIcons[i])+p+'</span>').join('')+'</div><i class="hub">'+A('gift')+'</i></div>'+
 '<div class="streak">'+Array.from({length:7},(_,i)=>'<i class="'+(i<st?'on':'')+'">'+(i===6?'+500 ₺':i+1)+'</i>').join('')+'</div>'+
 (spun?card(A(prizeIcons[k]||'gift'),s.prize,'Bugünkü ödülün · yarın yeni hak'):btn('Ücretsiz çevir','spin()','primary'))+
 '<details><summary>Ödül olasılıkları</summary><div class="odds">'+prizes.map((p,i)=>'<span>'+A(prizeIcons[i])+p+'<b>%'+odds[i]+'</b></span>').join('')+'</div></details>')}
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
 setTimeout(()=>{locked=false;home();cue('prize');modal('Tebrikler!','<div class="prize">'+A(prizeIcons[i])+'<h2>'+s.prize+'</h2><small>'+['Kasana eklendi','Kasana eklendi','+30 sabun','Depo doldu','Enerji doldu','15 dk boyunca 2× kazanç','Kasana eklendi','Altın renkli fırça'][i]+'</small></div>'+(s.streak%7?'':card(A('trophy'),'+500 ₺ seri bonusu','7 gün üst üste!'))+btn('Harika','closeSheet()','primary'))},3100)
}
const zones=['Ev','Otel','Saray'],limits=[0,18,30]
function openLevel(n){return n<36&&total()>=limits[Math.floor(n/12)]&&(!n||s.stars[n-1])}
function next(){for(let i=0;i<36;i++)if(openLevel(i)&&!s.stars[i])return i;return (s.jobs+1)%Math.min(36,s.stars.length)}
function mapView(z=Math.floor(next()/12)){
 closeSheet();game=null;zone=z;app.className=''
 const pts=Array.from({length:12},(_,i)=>[15+(Math.floor(i/3)%2?2-i%3:i%3)*35+(i===11?16:0),91-i*7.15])
 app.innerHTML='<div class="bar">'+btn(I('chevron-left'),'home()')+'<h2>'+zones[z]+' Haritası</h2><span class="pill">'+A('star')+total()+'</span></div><div class="path"><svg viewBox="0 0 100 100" preserveAspectRatio="none">'+['white','#a493e6'].map((c,i)=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+(i?1:4)+'" stroke-linejoin="round" stroke-dasharray="'+(i?'2 1':'none')+'"/>').join('')+'</svg>'+
 ['Yatak odası','Mutfak','Salon'].map((t,i)=>'<label style="top:'+(1+i*33)+'%">'+t+'</label>').join('')+
 pts.map(([x,y],i)=>{let n=z*12+i;return '<button style="left:'+x+'%;top:'+y+'%" '+(openLevel(n)?'onclick="order('+n+')"':'disabled')+' class="'+(n===next()?'active':'')+'">'+(openLevel(n)?n+1:I('lock'))+'<small>'+'★'.repeat(s.stars[n]||0)+'</small></button>'}).join('')+'</div><div class="pair">'+zones.map((t,i)=>btn('<div>'+t+'<small>'+(total()<limits[i]?limits[i]+' yıldız':i&&!s.stars[i*12-1]?'Kilitli':s.stars.slice(i*12,i*12+12).filter(Boolean).length+' / 12')+'</small></div>','mapView('+i+')',z===i?'dark':'')).join('')+'</div>'
}
function spend(cost){if(s.cash<cost){$('#funds').textContent='Bunun için '+(cost-s.cash)+' ₺ daha kazan.';return false}s.cash-=cost;return true}
const costs=[150,450,950,1800],supplies=[['soap','Sabun','soap',40,'+30 · '],['water','Su','water',20,'Doldur · '],['energy','Enerji','energy',25,'Yemek · '],['health','Bakım','repair',60,'Onar · ']]
function shop(tab=0){
 refresh()
 const tabs='<div class="tabs">'+['Aletler','Malzemeler'].map((t,i)=>btn(A(i?'package':'tools')+t,'shop('+i+')',i===tab?'on':'')).join('')+'</div>'
 const list=tab?'<div class="grid">'+supplies.map(([k,n,ic,c,act],i)=>{const v=Math.ceil(s[k]),full=i&&v>=100
  return '<div class="tile"><span class="ico">'+A(ic)+'</span><b>'+n+'<em>'+(k==='water'?v+' L':k==='health'?'%'+v:v)+'</em></b>'+meter(v,v<20)+(full?'<button disabled>'+I('check')+'Dolu</button>':price(c,'buy('+i+')',act))+'</div>'}).join('')+'</div>'
  :gear.map((g,i)=>{const l=s.levels[i]
  return card(A(toolArt[i]),g[l],'',l===4?'<span class="badge">Maks.</span>':price(costs[l],'upgrade('+i+')'),'<span class="lvl">'+dots(l+1)+(l+1)+'/5</span><small>'+(l<4?'→ '+g[l+1]:'Otomatik temizler')+'</small>')}).join('')
 modal('Mağaza','<div class="bar">'+balance()+'<small id="funds" class="hint"></small></div>'+tabs+list)
}
function upgrade(i){let l=s.levels[i];if(l<4&&spend(costs[l])){s.levels[i]++;home();shop(0)}}
function buy(i){let key=['soap','water','energy','health'][i];if(i&&s[key]>=100){$('#funds').textContent='Zaten dolu.';return}if(spend([40,20,25,60][i])){s[key]=i?100:s[key]+30;home();shop(1)}}
const tiers=[0,4,9,14,24,39]
function business(){
 refresh();const t=tier(),r=rank(),cnt=Math.min(3,s.workday===day()?s.count:0)
 const growth=t<5?meter((s.jobs-tiers[t])/(tiers[t+1]-tiers[t])*100)+'<small>'+s.jobs+' / '+tiers[t+1]+' teslimat → '+places[t+1]+'</small>':'<small>En büyük seviye</small>'
 const ahmet=s.worker?card(A('worker'),'Ahmet · '+['Çırak','Kalfa','Usta'][r],(10+5*r)+' ₺ / 10 dk',btn('Al '+(s.due||0)+' ₺','collect()','buy'+(s.due?'':' poor')),r<2?meter(s.xp%5*20)+'<small>Terfiye '+(5-s.xp%5)+' iş</small>':'<small>En üst rütbe</small>')+
  card(A('brush'),'Fırçalamaya yardım','−20 ₺ / iş',toggle(s.help,'s.help=!s.help;save();business()'))
  :card(A('worker'),'Ahmet · Çırak','Fırçalar, sen yokken kazanır',price(500,'invest(0)'))
 modal('İşletme','<div class="bar">'+balance()+'<small id="funds" class="hint"></small></div>'+
 card(A('house'),places[t],'','',growth)+
 '<h3>Çalışan</h3>'+ahmet+
 '<h3>Yatırımlar</h3>'+card(A('truck'),'Servis aracı','+50 ₺ / sipariş',s.truck?done():price(800,'invest(1)'))+card(A('wood'),'Ceviz zemin','Yeni yıkama zemini',s.decor?done():price(350,'invest(2)'))+
 card(A('task'),'Günlük görev','',s.claim===day()?done():btn('Al','claim()','buy'+(cnt<3?' poor':'')),meter(cnt/3*100)+'<small>'+cnt+' / 3 sipariş · +150 ₺</small>'))
}
function invest(i){if(spend([500,800,350][i])){if(!i){s.worker=Date.now();s.help=true}else s[i===1?'truck':'decor']=1;home();business()}}
function collect(){s.cash+=s.due||0;s.due=0;home();business()}
function claim(){if(s.workday!==day()||s.count<3){$('#funds').textContent='Önce bugünkü 3 siparişi tamamla.';return}if(s.claim!==day()){s.claim=day();s.cash+=150;home();business()}}
function order(n){
 refresh()
 const motif=(n+s.jobs*4)%12,design=motif===s.previous?(motif+1)%12:motif
 const rain=today()%3===0,stain=(n+s.jobs*4)%6,fee=180+10*n+s.truck*50+(rain?30:0)
 const target=65-Math.min(n,30)
 const res=[['soap','Sabun',Math.ceil(s.soap),s.soap<5],['water','Su',Math.ceil(s.water)+' L',s.water<20],['energy','Enerji',s.energy,s.energy<12]]
 const extra=[s.worker&&s.help?'Ahmet −20 ₺':'',s.double>Date.now()?'2× kazanç':''].filter(Boolean)
 modal('Yeni sipariş',card(A('phone'),clients[(n+s.jobs*4)%6],types[design],'<span class="pill gold">'+coin+fee+' ₺</span>')+
 '<div class="hero" style="height:22vh"></div>'+
 facts([['Bölüm',n+1],['Leke',stains[stain]],['Hava',A(rain?'rain':'sun')+(rain?'Yağmur':'Güneş')]])+
 goals(target+' sn')+'<div class="res">'+res.map(([ic,n,v,low])=>'<div class="'+(low?'low':'')+'"><span>'+A(ic)+n+'</span><b>'+v+'</b></div>').join('')+'</div>'+
 (extra.length?'<small>'+extra.join(' · ')+'</small>':'')+
 btn('Kabul et','start('+[n,design,stain,fee,target].join(',')+')','primary')+btn('Diğer bölümler','mapView()'))
 const preview=rug(design);sheet.querySelector('.hero').append(preview)
}
const hints=['Halıya köpük sık','Köpüğü fırçala','Köpüğü durula','Halıyı kurut']
const clock=t=>[Math.floor(t/60),Math.floor(t%60)].map(x=>String(x).padStart(2,'0')).join(':')
const cols=58,rows=64,size=cols*rows
function start(n,d,stain,fee,target){
 closeSheet();app.className=''
 app.innerHTML='<div class="bar">'+btn(I('pause'),'pause()')+'<div style="flex:1"><small>'+stains[stain]+' lekesi · '+clients[(n+s.jobs*4)%6]+'</small><h2>Bölüm '+(n+1)+'</h2></div><span class="pill dark">'+A('timer')+'<span id="time">00:00</span></span></div><div class="bar"><div class="track"><div id="progress"></div></div><b id="percent"></b></div><div class="floor" '+(s.decor?'style="background-color:#92563f;background-blend-mode:multiply"':'')+'></div><div id="hint" class="pill"></div><div class="tools">'+tools.map((t,i)=>btn(A(toolArt[i])+names[i]+'<b id="r'+i+'"></b>','selectTool('+i+')')).join('')+'</div>'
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
 document.querySelectorAll('.tools button').forEach((b,k)=>{b.className=(k===i?'active':'')+(k===1&&s.gold?' goldtool':'')})
 $('#hint').textContent=i===a.stage?hints[i]:'Sıra '+names[a.stage]+' aracında'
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
 modal('Su bitti',balance()+'<p>Süre durdu.</p>'+
 (s.cash>=20?btn('100 L doldur · 20 ₺','refillWater()','primary'):'<small>Doldurmak için 20 ₺ gerekli</small>')+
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
 ;[Math.ceil(s.soap),s.energy,Math.ceil(s.water)+'L',''].forEach((v,i)=>$('#r'+i).textContent=v)
 if(!s.soap&&!a.stage)$('#hint').textContent='Sabun bitti · alan küçüldü'
 a.changed=false
}
function tick(a){
 if(game!==a)return
 const now=performance.now(),dt=Math.min(.2,(now-a.last)/1000);a.last=now
 if(a.waiting){
  const left=Math.ceil((s.last+60000-Date.now())/1000)
  if(left<=0){refresh();if(s.water>0)resumeRinse(a)}
  else $('#waterWait').textContent='Ücretsiz su: '+left+' sn'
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
function pause(){stopToolSound();game.pointer=null;game.point=null;modal('Mola',row('Aşama',names[game.stage],hints[game.stage])+btn('Devam et','closeSheet()','primary')+btn('Siparişi bırak','save();home()'))}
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
 const fast=a.time<=a.target,thrifty=a.used<=12,stars=1+fast+thrifty,dbl=s.double>Date.now()?2:1,helped=s.worker&&s.help
 const pay=(a.fee+30*(stars-1))*dbl-(helped?20:0)+(found?75:0)
 const parts=['Ücret '+a.fee,stars>1?'yıldız +'+30*(stars-1):'',dbl>1?'2× bonus':'',helped?'Ahmet −20':'',found?'bahşiş +75':''].filter(Boolean).join(' · ')
 const goal=(ok,t,v)=>'<div class="goal'+(ok?' ok':'')+'">'+I(ok?'check':'x')+'<span>'+t+'</span><b>'+v+'</b></div>'
 s.stars[a.n]=Math.max(stars,s.stars[a.n]||0);s.jobs++;s.previous=a.d;s.cash+=pay
 s.energy=Math.max(0,s.energy-12+s.levels[1]*2)
 if(s.levels.some(l=>l>=2))s.health=Math.max(0,s.health-5)
 if(s.worker&&s.help)s.xp++
 s.count=s.workday===day()?s.count+1:1;s.workday=day();save()
 app.className='night'
 app.innerHTML='<small>Bölüm '+(a.n+1)+' tamamlandı</small><h1>Pırıl pırıl!</h1><div class="stars">'+[0,1,2].map(i=>'<span style="animation-delay:'+(.15+i*.2)+'s">'+(i<stars?'★':'☆')+'</span>').join('')+'</div><div class="hero"></div>'+'<small>Öncesi için basılı tut</small>'+
 '<div class="goals night-goals">'+goal(true,'Teslim','%100')+goal(fast,'Süre',clock(a.time)+' / '+clock(a.target))+goal(thrifty,'Sabun',a.used.toFixed(1)+' / 12')+'</div>'+
 '<div class="payout"><div class="pill gold">'+coin+' +'+pay+' ₺</div><small>'+parts+'</small></div>'+btn('Sonraki sipariş '+I('chevron-right'),'order(next())','primary')+'<div class="pair">'+btn('Ana menü','home()')+btn('Bölümler','mapView()')+'</div>'
 displayRug(a.d);compare(a);if(found)note(found+' sahibine teslim edildi. +75 ₺ bahşiş!')
}
home()
if(!window.Capacitor&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('./sw.js').catch(()=>{})
