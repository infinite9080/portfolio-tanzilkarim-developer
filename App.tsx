import React, { useEffect, useRef, useState } from 'react';
import { Scene } from './components/Scene';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Loader } from './components/Loader';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate asset loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={mainRef} className="relative w-full min-h-screen bg-black text-white selection:bg-cyan-500 selection:text-black">
      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="fixed inset-0 z-0 pointer-events-none">
            <Scene />
          </div>
          
          <div className="relative z-10 flex flex-col">
            <Navbar />
            
            <main className="flex-grow">
              <Hero />
              <About />
              <Experience />
              <Skills />
              <Services />
              <Projects />
              <Contact />
            </main>

            <Footer />
          </div>
        </>
      )}
    </div>
  );
}