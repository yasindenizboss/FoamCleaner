const $=s=>document.querySelector(s),app=$('#app'),sheet=$('#sheet'),I=k=>icons[k]
const A=k=>'<img class="art" src="'+art[k]+'" alt="" draggable="false">',coin='<img class="art coin3d" src="'+art.coin+'" alt="₺" draggable="false">'
// Su aracı: püskürtme tabancası (petrol gövde, metal uç, terakota tetik), ucu sol alta, halıya bakar
art.nozzle='data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><defs><linearGradient id='b' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#3f9a92'/><stop offset='1' stop-color='#1a4f4d'/></linearGradient><linearGradient id='m' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#f1f4f6'/><stop offset='1' stop-color='#8e9ba3'/></linearGradient></defs><g transform='rotate(-30 32 32)'><path d='M38 30h9l4 21q.6 5-4.2 5h-4.6q-4.2 0-4.2-4.2z' fill='url(#b)'/><rect x='40' y='55' width='9' height='6' rx='1.5' fill='url(#m)'/><path d='M30 31q-2.6 9 4 13.5l2.3-2.2q-3.6-4.2-1.6-11.3z' fill='#c4532f'/><rect x='14' y='19' width='35' height='13' rx='5.5' fill='url(#b)'/><rect x='17' y='21' width='27' height='3' rx='1.5' fill='#ffffff5c'/><rect x='6' y='20.5' width='10' height='10' rx='2' fill='url(#m)'/><rect x='3' y='21.5' width='4.5' height='8' rx='1.2' fill='#6f7c84'/></g></svg>")
// Kurutma aracı: çekpas (terakota sap, metal tutucu, kauçuk bıçak); bıçak altta, parmağın üstüne oturur
art.squeegee='data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><defs><linearGradient id='h' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#d2633d'/><stop offset='1' stop-color='#a5421f'/></linearGradient><linearGradient id='m' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#f1f4f6'/><stop offset='1' stop-color='#8e9ba3'/></linearGradient></defs><rect x='29' y='3' width='6' height='38' rx='3' fill='url(#h)'/><rect x='27' y='2' width='10' height='9' rx='3' fill='#2b2420'/><rect x='26' y='35' width='12' height='7' rx='2' fill='url(#m)'/><rect x='8' y='40' width='48' height='9' rx='3' fill='url(#m)'/><rect x='10' y='42' width='44' height='2' rx='1' fill='#ffffff90'/><rect x='6' y='48' width='52' height='7' rx='2.5' fill='#2b2420'/></svg>")
// Fırça: halı fırçası (terakota kulp, ceviz gövde, sık krem kıllar); kıllar altta, halıya değer
art.rugbrush='data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><defs><linearGradient id='w' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#c98a4b'/><stop offset='1' stop-color='#7d4f26'/></linearGradient><linearGradient id='k' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#d2633d'/><stop offset='1' stop-color='#a5421f'/></linearGradient></defs><path d='M17 30Q17 9 32 9Q47 9 47 30h-7Q40 16 32 16Q24 16 24 30z' fill='url(#k)'/>"+Array.from({length:16},(_,i)=>"<rect x='"+(9+i*3)+"' y='40' width='2.2' height='"+(14+(i%3))+"' rx='1' fill='"+(i%2?'#e9d6ae':'#f7ead0')+"'/>").join('')+"<rect x='7' y='27' width='50' height='15' rx='5' fill='url(#w)'/><rect x='10' y='29' width='44' height='3' rx='1.5' fill='#ffffff4d'/></svg>")
// Kurut: halı kurutma makinesi (salyangoz gövdeli hava üfleyici); ağız altta, halıya bakar
art.dryer='data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><defs><linearGradient id='p' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#3f9a92'/><stop offset='1' stop-color='#1a4f4d'/></linearGradient><linearGradient id='m' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#f1f4f6'/><stop offset='1' stop-color='#8e9ba3'/></linearGradient><radialGradient id='g' cx='.5' cy='.5' r='.5'><stop offset='0' stop-color='#3a3330'/><stop offset='1' stop-color='#1d1815'/></radialGradient></defs><path d='M20 8h22v6H20z' fill='#2b2420'/><rect x='18' y='5' width='26' height='5' rx='2.5' fill='#c4532f'/><path d='M32 12a21 21 0 1 1-21 21V58h14V46a13 13 0 0 0 7 1z' fill='url(#p)'/><circle cx='34' cy='33' r='13.5' fill='url(#g)'/><circle cx='34' cy='33' r='13.5' fill='none' stroke='url(#m)' stroke-width='2.5'/><path d='M24 33h20M34 23v20M27 26l14 14M41 26 27 40' stroke='#8e9ba3' stroke-width='1.3'/><circle cx='34' cy='33' r='3.2' fill='url(#m)'/><rect x='9' y='54' width='18' height='5' rx='1.5' fill='url(#m)'/><path d='M14 18a21 21 0 0 1 10-6' stroke='#ffffff70' stroke-width='2.5' fill='none' stroke-linecap='round'/><rect x='38' y='56' width='16' height='4' rx='2' fill='#2b2420'/><circle cx='51' cy='13' r='2.2' fill='#f2cd78'/></svg>")
const toolArt=['foam','rugbrush','nozzle','squeegee','dryer']
// Çekpas ve Kurut aynı kurutma ekipmanı seviyesini kullanır; çekpas sürtünme, kurut üfleyici sesi çalar
const gearLv=st=>s.levels[Math.min(st,3)],soundOf=st=>[0,1,2,1,3][st]
const day=()=>new Date().toDateString(), today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000)
const s=Object.assign({cash:250,levels:[0,0,0,0],stars:[],water:100,soap:50,energy:100,health:100,last:Date.now(),jobs:0,xp:0,sound:true,truck:0,decor:0,streak:0},JSON.parse(localStorage.kopuk||'{}'))
const save=()=>localStorage.kopuk=JSON.stringify(s)
const total=()=>s.stars.reduce((a,b)=>a+(b||0),0),tier=()=>[0,4,9,14,24,39].filter(x=>s.jobs>=x).length-1
const places=['Evin bahçesi','Küçük dükkân','Atölye','Profesyonel tesis','Fabrika','Şirket merkezi']
const tools=['spray-can','brush-cleaning','droplets','wiper','wind'],names=['Köpük','Fırça','Su','Çekpas','Kurut']
const gear=[['Sabun','Sprey','Köpük tabancası','Köpük makinesi','Otomatik dozaj'],['El fırçası','Saplı fırça','Döner fırça','Elektrikli makine','Robot fırça'],['Kova','Hortum','Basınçlı su','Pompa','Su jeti'],['Güneş','Vantilatör','Hava üfleyici','Sıkma makinesi','Kurutma tüneli']]
const types=['Uşak halısı','Turkuaz kilim','Modern halı','Lale desenli halı','Hereke halısı','Ege kilimi','Mozaik halı','Madalyonlu halı','Bergama halısı','Yörük kilimi','Geometrik halı','Yıldızlı kilim']
const stains=['Çamur','Kahve','Boya','Çimen','Salça','Kakao'],clients=['Ayşe Hanım','Mehmet Bey','Zeynep Hanım','Ali Bey','Ece Hanım','Hasan Bey']
const lira='<img class="art coin3d in" src="'+art.coin+'" alt="" aria-hidden="true" draggable="false">',ml=x=>String(x).replace(/₺/g,lira)
const btn=(label,action,cls='')=>'<button class="'+cls+'" onclick="'+action+'">'+label+'</button>'
const row=(a,b,c='')=>'<div class="row"><div>'+a+'<small>'+c+'</small></div>'+b+'</div>'
const balance=()=>'<span class="pill">'+coin+s.cash.toLocaleString('tr-TR')+'</span>'
const card=(icon,title,sub,right='',extra='')=>'<div class="card">'+(icon?'<span class="ico">'+icon+'</span>':'')+'<div class="txt"><b>'+title+'</b>'+(sub?'<small>'+sub+'</small>':'')+extra+'</div>'+right+'</div>'
const price=(cost,action,label='')=>btn(label+cost.toLocaleString('tr-TR')+lira,action,'buy'+(s.cash<cost?' poor':''))
const meter=(v,low=false)=>'<i class="meter'+(low?' low':'')+'"><b style="width:'+Math.max(0,Math.min(100,v))+'%"></b></i>'
const dots=(n,max=5)=>'<span class="dots">'+Array.from({length:max},(_,i)=>'<i class="'+(i<n?'on':'')+'"></i>').join('')+'</span>'
const toggle=(on,action,label='')=>'<button class="switch'+(on?' on':'')+'" role="switch" aria-checked="'+!!on+'"'+(label?' aria-label="'+label+'"':'')+' onclick="'+action+'"><i></i></button>'
const done=()=>'<span class="badge ok">'+I('check')+'Alındı</span>'
let ctx,game=null,zone=0,timeout,locked=false,sheetLock=false
document.addEventListener('click',e=>{
 if(e.target.closest('button')&&!locked)cue('click')
})
function closeSheet(){if(locked||sheetLock||game?.waiting)return;sheet.close();if(game)game.last=performance.now()}
sheet.oncancel=e=>{e.preventDefault();closeSheet()}
function modal(title,body,cls='',closable=true){
 sheet.className=cls
 sheet.innerHTML='<div class="bar"><h2>'+title+'</h2>'+(closable?'<button class="close" aria-label="Kapat" onclick="closeSheet()">'+I('x')+'</button>':'')+'</div>'+body
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0
 // showModal ilk düğmeye (Kapat) odaklanır; dokunmatikte de görünen odak halkası ekranlar arasında tutarsızlık yaratıyordu
 if(sheet.contains(document.activeElement))document.activeElement.blur()
}
function note(t){$('#toast').innerHTML=t;clearTimeout(timeout);timeout=setTimeout(()=>$('#toast').textContent='',2700)}
function refresh(){
 let now=Date.now(),minutes=Math.floor((now-s.last)/60000)
 if(minutes>0){s.water=Math.min(100,s.water+minutes*2);s.energy=Math.min(100,s.energy+minutes*3);s.last+=minutes*60000}
 if(s.worker){let count=Math.min(24,Math.floor((now-s.worker)/600000));if(count>0){s.due=(s.due||0)+count*(10+rank()*5);s.worker=now;s.due=Math.min(s.due,600)}}
 save()
}
const rank=()=>Math.min(2,Math.floor(s.xp/5))
function home(keepSheet=false){
 game=null;if(keepSheet!==true)closeSheet();refresh();app.className=''
 app.innerHTML='<div class="bar">'+balance()+'<span class="icons">'+btn(I('circle-help')+'Nasıl oynanır','howTo()','helpbtn')+btn(I('settings'),'settings()')+'</span></div><div class="center brand"><h1>Köpük Ustası</h1><p>Halıları köpükle, pırıl pırıl yap!</p></div><div class="hero"></div>'+
 btn(I('play')+' OYNA','order(next())','primary')+
 '<div class="pair trio">'+btn(A('map')+'Bölümler','mapView()')+btn(A('store')+'Mağaza','shop()')+btn(A('puzzle')+'Motifler'+(motifs.some((_,m)=>motifDone(m)&&!(s.cards||[]).includes(m))?'<b class="due">Yeni</b>':''),'collection()')+btn(A('worker')+'İşletme'+(s.due?'<b class="due">+'+s.due+lira+'</b>':''),'business()')+'</div>'
 beforeAfter(s.jobs%12)
 $('.hero').insertAdjacentHTML('beforeend','<button class="wheelbtn'+(s.spin===day()?' spent':' ready')+'" onclick="wheel()" aria-label="Günlük çark"><i class="miniwheel" style="background:conic-gradient('+['#c4532f','#f2cd78','#2a706d','#fffcf8','#c4532f','#f2cd78','#2a706d','#fffcf8'].map((c,i)=>c+' '+45*i+'deg '+45*(i+1)+'deg').join(',')+')"></i></button>')
 for(let [x,y,d] of [[3,63,24],[88,17,14],[93,24,32],[10,12,30],[7,71,10],[90,78,18]])$('.hero').insertAdjacentHTML('beforeend','<i class="bubble" style="left:'+x+'%;top:'+y+'%;--s:'+d+'px"></i>')
}
function settings(){modal('Ayarlar','<div class="list">'+card(A(s.sound?'sound':'mute'),'Ses',s.sound?'Açık':'Kapalı',toggle(s.sound,'s.sound=!s.sound;save();settings()','Ses'))+'</div>','sheet-ui sheet-settings')}
function howTo(){modal('Nasıl oynanır?','<div class="flow">'+tools.map((t,i)=>'<span><i class="ico">'+A(toolArt[i])+'</i>'+names[i]+'</span>').join('<b>›</b>')+'</div>'+
 '<p class="center lead">Parmağını halıda gezdir.</p>'+
 btn('Anladım','closeSheet()','primary'))}
