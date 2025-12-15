import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Palette, Terminal, Zap } from 'lucide-react';

export const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const ctx = gsap.context(() => {
      // Use scoped selector for safety
      const q = gsap.utils.selector(containerRef);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom 80%",
          toggleActions: "play none none reverse"
        }
      });

      // 1. Title Reveal
      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
      });

      // 2. Divider Line Animation
      // Scope with q()
      tl.from(q(".divider-line"), {
        scaleY: 0,
        transformOrigin: "top",
        duration: 1.5,
        ease: "power3.inOut"
      }, "-=0.5");

      // 3. Paragraphs Stagger
      // Scope with q()
      tl.from(q(".about-text p"), {
        x: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      }, "-=1");

      // 4. Stats Cards Stagger
      // Scope with q()
      tl.from(q(".stat-card"), {
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.5)"
      }, "-=0.5");

      // 5. Counter Animation
      const counters = q('.stat-value');
      counters.forEach((counter) => {
        const finalValue = parseInt(counter.getAttribute('data-value') || "0");
        if (!isNaN(finalValue) && statsRef.current) {
           gsap.to(counter, {
             innerText: finalValue,
             duration: 2,
             snap: { innerText: 1 },
             scrollTrigger: {
               trigger: statsRef.current,
               start: "top 80%",
             },
             onUpdate: function() {
               if(this.targets()[0]) {
                 this.targets()[0].innerHTML = Math.ceil(this.targets()[0].innerText) + '+';
               }
             }
           });
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { label: 'Years Experience', value: 5, icon: <Terminal size={24} /> },
    { label: 'Projects Shipped', value: 40, icon: <Code2 size={24} /> },
    { label: 'Happy Clients', value: 25, icon: <Palette size={24} /> },
    { label: 'Coffee Cups', value: 999, icon: <Zap size={24} />, isInfinite: true },
  ];

  return (
    <section id="about" ref={containerRef} className="py-32 relative overflow-hidden bg-black/50">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-[1fr_2px_1fr] gap-12 items-start">
          
          {/* Left Content */}
          <div className="about-text pt-8">
            <h2 ref={titleRef} className="text-5xl md:text-7xl font-bold mb-12 leading-none">
              BEYOND <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">BINARY</span>
            </h2>
            
            <div className="space-y-8 text-lg md:text-xl text-gray-400 font-light leading-relaxed">
              <p>
                <span className="text-white font-semibold">I don't just write code;</span> I architect digital experiences. 
                My journey began in graphic design, evolving into full-stack engineering—a path that allows me to bridge the gap between aesthetic vision and technical reality.
              </p>
              <p>
                My philosophy is rooted in <span className="text-cyan-400">performance-first design</span>. 
                Whether it's a high-frequency trading dashboard or an immersive WebGL portfolio, 
                I believe every interaction should feel instant and every pixel intentional.
              </p>
              <p className="flex items-center gap-4 text-white">
                <span className="w-12 h-[1px] bg-cyan-500"></span>
                Crafting the future of the web, one commit at a time.
              </p>
            </div>
          </div>

          {/* Center Divider */}
          <div className="hidden lg:block h-full w-[1px] bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent divider-line" />

          {/* Right Stats */}
          <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
            {stats.map((stat, i) => (
              <div 
                key={i} 
                className="stat-card group relative p-8 bg-zinc-900/40 border border-white/5 backdrop-blur-sm overflow-hidden hover:border-cyan-500/30 transition-colors duration-500"
              >
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="relative z-10">
                    <div className="mb-4 text-cyan-400 group-hover:scale-110 transition-transform duration-300 origin-left">
                        {stat.icon}
                    </div>
                    <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-mono flex items-baseline">
                        {stat.isInfinite ? (
                            '∞'
                        ) : (
                            <span className="stat-value" data-value={stat.value}>0</span>
                        )}
                    </div>
                    <div className="text-sm text-gray-500 uppercase tracking-widest font-medium">
                        {stat.label}
                    </div>
                </div>

                {/* Decorative Corners */}
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/20 group-hover:border-cyan-500 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/20 group-hover:border-cyan-500 transition-colors duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};