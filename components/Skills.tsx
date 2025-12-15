import React, { useState, useRef, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Text, Float, ContactShadows, PresentationControls, RoundedBox, Image } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

// --- Types & Data ---

interface SkillData {
  key: string;
  icon: string;
  label: string;
  description: string;
  color: string;
}

const skills: SkillData[] = [
  { 
    key: 'Q', 
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/512px-React-icon.svg.png', 
    label: 'React', 
    description: 'Building interactive UIs with modern component patterns, hooks, and virtual DOM diffing.', 
    color: '#61dafb' 
  },
  { 
    key: 'W', 
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Typescript_logo_2020.svg/512px-Typescript_logo_2020.svg.png', 
    label: 'TypeScript', 
    description: 'Ensuring type safety, scalability, and robust code architecture for enterprise apps.', 
    color: '#3178c6' 
  },
  { 
    key: 'E', 
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Nextjs-logo.svg/512px-Nextjs-logo.svg.png', 
    label: 'Next.js', 
    description: 'Production-grade React framework with SSR, SSG, and edge computing capabilities.', 
    color: '#ffffff' 
  },
  { 
    key: 'A', 
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Three.js_Icon.svg/512px-Three.js_Icon.svg.png', 
    label: 'Three.js', 
    description: 'Creating immersive 3D experiences, particle systems, and shaders directly in the browser.', 
    color: '#ffffff' 
  },
  { 
    key: 'S', 
    icon: 'https://avatars.githubusercontent.com/u/2321286?s=200&v=4', 
    label: 'GSAP', 
    description: 'High-performance professional web animation, timelines, and scroll-driven interactions.', 
    color: '#88ce02' 
  },
  { 
    key: 'D', 
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tailwind_CSS_Logo.svg/512px-Tailwind_CSS_Logo.svg.png', 
    label: 'Tailwind', 
    description: 'Rapid UI development with utility-first CSS methodology and design system integration.', 
    color: '#38bdf8' 
  },
  { 
    key: 'Z', 
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Node.js_logo.svg/512px-Node.js_logo.svg.png', 
    label: 'Node.js', 
    description: 'Asynchronous event-driven JavaScript runtime designed to build scalable network applications.', 
    color: '#339933' 
  },
  { 
    key: 'X', 
    icon: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png', 
    label: 'JavaScript', 
    description: 'The core language of the web. Mastering ES6+, closures, async/await, and the event loop.', 
    color: '#f7df1e' 
  },
  { 
    key: 'C', 
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/GraphQL_Logo.svg/512px-GraphQL_Logo.svg.png', 
    label: 'GraphQL', 
    description: 'A query language for your API, and a server-side runtime for executing queries using a type system.', 
    color: '#e10098' 
  },
];

// --- 3D Components ---

