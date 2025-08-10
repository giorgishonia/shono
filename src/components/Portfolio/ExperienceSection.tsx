import { useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Building } from "lucide-react";
import useGsapReveal from "@/hooks/use-gsap-reveal";

const ExperienceSection = () => {
  const experiences = [
    {
      id: 1,
      title: "Full-Stack Developer",
      company: "EasyVent Startup",
      location: "Tbilisi, Georgia",
      period: "2023 - Present",
      type: "Part-time",
      description: "Leading frontend development for an innovative event management platform at university. Building responsive, interactive web applications with modern technologies and smooth animations.",
      achievements: [
        "Developed complete event booking system with real-time updates",
        "Implemented advanced animations using GSAP for enhanced UX",
        "Built responsive design system with Tailwind CSS",
        "Integrated Firebase for real-time data management and authentication"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "GSAP", "Tailwind CSS", "Firebase"]
    },
    {
      id: 2,
      title: "Freelance Web Developer",
      company: "Self-Employed",
      location: "Tbilisi, Georgia",
      period: "2022 - 2023",
      type: "Freelance",
      description: "Delivered custom web solutions for local businesses and international clients. Specialized in modern frontend frameworks and backend integration with focus on performance and SEO.",
      achievements: [
        "Successfully delivered 8+ client projects with 100% satisfaction rate",
        "Implemented SEO optimization resulting in 200% traffic increase",
        "Built e-commerce solutions with payment gateway integration",
        "Created responsive designs that work flawlessly across all devices"
      ],
      technologies: ["React", "Next.js", "TypeScript", "Node.js", "Python", "Supabase"]
    },
    {
      id: 3,
      title: "Junior Developer",
      company: "Personal Projects & Learning",
      location: "Remote",
      period: "2020 - 2022",
      type: "Self-Study",
      description: "Intensive self-directed learning phase focusing on mastering modern web development technologies. Completed comprehensive online curricula and built numerous practice projects.",
      achievements: [
        "Completed The Odin Project full-stack curriculum",
        "Earned Codecademy Pro certifications in JavaScript and React",
        "Built 15+ portfolio projects showcasing various technologies",
        "Achieved SoloLearn certifications in multiple programming languages"
      ],
      technologies: ["JavaScript", "React", "HTML", "CSS", "Git", "Node.js"]
    }
  ];

  const education = [
    {
      id: 1,
      degree: "Bachelor's in Business and Technology",
      school: "Business and Technical University (BTU)",
      location: "Tbilisi, Georgia",
      period: "2022 - Present (3rd Year)",
      description: "Combining business acumen with technical expertise. Actively involved in startup projects and technology innovation programs.",
      coursework: ["Software Engineering", "Database Design", "Business Analytics", "Project Management", "Entrepreneurship"]
    }
  ];

  const certifications = [
    "The Odin Project - Full Stack JavaScript Path (Completed)",
    "Codecademy Pro - Front-End Engineer Career Path",
    "Codecademy Pro - Full-Stack Engineer Career Path", 
    "SoloLearn - JavaScript Developer Certification",
    "SoloLearn - HTML & CSS Certification",
    "SoloLearn - React + Redux Certification"
  ];

  const recommendedCertifications = [
    "AWS Certified Cloud Practitioner - Great for cloud knowledge",
    "Google UX Design Professional Certificate - Enhances design skills",
    "Meta Front-End Developer Professional Certificate - Industry recognition",
    "Microsoft Azure Fundamentals - Cloud platform diversity",
    "freeCodeCamp Responsive Web Design - Additional portfolio boost"
  ];

  const sectionRef = useRef<HTMLElement>(null);
  useGsapReveal(sectionRef);

  return (
    <section id="experience" className="py-20 px-4" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16" data-reveal="up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience & <span className="text-gradient-primary">Education</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            My professional journey and continuous learning in frontend development
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Work Experience */}
          <div className="lg:col-span-2" data-reveal="stagger-up" data-reveal-stagger="0.1">
            <h3 className="text-2xl font-semibold mb-6 flex items-center">
              <Building className="w-6 h-6 text-primary mr-2" />
              Work Experience
            </h3>
            
            <div className="space-y-6" data-reveal="stagger-up" data-reveal-stagger="0.08">
              {experiences.map((exp, index) => (
                <Card 
                  key={exp.id} 
                  className="bg-gradient-card border-border/50 hover:border-primary/50 transition-smooth animate-fade-in-left"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-semibold text-primary mb-1">{exp.title}</h4>
                        <p className="text-lg font-medium mb-2">{exp.company}</p>
                        <div className="flex items-center text-muted-foreground text-sm space-x-4">
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {exp.period}
                          </span>
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                      <Badge variant="secondary" className="mt-2 sm:mt-0">
                        {exp.type}
                      </Badge>
                    </div>

                    <p className="text-muted-foreground mb-4">{exp.description}</p>

                    {/* Achievements */}
                    <div className="mb-4">
                      <h5 className="font-medium mb-2">Key Achievements:</h5>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex}>{achievement}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={techIndex} 
                          variant="outline"
                          className="text-xs border-primary/30 hover:bg-primary hover:text-primary-foreground transition-smooth"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="space-y-8" data-reveal="stagger-up" data-reveal-stagger="0.1">
            {/* Education */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Education</h3>
              {education.map((edu, index) => (
                <Card 
                  key={edu.id} 
                  className="bg-gradient-card border-border/50 animate-fade-in-right"
                  style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
                >
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-primary mb-1">{edu.degree}</h4>
                    <p className="font-medium mb-2">{edu.school}</p>
                    <div className="flex items-center text-muted-foreground text-sm mb-2">
                      <Calendar className="w-4 h-4 mr-1" />
                      {edu.period}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{edu.description}</p>
                    
                    <div>
                      <h5 className="text-sm font-medium mb-2">Relevant Coursework:</h5>
                      <div className="flex flex-wrap gap-1">
                        {edu.coursework.map((course, courseIndex) => (
                          <Badge 
                            key={courseIndex} 
                            variant="secondary" 
                            className="text-xs"
                          >
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Certifications</h3>
              <Card className="bg-gradient-card border-border/50 animate-fade-in-right" style={{ animationDelay: '0.5s' }}>
                <CardContent className="p-4">
                  <ul className="space-y-2">
                    {certifications.map((cert, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                        {cert}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Recommended Certifications */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Recommended Next Steps</h3>
              <Card className="bg-gradient-card border-border/50 animate-fade-in-right" style={{ animationDelay: '0.7s' }}>
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground mb-3">
                    To boost your portfolio and hiring potential:
                  </p>
                  <ul className="space-y-2">
                    {recommendedCertifications.map((cert, index) => (
                      <li key={index} className="flex items-start text-sm">
                        <div className="w-2 h-2 bg-accent rounded-full mr-3 mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground">{cert}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;