import {CONFIG} from './config.js'

// Faqat Open bosilganda chaqiriladi.
export function music(){
  const audio = new Audio()
  audio.volume = CONFIG.volume
  audio.loop = true
  let meter, bins, ctx
  try {
    ctx = new AudioContext()
    ctx.resume().catch(console.warn)
    meter = ctx.createAnalyser()
    meter.fftSize = 512
    bins = new Uint8Array(meter.frequencyBinCount)
    ctx.createMediaElementSource(audio).connect(meter).connect(ctx.destination)
  } catch(e) { console.warn(e) }

  const path = import.meta.env.BASE_URL + 'music/rose.mp3'
  async function start(){
    for(const src of [path, path+'.mp3']){
      audio.src = src
      try { await audio.play(); return }
      catch(err) {
        if(err.name==='NotAllowedError') break
        console.warn(src,err)
      }
    }
    const status=document.querySelector('output')
    status.textContent='Ovoz yoqilmadi. public/music/rose.mp3 faylini tekshiring.'
    setTimeout(()=>status.textContent='',5000)
  }
  start()
  return {
    pulse(){
      if(!meter || audio.paused) return 0
      meter.getByteFrequencyData(bins)
      let sum=0
      for(let i=1;i<=16;i++) sum+=bins[i]
      return sum/(16*255)
    }
  }
}
