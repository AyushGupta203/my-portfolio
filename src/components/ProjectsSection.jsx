import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Akky.ai — Movie Booking App",
    date: "2024",
    team: null,
    stack: ["React.js", "React Router", "JavaScript", "CSS3", "Vercel"],
    summary:
      "A full-featured movie ticket booking web app — browse movies, pick showtimes, select seats, pay, and track booking history. Deployed live on Vercel.",
    highlights: [
      "Built an interactive seat selection system with 3 pricing tiers — Regular (₹200), Premium (₹300), and Recliner (₹400) — with real-time total calculation as seats are toggled.",
      "Built a chatbot that guides users through the entire booking flow conversationally — movie selection, showtime, seat count — using state-driven logic with no external AI API.",
      "Implemented a full booking history page using localStorage, so users can revisit past bookings across sessions.",
    ],
    demoUrl: "https://akky-ai.vercel.app/",
    githubUrl: "https://github.com/AyushGupta203/akky.ai-main",
    image: "/SS.png",
    accentColor: "from-blue-500/20 to-indigo-500/10",
  },
  {
    title: "E-Waste Center Locator",
    date: "Dec 2025",
    team: "Team of 4",
    stack: ["React.js", "React-Leaflet", "JavaScript", "CSS3", "AWS S3", "CloudFront"],
    summary:
      "A production React.js app that helps users in the Chandigarh Tri-City region find authorized e-waste recycling centers — with real-time distance, maps, and zero backend.",
    highlights: [
      "Implemented the Haversine formula to calculate live distances between the user's GPS location and all 7 centers — enabling a sort-by-nearest feature via the Browser Geolocation API.",
      "Built a fully client-side filter and search layer supporting queries by city, facility type, and accepted material — no server, no API calls.",
      "Deployed to AWS S3 with CloudFront CDN configured to serve assets from the Delhi edge location, measurably reducing load latency for Chandigarh-region users.",
    ],
    demoUrl: null,
    githubUrl: "https://github.com/AyushGupta203/e-waste-locator",
    image: "/image.png",
    accentColor: "from-emerald-500/20 to-cyan-500/10",
  },
  {
    title: "Open Source Contribution",
    date: "Jan 2026",
    team: null,
    stack: ["TypeScript", "Obsidian Plugin API", "Refactoring"],
    summary:
      "Contributed to obsidian-steamgriddb — a real, production Obsidian plugin with active users. Improved the codebase's maintainability with a clean refactor.",
    highlights: [
      "Navigated an entirely unfamiliar TypeScript codebase and identified a large component that had grown beyond a single responsibility.",
      "Extracted its logic into 2 well-named module files, improving readability and making future debugging significantly easier.",
      "Pull request was accepted and merged by the maintainer on the first submission.",
    ],
    demoUrl: null,
    githubUrl: "https://github.com/abduznik/obsidian-steamgriddb/pull/6",
    image: null,
    accentColor: "from-violet-500/20 to-pink-500/10",
  },
  {
    title: "Secured Web Server on AWS",
    date: "Jul–Aug 2024",
    team: "Independent",
    stack: ["AWS EC2", "AWS VPC", "Nginx", "Linux", "SSH"],
    summary:
      "Built a production-grade AWS environment from scratch as part of the IIT Kanpur Cloud Computing program — no templates, no wizards, no guided clicks.",
    highlights: [
      "Designed and configured a custom VPC with a public subnet, Internet Gateway, and route tables entirely from scratch.",
      "Launched an EC2 instance, secured it with SSH key-pair authentication, and installed Nginx to serve a static web application.",
      "Cloned the project repository from GitHub and deployed it live on the EC2 server — a full deployment pipeline set up manually.",
    ],
    demoUrl: null,
    githubUrl: "https://github.com/AyushGupta203",
    image: null,
    accentColor: "from-orange-500/20 to-yellow-500/10",
  },
];

const ProjectImage = ({ image, accentColor, title }) => {
  if (image) {
    return (
      <div className="h-44 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }
  return (
    <div className={`h-44 bg-gradient-to-br ${accentColor} flex items-center justify-center`}>
      <span className="text-3xl font-bold text-primary/30 tracking-tighter select-none">
        {title.split(" ").map(w => w[0]).join("")}
      </span>
    </div>
  );
};

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">

        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Four projects. Each one shipped, deployed, and built to solve a real problem.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group bg-card rounded-xl overflow-hidden shadow-xs card-hover flex flex-col"
            >
              <ProjectImage image={project.image} accentColor={project.accentColor} title={project.title} />

              <div className="p-6 flex flex-col flex-1">

                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-muted-foreground">{project.date}</span>
                  {project.team && (
                    <span className="text-xs text-muted-foreground">{project.team}</span>
                  )}
                </div>

                <h3 className="text-lg font-bold mb-2">{project.title}</h3>

                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.summary}
                </p>

                <ul className="space-y-2 mb-5 flex-1">
                  {project.highlights.map((point, j) => (
                    <li key={j} className="flex gap-2 text-xs text-muted-foreground leading-relaxed">
                      <span className="text-primary mt-0.5 shrink-0">→</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs rounded-md bg-secondary border border-border text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-2 border-t border-border">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github size={14} /> GitHub
                    </a>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/AyushGupta203"
            target="_blank"
            className="cosmic-button inline-flex items-center gap-2"
          >
            <Github size={16} /> View All on GitHub
          </a>
        </div>

      </div>
    </section>
  );
};
