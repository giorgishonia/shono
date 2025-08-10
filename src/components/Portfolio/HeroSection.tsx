import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import heroImage from "@/assets/hero-bg.png";
import gsap from "gsap";
import useGsapReveal from "@/hooks/use-gsap-reveal";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
   
  const particlesRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content entrance animation
      if (contentRef.current) {
        const tl = gsap.timeline();
        tl.fromTo(contentRef.current.children, 
          { 
            opacity: 0, 
            y: 100,
            scale: 0.8
          },
          { 
            opacity: 1, 
            y: 0,
            scale: 1,
            duration: 1.2, 
            stagger: 0.2,
            ease: "power3.out"
          }
        );
      }

      // Floating particles
      if (particlesRef.current) {
        const particles = Array.from(particlesRef.current.children);
        particles.forEach((particle, index) => {
          gsap.to(particle, {
            y: "random(-100, 100)",
            x: "random(-50, 50)",
            rotation: "random(-180, 180)",
            duration: "random(6, 12)",
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
            delay: index * 0.5
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useGsapReveal(sectionRef);

  return (
    <section 
      ref={sectionRef}
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.9)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: '50% 0%',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* Animated particles */}
      <div ref={particlesRef} className="absolute inset-0 opacity-40">
        <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-primary/20 rounded-full blur-3xl top-10 sm:top-20 left-10 sm:left-20"></div>
        <div className="absolute w-48 h-48 sm:w-64 sm:h-64 bg-accent/20 rounded-full blur-3xl top-40 sm:top-60 right-16 sm:right-32"></div>
        <div className="absolute w-60 h-60 sm:w-80 sm:h-80 bg-secondary/20 rounded-full blur-3xl bottom-10 sm:bottom-20 left-1/4 sm:left-1/3"></div>
      </div>

      <div ref={contentRef} className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto" data-reveal="stagger-up" data-reveal-stagger="0.15">
        {/* Main heading */}
        <div className="mb-8 lg:mb-12" data-reveal="up">
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 lg:mb-6 font-heading leading-tight" data-reveal="down" data-reveal-delay="0.05">
            <span className="text-foreground">Shono</span>
          </h1>
          <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-8 lg:mb-12 font-medium" data-reveal="up" data-reveal-delay="0.15">
            Full-Stack Developer | Turning Ideas Into Digital Reality
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center mb-12 lg:mb-16" data-reveal="stagger-up" data-reveal-stagger="0.12">
          <Button 
            variant="hero" 
            size="lg"
            onClick={() => scrollToSection('projects')}
            className="group text-lg px-8 py-4 hover:scale-105 transition-all duration-300"
          >
            View My Work
            <ArrowDown className="ml-2 group-hover:translate-y-1 transition-transform" />
          </Button>
          <Button 
            variant="glass" 
            size="lg"
            onClick={() => scrollToSection('contact')}
            className="text-lg px-8 py-4 hover:scale-105 transition-all duration-300"
          >
            Let's Connect
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 lg:space-x-8" data-reveal="stagger-up" data-reveal-stagger="0.1">
          <a 
            href="https://github.com/giorgishonia" 
            className="p-3 lg:p-4 glass rounded-full hover:shadow-glow transition-all duration-300 hover:scale-110"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="w-6 h-6 lg:w-7 lg:h-7" />
          </a>
          <a 
            href="https://www.linkedin.com/in/shono15" 
            className="p-3 lg:p-4 glass rounded-full hover:shadow-glow transition-all duration-300 hover:scale-110"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className="w-6 h-6 lg:w-7 lg:h-7" />
          </a>
          <a 
            href="mailto:harden13mf@gmail.com" 
            className="p-3 lg:p-4 glass rounded-full hover:shadow-glow transition-all duration-300 hover:scale-110"
          >
            <Mail className="w-6 h-6 lg:w-7 lg:h-7" />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button 
          onClick={() => scrollToSection('about')}
          className="text-muted-foreground hover:text-primary transition-smooth p-2"
        >
          <ArrowDown className="w-6 h-6 lg:w-8 lg:h-8" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;