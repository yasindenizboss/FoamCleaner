const fs=require('fs'),{createCanvas}=require('@napi-rs/canvas')
const document={createElement:()=>createCanvas(600,700)}
const art=eval(fs.readFileSync('www/rug.js','utf8')+';[rug(0),foam]')
function icon(path,size,factor=.73){
 const c=createCanvas(size,size),g=c.getContext('2d')
 g.fillStyle='#dbf6fc';g.fillRect(0,0,size,size);g.translate(size/2,size/2);g.rotate(-.14);g.scale(size*factor/600,size*factor/600);g.drawImage(art[0],-300,-350)
 for(let [x,y,r] of [[62,170,77],[198,60,91],[260,-46,61],[18,280,44],[220,205,113],[103,36,52],[-46,228,53],[263,-160,38]])art[1](g,x,y,r)
 fs.writeFileSync(path,c.toBuffer('image/png'))
}
icon('www/icon.png',512);icon('www/small.png',192)
const dir='ios/App/App/Assets.xcassets/'
icon(dir+'AppIcon.appiconset/AppIcon-512@2x.png',1024)
for(let f of fs.readdirSync(dir+'Splash.imageset').filter(f=>f.endsWith('.png')))icon(dir+'Splash.imageset/'+f,2732,.175)
const res='android/app/src/main/res/'
for(let [d,n] of Object.entries({mdpi:48,hdpi:72,xhdpi:96,xxhdpi:144,xxxhdpi:192})){
 for(let f of ['','_round','_foreground'])icon(res+'mipmap-'+d+'/ic_launcher'+f+'.png',f==='_foreground'?n*2.25:n,f==='_foreground'?.46:.7)
}
for(let d of fs.readdirSync(res).filter(d=>d.startsWith('drawable')&&fs.existsSync(res+d+'/splash.png')))icon(res+d+'/splash.png',512,.35)
