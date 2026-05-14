import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const CERTS = [
  {
    name: "AWS DevOps Engineer Professional",
    issuer: "Amazon Web Services",
    color: "from-primary to-destructive",
  },
  {
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    color: "from-primary to-destructive",
  },
  {
    name: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    color: "from-accent to-neon-purple",
  },
  { name: "MERN Stack", issuer: "Full Stack Development", color: "from-emerald-400 to-accent" },
  { name: "JavaScript", issuer: "Programming", color: "from-yellow-400 to-primary" },
  { name: "SQL & Data Science", issuer: "Data Engineering", color: "from-accent to-emerald-400" },
];

export function Certifications() {
  return (
    <section id="certs" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="05 // CREDENTIALS"
          title="Certifications"
          subtitle="Verified achievements across cloud and engineering."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTS.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="group glass-strong rounded-2xl p-5 relative overflow-hidden"
            >
              <div
                className={`absolute -top-16 -right-16 w-40 h-40 bg-gradient-to-br ${c.color} opacity-15 blur-3xl rounded-full group-hover:opacity-30 transition`}
              />
              <div className="relative flex items-start gap-4">
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${c.color} grid place-items-center shrink-0 glow-aws`}
                >
                  <ShieldCheck className="w-7 h-7 text-primary-foreground" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-emerald-400 mb-1 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />{" "}
                    VERIFIED
                  </div>
                  <h3 className="font-semibold leading-snug">{c.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{c.issuer}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
