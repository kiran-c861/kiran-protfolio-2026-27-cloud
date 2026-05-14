import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sphere, Stars } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function NetworkLines() {
  const points = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    for (let i = 0; i < 60; i++) {
      const phi = Math.acos(-1 + (2 * i) / 60);
      const theta = Math.sqrt(60 * Math.PI) * phi;
      arr.push(new THREE.Vector3().setFromSphericalCoords(2.05, phi, theta));
    }
    return arr;
  }, []);

  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.15;
  });

  return (
    <group ref={ref}>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color="#22d3ee" />
        </mesh>
      ))}
      {points.map((p, i) => {
        const next = points[(i + 7) % points.length];
        const geom = new THREE.BufferGeometry().setFromPoints([p, next]);
        return (
          <line key={`l-${i}`}>
            <primitive object={geom} attach="geometry" />
            <lineBasicMaterial color="#22d3ee" transparent opacity={0.25} />
          </line>
        );
      })}
    </group>
  );
}

function Globe() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.1;
  });
  return (
    <Sphere ref={ref} args={[1.95, 64, 64]}>
      <meshStandardMaterial
        color="#0b1a3a"
        emissive="#1e40af"
        emissiveIntensity={0.4}
        roughness={0.4}
        metalness={0.6}
        wireframe
      />
    </Sphere>
  );
}

function FloatingService({
  position,
  color,
  label,
}: {
  position: [number, number, number];
  color: string;
  label: string;
}) {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <mesh position={position}>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

export function CloudGlobe() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]}>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#22d3ee" />
      <pointLight position={[-5, -3, -5]} intensity={1} color="#ff9900" />
      <Stars radius={50} depth={50} count={2000} factor={4} fade speed={1} />
      <Globe />
      <NetworkLines />
      <FloatingService position={[3, 1.5, 0]} color="#ff9900" label="EC2" />
      <FloatingService position={[-3, -1, 1]} color="#22d3ee" label="S3" />
      <FloatingService position={[2.5, -2, -1]} color="#a855f7" label="IAM" />
      <FloatingService position={[-2.5, 2, 1]} color="#10b981" label="CloudWatch" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
}
