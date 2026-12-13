import { Canvas } from "@react-three/fiber";
import { Stars, Float } from "@react-three/drei";

function Core() {
  return (
    <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.7}>
      <mesh>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshStandardMaterial color="#8ca8ff" metalness={0.72} roughness={0.22} wireframe />
      </mesh>
      <mesh scale={0.72}>
        <icosahedronGeometry args={[1.15, 2]} />
        <meshStandardMaterial color="#b8c7ff" emissive="#344b9c" emissiveIntensity={0.7} metalness={0.5} roughness={0.25} />
      </mesh>
    </Float>
  );
}

export function HeroScene() {
  return (
    <section className="hero-scene" id="top">
      <div className="scene-canvas" aria-hidden="true">
        <Canvas camera={{ position: [0, 0, 5.5], fov: 48 }} dpr={[1, 1.6]}>
          <color attach="background" args={["#07090f"]} />
          <ambientLight intensity={0.55} />
          <pointLight position={[3, 2, 4]} intensity={28} color="#829cff" />
          <pointLight position={[-4, -2, -3]} intensity={12} color="#4c3b9c" />
          <Core />
          <Stars radius={90} depth={55} count={1800} factor={3} fade speed={0.35} />
        </Canvas>
      </div>
      <div className="hero-content">
        <span className="eyebrow">PORTAFOLIO / 2026</span>
        <h1>Gabriel<br /><span>Alejandro.</span></h1>
        <p>Ingeniería de Sistemas · Supply Chain · Tecnología</p>
        <a href="#about" className="scroll-cue">DESCUBRIR MI HISTORIA <span>↓</span></a>
      </div>
      <div className="hero-index">LIMA, PERÚ <span>·</span> DISPONIBLE PARA CONECTAR</div>
    </section>
  );
}
