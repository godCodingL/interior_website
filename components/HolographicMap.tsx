
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

const HolographicMap: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.05;
    }
    if (gridRef.current) {
      // Subtle pulsing effect for the holographic grid
      (gridRef.current.material as THREE.LineBasicMaterial).opacity = 0.2 + Math.sin(t * 2) * 0.1;
    }
  });

  const particleCount = 1000;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const r = 3 + Math.random() * 2;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }

  return (
    <group>
      {/* Holographic Base Grid */}
      {/* Fixed: gridHelper component does not have direct transparent/opacity props. We use material- notation to target material properties. */}
      <gridHelper 
        ref={gridRef}
        args={[15, 30, '#d4af37', '#222']} 
        position={[0, -1, 0]} 
        material-transparent={true} 
        material-opacity={0.2} 
      />

      {/* Floating Holographic Particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.02} 
          color="#d4af37" 
          transparent 
          opacity={0.6} 
          sizeAttenuation={true} 
        />
      </points>

      {/* Central Core Glow */}
      <Float speed={4} rotationIntensity={1} floatIntensity={1}>
        <Sphere args={[0.5, 32, 32]} position={[0, 1, 0]}>
          <MeshDistortMaterial
            color="#d4af37"
            speed={2}
            distort={0.4}
            radius={1}
            emissive="#d4af37"
            emissiveIntensity={2}
          />
        </Sphere>
      </Float>

      {/* Ambient data stream lines */}
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[0, -1, 0]} rotation={[0, (i * Math.PI) / 2.5, 0]}>
          <cylinderGeometry args={[4, 4, 0.01, 64]} />
          <meshBasicMaterial color="#d4af37" transparent opacity={0.05} wireframe />
        </mesh>
      ))}
      
      <pointLight position={[0, 2, 0]} color="#d4af37" intensity={2} distance={10} />
    </group>
  );
};

export default HolographicMap;