const prizes=['100 ₺','250 ₺','Sabun','Su','Enerji','2× gelir','1.000 ₺','Altın fırça']
const prizeIcons=['coin','coin','soap','water','energy','double','moneybag','gold']
const odds=[25,20,15,15,10,8,5,2],sliceColors=['#c4532f','#fff4e4','#1f5c5a','#fff4e4','#c4532f','#fff4e4','#e9b44c','#fff4e4'],sliceInk=['#fff','#2b2420','#fff','#2b2420','#fff','#2b2420','#4a2f06','#2b2420']
// Ödüllü reklam: gerçek reklam ağı bağlanınca window.rewardedAd(odul) tanımlanır; o gelene dek deneme ekranı gösterilir
const AD_SPINS=3,adsLeft=()=>AD_SPINS-(s.adDay===day()?s.ads||0:0)
function showAd(reward){
 if(window.rewardedAd){window.rewardedAd(reward);return}
 modal('Deneme reklamı','<div class="adbox"><b id="adLeft">5</b><small>Gerçek reklam burada gösterilecek. Kapatırsan çevirme hakkı verilmez.</small></div>')
 const el=$('#adLeft');let left=5
 const timer=setInterval(()=>{
  if(!el.isConnected||!sheet.open){clearInterval(timer);return}
  if(document.hidden)return
  if(--left)el.textContent=left
  else{clearInterval(timer);reward()}
 },1000)
}
function adSpin(){
 if(locked||adsLeft()<1)return
 showAd(()=>{s.ads=AD_SPINS-adsLeft()+1;s.adDay=day();save();wheel(true);spin(true)})
}
function wheel(bonus=false){
 const spun=!bonus&&s.spin===day(),st=s.streak%7||(s.streak?7:0),k=prizes.indexOf(s.prize)
 modal('Günlük çark','<div class="stage'+(spun?' spent':'')+'"><div class="wheelbox"><div class="bulbs">'+Array.from({length:16},(_,i)=>'<i style="transform:rotate('+22.5*i+'deg)"></i>').join('')+'</div><i class="pointer"></i>'+
 '<div id="wheel" style="background:conic-gradient(from -22.5deg,'+sliceColors.map((c,i)=>c+' '+45*i+'deg '+45*(i+1)+'deg').join(',')+')">'+prizes.map((p,i)=>'<span style="transform:rotate('+45*i+'deg);color:'+sliceInk[i]+'">'+A(prizeIcons[i])+'<i class="pl">'+ml(p.replace(/ (?!₺)/,'<br>'))+'</i>'+'</span>').join('')+'</div><i class="hub">'+A('gift')+'</i></div>'+
 '<div class="streak">'+Array.from({length:7},(_,i)=>'<i class="'+(i<st?'on':'')+'">'+(i===6?A('trophy'):i+1)+'</i>').join('')+'</div><small class="streaknote">'+(st?st+'. gün':'Seriye başla')+' · 7. gün +500'+lira+'</small></div>'+
 (spun?card(A(prizeIcons[k]||'gift'),ml(s.prize),'Son ödülün')+(adsLeft()>0?btn(I('play')+' Reklam izle, çevir','adSpin()','primary')+'<small class="center">Bugün '+adsLeft()+' hak kaldı</small>':'<button class="primary" disabled>Bugünlük bu kadar</button>'):bonus?'':btn('Ücretsiz çevir','spin()','primary')))}
