import {mobileRenderer} from './mobile.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {CONFIG} from './config.js'
import {generateRose} from './rose.js'
import {generateStem} from './stem.js'
import {lettering} from './particles.js'
import {ease,grow,bloom} from './animation.js'
import {music} from './music.js'

const camera=new T.PerspectiveCamera(38,1,.1,100)
const scene=new T.Scene()
function createRenderer(){
  const canvas=document.querySelector('canvas')
  try {
    const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
    if(context) return new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
  } catch(e){console.warn(e)}
  const fallback=canvas.cloneNode(false)
  canvas.replaceWith(fallback)
  return mobileRenderer(fallback)
}
const renderer=createRenderer()
const controls=new OrbitControls(camera,renderer.domElement)
controls.enableDamping=true
controls.enablePan=false
controls.minDistance=2
controls.maxDistance=30
controls.target.set(0,-2.54,0)
function resize(){
  camera.aspect=innerWidth/innerHeight
  camera.updateProjectionMatrix()
  const d=Math.max(12.6,5.35/camera.aspect)
  camera.position.set(0,-2.54+d*.28,d*.96)
  controls.update()
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.setSize(innerWidth,innerHeight)
}
resize()
window.addEventListener('resize',resize)

const flower=new T.Group()
const head=lettering(generateRose,CONFIG.particleSize)
const stem=lettering(generateStem,.156)
const neck=new T.Group()
neck.position.y=-.77
neck.rotation.x=.29
neck.add(head)
flower.add(stem,neck)
scene.add(flower)

const dust=lettering(add=>{
  for(let i=0;i<850;i++){
    add([(Math.random()-.5)*20, Math.random()*11-8, (Math.random()-.5)*16],
         new T.Color(i%3?0xff94b2:0xffdeb3))
  }
},.215)
scene.add(dust)
const title=document.querySelector('h1')
title.textContent=CONFIG.message
const open=document.querySelector('#open')
open.disabled=false
open.lastChild.textContent=' Open'
open.addEventListener('click',()=>{
  open.disabled=true
  const track=music()
  const start=performance.now()
  document.body.classList.add('open')
  setTimeout(()=>document.querySelector('#intro').remove(),1100)
  renderer.setAnimationLoop(now=>{
    const t=Math.max(0,(now-start)/1000), beat=track.pulse()
    grow(stem,t/CONFIG.growth)
    neck.scale.setScalar(ease((t/CONFIG.growth-.79)*3.6))
    bloom(head,Math.max(0,t-CONFIG.growth),t)
    flower.rotation.z=.018*Math.sin(t*.71)
    const show=ease((t-CONFIG.growth-CONFIG.bloomDuration)/1.75)
    title.style.opacity=show
    title.style.transform='translateY('+((1-show)*12)+'px)'
    dust.children.forEach((points,j)=>{
      const pos=points.geometry.attributes.position
      points.material.opacity=.45+.15*Math.sin(t+j)+.35*beat
      points.material.size=.22+.10*beat
      points.userData.data.forEach(({end},i)=>{
        pos.setXYZ(i,end[0]+.55*Math.sin(t*.35+i),-8+(end[1]+8+t*(.12+.06*(i%4)))%11,end[2]+.45*Math.cos(t*.25+i))
      })
      pos.needsUpdate=true
    })
    controls.update()
    renderer.render(scene,camera)
  })
},{once:true})
