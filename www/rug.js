const W=600,H=700
function canvas(){let c=document.createElement('canvas');c.width=W;c.height=H;return c}
function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
function rug(n){
 const c=canvas(),g=c.getContext('2d'),rand=random(n+101)
 const [red,navy,gold,cream,blue]=['#a5241d #182339 #e2994c #f5d7a2 #397478','#0a797a #112e46 #ce8342 #fff0cf #853830','#ce765f #6e3243 #e7ad68 #f9e7bf #27556a','#264b80 #0e223d #d3a25c #fcf4db #9f3725','#8e3b46 #2e2232 #e0a15e #fbecd6 #3f6f78','#9a4a2c #1f3340 #dda044 #ffecc5 #4d7a86'][n%6].split(' ')
 function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function diamond(x,y,r,col){g.fillStyle=col;g.beginPath();for(let k=0;k<4;k++){let a=k*Math.PI/2;g.lineTo(x+r*Math.cos(a),y+r*Math.sin(a))}g.fill()}
 function bloom(x,y,r,a,b,d){
  g.save();g.translate(x,y)
  for(let j=0;j<2;j++){rect(-r*.71,-r*.71,r*1.42,r*1.42,a);g.rotate(Math.PI/4)}
  diamond(0,0,r*.8,b);rect(-r*.32,-r*.32,r*.64,r*.64,b)
  for(let k=0;k<4;k++){diamond(0,r*.54,r*.13,d);g.rotate(Math.PI/2)}
  diamond(0,0,r*.35,d);diamond(0,0,r*.17,a);g.restore()
 }
 // Kare desen (kare ve çapraz halı): üst/alt püskül, motif dizili bordür, baklava kafes, orta ve köşe madalyonları
 function drawSquare(x0,y0,s){
  const cx=x0+s/2,cy=y0+s/2
  for(let x=x0+2;x<x0+s-1;x+=4){let l=15+rand()*11;rect(x,y0-l,3,l+3,cream);rect(x,y0+s-3,3,l,cream)}
  ;[red,cream,navy,gold,red,navy,cream].forEach((col,i)=>{const k=[0,6,9,14,18,23,50][i];rect(x0+k,y0+k,s-k*2,s-k*2,col)})
  for(let t=36;t<=s-36;t+=28){const c=(t/28|0)%2;bloom(x0+t,y0+36,11,c?red:blue,gold,cream);bloom(x0+t,y0+s-36,11,c?blue:red,gold,cream);bloom(x0+36,y0+t,11,c?blue:red,gold,cream);bloom(x0+s-36,y0+t,11,c?red:blue,gold,cream)}
  rect(x0+56,y0+56,s-112,s-112,red);rect(x0+62,y0+62,s-124,s-124,cream)
  g.save();g.beginPath();g.rect(x0+62,y0+62,s-124,s-124);g.clip()
  for(let x=x0+82;x<x0+s-62;x+=40)for(let y=y0+82;y<y0+s-62;y+=40){diamond(x,y,7,(x+y)%80?navy:gold)}
  for(const [qx,qy] of [[x0+62,y0+62],[x0+s-62,y0+62],[x0+62,y0+s-62],[x0+s-62,y0+s-62]]){diamond(qx,qy,s*.16,navy);diamond(qx,qy,s*.13,blue);diamond(qx,qy,s*.07,gold)}
  g.restore()
  diamond(cx,cy,s*.31,navy);diamond(cx,cy,s*.27,red);bloom(cx,cy,s*.16,gold,navy,cream);bloom(cx,cy,s*.075,blue,gold,red)
  for(const [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0]]){diamond(cx+dx*s*.31,cy+dy*s*.31,s*.035,gold)}
 }
 const sh=rugShapes[n%12]
 if(sh===3){
  // Yuvarlak: dairesel bordür ve çevresine dizili motifler, çiçek halkası, sekiz köşeli yıldızlı madalyon
  const ring=(r,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(300,350,r,0,7);g.stroke()}
  for(let i=0;i<300;i++){const a=i/300*6.283,l=16+rand()*12;g.save();g.translate(300,350);g.rotate(a);rect(-1.5,262,3,l+8,cream);g.restore()}
  g.save();g.translate(300,350);g.scale(.94,.94);g.translate(-300,-350)
  g.fillStyle=cream;g.beginPath();g.arc(300,350,290,0,7);g.fill()
  ring(271,38,navy);ring(249,5,gold);ring(242,6,red);ring(290,4,red)
  for(let i=0;i<28;i++){const a=i/28*6.283;bloom(300+Math.cos(a)*271,350+Math.sin(a)*271,12,i%2?red:blue,gold,cream)}
  for(let i=0;i<12;i++){const a=i/12*6.283+.26;bloom(300+Math.cos(a)*196,350+Math.sin(a)*196,i%2?24:19,i%2?blue:red,navy,gold)}
  for(let i=0;i<24;i++){const a=i/24*6.283;diamond(300+Math.cos(a)*228,350+Math.sin(a)*228,6,i%2?gold:navy)}
  g.fillStyle=red;g.beginPath();g.arc(300,350,148,0,7);g.fill();ring(148,6,gold);ring(158,4,navy)
  for(let i=0;i<8;i++){g.save();g.translate(300,350);g.rotate(i*Math.PI/4);diamond(0,-118,22,i%2?gold:cream);g.restore()}
  g.save();g.translate(300,350);for(let j=0;j<2;j++){rect(-86,-86,172,172,navy);g.rotate(Math.PI/4)}g.restore()
  bloom(300,350,78,gold,red,cream);bloom(300,350,40,blue,gold,red)
  g.restore()
 }else if(sh===1){
  // Yolluk: uçlarda püskül, kenar şeritlerinde motif dizisi, ortada dikey madalyon zinciri
  for(let x=152;x<449;x+=4){let l=17+rand()*12;rect(x,34-l,3,l+3,cream);rect(x,664,3,l,cream)}
  ;[red,cream,navy,gold,red,navy,cream].forEach((col,i)=>{const k=[0,6,9,14,18,23,52][i];rect(150+k,32+k,300-k*2,636-k*2,col)})
  for(let y=70;y<640;y+=29){bloom(187,y,11,(y/29|0)%2?red:blue,gold,cream);bloom(413,y,11,(y/29|0)%2?blue:red,gold,cream)}
  for(let x=216;x<390;x+=29){bloom(x,70,11,(x/29|0)%2?red:blue,gold,cream);bloom(x,630,11,(x/29|0)%2?blue:red,gold,cream)}
  rect(202,84,196,532,red);rect(208,90,184,520,cream)
  for(let y=110;y<600;y+=36){diamond(228,y,9,blue);diamond(372,y,9,blue);diamond(228,y,4,gold);diamond(372,y,4,gold)}
  for(const y of [170,290,410,530]){diamond(300,y,72,navy);diamond(300,y,62,red);bloom(300,y,36,gold,navy,cream);diamond(300,y,10,blue)}
  for(const y of [230,350,470]){diamond(300,y,16,gold);diamond(300,y,8,navy)}
 }else if(sh===4){drawSquare(50,100,500)
 }else if(sh===5){g.save();g.translate(300,350);g.rotate(RUG_TILT);g.translate(-300,-350);drawSquare(100,150,400);g.restore()
 }else{
 for(let x=12;x<589;x+=4){let l=17+rand()*12;rect(x,34-l,3,l+3,cream);rect(x,664,3,l,cream)}
 ;[red,cream,navy,gold,red,navy,red,cream,navy,gold,cream].forEach((col,i)=>{
 let k=[0,6,9,14,18,23,53,58,61,66,70][i];rect(10+k,32+k,580-k*2,636-k*2,col)})
 for(let i=0;i<=18;i++)for(let j=0;j<=20;j++){
 if(i*j&&i<18&&j<20)continue
 bloom(48+28*i,70+28*j,14,(i+j)%2?red:blue,gold,cream)}
 g.save();g.beginPath();g.rect(80,102,440,496);g.clip()
 for(let i=-5;i<=5;i++)for(let j=-6;j<=6;j++){
 const x=300+i*46,y=350+j*46
 if(n%4===2){rect(x-23,y-23,46,46,[red,cream,blue,navy][Math.abs(i+j)%4]);diamond(x,y,18,gold)}
 else if((i+j)%2)bloom(x,y,18,blue,navy,gold)
 else{diamond(x,y,21,red);diamond(x,y,15,cream);diamond(x,y,8,navy)}
 }
 if(n%4===0){
 for(let x of [80,520])for(let y of [102,598]){diamond(x,y,156,navy);diamond(x,y,144,red);bloom(x,y,105,gold,blue,cream)}
 bloom(300,350,219,navy,red,gold);bloom(300,350,147,gold,navy,blue);bloom(300,350,94,cream,red,navy);bloom(300,350,51,blue,gold,red)
 }else if(n%4===1){for(let y of [186,350,514])for(let x of [170,300,430])bloom(x,y,x===300?86:56,navy,red,gold)}
 else if(n%4===3){for(let i=0;i<8;i++){g.translate(300,350);g.rotate(Math.PI/4);g.translate(-300,-350);bloom(300,191,63,red,navy,cream)}bloom(300,350,112,blue,gold,red)}
 g.restore()
 }
 const p=g.getImageData(0,0,W,H)
 for(let i=0;i<p.data.length;i+=4){let v=rand()*44-20+((i/4|0)%3===0?-13:0)+(Math.floor(i/4/W)%4===0?19:0);for(let k=0;k<3;k++)p.data[i+k]+=v}
 g.putImageData(p,0,0)
 if(sh){g.globalCompositeOperation='destination-in';shapePath(g,sh,true);g.fill();g.globalCompositeOperation='source-over'}
 return c
}
// Halı şekilleri: 0 dikdörtgen, 1 yolluk, 3 yuvarlak, 4 kare, 5 zemine çapraz bırakılmış kare (her şeklin kendi deseni var; 2 oval kullanılmıyor)
const rugShapes=[0,4,1,3,0,5,0,1,4,3,5,0],RUG_TILT=Math.PI/6
function shapePath(g,sh,fringe=false){
 g.beginPath()
 if(sh===1)g.rect(150,fringe?0:32,300,fringe?H:636)
 else if(sh===2)g.ellipse(300,350,290,318,0,0,7)
 else if(sh===3)g.arc(300,350,fringe?298:272,0,7)
 else if(sh===4)g.rect(50,fringe?66:100,500,fringe?568:500)
 else if(sh===5){g.save();g.translate(300,350);g.rotate(RUG_TILT);g.rect(-200,fringe?-230:-200,400,fringe?460:400);g.restore()}
 else g.rect(10,fringe?0:32,580,fringe?H:636)
}
function inShape(sh,x,y){
 if(sh===1)return x>=150&&x<=450
 if(sh===2)return ((x-300)/290)**2+((y-350)/318)**2<=1
 if(sh===3)return (x-300)**2+(y-350)**2<=272*272
 if(sh===4)return x>=50&&x<=550&&y>=100&&y<=600
 if(sh===5){const dx=x-300,dy=y-350,c=Math.cos(RUG_TILT),s=Math.sin(RUG_TILT);return Math.abs(dx*c+dy*s)<=200&&Math.abs(-dx*s+dy*c)<=200}
 return true
}
// Köpük: bir kez çizilen 8 hazır köpük kümesi (yumuşak bulut + gölgeli, parlak, yanardöner mikro kabarcıklar)
const foamSprites=[]
function foamSprite(seed){
 const S=96,c=document.createElement('canvas');c.width=c.height=S
 const g=c.getContext('2d'),r=random(seed),m=S/2
 let f=g.createRadialGradient(m,m+4,0,m,m+4,m)
 f.addColorStop(0,'#5d6f7a30');f.addColorStop(.6,'#5d6f7a12');f.addColorStop(1,'#5d6f7a00');g.fillStyle=f;g.fillRect(0,0,S,S)
 f=g.createRadialGradient(m,m,0,m,m,m*.78)
 f.addColorStop(0,'#fffffff2');f.addColorStop(.6,'#f6f9fbd0');f.addColorStop(1,'#eef4f700');g.fillStyle=f;g.fillRect(0,0,S,S)
 for(let i=0;i<28;i++){
  const a=r()*6.283,d=Math.sqrt(r())*S*.3,x=m+Math.cos(a)*d,y=m+Math.sin(a)*d,b=1.5+r()*r()*10
  const h=g.createRadialGradient(x-b*.35,y-b*.4,0,x,y,b)
  h.addColorStop(0,'#ffffff');h.addColorStop(.62,'#f8fbfc');h.addColorStop(.9,'#dbe8ee');h.addColorStop(1,'#b5cbd5')
  g.fillStyle=h;g.beginPath();g.arc(x,y,b,0,7);g.fill()
  if(b>4){g.strokeStyle='#f3c9e255';g.lineWidth=1;g.beginPath();g.arc(x,y,b*.82,.5,2.1);g.stroke();g.strokeStyle='#bfe6dc55';g.beginPath();g.arc(x,y,b*.82,3.6,4.6);g.stroke()}
  g.fillStyle='#ffffff';g.beginPath();g.arc(x-b*.38,y-b*.42,Math.max(.6,b*.2),0,7);g.fill()
 }
 return c
}
function foam(g,x,y,r){
 if(!foamSprites.length)for(let i=0;i<8;i++)foamSprites.push(foamSprite(i*977+13))
 g.drawImage(foamSprites[(x*7+y*13|0)&7],x-r*1.3,y-r*1.3,r*2.6,r*2.6)
}
function displayRug(n,soap=false){
 const c=rug(n),g=c.getContext('2d'),r=random(27)
 if(soap)for(let i=0;i<70;i++){const k=i%2,cx=k?470:130,cy=k?560:140;foam(g,cx+(r()-r())*95,cy+(r()-r())*95,4+r()*15)}
 document.querySelector('.hero').append(c)
}
