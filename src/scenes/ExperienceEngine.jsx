import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const MASK_W = 64;
const MASK_H = 36;
const PROTECTED = "h1,h2,h3,h4,p,a,button,img,picture,svg,canvas,.project-art,.capability-signal,.profile-orbit,.hero-hud,.hero-index,.navigation,.project-tags,.art-index,.section-kicker,.eyebrow,.scroll-cue,.intro-layout,.intro-aside,.section-heading,.project-card-copy,.capabilities-heading,.capability-copy,.profile-content,.contact-bottom,.contact-top,.manifesto-word,.manifesto-kicker,.manifesto-bottom,.hero-content,.hero-tags,.text-link";

const vertexShader = `
varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`;

const fragmentShader = `
precision highp float;
uniform float uTime;
uniform float uProgress;
uniform float uLight;
uniform vec2 uPointer;
uniform sampler2D uMask;
varying vec2 vUv;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y);
}
float fbm(vec2 p){
  float v=0.0,a=0.5;
  for(int i=0;i<5;i++){v+=noise(p)*a;p=p*2.03+17.1;a*=0.5;}
  return v;
}
void main(){
  vec2 uv=vUv,p=(uv-0.5)*vec2(1.85,1.0),pointer=(uPointer-0.5)*vec2(1.85,1.0);
  float t=uTime*0.12;
  vec2 q=p;
  q.x+=sin(q.y*2.8+t)*0.12;
  q.y+=cos(q.x*2.1-t*1.3)*0.10;
  q+=(pointer-p)*0.075/(0.22+dot(pointer-p,pointer-p));
  float field=fbm(q*2.2+vec2(t,-t*0.7));
  float warp=fbm(q*3.4+field*1.7);
  float a=exp(-abs(q.y-sin(q.x*2.4+t+uProgress*5.0)*0.22-(warp-0.5)*0.36)*17.0);
  float b=exp(-abs(q.y-cos(q.x*1.55-t*1.4+uProgress*3.0)*0.34+(field-0.5)*0.42)*23.0);
  float c=exp(-abs(q.y-sin(q.x*3.2-t*1.7+uProgress*7.0)*0.43+(warp-0.5)*0.28)*30.0);
  float filament=max(max(a,b*0.72),c*0.56);
  float edge=0.34+0.66*(1.0-smoothstep(0.12,1.55,length(p)));
  float cursor=exp(-length(p-pointer)*3.2);
  float pulse=0.72+0.28*sin(t*5.0+uProgress*12.0+field*8.0);
  vec3 cyan=vec3(0.10,0.78,0.72),blue=vec3(0.16,0.36,0.82),violet=vec3(0.48,0.25,0.76);
  vec3 darkColor=mix(cyan,blue,smoothstep(-0.8,0.8,sin(q.x*1.7+uProgress*6.0)));
  darkColor=mix(darkColor,violet,smoothstep(0.25,0.9,field)*0.55);
  vec3 lightColor=mix(vec3(0.035,0.075,0.12),vec3(0.13,0.075,0.22),smoothstep(0.2,0.85,field));
  vec3 color=mix(darkColor,lightColor,uLight);
  float protectedArea=texture2D(uMask,uv).r;
  float alpha=filament*edge*pulse*0.22+cursor*0.035+pow(max(0.0,filament),3.0)*0.12;
  alpha*=1.0-smoothstep(0.015,0.22,protectedArea);
  alpha*=mix(1.0,0.82,uLight);
  gl_FragColor=vec4(color,alpha);
}
`;

function FluidField(){
  const material=useRef();
  const frame=useRef(0);
  const {size,pointer}=useThree();
  const [reduced,setReduced]=useState(false);
  const uniforms=useMemo(()=>{
    const pixels=new Uint8Array(MASK_W*MASK_H*4);
    for(let i=0;i<MASK_W*MASK_H;i++)pixels[i*4+3]=255;
    const mask=new THREE.DataTexture(pixels,MASK_W,MASK_H,THREE.RGBAFormat);
    mask.minFilter=THREE.LinearFilter;
    mask.magFilter=THREE.LinearFilter;
    mask.needsUpdate=true;
    return {
      uTime:{value:0},uProgress:{value:0},uLight:{value:0},
      uPointer:{value:new THREE.Vector2(0.5,0.5)},uMask:{value:mask}
    };
  },[]);
  useEffect(()=>{
    const query=window.matchMedia("(prefers-reduced-motion: reduce)");
    const update=()=>setReduced(query.matches);
    update();query.addEventListener?.("change",update);
    return ()=>query.removeEventListener?.("change",update);
  },[]);
  useEffect(()=>()=>uniforms.uMask.value.dispose(),[uniforms]);
  useFrame(({clock})=>{
    if(!material.current||reduced)return;
    frame.current++;
    const raw=getComputedStyle(document.documentElement).getPropertyValue("--journey-progress");
    const progress=Number.parseFloat(raw);
    material.current.uniforms.uTime.value=clock.elapsedTime;
    material.current.uniforms.uPointer.value.set(pointer.x*0.5+0.5,pointer.y*0.5+0.5);
    material.current.uniforms.uProgress.value=Number.isFinite(progress)?progress:window.scrollY/Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
    if(frame.current%12===0){
      let active=null;
      for(const panel of document.querySelectorAll(".horizontal-panel")){
        const rect=panel.getBoundingClientRect();
        if(rect.left<=size.width*0.5&&rect.right>=size.width*0.5){active=panel;break;}
      }
      const light=!!active?.matches(".intro-band,.capabilities-section,.contact-section,.manifesto");
      material.current.uniforms.uLight.value=light?1:0;
      const pixels=uniforms.uMask.value.image.data;
      for(let y=0;y<MASK_H;y++)for(let x=0;x<MASK_W;x++){
        const hit=document.elementFromPoint((x+0.5)*size.width/MASK_W,(y+0.5)*size.height/MASK_H);
        const protectedArea=!!hit?.closest(PROTECTED);
        const i=(y*MASK_W+x)*4,v=protectedArea?255:0;
        pixels[i]=v;pixels[i+1]=v;pixels[i+2]=v;pixels[i+3]=255;
      }
      uniforms.uMask.value.needsUpdate=true;
    }
  });
  return <mesh>
    <planeGeometry args={[2,2]}/>
    <shaderMaterial ref={material} vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} transparent depthWrite={false} blending={THREE.NormalBlending}/>
  </mesh>;
}

export function ExperienceEngine(){
  const [enabled,setEnabled]=useState(true);
  const [dpr,setDpr]=useState(1);
  useEffect(()=>{
    const query=window.matchMedia("(prefers-reduced-motion: reduce)");
    const update=()=>setEnabled(!query.matches);
    update();query.addEventListener?.("change",update);
    setDpr(window.matchMedia("(max-width: 700px)").matches?0.7:Math.min(window.devicePixelRatio||1,1.25));
    return ()=>query.removeEventListener?.("change",update);
  },[]);
  if(!enabled)return null;
  return <div className="experience-engine" aria-hidden="true">
    <Canvas orthographic camera={{position:[0,0,5],left:-1,right:1,top:1,bottom:-1,near:0.1,far:10}} dpr={dpr} gl={{alpha:true,antialias:false,powerPreference:"low-power",stencil:false,depth:false}}>
      <FluidField/>
    </Canvas>
  </div>;
}
