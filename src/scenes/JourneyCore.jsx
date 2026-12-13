import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const colors = ["#72f4e5", "#4b9cff", "#9d83ff", "#d9f4ff"];
function seeded(seed) {
  let n = seed >>> 0;
  return () => ((n = (n * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function EnergyFilaments() {
  const root = useRef();
  const fibers = useMemo(() => {
    const random = seeded(731);
    return Array.from({ length: 17 }, (_, i) => {
      const phase = random() * Math.PI * 2;
      const spread = 0.18 + random() * 1.05;
      const points = Array.from({ length: 51 }, (_, j) => {
        const t = j / 50;
        return new THREE.Vector3(
          (t - 0.5) * 16,
          Math.sin(t * Math.PI * 3.2 + phase) * spread + Math.cos(t * Math.PI * 2 + phase) * 0.32,
          Math.cos(t * Math.PI * 2.4 + phase) * spread
        );
      });
      return {
        geometry: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 140, i % 4 === 0 ? 0.019 : 0.007, 5, false),
        color: colors[i % colors.length], phase, speed: 0.35 + random() * 0.7
      };
    });
  }, []);
  const particles = useMemo(() => {
    const random = seeded(991);
    const positions = new Float32Array(1100 * 3);
    for (let i = 0; i < 1100; i++) {
      positions[i * 3] = (random() - 0.5) * 16;
      positions[i * 3 + 1] = (random() - 0.5) * 4.2;
      positions[i * 3 + 2] = (random() - 0.5) * 5;
    }
    return positions;
  }, []);
  useFrame(({ clock }) => {
    if (!root.current) return;
    const progress = Number(getComputedStyle(document.documentElement).getPropertyValue("--journey-progress")) || 0;
    const t = clock.elapsedTime;
    root.current.rotation.y = Math.sin(t * 0.18) * 0.12 + progress * Math.PI * 1.8;
    root.current.rotation.x = Math.cos(t * 0.13) * 0.08 + Math.sin(progress * Math.PI * 2) * 0.22;
    root.current.rotation.z = progress * Math.PI * 2.4;
    root.current.position.y = -2.25 + Math.sin(progress * Math.PI * 3) * 0.72 + Math.sin(t * 0.35) * 0.08;
    root.current.position.x = -4.8 + progress * 9.6;
    root.current.scale.setScalar(0.34 + Math.sin(progress * Math.PI) * 0.13 + Math.sin(t * 0.7) * 0.012);
    root.current.children.forEach((child, i) => {
      if (child.material?.emissiveIntensity !== undefined && fibers[i]) {
        child.material.emissiveIntensity = 0.45 + (Math.sin(t * fibers[i].speed + fibers[i].phase) + 1) * 0.5;
      }
    });
  });
  return <group ref={root} position={[1.5, 0, -1.8]}>
    {fibers.map((fiber, i) => <mesh key={i} geometry={fiber.geometry}>
      <meshStandardMaterial color={fiber.color} emissive={fiber.color} emissiveIntensity={0.8} roughness={0.2} metalness={0.3} transparent opacity={i % 4 === 0 ? 0.86 : 0.4} />
    </mesh>)}
    <points>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[particles, 3]} /></bufferGeometry>
      <pointsMaterial color="#d9f4ff" size={0.025} transparent opacity={0.58} sizeAttenuation depthWrite={false} />
    </points>
    <mesh><icosahedronGeometry args={[0.13, 2]} /><meshBasicMaterial color="#eaffff" /></mesh>
    <pointLight color="#72f4e5" intensity={9} distance={9} />
    <pointLight color="#9d83ff" intensity={6} distance={8} position={[2, 0.5, -1]} />
  </group>;
}

export function JourneyCore() {
  return <div className="journey-core" aria-hidden="true">
    <Canvas camera={{ position: [0, 0, 10], fov: 48 }} dpr={[1, 1.25]} gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}>
      <ambientLight intensity={0.35} />
      <EnergyFilaments />
    </Canvas>
   </div>;
}
