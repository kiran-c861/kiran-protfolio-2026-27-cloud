import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, ChevronDown, Activity } from "lucide-react";
import { useEffect, useState, lazy, Suspense } from "react";

const CloudGlobe = lazy(() => import("./CloudGlobe").then((m) => ({ default: m.CloudGlobe })));

const ROLES = ["Cloud Architect", "Full Stack Developer", "AI Enthusiast", "DevOps Engineer"];

function Typer() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const cur = ROLES[i];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(cur.slice(0, text.length + 1));
          if (text.length + 1 === cur.length) setTimeout(() => setDel(true), 1500);
        } else {
          setText(cur.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setI((i + 1) % ROLES.length);
          }
        }
      },
      del ? 40 : 80,
    );
    return () => clearTimeout(t);
  }, [text, del, i]);
  return (
    <span className="text-gradient-cyan font-mono">
      {text}
      <span className="animate-blink text-accent">▊</span>
    </span>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: text */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5 mb-6 font-mono text-xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-muted-foreground">SYSTEM STATUS:</span>
            <span className="text-emerald-400">ONLINE · ap-south-1</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]"
          >
            Kiran <span className="text-gradient-aws">C</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-4 text-lg sm:text-xl font-medium min-h-[1.75rem]"
          >
            <Typer />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-base sm:text-lg text-muted-foreground max-w-lg leading-relaxed"
          >
            Building scalable cloud-powered digital experiences with modern web technologies,
            automation, and a touch of cinematic engineering.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-gradient-to-br from-primary to-destructive text-primary-foreground font-semibold px-5 py-3 rounded-lg glow-aws hover:scale-[1.03] transition-transform"
            >
              View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 glass-strong text-foreground font-semibold px-5 py-3 rounded-lg hover:border-accent transition"
            >
              <Mail className="w-4 h-4" /> Contact Me
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-medium px-5 py-3 rounded-lg transition"
            >
              <Download className="w-4 h-4" /> Resume
            </a>
          </motion.div>

          {/* Live metrics card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-10 glass rounded-xl p-4 max-w-lg"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-3">
              <Activity className="w-3 h-3 text-accent" /> LIVE METRICS · CloudWatch
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <Metric label="Uptime" value="99.99%" color="text-emerald-400" />
              <Metric label="Deploys" value="247" color="text-accent" />
              <Metric label="Latency" value="42ms" color="text-primary" />
            </div>
          </motion.div>
        </div>

        {/* Right: 3D globe */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative h-[420px] sm:h-[520px] lg:h-[600px]"
        >
          <div className="absolute inset-0 bg-gradient-radial from-accent/20 via-transparent to-transparent blur-3xl" />
          <Suspense
            fallback={
              <div className="w-full h-full grid place-items-center text-muted-foreground font-mono text-sm">
                Initializing cloud mesh…
              </div>
            }
          >
            <CloudGlobe />
          </Suspense>
          {/* corner labels */}
          <div className="absolute top-4 left-4 font-mono text-[10px] text-accent/70">
            REGION: ap-south-1
            <br />
            ZONE: 1a · 1b · 1c
          </div>
          <div className="absolute bottom-4 right-4 font-mono text-[10px] text-primary/70 text-right">
            INFRA-MESH-v2.4
            <br />
            NODES: 60 · LINKS: 60
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground font-mono text-[10px]"
      >
        <span>SCROLL</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  );
}

function Metric({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div>
      <div className={`font-mono text-lg font-bold ${color}`}>{value}</div>
      <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}
