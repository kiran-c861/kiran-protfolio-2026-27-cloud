import { motion } from "framer-motion";
import { ExternalLink, Github, Server, FileText, Globe2 } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { useRef, useState } from "react";

const PROJECTS = [
  {
    icon: Server,
    title: "Cloud-Based CRM System",
    desc: "Deployed a full CRM on AWS EC2 with MySQL, integrated S3 for secure storage and automated backups.",
    tech: ["AWS EC2", "S3", "MySQL", "HTML", "CSS", "JS"],
    status: "PRODUCTION",
    color: "from-primary to-destructive",
  },
  {
    icon: FileText,
    title: "Abhimo Appreciation Letter Generator",
    desc: "Dynamic letter generation platform with secure backend services and workflow automation.",
    tech: ["PHP", "MySQL", "AWS EC2"],
    status: "DEPLOYED",
    color: "from-accent to-neon-purple",
  },
  {
    icon: Globe2,
    title: "Portfolio Website with CI/CD",
    desc: "Responsive portfolio hosted on AWS S3 static hosting with GitHub Actions CI/CD pipeline.",
    tech: ["AWS S3", "GitHub Actions", "HTML", "CSS", "JS"],
    status: "AUTOMATED",
    color: "from-emerald-400 to-accent",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="03 // DEPLOYMENTS"
          title="Cloud Projects"
          subtitle="Real systems shipped to production."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        {/* Pipeline visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass-strong rounded-2xl p-6 overflow-hidden"
        >
          <div className="font-mono text-xs text-accent mb-4">/deployment-pipeline.yml</div>
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
            {["COMMIT", "BUILD", "TEST", "STAGE", "DEPLOY", "MONITOR"].map((step, i) => (
              <div key={step} className="flex items-center gap-2 min-w-fit">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-destructive grid place-items-center font-mono text-xs font-bold text-primary-foreground glow-aws">
                    {i + 1}
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground">{step}</span>
                </div>
                {i < 5 && (
                  <div className="relative w-12 h-px bg-border">
                    <motion.div
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-accent to-transparent"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: (typeof PROJECTS)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = project.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        setTilt({ rx: -y * 8, ry: x * 8 });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{ transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
      className="group glass-strong rounded-2xl p-6 relative overflow-hidden transition-transform"
    >
      <div
        className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${project.color} opacity-20 blur-3xl rounded-full group-hover:opacity-40 transition-opacity`}
      />
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} grid place-items-center glow-aws`}
          >
            <Icon className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="font-mono text-[10px] px-2 py-1 rounded-md bg-emerald-400/15 text-emerald-400 border border-emerald-400/30">
            ● {project.status}
          </span>
        </div>
        <h3 className="text-lg font-bold mb-2 leading-snug">{project.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.desc}</p>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[10px] px-2 py-1 rounded-md glass text-accent border border-accent/20"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <button className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-lg bg-gradient-to-br from-primary to-destructive text-primary-foreground hover:scale-[1.02] transition">
            <ExternalLink className="w-3.5 h-3.5" /> Live
          </button>
          <button className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-lg glass text-foreground hover:border-accent transition">
            <Github className="w-3.5 h-3.5" /> Code
          </button>
        </div>
      </div>
    </motion.div>
  );
}
