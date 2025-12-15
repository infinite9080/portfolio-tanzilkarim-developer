import React, { useEffect, useRef, useState, useMemo } from 'react';
import gsap from 'gsap';
import { ExternalLink, Github } from 'lucide-react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import { useTexture, shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { Project } from '../types';

// --- Types & Data ---

const projects: Project[] = [
  {
    id: 1,
    title: "NEON NEXUS",
    category: "Immersive 3D Experience",
    description: "A futuristic landing page built with React Three Fiber and post-processing effects. Features interactive particles and scroll-based camera movements.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    tech: ["R3F", "WebGL", "React"],
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "E-COMMERCE DASH",
    category: "Web Application",
    description: "Full-stack dashboard with real-time data visualization, dark mode, and complex filtering systems. Optimized for performance and accessibility.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    tech: ["Next.js", "Tailwind", "D3.js"],
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "AGENCY PORTFOLIO",
    category: "Creative Website",
    description: "Award-winning portfolio site featuring smooth page transitions, custom cursor interactions, and GSAP timeline animations.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2069&auto=format&fit=crop",
    tech: ["GSAP", "Lenis", "React"],
    link: "#",
    github: "#"
  }
];

// --- Shaders & Materials ---

const ImageDistortionMaterial = shaderMaterial(
  {
    uTime: 0,
    uTexture: new THREE.Texture(),
    uHover: 0,
    uMouse: new THREE.Vector2(0, 0),
    uResolution: new THREE.Vector2(1, 1)
  },
  // Vertex Shader
  `
    varying vec2 vUv;
    uniform float uTime;
    uniform float uHover;

    void main() {
      vUv = uv;
      vec3 pos = position;
      
      // Subtle breathing effect
      pos.z += sin(pos.y * 5.0 + uTime) * 0.05 * uHover;
      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  // Fragment Shader
  `
    uniform float uTime;
    uniform sampler2D uTexture;
    uniform float uHover;
    varying vec2 vUv;

    void main() {
      vec2 uv = vUv;
      
      // Dynamic glitch wave
      float wave = sin(uv.y * 20.0 + uTime * 2.0) * 0.005 * uHover;
      
      // RGB Shift
      float shift = 0.02 * uHover;
      float r = texture2D(uTexture, uv + vec2(shift + wave, 0.0)).r;
      float g = texture2D(uTexture, uv + vec2(wave, 0.0)).g;
      float b = texture2D(uTexture, uv - vec2(shift - wave, 0.0)).b;
      
      vec3 color = vec3(r, g, b);
      
      // Scanline effect
      float scanline = sin(uv.y * 200.0 - uTime * 5.0) * 0.05;
      color -= scanline;
      
      // Vignette based on hover
      float dist = distance(uv, vec2(0.5));
      color *= 1.0 - (dist * 0.5 * (1.0 - uHover));

      gl_FragColor = vec4(color, 1.0);
    }
  `
);

extend({ ImageDistortionMaterial });

// Add type support for the custom material
declare global {
  namespace JSX {
    interface IntrinsicElements {
      imageDistortionMaterial: any;
      mesh: any;
      planeGeometry: any;
    }
  }
}

// --- 3D Components ---

const ProjectImage3D: React.FC<{ url: string }> = ({ url }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const texture = useTexture(url);
  const [hovered, setHover] = useState(false);

  useFrame((state, delta) => {
    if (materialRef.current) {
      // Continuous time update
      materialRef.current.uniforms.uTime.value += delta;
      
      // Smooth hover transition lerp
      materialRef.current.uniforms.uHover.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uHover.value,
        hovered ? 1 : 0,
        delta * 3
      );
    }
  });

  return (
    <mesh
      ref={meshRef}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
      scale={[5, 3.5, 1]} // Aspect ratio adjustment
    >
      <planeGeometry args={[1, 1, 32, 32]} />
      {/* @ts-ignore - Custom shader material */}
      <imageDistortionMaterial
        ref={materialRef}
        uTexture={texture}
        transparent
      />
    </mesh>
  );
};

// --- Helper Components ---

const ScrambleText: React.FC<{ text: string, className?: string }> = ({ text, className }) => {
  return <span className={`scramble-text ${className || ''}`} data-text={text}>{text}</span>;
}

// --- Main Component ---

export const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    
    const ctx = gsap.context(() => {
      // Use scoped selector for safety
      const q = gsap.utils.selector(sectionRef);

      // Card Animations
      const cards = q('.project-card-container');
      cards.forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse"
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out"
        });
      });

      // Scramble Text Animation
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
      const scrambleElements = q('.scramble-text');
      
      scrambleElements.forEach((el) => {
        const text = el.getAttribute('data-text') || "";
        
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 80%",
            },
            duration: 1.5,
            ease: "power2.inOut",
            onUpdate: function() {
                const progress = this.progress();
                el.innerText = text
                    .split("")
                    .map((char, index) => {
                        if (index < progress * text.length) {
                            return text[index];
                        }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("");
            }
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="py-32 relative bg-black z-20">
      {/* Section Background Accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-900/10 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="mb-24">
          <h2 ref={titleRef} className="text-5xl md:text-8xl font-bold tracking-tighter mb-4">
            SELECTED <br />
            <ScrambleText text="WORK_LOGS" className="text-cyan-400 font-mono tracking-tighter" />
          </h2>
          <div className="w-24 h-1 bg-cyan-500" />
        </div>

        <div className="flex flex-col gap-32">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className={`project-card-container flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center`}
            >
              {/* 3D Image Container */}
              <div className="w-full lg:w-3/5 aspect-[16/10] relative rounded-lg overflow-hidden border border-white/10 group">
                {/* Fallback/Loading bg */}
                <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
                    <span className="text-white/20 font-mono text-sm">LOADING_MODULE...</span>
                </div>
                
                <Canvas 
                   camera={{ position: [0, 0, 3], fov: 50 }}
                   className="w-full h-full cursor-pointer"
                   dpr={[1, 2]} // Performance optimization
                   gl={{ antialias: true, alpha: true }}
                >
                   <React.Suspense fallback={null}>
                      <ProjectImage3D url={project.image} />
                   </React.Suspense>
                </Canvas>

                {/* Overlay UI */}
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                    <div className="px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase text-cyan-400">
                        WEBGL_RENDER
                    </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="w-full lg:w-2/5 space-y-8 relative">
                {/* Decorative line */}
                <div className={`absolute top-0 ${index % 2 === 0 ? '-left-8' : '-right-8'} w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent hidden lg:block`} />

                <div className="space-y-4">
                    <div className="flex items-center gap-4 text-cyan-500 font-mono text-xs tracking-widest">
                        <span>0{index + 1}</span>
                        <span className="w-8 h-[1px] bg-cyan-900" />
                        <span>{project.category.toUpperCase()}</span>
                    </div>
                    
                    <h3 className="text-4xl md:text-5xl font-bold leading-tight group-hover:text-cyan-400 transition-colors duration-300">
                        {project.title}
                    </h3>
                </div>

                <p className="text-gray-400 text-lg leading-relaxed border-l-2 border-white/5 pl-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="px-4 py-2 bg-zinc-900 border border-white/5 text-xs font-mono uppercase tracking-wider text-gray-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-all cursor-default">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-8 pt-4">
                  <a href={project.link} className="flex items-center gap-2 text-white hover:text-cyan-400 transition-all uppercase font-bold text-sm tracking-widest group/link">
                    <span className="border-b border-transparent group-hover/link:border-cyan-400 pb-0.5">Live Demo</span>
                    <ExternalLink size={16} className="transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                  <a href={project.github} className="flex items-center gap-2 text-white hover:text-cyan-400 transition-all uppercase font-bold text-sm tracking-widest group/link">
                    <span className="border-b border-transparent group-hover/link:border-cyan-400 pb-0.5">Source</span>
                    <Github size={16} className="transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};