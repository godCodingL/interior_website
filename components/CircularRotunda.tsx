
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll, Image, Text, Float, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { Project } from '../types';

interface CircularRotundaProps {
  projects: Project[];
}

const GoldAtmosphere = () => {
  const count = 1000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.0005;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <Points ref={ref} positions={positions}>
      <PointMaterial
        transparent
        color="#E5C482"
        size={0.03}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.4}
      />
    </Points>
  );
};

const CircularRotunda: React.FC<CircularRotundaProps> = ({ projects }) => {
  const scroll = useScroll();
  const groupRef = useRef<THREE.Group>(null);
  const total = projects.length;
  const radius = 12;

  useFrame(() => {
    if (!groupRef.current) return;
    // Map scroll progress to rotation
    const rotation = scroll.offset * Math.PI * 2;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, rotation, 0.05);
  });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      <GoldAtmosphere />
      
      {projects.map((project, i) => {
        const angle = (i / total) * Math.PI * 2;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius;

        return (
          <group key={project.id} position={[x, 0, z]} rotation={[0, angle, 0]}>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
              {/* Glass Frame */}
              <mesh>
                <planeGeometry args={[6, 8]} />
                <meshPhysicalMaterial 
                  color="#ffffff" 
                  transparent 
                  opacity={0.1} 
                  transmission={0.5} 
                  thickness={1} 
                  roughness={0.1}
                  metalness={0.1}
                />
              </mesh>

              {/* Gold Accent Ring (Halo) */}
              <mesh position={[0, 0, -0.1]}>
                <ringGeometry args={[4, 4.05, 64]} />
                <meshBasicMaterial color="#E5C482" transparent opacity={0.3} />
              </mesh>
              
              <Image 
                url={project.image} 
                scale={[5.5, 7.5]} 
                position={[0, 0, 0.05]} 
                transparent 
                opacity={1}
                toneMapped={false}
              />

              {/* Info Label */}
              <group position={[0, -4.8, 0.2]}>
                <Text
                  fontSize={0.5}
                  color="#001F3F"
                  font="https://fonts.gstatic.com/s/cinzel/v14/8vIK7w46P_v97266Vp2U4A.woff2"
                  anchorX="center"
                  maxWidth={6}
                  textAlign="center"
                >
                  {project.name.toUpperCase()}
                </Text>
                <Text
                  position={[0, -0.8, 0]}
                  fontSize={0.2}
                  color="#E5C482"
                  font="https://fonts.gstatic.com/s/montserrat/v15/JTURjIg1_i6t8kCHKm65ncTTV3uO.woff2"
                  anchorX="center"
                  letterSpacing={0.4}
                >
                  {project.location.toUpperCase()}
                </Text>
              </group>

              {/* Side Vertical Text (Serial Number) */}
              <Text
                position={[-3.2, 0, 0.1]}
                rotation={[0, 0, Math.PI / 2]}
                fontSize={0.15}
                color="#001F3F"
                // Changed opacity to fillOpacity to fix TypeScript error in Text component
                fillOpacity={0.2}
                font="https://fonts.gstatic.com/s/montserrat/v15/JTURjIg1_i6t8kCHKm65ncTTV3uO.woff2"
              >
                PROJECT RE:{(i + 1).toString().padStart(3, '0')}
              </Text>
            </Float>
          </group>
        );
      })}

      {/* Decorative Floor Element */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.2, 0]}>
        <ringGeometry args={[radius - 2, radius + 2, 128]} />
        <meshBasicMaterial color="#E5C482" opacity={0.05} transparent />
      </mesh>
    </group>
  );
};

export default CircularRotunda;
