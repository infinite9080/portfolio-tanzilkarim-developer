import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Monitor, Layers, Cpu, Globe, Smartphone, Rocket } from 'lucide-react';

const services = [
  {
    icon: <Monitor size={40} />,
    title: "Frontend Development",
    description: "Building responsive, pixel-perfect web applications with modern frameworks like React and Next.js."
  },
  {
    icon: <Layers size={40} />,
    title: "UI/UX Design",
    description: "Crafting intuitive user interfaces and seamless experiences that guide users effortlessly."
  },
  {
    icon: <Cpu size={40} />,
    title: "Creative Coding",
    description: "Interactive visuals, particle systems, and generative art using WebGL and Three.js."
  },
  {
    icon: <Globe size={40} />,
    title: "SEO Optimization",
    description: "Ensuring your digital presence is discoverable and performs flawlessly on search engines."
  },
  {
    icon: <Smartphone size={40} />,
    title: "Mobile First",
    description: "Optimized experiences for all devices, ensuring consistency from desktop to mobile."
  },
  {
    icon: <Rocket size={40} />,
    title: "Performance Tuning",
    description: "Optimizing load times, accessibility, and Core Web Vitals for maximum speed."
  }
];

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Scoped selector
      const q = gsap.utils.selector(sectionRef);
      
      gsap.from(q(".service-card"), {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-32 bg-zinc-900/30 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">OUR <span className="text-cyan-400">SERVICES</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card group p-8 bg-black/40 border border-white/5 hover:border-cyan-500/50 transition-all duration-300 rounded-xl overflow-hidden relative"
            >
              {/* Hover Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="text-cyan-400 mb-6 transform group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/5 to-transparent -mr-8 -mt-8 rounded-bl-full group-hover:from-cyan-500/20 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};