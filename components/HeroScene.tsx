
import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MeshReflectorMaterial, Float, Text, Environment, SpotLight } from '@react-three/drei';
import * as THREE from 'three';

const HeroScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse, camera } = useThree();

  useFrame((state) => {
    if (groupRef.current) {
      // Parallax effect
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.x * 0.1, 0.1);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouse.y * 0.1, 0.1);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <planeGeometry args={[100, 100]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={2048}
          mixBlur={1}
          mixStrength={40}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#151515"
          metalness={0.5}
        />
      </mesh>

      {/* Floating Columns */}
      {[...Array(6)].map((_, i) => (
        <Float key={i} speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
          <mesh position={[(i % 2 === 0 ? 5 : -5), 1, (i % 3) * -5]}>
            <boxGeometry args={[0.5, 10, 0.5]} />
            <meshStandardMaterial color="#202020" metalness={0.8} roughness={0.2} />
            {/* Gold trim */}
            <mesh position={[0, 0, 0.3]}>
                <boxGeometry args={[0.55, 10, 0.05]} />
                <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.1} emissive="#d4af37" emissiveIntensity={0.2} />
            </mesh>
          </mesh>
        </Float>
      ))}

      {/* Floating 3D Text elements for immersion */}
      <Float speed={2} rotationIntensity={0.5}>
        <Text
          position={[0, 3, -2]}
          fontSize={0.5}
          color="#d4af37"
          font="https://fonts.gstatic.com/s/montserrat/v15/JTURjIg1_i6t8kCHKm65ncTTV3uO.woff2"
          anchorX="center"
          anchorY="middle"
        >
          LEGACY
        </Text>
      </Float>

      {/* Center Piece / Logo Placeholder in 3D */}
      <Float speed={5} rotationIntensity={2} floatIntensity={2}>
        <mesh position={[0, 1, -5]}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial 
            color="#d4af37" 
            metalness={1} 
            roughness={0} 
            wireframe 
            emissive="#d4af37" 
            emissiveIntensity={1} 
          />
        </mesh>
      </Float>

      <ambientLight intensity={0.2} />
      <SpotLight position={[0, 10, 0]} intensity={2} angle={0.3} penumbra={1} castShadow />
      <pointLight position={[0, -1, 2]} intensity={1} color="#d4af37" />
    </group>
  );
};

export default HeroScene;
