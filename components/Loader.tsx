import React, { useMemo, useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Html, Stars, Float } from '@react-three/drei';
import * as THREE from 'three';

// Fix for missing JSX intrinsic elements definitions
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any;
      boxGeometry: any;
      meshBasicMaterial: any;
      group: any;
      color: any;
      ambientLight: any;
      pointLight: any;
      fog: any;
      lineBasicMaterial: any;
      circleGeometry: any;
    }
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any;
      boxGeometry: any;
      meshBasicMaterial: any;
      group: any;
      color: any;
      ambientLight: any;
      pointLight: any;
      fog: any;
      lineBasicMaterial: any;
      circleGeometry: any;
    }
  }
}

// --- Components ---

const Electron = ({ curve, speed, color }: { curve: THREE.Curve<THREE.Vector3>, speed: number, color: string }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [offset] = useState(() => Math.random());
  
  useFrame((state) => {
    if (meshRef.current && curve) {
      const t = (state.clock.getElapsedTime() * speed * 0.15 + offset) % 1;
      const point = curve.getPointAt(t);
      if (point) {
        meshRef.current.position.set(point.x, point.y, point.z);
        const s = 0.1 + Math.sin(state.clock.elapsedTime * 10) * 0.05;
        meshRef.current.scale.set(s, s, s);
      }
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[0.2, 0.2, 0.2]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
};

const CircuitTrack = ({ points }: { points: THREE.Vector3[] }) => {
  const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);
  const Line: any = 'line'; // Cast to any for TS

  return (
    <group>
      <Line geometry={geometry}>
        <lineBasicMaterial color="#4c1d95" transparent opacity={0.3} linewidth={1} />
      </Line>
      <mesh position={[points[0].x, points[0].y, points[0].z]}>
         <boxGeometry args={[0.08, 0.08, 0.08]} />
         <meshBasicMaterial color="#a855f7" />
      </mesh>
      <mesh position={[points[points.length - 1].x, points[points.length - 1].y, points[points.length - 1].z]}>
         <boxGeometry args={[0.08, 0.08, 0.08]} />
         <meshBasicMaterial color="#a855f7" />
      </mesh>
    </group>
  );
};

const SpaceCircuit = ({ count = 30 }: { count?: number }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
    }
  });

  const circuits = useMemo(() => {
    const temp = [];
    const colors = ['#22d3ee', '#a855f7', '#e879f9', '#ffffff'];

    for (let i = 0; i < count; i++) {
      const pathPoints: THREE.Vector3[] = [];
      let current = new THREE.Vector3(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15
      );
      pathPoints.push(current.clone());

      const segments = 4 + Math.floor(Math.random() * 4);
      let lastAxis = -1;

      for (let j = 0; j < segments; j++) {
        let axis = Math.floor(Math.random() * 3);
        while(axis === lastAxis) axis = Math.floor(Math.random() * 3);
        
        const dist = (Math.random() - 0.5) * 8;
        if (axis === 0) current.x += dist;
        else if (axis === 1) current.y += dist;
        else current.z += dist;

        pathPoints.push(current.clone());
        lastAxis = axis;
      }
      
      const curve = new THREE.CatmullRomCurve3(pathPoints, false, 'catmullrom', 0.05);
      temp.push({ points: pathPoints, curve, color: colors[Math.floor(Math.random() * colors.length)], speed: 0.2 + Math.random() * 0.4 });
    }
    return temp;
  }, [count]);

  return (
    <group ref={groupRef}>
      {circuits.map((data, i) => (
        <React.Fragment key={i}>
          <CircuitTrack points={data.points} />
          <Electron curve={data.curve} speed={data.speed} color={data.color} />
        </React.Fragment>
      ))}
    </group>
  );
};

const LoadingContent = () => {
    const [progress, setProgress] = useState(0);
    const [logs, setLogs] = useState<string[]>([]);
    
    const messages = useMemo(() => [
        "Initializing neural handshake...",
        "Loading quantum shaders...",
        "Resolving dependencies...",
        "Calibrating parallax sensors...",
        "Injecting neon plasma...",
        "Optimizing 3D viewport...",
        "Fetching portfolio data...",
        "System ready."
    ], []);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                // Random increment
                return Math.min(prev + Math.floor(Math.random() * 3) + 1, 100);
            });
        }, 30);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        // Add logs based on progress thresholds
        const threshold = Math.floor(progress / (100 / messages.length));
        if (messages[threshold] && !logs.includes(messages[threshold])) {
            setLogs(prev => [...prev.slice(-4), messages[threshold]]); // Keep last 5
        }
    }, [progress, messages, logs]);

    return (
        <Html center>
            <div className="w-[300px] md:w-[400px] flex flex-col items-center justify-center font-mono pointer-events-none select-none mix-blend-difference">
                {/* Main HUD */}
                <div className="relative w-full p-8 border border-white/20 bg-black/80 backdrop-blur-xl rounded-lg shadow-[0_0_50px_rgba(34,211,238,0.2)]">
                    
                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-purple-500"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-purple-500"></div>
                    
                    {/* Header */}
                    <div className="flex justify-between items-end mb-6 border-b border-white/10 pb-2">
                        <h1 className="text-3xl font-bold font-[Syncopate] tracking-widest text-white">
                            SYSTEM<span className="text-cyan-400">.OS</span>
                        </h1>
                        <span className="text-2xl font-bold text-cyan-400 animate-pulse">{progress}%</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-gray-800 mb-6 relative overflow-hidden">
                        <div 
                            className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-100 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    {/* Logs */}
                    <div className="h-24 flex flex-col justify-end space-y-1 overflow-hidden">
                        {logs.map((log, i) => (
                            <div key={i} className="text-xs text-cyan-200/70 truncate animate-in fade-in slide-in-from-left-2 duration-300">
                                <span className="text-purple-400 mr-2">root@dev:~$</span>
                                {log}
                            </div>
                        ))}
                        <div className="text-xs text-cyan-400 animate-pulse">_</div>
                    </div>
                </div>
            </div>
        </Html>
    );
}

const Rig = () => {
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, Math.sin(t * 0.2) * 2, 0.05);
        state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, Math.cos(t * 0.2) * 2, 0.05);
        state.camera.lookAt(0, 0, 0);
    });
    return null;
}

export const Loader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 bg-black">
      <Canvas>
        <Suspense fallback={null}>
            <PerspectiveCamera makeDefault position={[0, 0, 18]} fov={45} />
            <color attach="background" args={['#000000']} />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#a855f7" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#22d3ee" />
            <SpaceCircuit count={40} />
            <LoadingContent />
            <fog attach="fog" args={['#000000', 10, 50]} />
            <Rig />
        </Suspense>
      </Canvas>
    </div>
  );
};