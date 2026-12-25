import * as T from 'three'
import {CONFIG} from './config.js'

// WebGL 2 bo‘lmasa ham bir xil 3D nuqtalarni Canvas orqali chiqaramiz.
export function mobileRenderer(canvas){
  const ctx=canvas.getContext('2d')
  if(!ctx) throw Error('Canvas unavailable')
  const matrix=new T.Matrix4(), point=new T.Vector3(), layers=new WeakMap()
  let width,height,ratio=1
  function samples(points){
    if(layers.has(points)) return layers.get(points)
    const letter=CONFIG.characters[points.parent.children.indexOf(points)]
    const data=points.userData.data
    const stride=data.length>2000 ? 4 : data.length>500 ? 2 : 1
    const rows=[]
    for(let i=0;i<data.length;i+=stride){
      rows.push([i,letter,data[i].color.getStyle()])
    }
    layers.set(points,rows)
    return rows
  }
  return {
    domElement:canvas,
    setPixelRatio(value){ratio=Math.min(value,1.5)},
    setSize(w,h){
      width=w; height=h
      canvas.width=w*ratio; canvas.height=h*ratio
      canvas.style.width=w+'px'; canvas.style.height=h+'px'
      ctx.setTransform(ratio,0,0,ratio,0,0)
      ctx.textAlign='center';ctx.textBaseline='middle'
    },
    setAnimationLoop(frame){
      let last=-100
      function tick(t){
        if(t-last>=39){frame(t);last=t}
        requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    },
    render(scene,camera){
      ctx.clearRect(0,0,width,height)
      camera.updateMatrixWorld()
      scene.updateMatrixWorld()
      scene.traverse(obj=>{
        if(!obj.isPoints || obj.parent.parent.scale.x===0) return
        matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(obj.matrixWorld)
        const attr=obj.geometry.attributes.position
        const dust=obj.material.size>.2
        ctx.globalAlpha=dust ? obj.material.opacity*.68 : .93
        ctx.font='bold '+Math.max(dust?8:3,Math.round(height*obj.material.size*0.55/camera.position.distanceTo(new T.Vector3(0,-2.54,0))))+'px monospace'
        for(const [i,letter,color] of samples(obj)){
          if(attr.getY(i)<-50)continue
          point.fromBufferAttribute(attr,i).applyMatrix4(matrix)
          if(Math.abs(point.x)>1||Math.abs(point.y)>1||Math.abs(point.z)>1) continue
          ctx.fillStyle=color
          ctx.fillText(letter,(point.x+1)*width/2,(1-point.y)*height/2)
        }
      })
    }
  }
}
