import {Color} from 'three'
const {cos,sin,PI}=Math

// Har bir qatordagi sonlar: gulbarglar soni, eni bo‘yicha radius, balandlik.
const layers=[[3,.22,1.69],[3,.37,1.66],[4,.56,1.63],[5,.77,1.54],
              [5,.99,1.42],[6,1.14,1.34],[6,1.28,1.19]]
export function generateRose(add){
  layers.forEach(([n,r,h],i)=>{
    const f=i/6
    for(let j=0;j<n;j++){
      const base=2*PI*j/n+i*2.4
      const rows=30, cols=Math.round(13+23*f)
      for(let k=0;k<=rows;k++){
        const t=k/rows
        for(let m=0;m<=cols;m++){
          const u=2*m/cols-1
          const a=base+u*PI/n*1.38+.68*t
          // Markazga o‘ralgan chetlar va biroz tashqariga qayrilgan lab.
          const rim=t**7
          const w=1-.23*u*u+.13*u
          const open=r*w*(.1+.93*sin(t*1.86)-.15*t*t+.15*f*rim)
          const y=(h+.075*sin(base*7))*t-.26*t*u*u-.12*rim*f+.045*t*sin(a*5)
          const closed=(.08+.42*f)*w*(.15+.92*sin(2.73*t))
          const shade=.10+.65*t*t+.17*cos(a+1)*t+.08*u
          const pink=new Color(0x530524).lerp(new Color(0xf62368),shade)
          pink.lerp(new Color(0xffb4c8),rim*(.58+.33*f))
          const drop=i===6 && (j===0||j===3) ? (j===0?1:2) : 0
          add([open*cos(a),y,open*sin(a)],pink,
              [closed*cos(a),t*(1.45-.15*f-.18*u*u),closed*sin(a)],.46*(1-f),drop)
        }
      }
    }
  })
}
