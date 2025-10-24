import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";

const projects = [
  {
    title: "To-Do List App",
    description: "A modern task management application with real-time updates and intuitive UI",
    tags: ["React", "TypeScript", "Tailwind"],
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    title: "Instagram Filters",
    description: "Custom AR filters for Instagram with engaging visual effects",
    tags: ["Spark AR", "JavaScript", "3D"],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    title: "Video Editing Projects",
    description: "Professional video editing for reels, podcasts, and music videos",
    tags: ["Premiere Pro", "After Effects", "DaVinci"],
    gradient: "from-orange-500 to-red-500"
  },
  {
    title: "Personal Portfolio",
    description: "This very portfolio showcasing modern web design and smooth animations",
    tags: ["React", "Vite", "Animations"],
    gradient: "from-green-500 to-teal-500"
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text animate-fade-in">
          Featured Projects
        </h2>
        <p className="text-center text-muted-foreground mb-12 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          A showcase of my recent work and creative projects
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group glass-card hover:border-primary/50 transition-all duration-500 overflow-hidden cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-6">
                <div className={`h-2 w-20 bg-gradient-to-r ${project.gradient} rounded-full mb-4 group-hover:w-full transition-all duration-500`}></div>
                
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center text-primary group-hover:translate-x-2 transition-transform duration-300">
                  <span className="mr-2">View Project</span>
                  <ExternalLink size={16} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
