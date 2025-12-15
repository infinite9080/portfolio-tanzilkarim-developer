import React, { useState, useRef, useEffect, Suspense } from 'react';
import gsap from 'gsap';
import { Mail, MapPin, Send, Github, Linkedin, Twitter, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

// --- 3D Components ---

const HolographicCore = ({ isActive, isSending }: { isActive: boolean, isSending: boolean }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null); // MeshDistortMaterial type is tricky to type strictly in r3f
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      // Basic rotation
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * (isActive ? 1.5 : 0.4); // Spin fast on active
    }
  });

  useEffect(() => {
    if (materialRef.current) {
        const targetColor = isSending ? "#10b981" : (isActive ? "#22d3ee" : "#a855f7");
        
        // Animate material properties based on state
        gsap.to(materialRef.current, {
            distort: isActive ? 0.8 : 0.4,
            speed: isActive ? 5 : 2,
            color: targetColor,
            emissive: targetColor, // Sync emissive with color to ensure it glows
            duration: 1.5,
            ease: "power2.inOut"
        });
    }
  }, [isActive, isSending]);

  return (
    <group>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={meshRef} scale={isSending ? 0.5 : 2.2}>
                <icosahedronGeometry args={[1, 4]} />
                <MeshDistortMaterial 
                    ref={materialRef}
                    color="#a855f7" 
                    emissive="#a855f7"
                    emissiveIntensity={0.2}
                    roughness={0.2}
                    metalness={0.1} // Reduced metalness to prevent black appearance
                    bumpScale={0.005}
                    clearcoat={1}
                    clearcoatRoughness={0.1}
                    radius={1}
                    distort={0.4}
                    speed={2}
                    transparent
                    opacity={0.8}
                    wireframe={!isSending}
                />
            </mesh>
            
            {/* Inner Core for extra brightness (like Hero) */}
            <mesh scale={isSending ? 0.2 : 1.5}>
                 <sphereGeometry args={[0.5, 32, 32]} />
                 <meshBasicMaterial color={isSending ? "#10b981" : (isActive ? "#22d3ee" : "#a855f7")} transparent opacity={0.2} />
            </mesh>
        </Float>
        
        {/* Burst Effect on Send */}
        <mesh scale={isSending ? 30 : [0,0,0]}>
             <sphereGeometry args={[0.1, 16, 16]} />
             <meshBasicMaterial color="#10b981" transparent opacity={0.5} />
        </mesh>
    </group>
  );
}

const Lights = () => (
    <>
        <ambientLight intensity={0.5} />
        {/* Purple dominant lighting */}
        <pointLight position={[10, 10, 10]} color="#a855f7" intensity={2} />
        <pointLight position={[-10, -10, -10]} color="#22d3ee" intensity={2} />
        <spotLight position={[0, 10, 0]} angle={0.5} penumbra={1} intensity={2} color="#d8b4fe" />
    </>
)

