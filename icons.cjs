const fs=require('fs'),icons={}
for(const i of 'settings play map store gift chevron-right chevron-left x pause spray-can brush-cleaning droplets wind timer lock check star house users trophy shopping-bag phone sparkles volume-2 volume-x circle-help package truck sun cloud-rain wrench circle-dollar-sign rotate-ccw'.split(' ')){
icons[i]=fs.readFileSync('node_modules/lucide-static/icons/'+i+'.svg','utf8').replace(/<!--[^]*?-->/,'').trim()
}
fs.writeFileSync('www/icons.js','const icons='+JSON.stringify(icons))