const KeyCap = ({ 
  data, 
  position, 
  active, 
  onClick 
}: { 
  data: SkillData, 
  position: [number, number, number], 
  active: boolean, 
  onClick: (s: SkillData) => void 
}) => {
  const capRef = useRef<THREE.Group>(null);
  const [hovered, setHover] = useState(false);

  // Pointer cursor logic
  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = 'pointer';
    } else {
      document.body.style.cursor = 'auto';
    }
  }, [hovered]);

  // Animate press state
  useEffect(() => {
    if (capRef.current) {
        gsap.to(capRef.current.position, {
            y: active ? -0.15 : 0,
            duration: 0.2,
            ease: "back.out(1.7)"
        });
    }
  }, [active]);

  const handlePointerDown = (e: any) => {
    e.stopPropagation();
    onClick(data);
    // Momentary press visual feedback
    if (capRef.current) {
        gsap.to(capRef.current.position, { 
            y: -0.2, 
            duration: 0.05, 
            yoyo: true, 
            repeat: 1 
        });
    }
  };

  return (
    <group position={position}>
       {/* Switch Base / Stem */}
       <mesh position={[0, -0.1, 0]}>
         <boxGeometry args={[0.5, 0.2, 0.5]} />
         <meshStandardMaterial color="#111" roughness={0.6} />
       </mesh>

       {/* Moving Keycap */}
       <group 
            ref={capRef} 
            onPointerDown={handlePointerDown}
            onPointerOver={() => setHover(true)} 
            onPointerOut={() => setHover(false)}
        >
         {/* Main Cap Shape */}
         <RoundedBox args={[0.85, 0.35, 0.85]} radius={0.05} smoothness={4}>
            <meshStandardMaterial 
                color={active ? data.color : (hovered ? '#3f3f46' : '#27272a')} 
                roughness={0.4}
                metalness={0.5}
                emissive={active ? data.color : '#000'}
                emissiveIntensity={active ? 0.5 : 0}
            />
         </RoundedBox>
         
         {/* Top Dish (Visual) */}
         <mesh position={[0, 0.18, 0]} rotation={[-Math.PI/2, 0, 0]}>
            <planeGeometry args={[0.6, 0.6]} />
            <meshBasicMaterial color="#000000" transparent opacity={0.2} />
         </mesh>

         {/* Icon */}
         <group position={[0, 0.181, 0]} rotation={[-Math.PI/2, 0, 0]}>
           <Image 
             url={data.icon} 
             transparent 
             scale={0.4}
             toneMapped={false}
             opacity={active ? 1 : 0.7}
             color={!active && !hovered ? '#888' : '#fff'} // Desaturate slightly when inactive
           />
         </group>

          {/* Label Corner */}
          <Text
            position={[0.3, 0.19, 0.3]}
            rotation={[-Math.PI / 2, 0, 0]}
            fontSize={0.06}
            color={active ? '#000' : '#a1a1aa'}
            anchorX="right"
            anchorY="bottom"
         >
            {data.label.toUpperCase()}
         </Text>
       </group>
    </group>
  );
}

const KeyboardDeck = ({ activeSkill, onSelect }: { activeSkill: string, onSelect: (s: SkillData) => void }) => {
    return (
        <group>
            {/* Chassis Body */}
            <RoundedBox args={[3.4, 0.6, 3.4]} radius={0.2} smoothness={4} position={[0, -0.6, 0]} receiveShadow>
                <meshStandardMaterial color="#09090b" roughness={0.2} metalness={0.8} />
            </RoundedBox>

            {/* Backplate */}
            <mesh position={[0, -0.28, 0]} rotation={[-Math.PI/2, 0, 0]}>
                <planeGeometry args={[3.2, 3.2]} />
                <meshStandardMaterial color="#18181b" metalness={0.9} roughness={0.1} />
            </mesh>

            {/* Keys Grid */}
            {skills.map((skill, i) => {
                const row = Math.floor(i / 3);
                const col = i % 3;
                // Center the 3x3 grid
                const x = (col - 1) * 1.05;
                const z = (row - 1) * 1.05;
                
                return (
                    <KeyCap 
                        key={skill.key}
                        data={skill}
                        position={[x, 0, z]}
                        active={activeSkill === skill.label}
                        onClick={onSelect}
                    />
                )
            })}
        </group>
    )
}

// --- Main UI Component ---

