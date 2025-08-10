import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Code2, Palette, Zap, Users } from "lucide-react";
import useGsapReveal from "@/hooks/use-gsap-reveal";

const AboutSection = () => {
  const [skillsAnimated, setSkillsAnimated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  const skills = [
    { name: "React/Next.js", level: 90 },
    { name: "JavaScript/TypeScript", level: 88 },
    { name: "HTML/CSS", level: 95 },
    { name: "Node.js/Python", level: 82 },
    { name: "Firebase/Supabase", level: 85 },
    { name: "Git/Version Control", level: 90 }
  ];

  const technologies = [
    "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS",
    "Tailwind CSS", "GSAP", "Node.js", "Python", "Firebase", "Supabase",
    "Git", "GitHub", "Vercel", "Netlify", "Figma", "VS Code"
  ];

  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "I write maintainable, scalable code following best practices and modern patterns."
    },
    {
      icon: Palette,
      title: "Design Systems",
      description: "Creating consistent, accessible design systems that scale across applications."
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Optimizing for Core Web Vitals and delivering lightning-fast user experiences."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working effectively with designers, product managers, and backend developers."
    }
  ];

  useEffect(() => {
    // Skills bars animation - only once when skills come into view
    if (skillsRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !skillsAnimated) {
              setSkillsAnimated(true);
              observer.disconnect(); // Stop observing after animation
            }
          });
        },
        { threshold: 0.5 }
      );

      observer.observe(skillsRef.current);

      return () => observer.disconnect();
    }
  }, [skillsAnimated]);

  useGsapReveal(sectionRef);

  return (
    <section ref={sectionRef} id="about" className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-card relative overflow-hidden">
      <div className="mt-[30px] max-w-7xl mx-auto">
        <div className="text-center mb-10 lg:mb-12" data-reveal="up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 font-heading">
            About <span className="text-gradient-primary">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-10 lg:mb-12" data-reveal="stagger-up" data-reveal-stagger="0.12">
          {/* Personal Story */}
          <div className="space-y-4 lg:space-y-6">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-3 lg:mb-4">My Journey</h3>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed">
              My coding journey started 5 years ago with pure curiosity and has evolved into a 
              genuine passion for building innovative web solutions. I've mastered The Odin Project, 
              completed Codecademy's full curriculum, and earned certifications from SoloLearn, 
              while applying my skills in real startup environments.
            </p>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed">
              Based in Tbilisi, Georgia, I love solving complex problems with elegant code. 
              My experience ranges from startup development to comprehensive full-stack applications, 
              always focusing on performance, accessibility, and user experience.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4 mt-6 lg:mt-8" data-reveal="stagger-up" data-reveal-stagger="0.1">
              {highlights.map((highlight, index) => (
                <Card key={index} className="bg-gradient-card border-border/50 hover:border-primary/50 hover:shadow-glow transition-all duration-300 hover:scale-105">
                  <CardContent className="p-3 lg:p-4">
                    <highlight.icon className="w-6 h-6 lg:w-8 lg:h-8 text-primary mb-2 lg:mb-3" />
                    <h4 className="font-semibold mb-1 lg:mb-2 text-sm lg:text-base">{highlight.title}</h4>
                    <p className="text-xs lg:text-sm text-muted-foreground leading-relaxed">{highlight.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-4 lg:space-y-6" data-reveal="up">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-3 lg:mb-4">Skills & Expertise</h3>
            
            {/* Skill Bars */}
            <div ref={skillsRef} className="space-y-3 lg:space-y-4" data-reveal="stagger-up" data-reveal-stagger="0.08">
              {skills.map((skill, index) => (
                <div key={index} className="space-y-1 lg:space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium text-sm lg:text-base">{skill.name}</span>
                    <span className="text-muted-foreground text-xs lg:text-sm">{skill.level}%</span>
                  </div>
                  <div className="skill-bar h-2 lg:h-3">
                    <div 
                      className="skill-fill h-full"
                      style={{ 
                        width: skillsAnimated ? `${skill.level}%` : '0%',
                        transitionDelay: `${index * 0.1}s`,
                        transitionDuration: '1s'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Technologies */}
            <div className="mt-6 lg:mt-8">
              <h4 className="font-semibold mb-3 lg:mb-4 text-base lg:text-lg">Technologies I Work With</h4>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="bg-gradient-card hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105 cursor-default text-xs lg:text-sm px-2 py-1 lg:px-3 lg:py-1"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;