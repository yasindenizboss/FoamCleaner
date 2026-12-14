const fs=require('fs'),read=f=>fs.readFileSync('www/'+f,'utf8')
let css=read('style.css').replace(/url\(([^)]*woff2)\)/g,(_,f)=>'url(data:font/woff2;base64,'+fs.readFileSync('www/'+f).toString('base64')+')')
let html=read('index.html').replace(/<link.*?<title>/,'<title>').replace(/<link.*?>/,'<style>'+css+'</style>').replace(/<script src="(.*?)"><\/script>/g,(_,f)=>'<script>'+read(f)+'</script>')
fs.writeFileSync('Kopuk-Ustasi.html',html)
