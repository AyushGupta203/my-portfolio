const skillGroups = [
  {
    category: "Frontend",
    color: "text-violet-400",
    skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    category: "Languages",
    color: "text-blue-400",
    skills: ["Java", "Python", "JavaScript"],
  },
  {
    category: "Cloud & DevOps",
    color: "text-orange-400",
    skills: ["AWS S3", "AWS CloudFront", "AWS EC2", "AWS VPC", "Nginx", "SSH"],
  },
  {
    category: "Database",
    color: "text-green-400",
    skills: ["SQL"],
  },
  {
    category: "Tools",
    color: "text-pink-400",
    skills: ["Git", "GitHub", "VS Code"],
  },
  {
    category: "Core Concepts",
    color: "text-yellow-400",
    skills: ["Data Structures & Algorithms", "OOP", "SDLC", "Problem Solving", "Computer Networks", "OS"],
  },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">

        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Technical <span className="text-primary">Skills</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          Every skill listed here is something I've actually used in a project or exam — nothing padded for show.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="bg-card rounded-lg p-6 card-hover shadow-xs">
              <h3 className={`text-xs font-bold uppercase tracking-widest mb-4 ${group.color}`}>
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm rounded-md bg-secondary text-foreground border border-border"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Cert highlight */}
        <div className="mt-10 gradient-border p-6 card-hover max-w-2xl mx-auto text-center">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">
            Certification
          </p>
          <p className="text-lg font-semibold">Cloud Computing using AWS</p>
          <p className="text-muted-foreground text-sm mt-1">
            E&ICT Academy, IIT Kanpur · MeitY & IIT Kanpur Joint Initiative · Aug 2024
          </p>
          <a
            href="https://drive.google.com/file/d/1VIyeHTTLjIDeaOAUr66REe8dvn7EYlH3/view?usp=sharing"
            target="_blank"
            className="inline-block mt-4 px-5 py-2 text-sm rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors"
          >
            View Certificate →
          </a>
        </div>

      </div>
    </section>
  );
};
