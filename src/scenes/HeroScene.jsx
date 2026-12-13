import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Stars, Sparkles, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Core() {
  const core = useRef(null);
  const shell = useRef(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (core.current) {
      core.current.rotation.y = t * 0.12;
      core.current.rotation.x = Math.sin(t * 0.18) * 0.12;
    }
    if (shell.current) {
      shell.current.rotation.y = -t * 0.08;
      shell.current.rotation.z = t * 0.1;
    }
  });
  return (
    <group position={[2.05, 0.05, -1.5]}>
      <Float speed={1.25} rotationIntensity={0.24} floatIntensity={0.42}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.03, 4]} />
          <MeshDistortMaterial color="#718cff" emissive="#233d9b" emissiveIntensity={0.72} roughness={0.2} metalness={0.7} distort={0.22} speed={1.5} />
        </mesh>
        <mesh ref={shell} scale={1.24}>
          <icosahedronGeometry args={[1.03, 1]} />
          <meshBasicMaterial color="#b6c6ff" wireframe transparent opacity={0.32} />
        </mesh>
        <mesh scale={1.48}>
          <icosahedronGeometry args={[1.03, 1]} />
          <meshBasicMaterial color="#8196ff" wireframe transparent opacity={0.12} />
        </mesh>
      </Float>
    </group>
  );
}

function OrbitalSystem() {
  const root = useRef(null);
  const ring1 = useRef(null);
  const ring2 = useRef(null);
  const ring3 = useRef(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (root.current) root.current.rotation.y = t * 0.045;
    if (ring1.current) ring1.current.rotation.z = t * 0.14;
    if (ring2.current) ring2.current.rotation.x = t * -0.11;
    if (ring3.current) ring3.current.rotation.y = t * 0.09;
  });
  return (
    <group ref={root} position={[2.05, 0.05, -1.5]}>
      <mesh ref={ring1} rotation={[1.05, 0.2, 0]}>
        <torusGeometry args={[1.72, 0.012, 10, 220]} />
        <meshBasicMaterial color="#a9baff" transparent opacity={0.82} />
      </mesh>
      <mesh ref={ring2} rotation={[0.3, 1.15, 0]}>
        <torusGeometry args={[2.12, 0.008, 8, 220]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.56} />
      </mesh>
      <mesh ref={ring3} rotation={[1.2, 0.5, 0]}>
        <torusGeometry args={[2.48, 0.005, 8, 220]} />
        <meshBasicMaterial color="#6484ff" transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[0.4, 0.6, 0]} position={[0, 0, -0.2]}>
        <torusKnotGeometry args={[2.78, 0.009, 260, 8, 2, 5]} />
        <meshBasicMaterial color="#7189e8" transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

function ParticleUniverse() {
  const points = useRef(null);
  const positions = useMemo(() => {
    const data = new Float32Array(2600 * 3);
    for (let i = 0; i < 2600; i++) {
      const radius = 4 + Math.random() * 19;
      const angle = Math.random() * Math.PI * 2;
      data[i * 3] = Math.cos(angle) * radius;
      data[i * 3 + 1] = (Math.random() - 0.5) * 15;
      data[i * 3 + 2] = Math.sin(angle) * radius - 5;
    }
    return data;
  }, []);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!points.current) return;
    points.current.rotation.y = t * 0.009;
    points.current.rotation.x = Math.sin(t * 0.07) * 0.018;
    points.current.position.y = Math.sin(t * 0.16) * 0.12;
  });
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#a9bcff" size={0.026} transparent opacity={0.76} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function ShardField() {
  const group = useRef(null);
  const items = useMemo(() => Array.from({ length: 46 }, (_, i) => ({
    position: [(Math.random() - 0.5) * 23, (Math.random() - 0.5) * 12, -2 - Math.random() * 13],
    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
    scale: 0.035 + Math.random() * 0.11,
    speed: 0.12 + Math.random() * 0.35,
    phase: Math.random() * Math.PI * 2
  })), []);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.children.forEach((mesh, i) => {
      const item = items[i];
      mesh.rotation.x = item.rotation[0] + t * item.speed;
      mesh.rotation.y = item.rotation[1] + t * item.speed * 0.7;
      mesh.position.y = item.position[1] + Math.sin(t * 0.45 + item.phase) * 0.28;
    });
  });
  return (
    <group ref={group}>
      {items.map((item, i) => (
        <mesh key={i} position={item.position} rotation={item.rotation} scale={item.scale}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={i % 3 === 0 ? "#a9baff" : "#7968c8"} emissive="#344b9c" emissiveIntensity={0.35} metalness={0.8} roughness={0.24} wireframe={i % 4 === 0} />
        </mesh>
      ))}
    </group>
  );
}

function EnergyArcs() {
  const group = useRef(null);
  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.12) * 0.08;
      group.current.rotation.z = Math.cos(clock.getElapsedTime() * 0.09) * 0.035;
    }
  });
  return (
    <group ref={group} position={[2.05, 0.05, -1.5]}>
      {[0, 1, 2, 3, 4].map((n) => (
        <mesh key={n} rotation={[Math.PI / 2 + n * 0.13, n * 0.37, n * 0.22]}>
          <torusGeometry args={[3.1 + n * 0.17, 0.0035, 6, 240, Math.PI * (0.56 + n * 0.035)]} />
          <meshBasicMaterial color={n % 2 ? "#7c83ff" : "#63c9ff"} transparent opacity={0.25 - n * 0.025} />
        </mesh>
      ))}
    </group>
  );
}

function FloorGrid() {
  return (
    <group position={[0, -4.5, -4]} rotation={[-Math.PI / 2.18, 0, 0]}>
      <gridHelper args={[42, 42, "#28396f", "#17213d"]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#27345d" transparent opacity={0.28} />
      </gridHelper>
    </group>
  );
}

function ResponsiveCamera() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.34, 0.025);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.22, 0.025);
    camera.lookAt(0.5, 0, -1);
  });
  return null;
}

function MovingLights() {
  const key = useRef(null);
  const violet = useRef(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (key.current) {
      key.current.position.set(Math.sin(t * 0.2) * 5, 2 + Math.cos(t * 0.16) * 2, 2);
      key.current.intensity = 23 + Math.sin(t * 0.7) * 5;
    }
    if (violet.current) violet.current.position.set(-4 + Math.cos(t * 0.13) * 2, -1 + Math.sin(t * 0.18), -2);
  });
  return (
    <>
      <pointLight ref={key} color="#7896ff" intensity={23} distance={20} />
      <pointLight ref={violet} color="#8054d8" intensity={18} distance={18} />
    </>
  );
}

export function HeroScene() {
  return (
    <section className="hero-scene" id="top">
      <div className="scene-canvas" aria-hidden="true">
        <Canvas camera={{ position: [0, 0, 7], fov: 48 }} dpr={[1, 1.65]} gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}>
          <color attach="background" args={["#050711"]} />
          <fog attach="fog" args={["#050711", 10, 29]} />
          <ambientLight intensity={0.42} />
          <MovingLights />
          <ResponsiveCamera />
          <Core />
          <OrbitalSystem />
          <EnergyArcs />
          <ParticleUniverse />
          <ShardField />
          <FloorGrid />
          <Sparkles count={150} scale={[22, 12, 18]} size={2.2} speed={0.22} opacity={0.52} color="#9aafff" />
          <Stars radius={100} depth={65} count={2200} factor={3.2} saturation={0.35} fade speed={0.35} />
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
      <div className="hero-orbit-label">FIG. 001 <span>·</span> SYSTEMS IN MOTION</div>
    </section>
  );
}
