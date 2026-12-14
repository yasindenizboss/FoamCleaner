const W=600,H=700
function canvas(){let c=document.createElement('canvas');c.width=W;c.height=H;return c}
function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
function rug(n){
 const c=canvas(),g=c.getContext('2d'),rand=random(n+101)
 const [red,navy,gold,cream,blue]=['#a5241d #182339 #e2994c #f5d7a2 #397478','#0a797a #112e46 #ce8342 #fff0cf #853830','#ce765f #6e3243 #e7ad68 #f9e7bf #27556a','#264b80 #0e223d #d3a25c #fcf4db #9f3725','#734c87 #342444 #f99d80 #ffebdc #52989b','#6e803d #1b403b #dda044 #ffecc5 #b84629'][n%6].split(' ')
 function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function diamond(x,y,r,col){g.fillStyle=col;g.beginPath();for(let k=0;k<4;k++){let a=k*Math.PI/2;g.lineTo(x+r*Math.cos(a),y+r*Math.sin(a))}g.fill()}
 function bloom(x,y,r,a,b,d){
  g.save();g.translate(x,y)
  for(let j=0;j<2;j++){rect(-r*.71,-r*.71,r*1.42,r*1.42,a);g.rotate(Math.PI/4)}
  diamond(0,0,r*.8,b);rect(-r*.32,-r*.32,r*.64,r*.64,b)
  for(let k=0;k<4;k++){diamond(0,r*.54,r*.13,d);g.rotate(Math.PI/2)}
  diamond(0,0,r*.35,d);diamond(0,0,r*.17,a);g.restore()
 }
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
 const p=g.getImageData(0,0,W,H)
 for(let i=0;i<p.data.length;i+=4){let v=rand()*44-20+((i/4|0)%3===0?-13:0)+(Math.floor(i/4/W)%4===0?19:0);for(let k=0;k<3;k++)p.data[i+k]+=v}
 g.putImageData(p,0,0);return c
}
function foam(g,x,y,r){
 const f=g.createRadialGradient(x-r*.3,y-r*.4,0,x,y,r)
 f.addColorStop(0,'white');f.addColorStop(.54,'#fafefe');f.addColorStop(.87,'#dbeff9');f.addColorStop(1,'#92c9df99')
 g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()
}
function displayRug(n,soap=false){
 const c=rug(n),g=c.getContext('2d'),r=random(27)
 if(soap)for(let i=0;i<180;i++)foam(g,322+(r()-r())*116,47+r()*600,5+r()*31)
 document.querySelector('.hero').append(c)
}
