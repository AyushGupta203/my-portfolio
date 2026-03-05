export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">

          {/* Left — Story */}
          <div className="space-y-5">
            <h3 className="text-2xl font-semibold leading-snug">
              I write code that ships.
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              I'm a final-year B.Tech Computer Science student at Chandigarh
              Engineering College. While most people at my stage are still
              doing tutorial projects, I've been building and{" "}
              <span className="text-foreground font-medium">deploying real applications to AWS</span>{" "}
              — configuring VPCs, setting up CloudFront CDN, and serving
              users from edge locations.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              My E-Waste Center Locator uses the{" "}
              <span className="text-foreground font-medium">Haversine formula</span>{" "}
              for real-time geolocation distance, runs entirely client-side
              with no backend, and is served from AWS S3 + CloudFront with
              the Delhi edge location handling Chandigarh-region traffic.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              I also contributed to a production open-source Obsidian plugin —
              navigating an unfamiliar TypeScript codebase and delivering a
              clean refactor that met the maintainer's standards on the
              first try.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a href="#contact" className="cosmic-button">
                Hire Me
              </a>
              <a
                href="https://drive.google.com/file/d/1VIyeHTTLjIDeaOAUr66REe8dvn7EYlH3/view?usp=sharing"
                target="_blank"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 text-center"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Right — Info cards */}
          <div className="grid grid-cols-1 gap-5">

            <div className="gradient-border p-6 card-hover">
              <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">Currently</p>
              <p className="font-semibold text-foreground">Seeking entry-level Software Developer roles</p>
              <p className="text-sm text-muted-foreground mt-1">
                Ready to contribute to real products from day one — frontend, cloud deployment, or both.
              </p>
            </div>

            <div className="gradient-border p-6 card-hover">
              <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">Education</p>
              <p className="font-semibold">Chandigarh Engineering College, Jhanjeri</p>
              <p className="text-sm text-muted-foreground">B.Tech Computer Science & Engineering</p>
              <p className="text-sm text-muted-foreground">CGPA: 7.4 / 10 · 2022 – 2026</p>
            </div>

            <div className="gradient-border p-6 card-hover">
              <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">Certification</p>
              <p className="font-semibold">Cloud Computing using AWS</p>
              <p className="text-sm text-muted-foreground">E&ICT Academy, IIT Kanpur · Aug 2024</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
