import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    company: "TechNova Solutions",
    role: "Senior Frontend Engineer",
    period: "2021 - Present",
    description: "Leading the frontend team in rebuilding the core product dashboard using Next.js and Micro-frontends. Improved load time by 40%."
  },
  {
    company: "Creative Pulse Agency",
    role: "Creative Developer",
    period: "2019 - 2021",
    description: "Developed award-winning immersive campaign sites for major brands like Nike and Spotify using WebGL and GSAP."
  },
  {
    company: "StartUp Inc.",
    role: "Full Stack Developer",
    period: "2017 - 2019",
    description: "Built and scaled the MVP from 0 to 100k users. Handled both React frontend and Node.js backend architecture."
  }
];

export const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    
    const ctx = gsap.context(() => {
      // Scoped selector
      const q = gsap.utils.selector(sectionRef);

      // Line drawing animation
      gsap.from(q(".timeline-line"), {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 80%",
          scrub: 1,
        },
        height: 0,
        ease: "none"
      });

      // Item fading
      const items = q('.timeline-item');
      items.forEach((item: any) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse"
          },
          x: item.classList.contains('left-item') ? -50 : 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out"
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-32 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">WORK <span className="text-cyan-400">HISTORY</span></h2>
            <p className="text-gray-400 max-w-xl mx-auto">My professional journey through the digital landscape.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 w-[2px] h-full bg-gradient-to-b from-cyan-500 via-purple-500 to-transparent timeline-line transform md:-translate-x-1/2 ml-4 md:ml-0" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div 
                key={index} 
                className={`timeline-item flex flex-col md:flex-row gap-8 relative ${index % 2 === 0 ? 'md:flex-row-reverse left-item' : 'right-item'}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-black border-2 border-cyan-400 rounded-full transform translate-x-[9px] md:-translate-x-1/2 mt-1.5 z-10 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />

                {/* Content */}
                <div className="md:w-1/2 pl-12 md:pl-0">
                    <div className={`bg-zinc-900/50 border border-white/10 p-6 rounded-lg hover:border-cyan-500/50 transition-colors duration-300 ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                        <div className="flex items-center gap-3 text-cyan-400 mb-2 text-sm font-mono tracking-wider uppercase">
                            <Briefcase size={16} />
                            {exp.period}
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                        <div className="text-purple-400 font-medium mb-4">{exp.company}</div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            {exp.description}
                        </p>
                    </div>
                </div>
                
                {/* Empty Space for Grid Alignment */}
                <div className="md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};