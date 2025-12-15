import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

// --- 3D Components for Hero ---

const HeroGraphic = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
        // Subtle continuous rotation
        meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
        meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
        
        // Mouse parallax (inverted for 3D feel)
        const x = state.pointer.x * 0.5;
        const y = state.pointer.y * 0.5;
        
        meshRef.current.rotation.x += y * 0.1;
        meshRef.current.rotation.y += x * 0.1;
    }
  });

  return (
    <Float speed={4} rotationIntensity={1} floatIntensity={1}>
        <group>
             {/* Core Icosahedron */}
            <mesh ref={meshRef} scale={2}>
                <icosahedronGeometry args={[1, 1]} />
                <MeshDistortMaterial 
                    color="#22d3ee" 
                    emissive="#000000"
                    roughness={0.1}
                    metalness={0.8}
                    distort={0.4}
                    speed={2}
                    wireframe
                    transparent
                    opacity={0.8}
                />
            </mesh>
            
            {/* Inner Glowing Core */}
            <mesh scale={0.5}>
                <sphereGeometry args={[1, 32, 32]} />
                <meshBasicMaterial color="#a855f7" transparent opacity={0.5} />
            </mesh>
            
            {/* Orbiting Ring 1 */}
            <mesh rotation={[Math.PI / 3, 0, 0]}>
                <torusGeometry args={[3, 0.02, 16, 100]} />
                <meshBasicMaterial color="#4c1d95" transparent opacity={0.3} />
            </mesh>

             {/* Orbiting Ring 2 */}
             <mesh rotation={[-Math.PI / 3, 0, 0]}>
                <torusGeometry args={[3.5, 0.02, 16, 100]} />
                <meshBasicMaterial color="#22d3ee" transparent opacity={0.2} />
            </mesh>
        </group>
    </Float>
  );
}

// --- Main Component ---

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Standard Entrance Animations
      tl.from(headingRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.5,
      })
      .from(subRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      }, '-=0.8')
      .from(ctaRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      }, '-=0.6');

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      <div className="container mx-auto px-6 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* LEFT: Text Content */}
            <div className="max-w-2xl relative z-20">
                <h2 className="text-cyan-400 font-bold tracking-widest mb-4 uppercase text-sm md:text-base">
                    Creative Developer
                </h2>
                <h1 
                    ref={headingRef} 
                    className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8 mix-blend-difference"
                >
                    CRAFTING <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
                    DIGITAL REALITIES
                    </span>
                </h1>
                
                <p ref={subRef} className="text-gray-400 text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
                    I build immersive web experiences that blend cutting-edge technology with artistic design.
                    Specializing in React, WebGL, and Motion UI.
                </p>
                
                <div ref={ctaRef} className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <a 
                    href="#work"
                    className="group relative px-8 py-4 bg-white text-black font-bold rounded-none overflow-hidden"
                    >
                    <span className="relative z-10 flex items-center gap-2">
                        VIEW WORK <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
                    </a>

                    <div className="flex items-center gap-6 text-white">
                    <a href="#" className="hover:text-cyan-400 transition-colors transform hover:scale-110 duration-200">
                        <Github size={24} />
                    </a>
                    <a href="#" className="hover:text-cyan-400 transition-colors transform hover:scale-110 duration-200">
                        <Linkedin size={24} />
                    </a>
                    <a href="#" className="hover:text-cyan-400 transition-colors transform hover:scale-110 duration-200">
                        <Twitter size={24} />
                    </a>
                    </div>
                </div>
            </div>

            {/* RIGHT: Animated 3D Object */}
            <div className="relative h-[500px] w-full hidden lg:block perspective-1000">
                <Canvas>
                    <PerspectiveCamera makeDefault position={[0, 0, 8]} />
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} color="#22d3ee" intensity={1} />
                    <pointLight position={[-10, -10, -10]} color="#a855f7" intensity={1} />
                    <HeroGraphic />
                </Canvas>
            </div>
        </div>
      </div>
      
      {/* Decorative Gradient on right side to blend the 3D canvas background */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/2 h-1/2 bg-cyan-900/20 blur-[100px] pointer-events-none rounded-full" />
    </section>
  );
};