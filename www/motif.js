// Motif kartları: her 4 bölüm bir puzzle (36 bölüm = 9 motif). Parça sahipliği ayrı kaydedilmez,
// s.stars'tan okunur; böylece önceden bitirilmiş bölümlerin parçaları da kendiliğinden gelir.
// Anlamlar yöreye ve dokuyucuya göre değişir; metinlerde kesin hüküm yerine yaygın yorum yazılıdır.
const motifs=[
 {name:'Elibelinde',place:'Anadolu',mean:'Analık, doğurganlık ve bereket',text:'Ellerini beline koymuş bir kadını anlatır. Dokuyan kadının anneliği, bereketi ve kısmeti bu duruşla ilmeğe döktüğü söylenir.'},
 {name:'Koçboynuzu',place:'Anadolu',mean:'Güç, yiğitlik ve bereket',text:'Kıvrılan iki boynuzdan doğar. Elibelinde kadını, koçboynuzu erkeği simgeler; ikisi bir araya gelince bereket motifi oluşur.'},
 {name:'Göz',place:'Anadolu',mean:'Nazardan korunma',text:'İç içe baklavalar bir gözü andırır. Kem bakışı yine bir gözün çevireceği inancıyla dokunur.'},
 {name:'Sekiz köşeli yıldız',place:'Sındırgı, Balıkesir',mean:'Mutluluk ve uğur',text:'Yağcıbedir halılarının tanınan motiflerindendir. Anadolu dokumalarında yıldız, mutluluk ve uğur dileği olarak yorumlanır.'},
 {name:'Çengel',place:'Bergama, İzmir',mean:'Kötülükten korunma',text:'Eski Bergama halılarında geometrik şekillerin çevresi çengellerle örülür. Çengelin kem gözü kırdığına inanılır.'},
 {name:'Hayat ağacı',place:'Milas, Muğla',mean:'Sonsuz yaşam dileği',text:'Kökü toprakta, dalları gökte bir ağaçtır. Milas seccadelerinde mihrapla birlikte anılır ve ölümsüzlük özlemini anlatır.'},
 {name:'Lale',place:'Lâdik, Konya',mean:'Allah’ın birliği',text:'Lâdik halılarında en çok dokunan motiftir. Yörede anlatıldığına göre tek sap üstünde açan lale, birliği simgeler.'},
 {name:'Madalyon',place:'Uşak',mean:'Sonsuzluk',text:'Ortada büyük bir göbek, köşelerde çeyrek madalyonlar bulunur. Desenin kenarlardan taşıp sürüyor gibi durması sonsuzluk diye yorumlanır.'},
 {name:'Saray çiçekleri',place:'Hereke, Kocaeli',mean:'Osmanlı saray bahçesi',text:'Lale, karanfil ve sümbül, kıvrık hançer yapraklarla buluşur. Bu motif bir dilekten çok, saray halılarının zarif üslubunu anlatır.'}
]
art.puzzle='data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><defs><linearGradient id='a' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#e07a52'/><stop offset='1' stop-color='#b5431f'/></linearGradient></defs><path d='M10 20h13a7.5 7.5 0 1 1 14 0h13v13a7.5 7.5 0 1 1 0 14v11H37a7.5 7.5 0 1 0-14 0H10z' fill='url(#a)'/><path d='M30 30l9 9-9 9-9-9z' fill='#f2cd78'/><path d='M30 34.500l4.500 4.500-4.500 4.500-4.500-4.500z' fill='#1f5c5a'/></svg>")
const pieceCount=m=>[0,1,2,3].filter(k=>s.stars[m*4+k]).length,motifDone=m=>pieceCount(m)===4
const motifTotal=()=>motifs.filter((_,m)=>motifDone(m)).length

