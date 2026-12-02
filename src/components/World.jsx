import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function Portal({ position = [0, 0, 0], scale = 1, color = '#9b5cff' }) {
  const ring = useRef();
  useFrame((state, delta) => { if (ring.current) ring.current.rotation.z += delta * 0.35; });
  return <group position={position} scale={scale}>
    <mesh ref={ring}><torusGeometry args={[1.35, 0.055, 16, 100]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.2} /></mesh>
    <mesh><circleGeometry args={[1.27, 64]} /><meshBasicMaterial color={color} transparent opacity={0.12} side={THREE.DoubleSide} /></mesh>
    <pointLight color={color} intensity={3} distance={6} />
  </group>;
}

function Building({ position, height, color, width = 0.8 }) {
  return <group position={position}>
    <mesh position={[0, height / 2, 0]} castShadow><boxGeometry args={[width, height, width]} /><meshStandardMaterial color={color} roughness={0.62} metalness={0.22} /></mesh>
    {Array.from({ length: Math.max(2, Math.floor(height * 2)) }).map((_, i) => <mesh key={i} position={[0, 0.35 + i * 0.42, width / 2 + 0.006]}><planeGeometry args={[width * 0.48, 0.12]} /><meshBasicMaterial color={i % 2 ? '#68e5ff' : '#ffb86b'} /></mesh>)}
  </group>;
}

function Avatar() {
  const group = useRef();
  useFrame((state) => { if (group.current) { group.current.position.y = 0.12 + Math.sin(state.clock.elapsedTime * 2.2) * 0.055; group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.12; } });
  return <group ref={group} position={[0, 0, 1.1]}>
    <mesh position={[0, 0.82, 0]} castShadow><capsuleGeometry args={[0.27, 0.65, 6, 12]} /><meshStandardMaterial color="#24283e" roughness={0.7} /></mesh>
    <mesh position={[0, 1.48, 0]} castShadow><sphereGeometry args={[0.23, 24, 24]} /><meshStandardMaterial color="#d99b75" roughness={0.85} /></mesh>
    <mesh position={[0, 1.7, -0.015]}><sphereGeometry args={[0.235, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52]} /><meshStandardMaterial color="#171725" /></mesh>
    <mesh position={[-0.36, 0.82, 0]} rotation={[0, 0, -0.16]}><capsuleGeometry args={[0.085, 0.48, 4, 8]} /><meshStandardMaterial color="#d99b75" /></mesh>
    <mesh position={[0.36, 0.82, 0]} rotation={[0, 0, 0.16]}><capsuleGeometry args={[0.085, 0.48, 4, 8]} /><meshStandardMaterial color="#d99b75" /></mesh>
    <mesh position={[-0.15, 0.18, 0.02]}><boxGeometry args={[0.17, 0.42, 0.2]} /><meshStandardMaterial color="#10121e" /></mesh>
    <mesh position={[0.15, 0.18, 0.02]}><boxGeometry args={[0.17, 0.42, 0.2]} /><meshStandardMaterial color="#10121e" /></mesh>
    <pointLight position={[0, 1.3, 0.5]} color="#7e70ff" intensity={0.4} distance={2} />
  </group>;
}

function Scene() {
  return <>
    <color attach="background" args={['#080912']} />
    <fog attach="fog" args={['#080912', 11, 27]} />
    <ambientLight intensity={0.75} />
    <directionalLight position={[5, 9, 4]} intensity={2.1} castShadow shadow-mapSize={[1024, 1024]} />
    <pointLight position={[-5, 3, -3]} color="#713dff" intensity={13} distance={18} />
    <pointLight position={[5, 4, 3]} color="#ff7c5c" intensity={8} distance={14} />
    <Stars radius={70} depth={35} count={1300} factor={3} saturation={0.2} fade speed={0.5} />
    <Sparkles count={90} scale={[18, 7, 16]} size={2.2} speed={0.28} color="#a99cff" opacity={0.65} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow><planeGeometry args={[200, 200]} /><meshStandardMaterial color="#111322" roughness={0.88} metalness={0.18} /></mesh>
    <gridHelper args={[38, 38, '#35345d', '#20213a']} position={[0, -0.105, 0]} />
    <Avatar />
    <Portal position={[0, 1.55, -5.3]} scale={1.15} />
    <Portal position={[-6.3, 1.8, -2.7]} scale={0.62} color="#ff9b70" />
    <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.28}><mesh position={[4.6, 2.2, -3.5]}><icosahedronGeometry args={[0.68, 1]} /><meshStandardMaterial color="#4d477e" metalness={0.6} roughness={0.3} wireframe /></mesh></Float>
    <Building position={[-4.4, 0, -5]} height={3.1} color="#292542" width={1.2} />
    <Building position={[-3.1, 0, -6.1]} height={2.1} color="#37304f" />
    <Building position={[3.2, 0, -6.8]} height={3.8} color="#272943" width={1.1} />
    <Building position={[4.5, 0, -5.4]} height={2.4} color="#39304e" />
    <Building position={[-6.2, 0, 1]} height={2.4} color="#25283f" />
    <OrbitControls enablePan={false} minDistance={7} maxDistance={15} minPolarAngle={0.85} maxPolarAngle={1.55} target={[0, 1.1, -1.5]} />
  </>;
}

export default function World() {
  return <Canvas shadows dpr={[1, 1.7]} camera={{ position: [8, 6.2, 10], fov: 43 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
    <Scene />
  </Canvas>;
}
