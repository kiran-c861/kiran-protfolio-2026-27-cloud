import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const EXP = [
  {
    company: "Abhimo Technologies Pvt Ltd",
    role: "Cloud & Full Stack Intern",
    points: [
      "AWS EC2 deployments",
      "Backend integration",
      "Cloud hosting & workflows",
      "Billing systems & resume builders",
    ],
    accent: "from-primary to-destructive",
  },
  {
    company: "Cognifyz Technologies",
    role: "Cloud & Web Development Intern",
    points: ["Cloud-deployed web apps", "Frontend + API integration", "Performance tuning"],
    accent: "from-accent to-neon-purple",
  },
  {
    company: "SystemTron",
    role: "Web Developer & SQL Intern",
    points: [
      "Database modeling & queries",
      "Responsive UI development",
      "Bug fixes & feature work",
    ],
    accent: "from-emerald-400 to-accent",
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          tag="04 // CAREER LOG"
          title="Experience Timeline"
          subtitle="Operational history across cloud & full-stack teams."
        />

        <div className="relative">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent/40 to-transparent" />
          <div className="space-y-10">
            {EXP.map((e, i) => (
              <motion.div
                key={e.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative grid sm:grid-cols-2 gap-4 ${i % 2 ? "sm:[&>*:first-child]:col-start-2" : ""}`}
              >
                <div className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-accent glow-cyan animate-pulse-glow" />
                <div className={`pl-12 sm:pl-0 ${i % 2 ? "sm:pl-12" : "sm:pr-12 sm:text-right"}`}>
                  <div className="glass-strong rounded-2xl p-6 inline-block text-left w-full hover:border-accent transition relative overflow-hidden">
                    <div
                      className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${e.accent} opacity-20 blur-2xl rounded-full`}
                    />
                    <div className="relative">
                      <div className="flex items-center gap-2 font-mono text-xs text-accent mb-2">
                        <Briefcase className="w-3 h-3" /> {e.role}
                      </div>
                      <h3 className="text-lg font-bold mb-3">{e.company}</h3>
                      <ul className="space-y-1.5 text-sm text-muted-foreground">
                        {e.points.map((p) => (
                          <li key={p} className="flex items-start gap-2">
                            <span className="text-accent mt-1">▸</span>
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
