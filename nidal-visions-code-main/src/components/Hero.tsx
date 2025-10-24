import heroAvatar from "@/assets/hero-avatar.jpg";
import AnimatedBackground from "./AnimatedBackground";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center gradient-hero relative overflow-hidden">
      {/* 3D Animated Background */}
      <AnimatedBackground />

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              Hi, I'm <span className="gradient-text">Rehahla Nidal</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-6">
              Web Designer & Developer | Video Editor | Freelancer
            </p>
            <p className="text-lg text-foreground/70 max-w-2xl mb-8">
              I'm Rehahla Mondir, 19, a web developer and video editor. I design and build websites, create apps, Instagram filters, and edit videos, combining creativity and technical skills. I freelance and share my work to inspire others and deliver high-quality digital solutions.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a
                href="#projects"
                className="inline-block px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,200,255,0.5)] hover:scale-105"
              >
                See My Projects
              </a>
              <a
                href="#contact"
                className="inline-block px-8 py-4 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-lg font-semibold transition-all duration-300 hover:border-primary border-2 border-transparent"
              >
                Let's Connect
              </a>
            </div>
          </div>

          {/* Avatar Image */}
          <div className="flex-1 flex justify-center animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 rounded-full blur-3xl animate-glow-pulse"></div>
              <img
                src={heroAvatar}
                alt="Rehahla Nidal"
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-primary/50 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
