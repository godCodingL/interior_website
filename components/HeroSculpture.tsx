
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

const HeroSculpture: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.2;
    meshRef.current.rotation.y += 0.005;
    
    // Mouse interaction
    const targetX = state.mouse.x * 0.5;
    const targetY = state.mouse.y * 0.5;
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetX, 0.1);
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -targetY, 0.1);
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      {/* Fixed: Added missing opening <group> tag to wrap the sculptural elements and resolve syntax errors */}
      <group>
        <mesh ref={meshRef}>
          <torusKnotGeometry args={[1.5, 0.4, 256, 32]} />
          <MeshDistortMaterial
            color="#FBFBFB"
            speed={3}
            distort={0.3}
            metalness={0.1}
            roughness={0.2}
            emissive="#E5C482"
            emissiveIntensity={0.1}
          />
          {/* Inner Gold Wireframe for detail */}
          <mesh scale={1.01}>
              <torusKnotGeometry args={[1.5, 0.4, 256, 32]} />
              <meshBasicMaterial color="#E5C482" wireframe opacity={0.1} transparent />
          </mesh>
        </mesh>
      </group>
    </Float>
  );
};

export default HeroSculpture;