// Dokuma çizimi: 72×72 ilmeklik ızgara, merkez (0,0). Her ilmek ayrı tonlanır.
const KN=72,motifCache=[]
function weave(m){
 if(motifCache[m])return motifCache[m]
 const red='#a5301f',navy='#1b2b45',gold='#dda044',cream='#f5dfb5',teal='#2a706d',rust='#c4602f',rose='#d98a72'
 const grid=Array(KN*KN).fill([red,navy,teal,navy,red,teal,navy,red,cream][m])
 const put=(test,col,mir)=>{for(let j=0;j<KN;j++)for(let i=0;i<KN;i++){let x=i+.5-KN/2,y=j+.5-KN/2;if(mir.includes('x'))x=Math.abs(x);if(mir.includes('y'))y=-Math.abs(y);if(test(x,y))grid[j*KN+i]=col}}
 const poly=(col,pts,mir='x')=>put((x,y)=>{let hit=false;for(let a=0,b=pts.length-1;a<pts.length;b=a++){const [x1,y1]=pts[a],[x2,y2]=pts[b];if((y1>y)!==(y2>y)&&x<(x2-x1)*(y-y1)/(y2-y1)+x1)hit=!hit}return hit},col,mir)
 const line=(col,w,pts,mir='x')=>put((x,y)=>pts.some(([x2,y2],i)=>{if(!i)return false;const [x1,y1]=pts[i-1],dx=x2-x1,dy=y2-y1,t=Math.max(0,Math.min(1,((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy)));return Math.hypot(x-x1-t*dx,y-y1-t*dy)<=w/2}),col,mir)
 const dia=(col,cx,cy,r,mir='x',k=1)=>put((x,y)=>Math.abs(x-cx)*k+Math.abs(y-cy)<=r,col,mir)
 const box=(col,r)=>put((x,y)=>Math.max(Math.abs(x),Math.abs(y))<=r,col,'')
 const disc=(col,cx,cy,r,mir='x')=>put((x,y)=>Math.hypot(x-cx,y-cy)<=r,col,mir)
 const star=(col,cx,cy,r,mir='xy')=>put((x,y)=>{const a=Math.abs(x-cx),b=Math.abs(y-cy);return Math.max(a,b)<=r||a+b<=r*1.45},col,mir)
 ;[
 ()=>{ // Elibelinde
  for(const x of [0,23])for(const y of x?[-21,21]:[]){dia(navy,x,y,5);dia(gold,x,y,2.5)}
  line(cream,5,[[4,-8],[17,-8],[17,5],[5,5]]);line(gold,2,[[4,-8],[17,-8],[17,5],[5,5]])
  poly(cream,[[0,-11],[6,-11],[4,4],[17,23],[0,23]]);poly(navy,[[0,-8],[4,-8],[2.500,5],[12,20],[0,20]])
  dia(gold,0,15,4.500);dia(red,0,15,2);dia(gold,0,-4,2.500)
  line(cream,3,[[0,-12],[0,-9]]);dia(cream,0,-18,8);dia(navy,0,-18,5);dia(gold,0,-18,2)
  line(cream,2.500,[[4,-22],[8,-25],[12,-22]])
 },
 ()=>{ // Koçboynuzu
  const horn=[[0,-3],[4,-10],[9,-17],[16,-18],[21,-13],[20,-6],[14,-5],[12,-10]]
  line(gold,6.500,horn,'xy');line(red,3,horn,'xy')
  dia(cream,0,0,9,'xy');dia(red,0,0,6,'xy');dia(gold,0,0,3,'xy')
  dia(cream,0,-22,4.500,'xy');dia(teal,0,-22,2,'xy');dia(cream,25,0,3,'xy')
 },
 ()=>{ // Göz
  dia(navy,0,0,26,'xy');dia(cream,0,0,23,'xy');dia(red,0,0,18,'xy');dia(gold,0,0,14,'xy');dia(cream,0,0,11,'xy');dia(navy,0,0,7,'xy');dia(gold,0,0,2.500,'xy')
  for(const [c,r] of [[cream,7],[navy,5],[gold,2.500]])dia(c,20,-20,r,'xy')
 },
 ()=>{ // Sekiz köşeli yıldız
  star(cream,0,0,19);star(red,0,0,16.500);star(gold,0,0,11.500);star(navy,0,0,9);star(cream,0,0,5);dia(red,0,0,4,'xy')
  for(const [c,r] of [[gold,3.600],[red,1.800]])star(c,23,-23,r)
 },
 ()=>{ // Çengel
  for(const [x,y] of [[2,-19],[8,-13],[14,-7],[20,-1.500]])line(cream,2.600,[[x,y],[x+2,y-6],[x+7,y-6],[x+7,y-3]],'xy')
  dia(cream,0,0,23,'xy');dia(navy,0,0,20,'xy');dia(gold,0,0,14,'xy');dia(red,0,0,11,'xy')
  line(cream,2.400,[[0,0],[0,-6],[4,-6]],'xy');dia(gold,0,0,3,'xy')
 },
 ()=>{ // Hayat ağacı, mihrap nişinde
  poly(gold,[[0,-27],[5,-27],[5,-23],[10,-23],[10,-19],[16,-19],[16,-15],[24,-15],[24,27],[0,27]]);poly(cream,[[0,-24],[3,-24],[3,-20],[8,-20],[8,-16],[14,-16],[14,-12],[21,-12],[21,27],[0,27]])
  line(navy,3,[[0,24],[0,-14]])
  for(const [y,w] of [[17,15],[9,14],[1,12],[-6,8]]){line(navy,2,[[0,y],[w*.6,y-1],[w,y-6]]);dia(red,w,y-7,3.600);dia(gold,w,y-7,1.500);dia(teal,w*.55,y-4,2)}
  dia(red,0,-16,4);dia(gold,0,-16,1.600);poly(teal,[[0,20],[5,23],[9,27],[0,27]])
  dia(cream,23,-22,4);dia(red,23,-22,2)
 },
 ()=>{ // Lale
  const tulip=(x,y,k,a,b)=>{const p=q=>q.map(([u,v])=>[x+u*k,y+v*k]);for(const f of [1,-1])poly(a,p([[0,0],[5*f,-1],[9*f,-7],[9*f,-17],[4*f,-11],[0,-19]]));poly(b,p([[0,-2],[-3,-6],[0,-14],[3,-6]]))}
  line(teal,2.600,[[0,27],[0,-6]]);line(teal,2.200,[[0,23],[10,17],[17,9],[17,4]])
  poly(teal,[[0,16],[5,8],[10,3],[8,11],[3,17]]);poly(teal,[[20,24],[17,14],[23,8],[24,16]])
  tulip(0,-5,1.150,cream,gold);tulip(17,5,.7,gold,red)
  for(const [x,y] of [[20,-19],[10,25]]){dia(gold,x,y,3);dia(navy,x,y,1.300)}
 },
 ()=>{ // Madalyon
  const med=(c,a,b,cx=0,cy=0)=>put((x,y)=>(Math.abs(x-cx)/a)**1.350+(Math.abs(y-cy)/b)**1.350<=1,c,'xy')
  for(let x=4;x<30;x+=8)for(let y=-4;y>-30;y-=8)dia(rust,x,y,2,'xy')
  med(gold,16,16,28,-28);med(navy,14,14,28,-28);med(gold,6,6,28,-28)
  med(gold,21,26);med(navy,19,24);med(teal,14,18);med(gold,11,14);med(red,9,12);star(cream,0,0,4);dia(navy,0,0,3,'xy')
  for(const [x,y] of [[0,-20.500],[16,0],[10,-12]])dia(cream,x,y,2,'xy')
  dia(cream,0,-27,2.500,'xy')
 },
 ()=>{ // Saray çiçekleri
  line(teal,2,[[0,27],[0,4]]);line(teal,1.800,[[0,24],[8,21],[15,13],[17,2]]);line(teal,1.800,[[0,12],[-0,12],[9,6],[10,-8],[16,-16]])
  poly(teal,[[2,20],[10,9],[22,9],[25,14],[18,12],[10,16]]);poly(teal,[[9,-2],[20,-9],[26,-6],[19,-5],[12,1]])
  put((x,y)=>{const a=Math.atan2(x,-(y-5)),r=Math.hypot(x,y-5);return a<1.250&&r<20+(Math.floor(a*9)%2?0:3)},red,'x') // karanfil yelpazesi
  put((x,y)=>{const a=Math.atan2(x,-(y-5)),r=Math.hypot(x,y-5);return a<1.100&&r<13+(Math.floor(a*9)%2?0:2)},rose,'x')
  poly(gold,[[0,-4],[4,0],[5,6],[2,10],[0,10]])
  for(const [x,y] of [[18,-21],[18,0]]){for(let k=0;k<6;k++)disc(k%2?navy:gold,x+Math.cos(k*1.047)*3.800,y+Math.sin(k*1.047)*3.800,2.300);disc(cream,x,y,2)}
  for(const [x,y] of [[22,24],[18,21],[24,19],[20,26]])disc(navy,x,y,1.900)
 }
 ][m]()
 // Bordür: koyu çerçeve içinde dişli üçgenler
 for(let j=0;j<KN;j++)for(let i=0;i<KN;i++){
  const d=Math.min(i,j,KN-1-i,KN-1-j);if(d>7)continue
  const t=(d===Math.min(j,KN-1-j)?i:j)%8,tooth=Math.abs(t-3.500)+(d-2)<4
  grid[j*KN+i]=d<1||d===7?gold:d<2?navy:tooth?cream:m%2?rust:teal
 }
 const c=document.createElement('canvas'),q=8;c.width=c.height=KN*q
 const g=c.getContext('2d'),r=random(m+51)
 for(let j=0;j<KN;j++)for(let i=0;i<KN;i++){
  const x=i*q,y=j*q;g.fillStyle=grid[j*KN+i];g.fillRect(x,y,q,q)
  const v=r()-.5;g.fillStyle=v>0?'rgba(255,255,255,'+v*.22+')':'rgba(0,0,0,'+-v*.3+')';g.fillRect(x,y,q,q)
  g.fillStyle='#00000026';g.fillRect(x,y+q-1,q,1);g.fillRect(x+q/2,y+1,1,q-2);g.fillStyle='#ffffff1c';g.fillRect(x+1,y+1,q/2-1,1)
 }
 return motifCache[m]=c
}
// Yapboz kesimi: merkezden dört yöne tırnaklı dört dikiş; parça k, k ile k+1 arasındaki çeyrektir
function piecePath(g,k,S){
 const h=S/2,seam=d=>{
  const p=[[0,0]];for(let i=0;i<=24;i++){const a=-2.472-i/24*(6.283-1.802);p.push([.5+Math.cos(a)*.145,.09+Math.sin(a)*.145])}p.push([1,0])
  return p.map(([t,o])=>{const x=o*h,y=-t*h,c=[1,0,-1,0][d],n=[0,1,0,-1][d];return [h+x*c-y*n,h+x*n+y*c]})
 }
 g.beginPath();for(const p of [...seam(k),[[S,0],[S,S],[0,S],[0,0]][k],...seam((k+1)%4).reverse()])g.lineTo(...p);g.closePath()
}
// only: yalnız o parçayı çizer (uçarak gelen yeni parça); skip: o parçanın yerini boş bırakır
function puzzleCanvas(m,{only=-1,skip=-1,size=480}={}){
 const c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=size
 const whole=only<0&&skip<0&&motifDone(m)
 if(whole){g.drawImage(weave(m),0,0,size,size);return c}
 for(let k=0;k<4;k++){
  if(only>=0&&k!==only)continue
  const own=only>=0||(s.stars[m*4+k]&&k!==skip)
  g.save();piecePath(g,k,size)
  if(own){g.clip();g.drawImage(weave(m),0,0,size,size);piecePath(g,k,size);g.strokeStyle='#fff6e480';g.lineWidth=size/90;g.stroke()}
  else{g.fillStyle='#e6d9c6';g.fill();g.setLineDash([size/40,size/50]);g.strokeStyle='#b39d80';g.lineWidth=size/130;g.stroke()
   g.fillStyle='#b39d80';g.font='800 '+size/7+'px B,N,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('?',size*[.77,.77,.23,.23][k],size*[.23,.78,.78,.23][k])}
  g.restore()
 }
 return c
}
function mountPuzzles(root){
 root.querySelectorAll('[data-motif]').forEach(el=>{
  const m=+el.dataset.motif,fresh=el.dataset.fresh===undefined?-1:+el.dataset.fresh,size=+el.dataset.size||480
  el.append(puzzleCanvas(m,{skip:fresh,size}))
  if(fresh>=0){const p=puzzleCanvas(m,{only:fresh,size});p.className='fly';el.append(p)}
 })
}
function collection(){
 modal('Motif Koleksiyonu','<p class="lead center">Her yeni bölüm bir parça verir. Dört parça bir motif kartı açar.</p><div class="motifgrid">'+motifs.map((t,m)=>{
  const ok=motifDone(m),fresh=ok&&!(s.cards||[]).includes(m)
  return '<button class="motiftile'+(ok?' ok':'')+'" onclick="motifCard('+m+')"><span class="pz" data-motif="'+m+'" data-size="180"></span><b>'+(ok?t.name:'Gizli motif')+'</b><small>'+(ok?t.place:pieceCount(m)+' / 4 parça')+'</small>'+(fresh?'<em>Yeni</em>':'')+'</button>'}).join('')+'</div>')
 mountPuzzles(sheet)
}
function motifCard(m,won=false){
 const t=motifs[m],ok=motifDone(m)
 if(ok&&!(s.cards||[]).includes(m)){s.cards=[...(s.cards||[]),m];save()}
 const left=[0,1,2,3].filter(k=>!s.stars[m*4+k]).map(k=>m*4+k+1)
 modal(ok?(won?'Yeni kart!':'Motif kartı'):'Gizli motif',ok?
  '<div class="motifcard'+(won?' won':'')+'"><span class="pz" data-motif="'+m+'"></span><h2>'+t.name+'</h2><span class="place">'+t.place+'</span><div class="mean"><small>Anlamı</small><b>'+t.mean+'</b></div><p>'+t.text+'</p></div>'+
  (won?btn('Harika','closeSheet()','primary'):'')+btn('Koleksiyona '+(won?'git':'dön'),'collection()',won?'link':'wide'):
  '<span class="pz big" data-motif="'+m+'"></span><p class="center lead">İpucu: '+(t.place==='Anadolu'?'Anadolu’nun dört yanında dokunur.':t.place+' yöresinden.')+'</p><p class="center lead">Eksik parça: Bölüm '+left.join(', ')+'</p>'+btn('Koleksiyona dön','collection()','wide'))
 mountPuzzles(sheet)
}
// Sonuç ekranındaki parça satırı; puzzle tamamlandıysa kart kısa bir beklemeyle kendiliğinden açılır
function pieceFound(n){
 const m=Math.floor(n/4),c=pieceCount(m)
 return '<button class="found" onclick="motifCard('+m+(c===4?',true':'')+')"><span class="pz" data-motif="'+m+'" data-fresh="'+n%4+'" data-size="180"></span><span><b>Puzzle parçası buldun!</b><small>'+(c===4?'Motif tamamlandı, kartı aç':c+' / 4 parça')+'</small></span>'+I('chevron-right')+'</button>'
}
function revealMotif(n){
 const m=Math.floor(n/4),el=$('.found');if(!el)return
 mountPuzzles(el)
 if(motifDone(m))setTimeout(()=>{if(el.isConnected&&!sheet.open&&!(s.cards||[]).includes(m)){cue('prize');motifCard(m,true)}},1800)
}
