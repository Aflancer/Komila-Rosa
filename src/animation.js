import {CONFIG as c} from './config.js'
import {Vector3} from 'three'

export function ease(x){
  x=Math.max(0,Math.min(1,x))
  return x*x*(3-2*x)
}

export function grow(group,time){
  if(time>=1.2 && group.userData.done) return
  group.userData.done=time>=1.2
  for(const points of group.children){
    const pos=points.geometry.attributes.position
    points.userData.data.forEach(({start,end,delay,drop},i)=>{
      const t=ease((time-delay)/(drop===3 ? .33 : .1))
      if(!t) return pos.setXYZ(i,0,-100,0)
      for(let k=0;k<3;k++) pos.array[3*i+k]=start[k]+(end[k]-start[k])*t
    })
    pos.needsUpdate=true
  }
}

// Gulbarg uzilgan paytdagi yo‘nalishni saqlaymiz.
const up=new Vector3(0,1,0), v=new Vector3(), axis=new Vector3(.7,.2,.4).normalize()
export function bloom(head,time,tick){
  const p=Math.min(1,time/c.bloomDuration)
  head.rotation.y=tick*c.rotationSpeed
  const offsets=[0,2,6]
  const phase=offsets.map(x=>time-c.bloomDuration-x)
  if(p===1 && head.userData.done && !phase.slice(1).some(t=>t>=0 && t<7)) return
  head.userData.done=p===1
  for(const points of head.children){
    const pos=points.geometry.attributes.position
    points.userData.data.forEach(({start,end,delay,drop},i)=>{
      const t=ease((p-delay)/(1-delay))
      const s=phase[drop]
      if(drop && s>0){
        if(s>5.5) return pos.setXYZ(i,0,-100,0)
        const side=drop===1?1:-1
        const shrink=1-.78*ease(s/.95)
        v.fromArray(end)
        v.x-=side*.68; v.y-=.65; v.z-=side*.46
        v.multiplyScalar(shrink).applyAxisAngle(axis,side*s*2.4)
        v.x+=side*(.68+.82*(1-Math.exp(-s*2))+.29*Math.sin(s*3))
        v.y+=.65+.19*Math.sin(s*3)-.38*s-.23*s*s
        v.z+=side*.46+.45*Math.sin(s*2)
        v.applyAxisAngle(up,-s*c.rotationSpeed)
        return pos.setXYZ(i,v.x,v.y,v.z)
      }
      for(let k=0;k<3;k++) pos.array[3*i+k]=start[k]+(end[k]-start[k])*t
    })
    pos.needsUpdate=true
  }
}
