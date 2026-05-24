import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Float } from '@react-three/drei';
import * as THREE from 'three';

// Detect WebGL availability to prevent crashes on unsupported devices
function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext && 
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch (e) {
    return false;
  }
}

// Particle System Component for the animated background
function Particles({ count = 120 }) {
  const mesh = useRef();
  const [positions] = useState(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 35;     // X
      pos[i * 3 + 1] = (Math.random() - 0.5) * 35; // Y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 35; // Z
    }
    return pos;
  });

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (mesh.current) {
      mesh.current.rotation.y = time * 0.03;
      mesh.current.rotation.x = time * 0.01;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#14b8a6"
        size={0.12}
        sizeAttenuation
        transparent
        opacity={0.6}
        depthWrite={false}
      />
    </points>
  );
}

// 3D Cinema Globe Component
function CinemaGlobe() {
  const globeRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (globeRef.current) {
      globeRef.current.rotation.y = time * 0.15;
      globeRef.current.rotation.x = Math.sin(time * 0.2) * 0.2;
    }
  });

  return (
    <mesh ref={globeRef} position={[0, 0, 0]}>
      <sphereGeometry args={[2.5, 24, 24]} />
      <meshBasicMaterial 
        color="#8b5cf6" 
        wireframe 
        transparent 
        opacity={0.25} 
      />
    </mesh>
  );
}

// 3D Floating Movie Poster Card Component
function FloatingPosterCard({ position, color, textureUrl, delay = 0 }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime() + delay;
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(time * 0.8) * 0.4;
      meshRef.current.rotation.y = Math.cos(time * 0.3) * 0.15;
      meshRef.current.rotation.x = Math.sin(time * 0.4) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[1.6, 2.4, 0.1]} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.2}
        metalness={0.8}
        clearcoat={1.0}
        clearcoatRoughness={0.1}
        emissive={color}
        emissiveIntensity={0.15}
      />
    </mesh>
  );
}

export function Floating3DScene() {
  const [webgl, setWebgl] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setWebgl(isWebGLAvailable());

    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!webgl) {
    // Elegant CSS Fallback if WebGL is missing or disabled
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-radial-gradient">
        {/* Floating Neon Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.05)_1px,transparent_1px)] bg-[size:50px_50px] opacity-40"></div>
        {/* Floating blurred neon circles */}
        <div 
          className="absolute w-[400px] h-[400px] rounded-full bg-brand-purple/20 blur-[120px] transition-transform duration-1000 ease-out"
          style={{
            transform: `translate(${mousePos.x * 50}px, ${mousePos.y * 50}px)`,
            top: '20%',
            left: '15%'
          }}
        />
        <div 
          className="absolute w-[500px] h-[500px] rounded-full bg-brand-teal/15 blur-[150px] transition-transform duration-1000 ease-out"
          style={{
            transform: `translate(${mousePos.x * -60}px, ${mousePos.y * -60}px)`,
            bottom: '10%',
            right: '10%'
          }}
        />
        {/* CSS Particle Drift */}
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
          <div className="w-96 h-96 border border-brand-purple/20 rounded-full animate-spin-slow flex items-center justify-center">
            <div className="w-80 h-80 border border-brand-teal/20 rounded-full animate-pulse-slow"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 60 }}
        style={{ width: '100%', height: '100%' }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.2} color="#14b8a6" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#8b5cf6" />
        <directionalLight position={[0, 5, 5]} intensity={0.5} />

        <Particles count={150} />
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0.5} fade speed={1} />
        
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
          <CinemaGlobe />
        </Float>

        {/* Floating movie cards positioned on the sides of the viewport */}
        <FloatingPosterCard position={[-4.5, 1.8, -2]} color="#8b5cf6" delay={0} />
        <FloatingPosterCard position={[4.5, -1.5, -2]} color="#14b8a6" delay={2} />
        <FloatingPosterCard position={[-5, -2.2, -3]} color="#e50914" delay={4} />
        <FloatingPosterCard position={[5.2, 2.2, -3]} color="#ffffff" delay={1} />

        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={0.3}
        />
      </Canvas>
    </div>
  );
}
export default Floating3DScene;
