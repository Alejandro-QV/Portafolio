import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FrameDriver } from "./FrameDriver.jsx";

const vertexShader = `
varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`;

// 4 octavas (antes 5): el resultado es un resplandor suave y la diferencia no se nota, pero ahorra ~20% de ALU por píxel.
const fragmentShader = `
precision highp float;
uniform float uTime;
uniform float uProgress;
uniform vec2 uPointer;
varying vec2 vUv;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y);
}
float fbm(vec2 p){
  float v=0.0,a=0.5;
  for(int i=0;i<4;i++){v+=noise(p)*a;p=p*2.03+17.1;a*=0.5;}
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
  float d=exp(-abs(q.y-sin(q.x*1.2+t*0.8-uProgress*4.0)*0.52-(field-0.5)*0.5)*38.0);
  float filament=max(max(a,b*0.72),max(c*0.56,d*0.4));
  float edge=0.34+0.66*(1.0-smoothstep(0.12,1.55,length(p)));
  float cursor=exp(-length(p-pointer)*3.2);
  float pulse=0.72+0.28*sin(t*5.0+uProgress*12.0+field*8.0);
  vec3 cyan=vec3(0.10,0.78,0.72),blue=vec3(0.16,0.36,0.82),violet=vec3(0.48,0.25,0.76);
  vec3 color=mix(cyan,blue,smoothstep(-0.8,0.8,sin(q.x*1.7+uProgress*6.0)));
  color=mix(color,violet,smoothstep(0.25,0.9,field)*0.55);
  color=mix(color,vec3(1.0,0.74,0.48),d*0.5+a*c*0.9);
  float alpha=filament*edge*pulse*0.3+cursor*0.06+pow(max(0.0,filament),3.0)*0.2;
  gl_FragColor=vec4(color,alpha);
}
`;

function FluidField() {
  const material = useRef();
  const pointer = useRef(new THREE.Vector2(0.5, 0.5));
  const uniforms = useMemo(() => ({
    uTime: { value: 0 }, uProgress: { value: 0 }, uPointer: { value: new THREE.Vector2(0.5, 0.5) }
  }), []);

  // El puntero se lee del window (el canvas tiene pointer-events:none, así que R3F no lo recibe).
  useEffect(() => {
    const move = (e) => pointer.current.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame(({ clock }) => {
    const m = material.current;
    if (!m) return;
    // style.getPropertyValue lee el valor en línea sin forzar recálculo de estilos (getComputedStyle sí lo hacía en cada cuadro).
    const raw = Number.parseFloat(document.documentElement.style.getPropertyValue("--journey-progress"));
    m.uniforms.uTime.value = clock.elapsedTime;
    m.uniforms.uProgress.value = Number.isFinite(raw) ? raw : 0;
    m.uniforms.uPointer.value.lerp(pointer.current, 0.12);
  });

  return <mesh>
    <planeGeometry args={[2, 2]} />
    <shaderMaterial ref={material} vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} transparent depthWrite={false} />
  </mesh>;
}

export function ExperienceEngine({ active = true, low = false }) {
  const [enabled, setEnabled] = useState(true);
  const [dpr, setDpr] = useState(0.5);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  // Son líneas de luz difusas: a media resolución (0.5) se ven igual y se pintan 4 veces menos píxeles que a 1.0.
  useEffect(() => { setDpr(low ? 0.4 : window.matchMedia("(max-width: 700px)").matches ? 0.45 : 0.65); }, [low]);

  if (!enabled) return null;
  return <div className="experience-engine" aria-hidden="true">
    <Canvas orthographic frameloop="never" camera={{ position: [0, 0, 5], left: -1, right: 1, top: 1, bottom: -1, near: 0.1, far: 10 }} dpr={dpr}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power", stencil: false, depth: false }}>
      <FrameDriver active={active} fps={low ? 20 : 30} />
      <FluidField />
    </Canvas>
  </div>;
}
