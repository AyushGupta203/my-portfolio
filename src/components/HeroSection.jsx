import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-8">

          <p className="text-sm uppercase tracking-widest text-primary font-semibold opacity-0 animate-fade-in">
            React Developer · AWS · Open Source
          </p>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            <span className="opacity-0 animate-fade-in-delay-1">Ayush</span>{" "}
            <span className="text-gradient opacity-0 animate-fade-in-delay-2">Gupta</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3 leading-relaxed">
            I build React.js apps and take them all the way to{" "}
            <span className="text-foreground font-semibold">production on AWS</span>
            {" "}— not just localhost.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 opacity-0 animate-fade-in-delay-4">
            <a href="#projects" className="cosmic-button">
              See My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
            >
              Get In Touch
            </a>
          </div>

          <div className="flex items-center justify-center gap-5 opacity-0 animate-fade-in-delay-4">
            <a href="https://github.com/AyushGupta203" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/ayush-gupta-939a902bb/" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="mailto:ayushgupta4265@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
              <Mail size={20} />
            </a>
          </div>

        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-xs text-muted-foreground mb-2 uppercase tracking-widest">Scroll</span>
        <ArrowDown className="h-4 w-4 text-primary" />
      </div>
    </section>
  );
};
