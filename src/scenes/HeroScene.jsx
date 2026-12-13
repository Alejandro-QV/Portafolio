import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float } from "@react-three/drei";

function Core() {
  return (
    <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.65}>
      <mesh>
        <icosahedronGeometry args={[1.12, 1]} />
        <meshStandardMaterial color="#8ca8ff" metalness={0.72} roughness={0.22} wireframe />
      </mesh>
      <mesh scale={0.72}>
        <icosahedronGeometry args={[1.12, 2]} />
        <meshStandardMaterial color="#b8c7ff" emissive="#344b9c" emissiveIntensity={0.9} metalness={0.5} roughness={0.25} />
      </mesh>
    </Float>
  );
}

function OrbitingStructures() {
  const group = useRef(null);
  const ringA = useRef(null);
  const ringB = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = t * 0.075;
      group.current.rotation.x = Math.sin(t * 0.16) * 0.12;
    }
    if (ringA.current) ringA.current.rotation.z = t * 0.12;
    if (ringB.current) ringB.current.rotation.x = t * -0.09;
  });

  return (
    <group ref={group} position={[1.65, 0.05, -1.1]}>
      <mesh ref={ringA} rotation={[1.15, 0.2, 0]}>
        <torusGeometry args={[2.05, 0.009, 8, 180]} />
        <meshBasicMaterial color="#8098ff" transparent opacity={0.72} />
      </mesh>
      <mesh ref={ringB} rotation={[0.4, 1.1, 0]}>
        <torusGeometry args={[2.42, 0.006, 8, 180]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.55} />
      </mesh>
      <mesh position={[0, 0, -0.35]} rotation={[0.3, 0.6, 0]}>
        <torusKnotGeometry args={[2.8, 0.012, 180, 8, 2, 5]} />
        <meshBasicMaterial color="#516fce" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function ParticleField() {
  const points = useRef(null);
  const positions = useMemo(() => {
    const values = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i++) {
      values[i * 3] = (Math.random() - 0.5) * 24;
      values[i * 3 + 1] = (Math.random() - 0.5) * 14;
      values[i * 3 + 2] = (Math.random() - 0.5) * 18 - 2;
    }
    return values;
  }, []);

  useFrame(({ clock }) => {
    if (!points.current) return;
    const t = clock.getElapsedTime();
    points.current.rotation.y = t * 0.012;
    points.current.rotation.x = Math.sin(t * 0.08) * 0.025;
    points.current.position.y = Math.sin(t * 0.18) * 0.12;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#9aafff" size={0.025} transparent opacity={0.78} sizeAttenuation />
    </points>
  );
}

function LightSweep() {
  const light = useRef(null);
  useFrame(({ clock }) => {
    if (!light.current) return;
    const t = clock.getElapsedTime();
    light.current.position.x = Math.sin(t * 0.22) * 4;
    light.current.position.y = 1.5 + Math.cos(t * 0.17) * 1.5;
    light.current.intensity = 18 + Math.sin(t * 0.8) * 5;
  });
  return <pointLight ref={light} color="#7896ff" intensity={18} distance={16} />;
}

export function HeroScene() {
  return (
    <section className="hero-scene" id="top">
      <div className="scene-canvas" aria-hidden="true">
        <Canvas camera={{ position: [0, 0, 6], fov: 48 }} dpr={[1, 1.5]}>
          <color attach="background" args={["#07090f"]} />
          <ambientLight intensity={0.5} />
          <LightSweep />
          <pointLight position={[-4, -2, -3]} intensity={13} color="#6548bb" />
          <Core />
          <OrbitingStructures />
          <ParticleField />
          <Stars radius={90} depth={55} count={1400} factor={3} fade speed={0.5} />
        </Canvas>
      </div>
      <div className="hero-content">
        <span className="eyebrow">PORTAFOLIO / 2026</span>
        <h1>Gabriel<br /><span>Alejandro.</span></h1>
        <p>Ingeniería de Sistemas · Supply Chain · Tecnología</p>
        <a href="#about" className="scroll-cue">DESCUBRIR MI HISTORIA <span>↓</span></a>
      </div>
      <div className="hero-index">LIMA, PERÚ <span>·</span> DISPONIBLE PARA CONECTAR</div>
      <div className="hero-vignette" />
    </section>
  );
}
