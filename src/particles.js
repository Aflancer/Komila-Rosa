import * as T from 'three'
import {CONFIG} from './config.js'

export function lettering(generate,size) {
  const group=new T.Group()
  const letters=[...CONFIG.characters]
  const buckets=letters.map(()=>[])
  generate((end,color,start=end,delay=0,drop=0)=>{
    buckets[Math.floor(Math.random()*letters.length)].push({start,end,color,delay,drop})
  })
  letters.forEach((letter,i)=>{
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=64
    const ctx=canvas.getContext('2d')
    ctx.font='bold 54px monospace'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.fillStyle='white'
    ctx.fillText(letter,32,33)
    const data=buckets[i]
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(data.flatMap(p=>p.start),3).setUsage(T.DynamicDrawUsage))
    geometry.setAttribute('color',new T.Float32BufferAttribute(data.flatMap(p=>p.color.toArray()),3))
    const points=new T.Points(geometry,new T.PointsMaterial({
      size,map:new T.CanvasTexture(canvas),vertexColors:true,transparent:true,alphaTest:.14
    }))
    points.userData.data=data
    points.frustumCulled=false
    group.add(points)
  })
  return group
}