// --- Main Contact Component ---

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isInputActive, setIsInputActive] = useState(false);
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');

  useEffect(() => {
    const ctx = gsap.context(() => {
        gsap.from(".contact-panel", {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
            },
            y: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power4.out",
            stagger: 0.2
        });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    // Simulate network request
    setTimeout(() => {
        setFormState('sent');
    }, 2500);
  };

  return (
    <section id="contact" ref={sectionRef} className="py-24 relative min-h-screen flex items-center overflow-hidden">
        {/* 
            Global Scene Background (Stars) is visible because this section has no solid background color.
            We add a subtle gradient to ensure text readability at the bottom.
        */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-0 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                
                {/* Left: 3D Visualization */}
                <div className="contact-panel h-[500px] lg:h-[600px] w-full relative order-2 lg:order-1 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden group">
                    <div className="absolute top-4 left-4 z-10 font-mono text-xs text-purple-400 tracking-widest">
                        STATUS: {formState === 'idle' ? (isInputActive ? 'LINK_ESTABLISHED' : 'AWAITING_INPUT') : formState === 'sending' ? 'TRANSMITTING...' : 'TRANSMISSION_COMPLETE'}
                    </div>
                    
                    <Canvas>
                        <PerspectiveCamera makeDefault position={[0, 0, 6]} />
                        <Suspense fallback={null}>
                            <Lights />
                            <HolographicCore isActive={isInputActive} isSending={formState === 'sending'} />
                        </Suspense>
                    </Canvas>

                    {/* Decorative UI Overlay */}
                    <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-2xl">
                        <div className="absolute top-0 right-0 p-4">
                             <div className="flex gap-1">
                                <div className={`w-2 h-2 rounded-full ${isInputActive ? 'bg-cyan-500 animate-pulse' : 'bg-gray-600'}`} />
                                <div className={`w-2 h-2 rounded-full ${formState === 'sending' ? 'bg-purple-500 animate-bounce' : 'bg-gray-600'}`} />
                                <div className={`w-2 h-2 rounded-full ${formState === 'sent' ? 'bg-green-500' : 'bg-gray-600'}`} />
                             </div>
                        </div>
                        <div className="absolute bottom-4 right-4 text-[10px] text-gray-500 font-mono">
                            SECURE_CONNECTION_V4.2
                        </div>
                    </div>
                </div>

                {/* Right: Form */}
                <div className="contact-panel order-1 lg:order-2">
                    <div className="mb-12">
                        <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 mix-blend-difference">
                            GET IN <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-400">
                                TOUCH
                            </span>
                        </h2>
                        <p className="text-xl text-gray-300 font-light max-w-md">
                            Ready to start your next project? Fill out the form below and I will get back to you as soon as possible.
                        </p>
                    </div>

                    {formState === 'sent' ? (
                         <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-12 text-center animate-in fade-in zoom-in duration-500">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 text-green-400 mb-6">
                                <CheckCircle2 size={40} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Message Received</h3>
                            <p className="text-gray-400 mb-8">Initiating protocol... I'll respond shortly.</p>
                            <button 
                                onClick={() => setFormState('idle')}
                                className="text-sm font-mono text-cyan-400 hover:text-white border-b border-cyan-400/30 hover:border-cyan-400 transition-colors pb-1"
                            >
                                RESET_TRANSMISSION
                            </button>
                        </div>
                    ) : (
                        <form 
                            onSubmit={handleSubmit} 
                            className="space-y-6 relative"
                            onFocus={() => setIsInputActive(true)}
                            onBlur={() => setIsInputActive(false)}
                        >
                            <div className="group relative">
                                <input 
                                    type="text" 
                                    required
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white focus:outline-none focus:border-purple-400 transition-colors peer placeholder-transparent"
                                    placeholder="Name"
                                    id="name"
                                />
                                <label 
                                    htmlFor="name" 
                                    className="absolute left-0 top-4 text-gray-500 transition-all duration-300 -translate-y-0 peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-purple-400 peer-valid:-translate-y-6 peer-valid:text-xs peer-valid:text-purple-400 pointer-events-none"
                                >
                                    NAME
                                </label>
                            </div>

                            <div className="group relative">
                                <input 
                                    type="email" 
                                    required
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white focus:outline-none focus:border-purple-400 transition-colors peer placeholder-transparent"
                                    placeholder="Email"
                                    id="email"
                                />
                                <label 
                                    htmlFor="email" 
                                    className="absolute left-0 top-4 text-gray-500 transition-all duration-300 -translate-y-0 peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-purple-400 peer-valid:-translate-y-6 peer-valid:text-xs peer-valid:text-purple-400 pointer-events-none"
                                >
                                    EMAIL
                                </label>
                            </div>

                            <div className="group relative">
                                <textarea 
                                    required
                                    rows={4}
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white focus:outline-none focus:border-purple-400 transition-colors peer placeholder-transparent resize-none"
                                    placeholder="Message"
                                    id="message"
                                />
                                <label 
                                    htmlFor="message" 
                                    className="absolute left-0 top-4 text-gray-500 transition-all duration-300 -translate-y-0 peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-purple-400 peer-valid:-translate-y-6 peer-valid:text-xs peer-valid:text-purple-400 pointer-events-none"
                                >
                                    MESSAGE
                                </label>
                            </div>

                            <div className="pt-8 flex items-center justify-between">
                                <div className="flex gap-6">
                                    <a href="#" className="text-gray-500 hover:text-white transition-colors"><Github size={20} /></a>
                                    <a href="#" className="text-gray-500 hover:text-white transition-colors"><Linkedin size={20} /></a>
                                    <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter size={20} /></a>
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={formState === 'sending'}
                                    className="group flex items-center gap-3 px-8 py-4 bg-white text-black font-bold hover:bg-purple-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {formState === 'sending' ? (
                                        <Loader2 className="animate-spin" />
                                    ) : (
                                        <>
                                            SEND <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    </section>
  );
};