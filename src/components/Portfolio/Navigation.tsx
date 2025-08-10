import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import gsap from "gsap";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen && mobileMenuRef.current) {
      gsap.fromTo(mobileMenuRef.current, 
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
      );
    }
  }, [isOpen]);

  const navItems = [
    { href: "#hero", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      <nav 
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'glass backdrop-blur-xl shadow-elegant border-b border-white/10' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button 
              onClick={() => scrollToSection('#hero')}
              className="hover:scale-110 transition-all duration-300"
            >
              <img 
                src="/src/assets/sg-logo.png" 
                alt="SG Logo" 
                className="h-8 invert w-auto"
              />
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-12">
              {navItems.map((item, index) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="relative text-muted-foreground hover:text-primary transition-all duration-300 font-medium text-lg group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
            </div>

            {/* Desktop Social Links */}
            <div className="hidden lg:flex items-center space-x-3">
              <a 
                href="https://github.com/giorgishonia"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-full hover:shadow-glow transition-all duration-300 hover:scale-110"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/shono15"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-full hover:shadow-glow transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <Button 
                variant="hero" 
                size="lg"
                onClick={() => scrollToSection('#contact')}
                className="ml-4 hover:scale-105 transition-all duration-300"
              >
                <Mail className="w-4 h-4 mr-2" />
                Hire Me
              </Button>
            </div>

            {/* Hamburger Menu Button */}
            <button
              className="lg:hidden relative w-8 h-8 flex flex-col justify-center items-center space-y-1.5 group"
              onClick={() => setIsOpen(!isOpen)}
            >
              <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 transform-gpu ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 transform-gpu ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div 
            ref={mobileMenuRef}
            className="lg:hidden absolute top-full left-0 right-0 glass backdrop-blur-xl border-b border-white/10 shadow-elegant"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
              <div className="space-y-6">
                {navItems.map((item, index) => (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className="block w-full text-left text-2xl font-medium text-muted-foreground hover:text-primary transition-all duration-300 py-3"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {item.label}
                  </button>
                ))}
                
                <div className="pt-6 border-t border-border/50">
                  <div className="flex justify-center space-x-6 mb-6">
                    <a 
                      href="https://github.com/giorgishonia"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 glass rounded-full hover:shadow-glow transition-all duration-300 hover:scale-110"
                    >
                      <Github className="w-6 h-6" />
                    </a>
                    <a 
                      href="https://www.linkedin.com/in/shono15"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 glass rounded-full hover:shadow-glow transition-all duration-300 hover:scale-110"
                    >
                      <Linkedin className="w-6 h-6" />
                    </a>
                  </div>
                  
                  <Button 
                    variant="hero" 
                    size="lg"
                    className="w-full text-lg py-4"
                    onClick={() => scrollToSection('#contact')}
                  >
                    <Mail className="w-5 h-5 mr-3" />
                    Let's Work Together
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-background/90 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Navigation;