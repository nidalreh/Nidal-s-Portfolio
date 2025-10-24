import { Briefcase } from "lucide-react";
import { Card } from "@/components/ui/card";
import AnimatedProgress from "./AnimatedProgress";

const experiences = [
  {
    role: "Designer",
    company: "Freelancer",
    period: "2018-2021",
    description: "Created simple logos and music covers for various clients",
  },
  {
    role: "Video Editor",
    company: "Freelancer",
    period: "2022-2025",
    description: "Produced short-form reels, podcasts, and music videos",
  },
  {
    role: "Web Developer",
    company: "ExonRise",
    period: "2022-2025",
    description: "Front-end & Back-end development for web applications",
  },
];

const skills = [
  { name: "Front-end Development", value: 95 },
  { name: "Back-end Development", value: 75 },
  { name: "Video Editing", value: 90 },
  { name: "JavaScript", value: 70 },
  { name: "Content Creation", value: 92 },
  { name: "Design", value: 80 },
  { name: "Leadership", value: 85 },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6 bg-secondary/30">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text animate-fade-in">
          Experience & Skills
        </h2>
        <p className="text-center text-muted-foreground mb-16 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          My professional journey and expertise
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Experience Timeline */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 animate-slide-in-right">
              <Briefcase className="text-primary" />
              Professional Experience
            </h3>
            {experiences.map((exp, index) => (
              <Card
                key={index}
                className="glass-card p-6 hover:border-primary/50 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-xl font-bold">{exp.role}</h4>
                  <span className="text-sm text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {exp.period}
                  </span>
                </div>
                <p className="text-muted-foreground font-medium mb-2">{exp.company}</p>
                <p className="text-foreground/70">{exp.description}</p>
              </Card>
            ))}
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold mb-6 animate-slide-in-right" style={{ animationDelay: "0.2s" }}>
              Skills & Expertise
            </h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${(index + 3) * 0.1}s` }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-primary font-bold">{skill.value}%</span>
                  </div>
                  <AnimatedProgress value={skill.value} delay={index * 100} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
