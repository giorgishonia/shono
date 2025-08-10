import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Filter } from "lucide-react";
import project1 from "@/assets/project1.png";
import project2 from "@/assets/project2.png";
import project3 from "@/assets/project3.png";
import useGsapReveal from "@/hooks/use-gsap-reveal";

const ProjectsSection = () => {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Manganime - Manga & Comics Platform",
      description: "A modern manga and comics platform built with Next.js, Supabase, and Framer Motion. Features include a custom manga library, integrated reader, discussion system, emoji reactions, advanced search, dark/light mode, user authentication, admin dashboard, and PWA support.",
      image: project1,
      technologies: ["Next.js 13", "Supabase", "Framer Motion", "Tailwind CSS", "Zustand", "React Hook Form", "Zod", "Shadcn/ui"],
      category: "web",
      liveUrl: "https://manga-orcin-xi.vercel.app",
      githubUrl: "https://github.com/giorgishonia/mangacom.ge",
      featured: true
    },
    {
      id: 2,
      title: "Solo Leveling System - Life Tracker",
      description: "A highly complex Life tracking system inspired by Solo Leveling, built with vanilla JavaScript, HTML, CSS, and Firebase. Features advanced workout tracking, progress monitoring, and a unique leveling system with over 15,000 lines of code.",
      image: project2,
      technologies: ["JavaScript", "HTML", "CSS", "Firebase", "REST API"],
      category: "web",
      liveUrl: "https://solo-system.vercel.app",
      githubUrl: "https://github.com/giorgishonia/solo-system",
      featured: true
    },
    {
      id: 3,
      title: "Manga Translator - AI-Powered Translation Engine",
      description: "A highly complex Python application that translates manga, comics, and images using advanced AI/ML technology. Features bulk translation processing (up to 2000+ pages in one session), multi-language support, OCR text extraction, and batch export capabilities. Can handle entire manga series with 40+ pages per chapter.",
      image: project3,
      technologies: ["Python", "LLMs (GPT-4o)", "OCR", "Inpainting", "Machine Translation", "Image Processing", "AI/ML"],
      category: "ai",
      githubUrl: "https://github.com/giorgishonia/manga-translator",
      featured: true
    }
  ];

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "web", label: "Web Apps" },
    { id: "mobile", label: "Mobile Apps" },
    { id: "featured", label: "Featured" }
  ];

  const filteredProjects = projects.filter(project => {
    if (filter === "all") return true;
    if (filter === "featured") return project.featured;
    return project.category === filter;
  });

  const sectionRef = useRef<HTMLElement>(null);
  useGsapReveal(sectionRef);

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-hero" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16" data-reveal="up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient-primary">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            A selection of recent projects that showcase my skills in modern web development, 
            user experience design, and problem-solving.
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-8" data-reveal="stagger-up" data-reveal-stagger="0.08">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={filter === category.id ? "hero" : "glass"}
                size="sm"
                onClick={() => setFilter(category.id)}
                className="group"
              >
                <Filter className="w-4 h-4 mr-2" />
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-reveal="stagger-up" data-reveal-stagger="0.12">
          {filteredProjects.map((project, index) => (
            <Card 
              key={project.id} 
              className="group bg-gradient-card border-border/50 hover:border-primary/50 transition-smooth hover:shadow-glow overflow-hidden animate-fade-in-up flex flex-col"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Project Links */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.liveUrl && (
                    <a 
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 glass rounded-full hover:shadow-glow transition-smooth"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <a 
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 glass rounded-full hover:shadow-glow transition-smooth"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>

                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-gradient-primary text-white border-0">
                      Featured
                    </Badge>
                  </div>
                )}
              </div>

                             <CardContent className="p-6 flex flex-col">
                 <div>
                   <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-smooth">
                     {project.title}
                   </h3>
                   <p className="text-muted-foreground mb-4 line-clamp-3">
                     {project.description}
                   </p>

                   {/* Technologies */}
                   <div className="flex flex-wrap gap-2 mb-4">
                     {project.technologies.map((tech, techIndex) => (
                       <Badge 
                         key={techIndex} 
                         variant="secondary"
                         className="text-xs bg-muted/50 hover:bg-primary hover:text-primary-foreground transition-smooth"
                       >
                         {tech}
                       </Badge>
                     ))}
                   </div>
                 </div>

                 {/* Action Buttons - Always at bottom */}
                 <div className="flex gap-2 pt-4">
                   {project.liveUrl && (
                     <Button 
                       variant="outline" 
                       size="sm" 
                       className="flex-1"
                       asChild
                     >
                       <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                         <ExternalLink className="w-4 h-4 mr-2" />
                         Live Demo
                       </a>
                     </Button>
                   )}
                   <Button 
                     variant={project.liveUrl ? "ghost" : "outline"}
                     size="sm"
                     className={project.liveUrl ? "" : "flex-1"}
                     asChild
                   >
                     <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                       <Github className="w-4 h-4 mr-2" />
                       {project.liveUrl ? "" : "View Code"}
                     </a>
                   </Button>
                 </div>
               </CardContent>
            </Card>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg" 
            className="group"
            onClick={() => window.open('https://github.com/giorgishonia?tab=repositories', '_blank')}
          >
            View All Projects
            <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;