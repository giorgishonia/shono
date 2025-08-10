import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/giorgishonia",
      label: "GitHub"
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/shono15",
      label: "LinkedIn"
    },
        {
          icon: Mail,
          href: "mailto:harden13mf@gmail.com",
          label: "Email"
        }
  ];

  const quickLinks = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" }
  ];

  const scrollToSection = (sectionId: string) => {
    document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-background border-t border-border/50">
      {/* Back to top button */}
      <div className="absolute -top-6 right-8">
        <Button
          variant="hero"
          size="icon"
          onClick={scrollToTop}
          className="rounded-full shadow-glow"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand & Description */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gradient-primary">
              &lt;/Shono&gt;
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Full-stack developer from Tbilisi, Georgia, specializing in modern 
              web technologies and turning creative ideas into digital reality.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 glass rounded-full hover:shadow-glow transition-smooth hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-smooth"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold">Let's Connect</h4>
            <div className="space-y-2 text-muted-foreground">
              <p>Tbilisi, Georgia</p>
              <p>harden13mf@gmail.com</p>
              <p>+995 597 900 467</p>
            </div>
            <div className="flex items-center space-x-1 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-muted-foreground">Available for work</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <p className="text-sm text-muted-foreground flex items-center">
            © {currentYear} Made with 
            <Heart className="w-4 h-4 mx-1 text-red-500" />
            by Giorgi Shonia
          </p>
          
          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
            <button 
              onClick={() => scrollToSection('#hero')}
              className="hover:text-primary transition-smooth"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => scrollToSection('#hero')}
              className="hover:text-primary transition-smooth"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      {/* Removed decorative spheres to fix overflow issues */}
    </footer>
  );
};

export default Footer;