function spin(bonus=false){
 if(locked||!bonus&&s.spin===day())return
 cue("wheel");locked=true;sheet.querySelectorAll('button').forEach(b=>b.disabled=true)
 let v=Math.random()*100,i=[25,45,60,75,85,93,98,100].findIndex(x=>v<x)
 $('#wheel').style.transform='rotate('+(1800-i*45)+'deg)';$('.wheelbox').classList.add('spinning')
 setTimeout(()=>{const w=$('.wheelbox');if(w){w.classList.remove('spinning');w.classList.add('landed');$('#wheel').children[i].classList.add('win')}},3000)
 // Günlük seri yalnız ücretsiz çevirmede ilerler; reklamlı çevirme seri bonusunu yinelemez
 if(!bonus){s.spin=day();s.streak=s.prev===today()-1?s.streak+1:1;s.prev=today()}
 const streakWin=!bonus&&s.streak%7===0
 s.prize=prizes[i]
 if(i===2)s.soap+=30
 if(i===3)s.water=100
 if(i===4)s.energy=100
 if(i===5)s.double=Date.now()+900000
 if(i===7){if(s.gold)s.cash+=250;s.gold=true}
 s.cash+=[100,250,0,0,0,0,1000,0][i]+(streakWin?500:0);save()
 setTimeout(()=>{locked=false;home();cue('prize');modal('Tebrikler!','<div class="prize">'+A(prizeIcons[i])+'<h2>'+ml(s.prize)+'</h2><small>'+['Kasana eklendi','Kasana eklendi','+30 sabun','Depo doldu','Enerji doldu','15 dk boyunca 2× kazanç','Kasana eklendi','Altın renkli fırça'][i]+'</small></div>'+(!streakWin?'':card(A('trophy'),'+500'+lira+' seri bonusu','7 gün üst üste!'))+btn('Harika','closeSheet()','primary'))},3900)
}
const zones=['Ev','Otel','Saray'],limits=[0,18,30]
function openLevel(n){return n<36&&total()>=limits[Math.floor(n/12)]&&(!n||s.stars[n-1])}
function next(){for(let i=0;i<36;i++)if(openLevel(i)&&!s.stars[i])return i;return (s.jobs+1)%Math.min(36,s.stars.length)}
function mapView(z=Math.floor(next()/12)){
 closeSheet();game=null;zone=z;app.className=''
 const pts=Array.from({length:12},(_,i)=>[15+(Math.floor(i/3)%2?2-i%3:i%3)*35+(i===11?16:0),91-i*7.15])
 app.innerHTML='<div class="bar">'+btn(I('chevron-left'),'home()')+'<h2>'+zones[z]+' Haritası</h2><span class="pill">'+A('star')+total()+'</span></div><div class="path"><svg viewBox="0 0 100 100" preserveAspectRatio="none">'+['#fffcf8','#c8962e'].map((c,i)=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+(i?1:4)+'" stroke-linejoin="round" stroke-dasharray="'+(i?'2 1':'none')+'"/>').join('')+'</svg>'+
 ['Yatak odası','Mutfak','Salon'].map((t,i)=>'<label style="top:'+(1+i*33)+'%">'+t+'</label>').join('')+
 pts.map(([x,y],i)=>{let n=z*12+i;return '<button style="left:'+x+'%;top:'+y+'%" '+(openLevel(n)?'onclick="order('+n+')"':'disabled')+' class="'+(n===next()?'active':'')+'">'+(openLevel(n)?n+1:I('lock'))+'<small>'+'★'.repeat(s.stars[n]||0)+'</small></button>'}).join('')+'</div><div class="pair">'+zones.map((t,i)=>btn('<div>'+t+'<small>'+(total()<limits[i]?limits[i]+' yıldız':i&&!s.stars[i*12-1]?'Kilitli':s.stars.slice(i*12,i*12+12).filter(Boolean).length+' / 12')+'</small></div>','mapView('+i+')',z===i?'dark':'')).join('')+'</div>'
}
function spend(cost){if(s.cash<cost){$('#funds').innerHTML='Bunun için '+(cost-s.cash)+lira+' daha kazan.';return false}s.cash-=cost;return true}
const costs=[150,450,950,1800],supplies=[['soap','Sabun','soap',40,'+30 · '],['water','Su','water',20,'Doldur · '],['energy','Enerji','energy',25,'Yemek · '],['health','Bakım','repair',60,'Onar · ']]
function shop(tab=0){
 refresh()
 const y=sheet.open?sheet.scrollTop:0
 const tabNames=['Aletler','Malzemeler']
 const tabs='<div class="tabs" role="tablist">'+tabNames.map((t,i)=>'<button role="tab" aria-selected="'+(i===tab)+'" class="'+(i===tab?'on':'')+'" onclick="shop('+i+')">'+A(i?'package':'tools')+t+'</button>').join('')+'</div>'
 // İki sekme aynı hücrede üst üste durur: pencere yüksekliği sekmeler arasında zıplamaz
 const toolList=gear.map((g,i)=>{const l=s.levels[i]
  return card(A(toolArt[i]),g[l],'',l===4?'<span class="badge">Maks.</span>':price(costs[l],'upgrade('+i+')'),'<span class="lvl">'+dots(l+1)+'<em>'+(l+1)+'/5</em></span><small>'+(l<4?'→ '+g[l+1]:'Otomatik temizler')+'</small>')}).join('')
 const supplyList='<div class="grid">'+supplies.map(([k,n,ic,c,act],i)=>{const v=Math.ceil(s[k]),full=i&&v>=100
  return '<div class="tile"><div class="th"><span class="ico">'+A(ic)+'</span><div><b>'+n+'</b><em>%'+v+'</em></div></div>'+meter(v,v<20)+(full?'<button class="done" disabled>'+I('check')+'Dolu</button>':price(c,'buy('+i+')',act))+'</div>'}).join('')+'</div>'
 const panel=(i,body)=>'<div class="panel'+(i===tab?' on':'')+'" role="tabpanel"'+(i===tab?'':' inert aria-hidden="true"')+'>'+body+'</div>'
 modal('Mağaza','<div class="bar fund">'+balance()+'<small id="funds" class="hint" role="status" aria-live="polite"></small></div>'+tabs+'<div class="panels">'+panel(0,toolList)+panel(1,supplyList)+'</div>','sheet-ui sheet-shop')
 sheet.scrollTop=y
}
function upgrade(i){let l=s.levels[i];if(l<4&&spend(costs[l])){s.levels[i]++;home(true);shop(0)}}
function buy(i){let key=['soap','water','energy','health'][i];if(i&&s[key]>=100){$('#funds').textContent='Zaten dolu.';return}if(spend([40,20,25,60][i])){s[key]=i?100:s[key]+30;home(true);shop(1)}}
const tiers=[0,4,9,14,24,39]
function business(){
 refresh();const t=tier(),r=rank(),cnt=Math.min(3,s.workday===day()?s.count:0)
 const growth=t<5?meter((s.jobs-tiers[t])/(tiers[t+1]-tiers[t])*100)+'<small>'+s.jobs+' / '+tiers[t+1]+' teslimat → '+places[t+1]+'</small>':'<small>En büyük seviye</small>'
 const ahmet=s.worker?card(A('worker'),'Ahmet · '+['Çırak','Kalfa','Usta'][r],(10+5*r)+lira+' / 10 dk',btn('Al '+(s.due||0)+lira,'collect()','buy'+(s.due?'':' poor')),r<2?meter(s.xp%5*20)+'<small>Terfiye '+(5-s.xp%5)+' iş</small>':'<small>En üst rütbe</small>')+
  card(A('brush'),'Fırçalamaya yardım','−20'+lira+' / iş',toggle(s.help,'s.help=!s.help;save();business()'))
  :card(A('worker'),'Ahmet · Çırak','Fırçalar, sen yokken kazanır',price(500,'invest(0)'))
 modal('İşletme','<div class="bar">'+balance()+'<small id="funds" class="hint"></small></div>'+
 card(A('house'),places[t],'','',growth)+
 '<h3>Çalışan</h3>'+ahmet+
 '<h3>Yatırımlar</h3>'+card(A('truck'),'Servis aracı','+50'+lira+' / sipariş',s.truck?done():price(800,'invest(1)'))+card(A('wood'),'Ceviz zemin','Yeni yıkama zemini',s.decor?done():price(350,'invest(2)'))+
 card(A('task'),'Günlük görev','',s.claim===day()?done():btn('Al','claim()','buy'+(cnt<3?' poor':'')),meter(cnt/3*100)+'<small>'+cnt+' / 3 sipariş · +150'+lira+'</small>'))
}
function invest(i){if(spend([500,800,350][i])){if(!i){s.worker=Date.now();s.help=true}else s[i===1?'truck':'decor']=1;home();business()}}
function collect(){s.cash+=s.due||0;s.due=0;home();business()}
function claim(){if(s.workday!==day()||s.count<3){$('#funds').textContent='Önce bugünkü 3 siparişi tamamla.';return}if(s.claim!==day()){s.claim=day();s.cash+=150;home();business()}}
function order(n){
 refresh()
 const motif=(n+s.jobs*4)%12,design=motif===s.previous?(motif+1)%12:motif
 const rain=today()%3===0,stain=(n+s.jobs*4)%6,fee=180+10*n+s.truck*50+(rain?30:0)
 const target=95-Math.min(n,30)+(rugShapes[design]?0:20)
 const level=n<8?0:n<20?1:2
 const low=[s.soap<5?'sabunun':'',s.water<20?'suyun':'',s.energy<12?'enerjin':''].filter(Boolean)
 modal('Bölüm '+(n+1),
 '<div class="ask">'+A('phone')+'<div><b>'+clients[(n+s.jobs*4)%6]+'</b><p>“'+pleas[stain]+' Yardım eder misin?”</p></div></div>'+
 '<div class="hero" style="height:30vh"></div><small class="center caption">'+types[design]+'</small>'+
 '<div class="deal"><span>'+coin+'<b>'+fee+'</b></span><span class="lv lv'+level+'">'+dots(level+1,3)+['Kolay','Orta','Zor'][level]+'</span></div>'+
 '<div class="startimes" aria-label="Yıldız süreleri">'+starTimes(target)+'</div>'+
 (low.length?'<p class="warn">'+low.join(', ').replace(/^./,c=>c.toUpperCase())+' azaldı. Mağazadan tamamlayabilirsin.</p>':'')+
 btn('Başla','start('+[n,design,stain,fee,target].join(',')+')','primary')+btn('Başka bölüm seç','mapView()','link'))
 const preview=rug(design);sheet.querySelector('.hero').append(preview)
}
const pleas=['Bahçeden gelen çamur halıya bulaştı.','Sabah kahvem halıya döküldü.','Çocuklar boyayla oynarken halı lekelendi.','Piknikten sonra çimen izi kaldı.','Sofradan halıya salça damladı.','Kakaolu kek düştü, iz bıraktı.']
const hints=['Halıya köpük sık','Köpüğü fırçala','Köpüğü durula','Suyu çekpasla çek','Halıyı kurut']
const clock=t=>[Math.floor(t/60),Math.floor(t%60)].map(x=>String(x).padStart(2,'0')).join(':')
const cols=58,rows=64,size=cols*rows
function start(n,d,stain,fee,target){
 closeSheet();app.className='wash'+(s.decor?' walnut':'')
 app.innerHTML='<div class="bar">'+btn(I('pause'),'pause()')+'<div style="flex:1"><small>'+stains[stain]+' lekesi · '+clients[(n+s.jobs*4)%6]+'</small><h2>Bölüm '+(n+1)+'</h2></div><span class="pill dark" id="timer">'+A('timer')+'<span id="time">'+clock(target)+'</span></span></div><div class="bar"><div class="track"><div id="progress"></div></div><b id="percent"></b></div><div class="floor"><i id="puddle"></i><div id="cursor"><i></i><b class="spray"></b><img alt=""></div><div id="hint"></div></div><div class="tools">'+tools.map((t,i)=>btn(A(toolArt[i])+names[i]+(i<3?'<b id="r'+i+'" class="tank t'+i+'" aria-label="'+['Sabun','Enerji','Su'][i]+' deposu"><i></i></b>':''),'selectTool('+i+')')).join('')+'</div>'
 let c=canvas(),base=rug(d),dirty=dirtyRug(base,n+stain+8,stain,Math.min(1,n/35))
 positions.fill(0)
 game={n,d,stain,fee,target,c,base,dirty,grid:new Uint8Array(size),stage:0,tool:0,done:0,time:0,last:performance.now(),used:0,auto:0,helper:0,changed:true}
 const sh=rugShapes[d%12];game.shape=sh;game.inside=Uint8Array.from({length:size},(_,k)=>inShape(sh,15+k%cols*10,37+Math.floor(k/cols)*10)?1:0)
 game.total=game.inside.reduce((x,y)=>x+y,0);markOutside(game)
 game.need=stubbornMap(base,dirty,stain,n);game.work=new Float32Array(size);game.stubborn=0
 $('.floor').prepend(c)
 c.onpointerdown=e=>{if(!game)return;c.setPointerCapture(e.pointerId);game.pointer=e.pointerId;cursorAt(e,true);move(e)}
 c.onpointermove=e=>{cursorAt(e,game?.pointer===e.pointerId);if(game?.pointer===e.pointerId)move(e)}
 c.onpointerleave=e=>{if(game?.pointer!==e.pointerId)$('#cursor').classList.remove('on')}
 c.onlostpointercapture=e=>{stopToolSound();$('#cursor').classList.remove('rub');if(e.pointerType!=='mouse')$('#cursor').classList.remove('on');if(game){save();game.pointer=null;game.point=null;game.changed=true}}
 // iOS WKWebView: yerel dokunma jestleri (metin seçimi, büyüteç, uzun basma) parmağı ele geçirip pointermove akışını kesiyor; halı üzerinde bunları kapat
 const block=e=>e.preventDefault();c.addEventListener('touchstart',block,{passive:false});c.addEventListener('touchmove',block,{passive:false})
 selectTool(0);tick(game)
 if(!s.seen){s.seen=1;save();howTo()}
}
// Kirli halı (oyun ve ana menü ortak): koyu kir tabakası, yumuşak kenarlı leke bulutları ve aralarına serpilmiş benekler
// lv 0..1: bölüm ilerledikçe tabaka koyulaşır, bulut sayısı artar, başka leke türleri kendi köşesinde belirir
const stainInk=['#38200b','#56250e','#254797','#344a0b','#8b210e','#331708']
function dirtyRug(base,seed,stain,lv=.5){
 const c=canvas(),g=c.getContext('2d'),marks=canvas(),mg=marks.getContext('2d'),rnd=random(seed);c.marks=marks
 g.drawImage(base,0,0)
 for(const q of [g,mg]){q.save();q.beginPath();q.rect(10,32,580,636);q.clip()}
 g.globalAlpha=.3+lv*.2;g.fillStyle='#362419';g.fillRect(10,32,580,636);g.globalAlpha=1
 const cloud=(q,x,y,r,col,core,specks)=>{
  const f=q.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,col+core);f.addColorStop(1,col+'00');q.fillStyle=f;q.fillRect(x-r,y-r,r*2,r*2)
  q.fillStyle=col+'aa';for(let k=0;k<specks;k++){q.beginPath();q.arc(x+(rnd()-rnd())*r,y+(rnd()-rnd())*r,1+rnd()*4,0,7);q.fill()}
 }
 for(let k=0,n=30+Math.round(lv*30);k<n;k++)cloud(g,10+rnd()*580,32+rnd()*636,25+rnd()*94,stainInk[stain],'b8',60)
 // İnatçı lekeler: daha koyu ve sık benekli bulutlar; ayrı katmanda tutulur çünkü yalnız bunlar fazladan iş ister
 const spot=(x,y,r,col)=>{cloud(mg,x,y,r,col,'ff',70);cloud(mg,x,y,r*.7,col,'e0',30)}
 for(let k=0,n=3+Math.round(lv*5);k<n;k++)spot(50+rnd()*500,72+rnd()*556,34+rnd()*36,stainInk[stain])
 const kinds=[stain],zones=[[180,200],[420,230],[190,500],[410,520]].sort(()=>rnd()-.5),extra=lv<.12?0:lv<.4?1:lv<.7?2:3
 for(let k=0;kinds.length<1+extra&&k<30;k++){const v=Math.floor(rnd()*6);if(!kinds.includes(v))kinds.push(v)}
 kinds.slice(1).forEach((v,z)=>{const [zx,zy]=zones[z];for(let k=0;k<2;k++)spot(zx+(rnd()-.5)*150,zy+(rnd()-.5)*170,30+rnd()*34,stainInk[v])})
 mg.restore();g.drawImage(marks,0,0);g.restore()
 // Kir halının dışına taşmaz
 for(const q of [g,mg]){q.globalCompositeOperation='destination-in';q.drawImage(base,0,0);q.globalCompositeOperation='source-over'}
 return c
}
// Ana menü önce/sonra: doğal çamur kiri, köpük dalgasıyla yumuşak geçiş; kendiliğinden, uçlarda bekleyerek gidip gelir
function beforeAfter(n){
 const clean=rug(n),dirty=dirtyRug(clean,n*7+3,0,.45),out=canvas(),g=out.getContext('2d'),tmp=canvas(),t=tmp.getContext('2d')
 const r=random(11),suds=Array.from({length:12},(_,i)=>[(r()-.5)*40,50+i*52+r()*20,5+r()*7]),t0=performance.now(),soft=45
 const ease=v=>v*v*(3-2*v)
 function paint(p){
  const x=-60+720*p
  g.clearRect(0,0,W,H);g.drawImage(clean,0,0)
  t.globalCompositeOperation='copy';t.drawImage(dirty,0,0);t.globalCompositeOperation='destination-in'
  const m=t.createLinearGradient(x-soft,0,x+soft,0);m.addColorStop(0,'#000');m.addColorStop(1,'#0000');t.fillStyle=m;t.fillRect(0,0,W,H)
  t.globalCompositeOperation='source-over';g.drawImage(tmp,0,0)
  if(x>0&&x<W){g.save();shapePath(g,rugShapes[n%12]);g.clip();g.globalAlpha=.85;for(const [dx,y,sz] of suds)foam(g,x+dx,y,sz);g.restore()}
 }
 const loop=now=>{if(!out.isConnected)return;const u=((now-t0)%9000)/9000;paint(ease(ease(1-Math.abs(2*u-1))));requestAnimationFrame(loop)}
 paint(1);$('.hero').append(out);requestAnimationFrame(loop)
}
// Araç imleci: parmağın altında o anki araç (önce sabun), etrafında etki halkası; sabunla sürterken köpük kabarcıkları
const cursorArt=['soap','rugbrush','nozzle','squeegee','dryer']
const spawn=(cls,css,ms)=>{const p=document.createElement('i');p.className=cls;p.style.cssText=css;$('.floor').append(p);setTimeout(()=>p.remove(),ms)}
// Halı dışındaki hücreler (yolluk, oval, yuvarlak) hiçbir aşamaya sayılmaz
// İnatçı kir: leke halıyı ne kadar koyulaştırdıysa o kadar çok iş ister (1 = lekesiz yer, en fazla 2,4 katı)
// Boya en zor, çamur en kolay çıkar; bölüm ilerledikçe lekeler kökleşir
function stubbornMap(base,dirty,stain,n){
 // Yalnız gerçek leke izleri inatçı (halının deseni ya da genel solukluk değil): leke katmanının hücredeki yoğunluğu
 const m=dirty.marks.getContext('2d').getImageData(0,0,W,H).data,need=new Float32Array(size)
 const grip=[.8,1,1.35,.95,1.15,1][stain]*(1+Math.min(n,40)*.012)
 for(let k=0;k<size;k++){
  const cx=10+k%cols*10,cy=32+Math.floor(k/cols)*10;let al=0
  for(let y=cy+1;y<cy+10;y+=3)for(let x=cx+1;x<cx+10;x+=3)al+=m[(y*W+x)*4+3]
  const v=al/9/255*grip
  need[k]=v<.3?1:Math.min(2.4,1.2+(v-.3)*2.2)
 }
 return need
}
function markOutside(a){for(let k=0;k<size;k++)if(!a.inside[k])a.grid[k]=255}
// Halının alt kenarı (ekran koordinatı) ve genişliği: birikinti ve püskül damlaları için
function rugBottom(a){
 const f=$('.floor').getBoundingClientRect(),b=a.c.getBoundingClientRect(),k=b.height/H
 return {cx:b.left-f.left+b.width/2,y:b.top-f.top+[700,700,668,648,628,632][a.shape]*k,w:b.width*[.9,.5,.55,.4,.75,.3][a.shape]}
}
// Kirli su birikintisi: durulama ilerledikçe büyür; çekpasla çekilen su da eklenir ve renk berraklaşır
function puddle(a){
 const el=$('#puddle');if(!el)return
 const lv=a.stage<2?0:a.stage===2?a.done/a.total:a.stage===3?1+.25*a.done/a.total:1.25*(1-.85*a.done/a.total),clear=a.stage===3?a.done/a.total:a.stage>3?1:0,r=rugBottom(a)
 const w=r.w*(.45+.6*Math.min(1.25,lv)),h=18+26*Math.min(1.25,lv)
 el.style.cssText='left:'+(r.cx-w/2)+'px;top:'+(r.y-h*.45)+'px;width:'+w+'px;height:'+h+'px;opacity:'+Math.min(1,lv*2.5)+';--c:'+[96+30*clear,76+50*clear,52+70*clear].map(Math.round).join(',')
}
function fringeDrip(a){
 const r=rugBottom(a),x=r.cx+(Math.random()-.5)*r.w*.8
 spawn('fdrip'+(a.stage===3?' clean':''),'left:'+x+'px;top:'+(r.y-6)+'px',700)
}
function cursorAt(e,rub){
 const a=game,el=$('#cursor');if(!a||!el)return
 const f=$('.floor').getBoundingClientRect(),b=a.c.getBoundingClientRect(),x=e.clientX-f.left,y=e.clientY-f.top
 const mx=x-(el._x??x),my=y-(el._y??y),md=Math.hypot(mx,my);el._x=x;el._y=y
 if(md>2){const t=Math.atan2(my,mx)*180/Math.PI-90;let d=((t-(el._a||0))%360+540)%360-180;el._a=(el._a||0)+d*.35;el.style.setProperty('--ang',el._a+'deg')}
 el.style.transform='translate('+x+'px,'+y+'px)';el.style.setProperty('--r',2*radius(a)*b.width/W+'px')
 el.classList.add('on');el.classList.toggle('rub',!!rub);el.classList.toggle('off',a.tool!==a.stage)
 for(let k=0;k<5;k++)el.classList.toggle('t'+k,a.tool===k)
 if(rub&&a.stage===2&&a.tool===2&&!dry(a)&&Math.random()<.22)spawn('runoff','left:'+(x+(Math.random()-.5)*30)+'px;top:'+(y+8)+'px;--dy:'+(45+Math.random()*50)+'px',900)
 if(rub&&a.stage===3&&a.tool===3&&md>2)for(let k=0;k<2;k++){const nx=mx/md,ny=my/md,o=(Math.random()-.5)*36
  spawn('wipe','left:'+(x+nx*22-ny*o)+'px;top:'+(y+ny*22+nx*o)+'px;--dx:'+nx*42+'px;--dy:'+ny*42+'px',600)}
 if(rub&&a.stage===0&&a.tool===0&&!dry(a)&&Math.random()<.4){
  const p=document.createElement('i');p.className='puff'
  p.style.cssText='left:'+(x+(Math.random()-.5)*30)+'px;top:'+(y+(Math.random()-.5)*30)+'px;--s:'+(8+Math.random()*14)+'px;--dx:'+((Math.random()-.5)*50)+'px'
  $('.floor').append(p);setTimeout(()=>p.remove(),900)
 }
 el.classList.toggle('flip',x>f.width-90)
 el.classList.toggle('spraying',!!rub&&a.stage===2&&a.tool===2&&!dry(a))
 // Su: tabancadan halıya yelpaze su perdesi (CSS); değdiği yerde yayılan sıçrama halkası ve ince sis
 if(rub&&a.stage===2&&a.tool===2&&!dry(a)){
  const now=performance.now();if(now-(el._sp||0)>110){el._sp=now;spawn('splash','left:'+x+'px;top:'+y+'px;--w:'+(.55*2*radius(a)*b.width/W)+'px',650)}
  for(let k=0;k<2;k++){const an=Math.random()*6.283,d=8+Math.random()*16;spawn('mist','left:'+(x+Math.cos(an)*d)+'px;top:'+(y+Math.sin(an)*d*.6)+'px;--dx:'+Math.cos(an)*34+'px;--dy:'+(Math.sin(an)*20-14)+'px',700)}
 }
}
function selectTool(i){
 stopToolSound()
 let a=game;a.tool=i;a.point=null
 const cur=$('#cursor img');if(cur)cur.src=art[cursorArt[i]]
 document.querySelectorAll('.tools button').forEach((b,k)=>{b.className=(k===i?'active':'')+(k===1&&s.gold?' goldtool':'')})
 $('#hint').textContent=i===a.stage?hints[i]:'Sıra '+names[a.stage]+' aracında'
}
function radius(a){
 let i=a.stage,lv=gearLv(i)
 return (70+lv*17)*(1-a.n*.006)*(a.stage===1&&a.stain===2?.83:1)*(s.energy?1:.82)*(lv>=2&&s.health<15?.78:1)*(i>=3&&today()%3!==0?1.15:1)
}
function move(e){
 const a=game;if(!a||a.tool!==a.stage||sheet.open)return
 let b=a.c.getBoundingClientRect(),x=(e.clientX-b.left)*W/b.width,y=(e.clientY-b.top)*H/b.height
 let [u,v]=a.point||[x,y],dist=Math.hypot(x-u,y-v),steps=Math.ceil(dist/18)||1
 // Aletin bir hızı var: parmak bundan hızlı giderse yalnız aletin yetişebildiği kadar iş yapılır
 const now=performance.now(),lv=gearLv(a.stage),r=radius(a),reach=(1100+lv*250)*Math.min(.1,(now-(a.moved||now))/1000);a.moved=now
 const work=a.point?(.62+lv*.14)*Math.min(dist,reach)/(1.5*r)/steps:.08
 for(let j=1;j<=steps&&!dry(a);j++)paint(a,u+(x-u)*j/steps,v+(y-v)*j/steps,r,dist/steps,work)
 if(dry(a)){stopToolSound();return}
 a.point=[x,y];a.changed=true
 if(x>=0&&x<=W&&y>=0&&y<=H)textureSound(soundOf(a.stage))
 else stopToolSound()
}
// Sabun ya da su bittiyse iş ve süre durur
function dry(a){return a.stage===0&&s.soap<=0||a.stage===2&&s.water<=0}
function refillSupply(){
 const a=game,soap=a?.stage===0,cost=soap?40:20
 if(!a?.waiting||s.cash<cost||!dry(a))return
 s.cash-=cost;if(soap)s.soap+=30;else s.water=100
 resumeWash(a)
}
function resumeWash(a){
 a.waiting=false;save();closeSheet();a.changed=true
}
function supplyBreak(a){
 const soap=a.stage===0,cost=soap?40:20
 stopToolSound();a.pointer=null;a.point=null;a.waiting=true;a.freeSoap=Date.now()+60000;$('#cursor').classList.remove('rub','spraying')
 draw(a);save()
 modal(soap?'Sabun bitti':'Su bitti',balance()+'<p>Süre durdu.</p>'+
 (s.cash>=cost?btn((soap?'30 sabun al · ':'100 L doldur · ')+cost+lira,'refillSupply()','primary'):'<small>'+(soap?'Sabun almak':'Doldurmak')+' için '+cost+lira+' gerekli</small>')+
 '<p id="supplyWait"></p>'+btn('Siparişi bırak','home()'))
 sheet.querySelector('button').hidden=true
 sheet.querySelector('button').style.display='none'
}
// Her hücre kademeli dolar: aletin ortası tam, kenarı yumuşayarak azalan iş yapar. work: ortadaki iş miktarı
function paint(a,x,y,r,dist,work=1){
 if(dry(a))return
 const efficiency=1+gearLv(a.stage)*.22
 const cellCost=18/(size*efficiency)
 const available=s.water-dist*.00062/efficiency
 const limit=a.stage===2?Math.max(0,Math.floor(available/cellCost)):Infinity
 let count=0
 for(let j=Math.max(0,Math.floor((y-r-32)/10));j<Math.min(rows,(y+r-32)/10);j++)
 for(let i=Math.max(0,Math.floor((x-r-10)/10));i<Math.min(cols,(x+r-10)/10);i++){
 let k=j*cols+i
 const q=Math.hypot(15+10*i-x,37+10*j-y)/r
 if(count<limit&&a.grid[k]===a.stage&&q<1){
  const e=q<.5?0:2*q-1,need=a.stage<2?a.need[k]:1
  a.work[k]+=work*(1-e*e*(3-2*e))
  if(a.work[k]<need){if(need>1.3&&a.work[k]>.9)a.stubborn=performance.now();continue}
  a.work[k]=0;a.grid[k]++;count++}
 }
 a.done+=count
 const cost=(count/size*9+dist*.00031)/(1+gearLv(a.stage)*.22)
 if(a.stage===0){a.used+=cost;s.soap=Math.max(0,s.soap-cost)}
 if(a.stage===2)s.water=available-count*cellCost<cellCost?0:available-count*cellCost
 a.changed=true
}
// Halının bir aşamadaki tam görünümü: 0 kirli, 1 köpüklü, 2 fırçalanmış, 3 durulanmış, 4 çekilmiş, 5 kuru
function layer(a,v){
 const c=canvas(),g=c.getContext('2d'),rnd=random(321)
 g.drawImage(v<2?a.dirty:a.base,0,0);if(v>4)return c
 g.save();shapePath(g,a.shape);g.clip()
 if(v>1){g.globalCompositeOperation='source-atop';g.fillStyle=['#f1ebe08c','#1d18144d','#2a1e121c'][v-2];g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
 if(v===1||v===2)for(let k=0;k<size;k++){
  const p=rnd(),x=10+k%cols*10+10*rnd(),y=32+Math.floor(k/cols)*10+10*rnd()
  if(!a.inside[k])continue
  if(v===1&&p>.32)foam(g,x,y,6+12*p)
  if(v===2&&p>.955)foam(g,x,y,5+p*6)
 }
 g.restore();return c
}
// Halı dışındaki hücreler en yakın halı hücresinin değerini alır; böylece iz halının kenarında solmaz
function nearest(inside){
 return Int32Array.from({length:size},(_,k)=>{
  if(inside[k])return k
  const x=k%cols,y=Math.floor(k/cols);let best=k,bd=20
  for(let j=Math.max(0,y-3);j<Math.min(rows,y+4);j++)for(let i=Math.max(0,x-3);i<Math.min(cols,x+4);i++){const d=(i-x)**2+(j-y)**2;if(inside[j*cols+i]&&d<bd){bd=d;best=j*cols+i}}
  return best
 })
}
// Aletin izi: hücrelerin doluluğu (0-255) küçük bir maskeye yazılır, yumuşatılıp büyütülür ve verilen görünümü o biçimde keser
// n: geçiş numarası. Her geçişin kendi maske/iz kanvası var: iOS WebKit kanvastan kanvasa drawImage'ı gecikmeli
// işlediği için aynı ara kanvas bir karede yeniden yazılırsa önceki çizim de son içeriği alıyordu (köpük hiç görünmüyordu)
function stencil(a,image,level,n=0){
 if(!a.masks[n]){const m=document.createElement('canvas');m.width=cols;m.height=rows;a.masks[n]=m;a.traces[n]=canvas()}
 const mask=a.masks[n],trace=a.traces[n],mg=mask.getContext('2d'),img=mg.createImageData(cols,rows),f=new Float32Array(size)
 for(let k=0;k<size;k++)if(a.grid[a.near[k]]!==255)f[k]=level(a.near[k])
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const l=i?i-1:0,q=i<cols-1?i+1:i,u=(j?j-1:0)*cols,o=j*cols,d=(j<rows-1?j+1:j)*cols
  img.data[(o+i)*4+3]=(4*f[o+i]+2*(f[o+l]+f[o+q]+f[u+i]+f[d+i])+f[u+l]+f[u+q]+f[d+l]+f[d+q])/16
 }
 mg.putImageData(img,0,0)
 const t=trace.getContext('2d');t.globalCompositeOperation='copy';t.imageSmoothingEnabled=true;t.imageSmoothingQuality='high'
 t.drawImage(mask,10,32,cols*10,rows*10);t.globalCompositeOperation='source-in';t.drawImage(image,0,0)
 return trace
}
function draw(a){
 if(a.layered!==a.stage){a.layered=a.stage;a.now=layer(a,a.stage);a.then=layer(a,a.stage+1)}
 if(!a.near){a.masks=[];a.traces=[];a.near=nearest(a.inside)}
 const g=a.c.getContext('2d');g.clearRect(0,0,W,H);g.drawImage(a.now,0,0)
 // Bitmemiş yer en çok %80 açılır ki kalan iş gözle seçilsin
 g.drawImage(stencil(a,a.then,k=>a.grid[k]>a.stage?255:204*Math.min(1,a.work[k]/(a.stage<2?a.need[k]:1))**1.7,0),0,0)
 // Çıkmamış inatçı lekeler köpüğün üstünden koyu görünür; işledikçe solar, yeterince işlenince kaybolur
 if(a.stage<2){
  if(!a.ghost){a.ghost=canvas();const d=a.ghost.getContext('2d');d.drawImage(a.dirty.marks,0,0);d.drawImage(a.dirty.marks,0,0);d.globalCompositeOperation='source-atop';d.fillStyle='#24120880';d.fillRect(0,0,W,H);d.globalCompositeOperation='destination-in';shapePath(d,a.shape);d.fill()}
  g.drawImage(stencil(a,a.ghost,k=>a.grid[k]===a.stage&&a.need[k]>1.15?235*(a.stage?1:Math.min(1,a.work[k]*3))*(1-.6*a.work[k]/a.need[k]):0,1),0,0)
 }
 const percent=Math.floor((a.stage+a.done/a.total)*20)
 puddle(a)
 $('#progress').style.width=percent+'%';$('#percent').textContent='%'+percent
 ;[s.soap,s.energy,s.water].forEach((v,i)=>{const t=$('#r'+i);t.style.setProperty('--v',Math.max(0,Math.min(100,v))+'%');t.classList.toggle('low',v<15)})
 a.changed=false
}
function tick(a){
 if(game!==a)return
 const now=performance.now(),dt=Math.min(.2,(now-a.last)/1000);a.last=now
 if(a.waiting){
  // Su kendiliğinden yenilenir; sabun için bekleyene bir bölümlük ücretsiz sabun verilir
  const soap=a.stage===0,left=Math.ceil(((soap?a.freeSoap:s.last+60000)-Date.now())/1000)
  if(left<=0){if(soap)s.soap+=15;else refresh();if(!dry(a))resumeWash(a)}
  else $('#supplyWait').textContent='Ücretsiz '+(soap?'sabun':'su')+': '+left+' sn'
 }
 if(!sheet.open&&!document.hidden){
 a.time+=dt
 const left=a.target-a.time;$('#time').textContent=clock(Math.max(0,Math.ceil(left)))
 $('#timer').classList.toggle('hurry',left<=10&&left>0);$('#timer').classList.toggle('over',left<=0)
 if(left<=0){fail(a);return}
 if((a.stage===2||a.stage===3)&&a.done>0&&Math.random()<dt*(a.stage===2?7:4))fringeDrip(a)
 const helper=a.stage===1&&s.worker&&s.help
 if(!dry(a)&&(helper||gearLv(a.stage)===4)){
 a.auto+=dt
 if(a.auto>.25){a.auto=0;let k=a.grid.indexOf(a.stage);if(k>=0){textureSound(soundOf(a.stage),480);paint(a,15+k%cols*10,37+Math.floor(k/cols)*10,helper?45+rank()*14:85,0,1.6)}}
 }
 if(a.done>=a.total*.97){
 stopToolSound();a.stage++;a.grid.fill(a.stage);markOutside(a);a.work.fill(0);a.done=0;a.point=null;a.pointer=null;save();cue(a.stage===5?'finish':'stage')
 if(a.stage===5){finish(a);return}
 selectTool(a.stage);a.changed=true
 }
 const hard=a.tool===a.stage&&a.stage<2&&now-a.stubborn<700,h=$('#hint')
 if(hard!==a.hardShown){a.hardShown=hard;h.classList.toggle('stubborn',hard);h.textContent=hard?(a.stage?'İnatçı leke · biraz daha fırçala':'Bu leke daha çok sabun istiyor'):hints[a.stage]}
 if(dry(a))supplyBreak(a)
 else if(a.changed)draw(a)
 }
 requestAnimationFrame(()=>tick(a))
}
function pause(){stopToolSound();game.pointer=null;game.point=null;modal('Mola',row('Aşama',names[game.stage],hints[game.stage])+btn('Devam et','closeSheet()','primary')+'<div class="pair">'+btn(I('circle-help')+' Nasıl oynanır?','howTo()')+btn('Siparişi bırak','save();home()')+'</div>')}
// Süre dolunca bölüm başarısız olur: pencere kapatılamaz, oyuncu tekrar dener ya da ana menüye döner
function fail(a){
 stopToolSound();a.pointer=null;a.point=null;game=null;save()
 $('#cursor')?.classList.remove('rub','spraying')
 sheetLock=true
 modal('Süre doldu','<div class="failed">'+A('timer')+'<b>Bölümü geçemedin</b><p>Bölüm '+(a.n+1)+' için verilen '+clock(a.target)+' süre içinde halıyı temizleyemedin.</p></div>'+
  btn(I('rotate-ccw')+' Tekrar oyna','retry('+[a.n,a.d,a.stain,a.fee,a.target].join(',')+')','primary')+btn(I('house')+' Ana menüye dön','leaveFail()','wide'),'sheet-ui sheet-fail',false)
}
function retry(n,d,stain,fee,target){sheetLock=false;start(n,d,stain,fee,target)}
function leaveFail(){sheetLock=false;home()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&game&&!game.waiting){save();pause()}})
function compare(a){
 const c=$('.hero canvas'),g=c.getContext('2d')
 function before(){g.save();g.beginPath();g.rect(10,32,580,636);g.clip();g.drawImage(a.dirty,0,0);g.restore()}
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);before()}
 c.onlostpointercapture=()=>g.drawImage(a.base,0,0)
}
// Yıldız: bitiş süresi bölüm süresinin %60'ı içindeyse 3, %80'i içindeyse 2, süre içindeyse 1; sabun hedefi tutmazsa 1 yıldız düşer (en az 1)
// Coin: sipariş ücreti + yıldız bonusu; bonus mağazadaki ilk alet yükseltmesine (150) orantılı: 2 yıldız yarısı, 3 yıldız tamamı
const starLimits=[1,.8,.6],starBonus=[0,75,150]
const timeStars=(time,target)=>starLimits.filter(x=>time<=target*x).length||1
const starTimes=target=>starLimits.map((x,i)=>'<span>'+'★'.repeat(i+1)+' '+clock(Math.floor(target*x))+'</span>').reverse().join('')
function finish(a){
 game=null
 const found=s.jobs%4===2?['Yüzük','Bileklik','Anahtar'][Math.floor(s.jobs/4)%3]:null
 const tStars=timeStars(a.time,a.target),thrifty=a.used<=16,stars=Math.max(1,tStars-(thrifty?0:1)),dbl=s.double>Date.now()?2:1,helped=s.worker&&s.help
 const pay=(a.fee+starBonus[stars-1])*dbl-(helped?20:0)+(found?75:0)
 const parts=['Ücret '+a.fee,starBonus[stars-1]?'yıldız +'+starBonus[stars-1]:'',dbl>1?'2× bonus':'',helped?'Ahmet −20':'',found?'bahşiş +75':''].filter(Boolean).join(' · ')
 const goal=(ok,t,v)=>'<div class="goal'+(ok?' ok':'')+'">'+I(ok?'check':'x')+'<span>'+t+'</span><b>'+v+'</b></div>'
 const piece=!s.stars[a.n]
 s.stars[a.n]=Math.max(stars,s.stars[a.n]||0);s.jobs++;s.previous=a.d;s.cash+=pay
 s.energy=Math.max(0,s.energy-12+s.levels[1]*2)
 if(s.levels.some(l=>l>=2))s.health=Math.max(0,s.health-5)
 if(s.worker&&s.help)s.xp++
 s.count=s.workday===day()?s.count+1:1;s.workday=day();save()
 app.className='night'
 app.innerHTML='<small>Bölüm '+(a.n+1)+' tamamlandı</small><h1>Pırıl pırıl!</h1><div class="stars">'+[0,1,2].map(i=>'<span style="animation-delay:'+(.15+i*.2)+'s">'+(i<stars?'★':'☆')+'</span>').join('')+'</div><div class="hero"></div>'+'<small>Öncesi için basılı tut</small>'+
 '<div class="goals night-goals">'+goal(true,'Teslim','%100')+goal(tStars===3,'Süre',clock(a.time)+' / '+clock(Math.floor(a.target*starLimits[2])))+goal(thrifty,'Sabun',a.used.toFixed(1)+' / 16')+'</div>'+
 '<div class="payout"><div class="pill gold">'+coin+' +'+pay+'</div><small>'+parts+'</small></div>'+(piece?pieceFound(a.n):'')+btn('Sonraki sipariş '+I('chevron-right'),'order(next())','primary')+'<div class="pair">'+btn('Ana menü','home()')+btn('Bölümler','mapView()')+'</div>'
 displayRug(a.d);compare(a);if(piece)revealMotif(a.n);if(found)note(found+' sahibine teslim edildi. +75'+lira+' bahşiş!')
}
home()
if(!window.Capacitor&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
 const had=!!navigator.serviceWorker.controller
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!game)location.reload()})
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{})
}
