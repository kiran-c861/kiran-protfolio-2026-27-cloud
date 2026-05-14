import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const SKILLS = [
  { name: "AWS Cloud", level: 88, group: "cloud" },
  { name: "DevOps", level: 82, group: "cloud" },
  { name: "CI/CD", level: 80, group: "cloud" },
  { name: "Linux", level: 78, group: "cloud" },
  { name: "Networking", level: 72, group: "cloud" },
  { name: "Git & GitHub", level: 90, group: "cloud" },
  { name: "React", level: 85, group: "web" },
  { name: "JavaScript", level: 88, group: "web" },
  { name: "Python", level: 80, group: "web" },
  { name: "PHP", level: 72, group: "web" },
  { name: "MySQL", level: 82, group: "db" },
  { name: "MongoDB", level: 75, group: "db" },
  { name: "SQL", level: 84, group: "db" },
  { name: "Database Mgmt", level: 80, group: "db" },
];

const groupColor: Record<string, string> = {
  cloud: "from-primary to-destructive",
  web: "from-accent to-neon-purple",
  db: "from-emerald-400 to-accent",
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="02 // CAPABILITIES"
          title="Skills Dashboard"
          subtitle="Live proficiency telemetry across the stack."
        />

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Radar-like orbit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-6 relative overflow-hidden lg:row-span-2"
          >
            <div className="font-mono text-xs text-accent mb-4">/skill-orbit</div>
            <div className="relative aspect-square max-w-sm mx-auto">
              {[1, 2, 3, 4].map((r) => (
                <div
                  key={r}
                  className="absolute inset-0 rounded-full border border-accent/15"
                  style={{ inset: `${r * 10}%` }}
                />
              ))}
              <div className="absolute inset-[40%] rounded-full bg-gradient-to-br from-primary to-destructive grid place-items-center font-mono text-xs font-bold text-primary-foreground glow-aws">
                CORE
              </div>
              {SKILLS.slice(0, 10).map((s, i) => {
                const angle = (i / 10) * Math.PI * 2;
                const r = 42;
                const x = 50 + Math.cos(angle) * r;
                const y = 50 + Math.sin(angle) * r;
                return (
                  <motion.div
                    key={s.name}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 glass rounded-md px-2 py-1 font-mono text-[10px] hover:bg-accent/20 hover:text-accent transition"
                    style={{ left: `${x.toFixed(4)}%`, top: `${y.toFixed(4)}%` }}
                  >
                    {s.name}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Skill bars */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass rounded-2xl p-6"
          >
            <div className="font-mono text-xs text-accent mb-4">/proficiency.log</div>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {SKILLS.map((s, i) => (
                <div key={s.name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium">{s.name}</span>
                    <span className="font-mono text-xs text-muted-foreground">{s.level}%</span>
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: i * 0.04, ease: "easeOut" }}
                      className={`h-full bg-gradient-to-r ${groupColor[s.group]} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 grid grid-cols-3 gap-4"
          >
            <Stat value="14+" label="Tech in stack" color="text-accent" />
            <Stat value="3" label="Internships" color="text-primary" />
            <Stat value="5+" label="Certifications" color="text-emerald-400" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <div className="glass rounded-xl p-5 text-center">
      <div className={`text-3xl font-bold font-mono ${color}`}>{value}</div>
      <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider font-mono">
        {label}
      </div>
    </div>
  );
}