export const Skills: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillData>(skills[0]);

  return (
    <section id="skills" className="py-32 bg-black relative overflow-hidden flex flex-col items-center">
       {/* Background Elements */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            TECH <span className="text-cyan-400">STACK</span>
          </h2>
          <div className="flex items-center justify-center gap-2 text-gray-500 font-mono text-sm">
            <span className="animate-pulse">●</span>
            <span>SYSTEM_READY</span>
            <span className="opacity-50 mx-2">|</span>
            <span>INPUT_REQUIRED</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[600px]">
            
            {/* 3D Interactive Area */}
            <div className="w-full h-[500px] lg:h-[600px] relative order-2 lg:order-1">
                 {/* Keyboard Canvas */}
                <Canvas shadows camera={{ position: [0, 6, 6], fov: 35 }}>
                    <Suspense fallback={null}>
                        {/* Lighting Setup (Replaces Environment) */}
                        <ambientLight intensity={0.5} />
                        <spotLight 
                            position={[5, 10, 5]} 
                            angle={0.3} 
                            penumbra={1} 
                            intensity={20} 
                            castShadow 
                            shadow-mapSize={[1024, 1024]} 
                        />
                        <pointLight position={[-5, 5, -5]} color="#22d3ee" intensity={10} />
                        
                        <PresentationControls
                            rotation={[0, 0, 0]}
                            polar={[-Math.PI / 4, Math.PI / 4]}
                            azimuth={[-Math.PI / 4, Math.PI / 4]}
                            cursor={true}
                        >
                            <Float rotationIntensity={0.2} floatIntensity={0.5} speed={2}>
                                <group rotation={[Math.PI / 6, 0, 0]}>
                                    <KeyboardDeck 
                                        activeSkill={selectedSkill.label} 
                                        onSelect={(data) => setSelectedSkill(data)} 
                                    />
                                </group>
                            </Float>
                        </PresentationControls>
                        <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={15} blur={2} far={4} />
                    </Suspense>
                </Canvas>
                
                <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none text-white/20 text-xs font-mono">
                    [ DRAG TO ROTATE • CLICK KEY TO INSPECT ]
                </div>
            </div>

            {/* Info Display (Terminal Style) */}
            <div className="flex flex-col justify-center order-1 lg:order-2">
                <div className="bg-zinc-950 border border-white/10 rounded-lg p-1 backdrop-blur-md relative overflow-hidden shadow-2xl shadow-cyan-900/10">
                    
                    {/* Terminal Header */}
                    <div className="bg-zinc-900/80 p-3 flex items-center justify-between border-b border-white/5 rounded-t-md">
                         <div className="flex items-center gap-2">
                             <div className="w-3 h-3 rounded-full bg-red-500/80" />
                             <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                             <div className="w-3 h-3 rounded-full bg-green-500/80" />
                         </div>
                         <div className="text-xs font-mono text-gray-500">skill_inspector.exe</div>
                    </div>

                    {/* Terminal Body */}
                    <div className="p-8 relative min-h-[300px] flex flex-col justify-between">
                         {/* CRT Scanline */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,3px_100%] pointer-events-none z-10" />

                        <div className="space-y-6 relative z-20">
                            <div>
                                <h3 className="text-cyan-500 text-xs font-mono uppercase tracking-widest mb-2">
                                    SELECTED_MODULE
                                </h3>
                                <div className="text-5xl font-bold text-white tracking-tighter">
                                    {selectedSkill.label}
                                </div>
                            </div>

                            <div className="h-px w-full bg-gradient-to-r from-cyan-500/50 to-transparent my-4" />

                            <div>
                                <h3 className="text-gray-500 text-xs font-mono uppercase tracking-widest mb-3">
                                    DESCRIPTION
                                </h3>
                                <p key={selectedSkill.label} className="text-xl text-gray-300 font-light leading-relaxed animate-in fade-in slide-in-from-bottom-2 duration-300">
                                    <span className="text-cyan-400 font-mono mr-3">{'>'}</span>
                                    {selectedSkill.description}
                                </p>
                            </div>
                        </div>

                        {/* Footer Stats */}
                        <div className="mt-8 pt-6 border-t border-white/5 flex gap-6 relative z-20">
                            <div>
                                <div className="text-[10px] text-gray-500 font-mono uppercase">Proficiency</div>
                                <div className="text-cyan-400 font-mono text-lg">98%</div>
                            </div>
                            <div>
                                <div className="text-[10px] text-gray-500 font-mono uppercase">Projects</div>
                                <div className="text-purple-400 font-mono text-lg">24+</div>
                            </div>
                            <div className="ml-auto flex items-end">
                                 <span className="text-[10px] text-gray-600 font-mono">v2.4.0-stable</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};