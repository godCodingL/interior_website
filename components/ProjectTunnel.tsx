
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Image, Text, Float } from '@react-three/drei';
import * as THREE from 'three';
import { Project } from '../types';

interface ProjectTunnelProps {
  projects: Project[];
}

const ProjectTunnel: React.FC<ProjectTunnelProps> = ({ projects }) => {
  const groupRef = useRef<THREE.Group>(null);
  const totalItems = projects.length;
  
  // Create a repeat set for infinite feel
  const extendedProjects = useMemo(() => {
    return [...projects, ...projects, ...projects];
  }, [projects]);

  useFrame((state) => {
    if (groupRef.current) {
        // Simple manual scroll mapping or auto-flow
        const t = state.clock.getElapsedTime() * 0.1;
        groupRef.current.position.z = (t % 1) * 10;
    }
  });

  return (
    <group ref={groupRef}>
      {extendedProjects.map((project, i) => {
        const angle = (i / totalItems) * Math.PI * 2;
        const radius = 6;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const z = -i * 10;

        return (
          <group key={i} position={[x, y, z]}>
            <Float speed={2} rotationIntensity={0.5}>
              <mesh>
                <boxGeometry args={[4, 3, 0.1]} />
                <meshStandardMaterial color="#111" transparent opacity={0.8} />
                {/* Fix Image scale by providing 2D tuple [width, height] */}
                <Image 
                    url={project.image} 
                    scale={[3.8, 2.8]} 
                    position={[0, 0, 0.06]} 
                    transparent
                />
              </mesh>
              <Text
                position={[0, -1.8, 0]}
                fontSize={0.3}
                color="#d4af37"
                font="https://fonts.gstatic.com/s/cinzel/v14/8vIK7w46P_v97266Vp2U4A.woff2"
              >
                {project.name}
              </Text>
              <Text
                position={[0, -2.2, 0]}
                fontSize={0.15}
                color="white"
                fillOpacity={0.6} // Fix: Text component uses fillOpacity instead of opacity prop
              >
                {project.location}
              </Text>
            </Float>
            {/* Fix: move rotation from geometry to the parent mesh */}
            <mesh position={[0, 0, -5]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.01, 0.01, 10, 8]} />
                <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.5} transparent opacity={0.2} />
            </mesh>
          </group>
        );
      })}

      <ambientLight intensity={0.5} />
      <pointLight position={[0, 0, 0]} intensity={1} color="#d4af37" />
    </group>
  );
};

export default ProjectTunnel;
