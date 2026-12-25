import {Color} from 'three'

// Poya va barglar bir xil egri chiziqqa ulanadi.
export function generateStem(add) {
  const sin=Math.sin, cos=Math.cos, pi=Math.PI
  const axis=t=>[.23*sin(5.2*t)*sin(pi*t), -5.15+4.53*t, .14*sin(2*pi*t)]
  const green=k=>new Color(0x167050).lerp(new Color(0xb4ffcb),k)
  for(let i=0;i<3000;i++){
    const t=i/2999, a=i*2.39996
    const [x,y,z]=axis(t)
    const r=.063+.024*t+.11*t**36
    add([x+r*cos(a),y,z+r*sin(a)],green(.22+.2*cos(a+2)+.12*t),[x,y,z],t*.84)
  }

  // Gulkosa
  for(let j=0;j<5;j++){
    for(let i=0;i<320;i++){
      const t=Math.random(), a=j*2*pi/5+(Math.random()-.5)*(1-t)*1.35
      const r=.09+.57*t
      add([r*cos(a),-.92+.42*sin(t*2),r*sin(a)],green(.14+.46*t),[0,-.85,0],.78+.08*t)
    }
  }

  // Bargning o‘rta tomiri, bukilishi va tishli cheti
  function leaf(at,a,length,width) {
    const [x,y,z]=axis(at)
    for(let row=0;row<=64;row++){
      const t=row/64, shape=sin(pi*t)**.86
      const n=Math.ceil(13*shape)
      for(let col=-n;col<=n;col++){
        const u=col/(n||1), edge=Math.abs(u)
        const w=width*shape*u*(1+.046*sin(30*pi*t))
        const d=t*length
        const lift=.47*d+.26*sin(pi*t)+.14*edge*shape+w*(cos(a)>0 ? -.48 : .38)
        const light=col===0 ? .87 : .18+.25*t+.1*u+.15*edge+.055*cos(36*t-5*edge)
        add([x+d*cos(a)-w*sin(a),y+lift,z+d*sin(a)+w*cos(a)],green(light),[x,y+.32*d,z],at*.84+.12+t*.14,3)
      }
    }
  }
  leaf(.52,3.32,1.65,.45)
  leaf(.29,.19,1.56,.43)
  leaf(.18,2.46,.95,.28)
}
