// Final v2 MP4 soundtrack. Preserve the original 48 kHz stereo samples.
const decoded=new Map()
let playingTool,releaseTimer
const positions=[0,0,0,0]
function audioReady(){
 if(!s.sound||!window.AudioContext||document.hidden)return false
 if(!ctx){
  try{ctx=new AudioContext({sampleRate:48000})}
  catch{ctx=new AudioContext()}
 }
 if(ctx.state==='suspended')ctx.resume()
 return true
}
function clip(id){
 if(decoded.has(id))return decoded.get(id)
 const data=atob(audioClips[id]),bytes=new Uint8Array(data.length)
 for(let i=0;i<data.length;i++)bytes[i]=data.charCodeAt(i)
 const pcm=new Float32Array(bytes.buffer)
 const buffer=ctx.createBuffer(2,pcm.length/2,48000)
 for(let ch=0;ch<2;ch++){
  const out=buffer.getChannelData(ch)
  for(let i=0;i<out.length;i++)out[i]=pcm[2*i+ch]
 }
 decoded.set(id,buffer)
 return buffer
}
function cue(id){
 if(!audioReady())return
 const source=ctx.createBufferSource()
 source.buffer=clip(id)
 source.connect(ctx.destination)
 source.onended=()=>source.disconnect()
 source.start()
}
function stopToolSound(){
 clearTimeout(releaseTimer)
 if(!playingTool)return
 const {source,gain,index,start,offset}=playingTool
 const now=ctx.currentTime
 positions[index]=(offset+now-start)%source.buffer.duration
 playingTool=null
 gain.gain.setTargetAtTime(0,now,.008)
 source.stop(now+.05)
}
function textureSound(index,hold=350){
 if(sheet.open||!audioReady())return
 if(playingTool?.index!==index){
  stopToolSound()
  const source=ctx.createBufferSource(),gain=ctx.createGain()
  source.buffer=clip(index)
  source.loop=true
  const offset=positions[index],start=ctx.currentTime
  if(offset>0){
   gain.gain.setValueAtTime(0,start)
   gain.gain.linearRampToValueAtTime(1,start+.008)
  }
  source.connect(gain).connect(ctx.destination)
  source.onended=()=>{source.disconnect();gain.disconnect()}
  playingTool={source,gain,index,start,offset}
  source.start(start,offset)
 }
 clearTimeout(releaseTimer)
 releaseTimer=setTimeout(stopToolSound,hold)
}
window.addEventListener('pagehide',stopToolSound)
