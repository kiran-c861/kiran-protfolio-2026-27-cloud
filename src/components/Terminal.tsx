import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

type Line = { type: "in" | "out"; text: string };

const COMMANDS: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  help        — show this menu",
    "  whoami      — about kiran",
    "  skills      — list capabilities",
    "  projects    — deployed systems",
    "  contact     — communication channels",
    "  clear       — clear terminal",
  ],
  whoami: [
    "kiran@cloud:~$ Cloud Architect · Full Stack Developer · AI Enthusiast",
    "Mangalore, IN · ap-south-1 · status: ONLINE",
  ],
  skills: ["AWS · DevOps · CI/CD · Linux · React · Python · MySQL · MongoDB · Git"],
  projects: [
    "[1] Cloud-Based CRM System         (AWS EC2, S3, MySQL)",
    "[2] Abhimo Appreciation Letter Gen (PHP, MySQL, EC2)",
    "[3] Portfolio + CI/CD              (AWS S3, GH Actions)",
  ],
  contact: [
    "email   : tgkiran444@gmail.com",
    "phone   : +91-8618076622",
    "linkedin: kiran-c-568119291",
    "github  : kiran-c861",
  ],
};

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { type: "out", text: "Welcome to kiran.cloud terminal v2.4.1 — type 'help' to begin." },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;
    const next: Line[] = [...lines, { type: "in", text: input }];
    if (cmd === "clear") {
      setLines([]);
    } else if (COMMANDS[cmd]) {
      COMMANDS[cmd].forEach((t) => next.push({ type: "out", text: t }));
      setLines(next);
    } else {
      next.push({ type: "out", text: `command not found: ${cmd}. Try 'help'.` });
      setLines(next);
    }
    setInput("");
  };

  return (
    <section id="terminal" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          tag="06 // CONSOLE"
          title="Interactive Terminal"
          subtitle="Live shell into the kiran.cloud universe. Try: help, skills, projects."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onClick={() => inputRef.current?.focus()}
          className="glass-strong rounded-2xl overflow-hidden border-accent/30 cursor-text"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/40">
            <span className="w-3 h-3 rounded-full bg-destructive" />
            <span className="w-3 h-3 rounded-full bg-primary" />
            <span className="w-3 h-3 rounded-full bg-emerald-400" />
            <span className="ml-3 font-mono text-xs text-muted-foreground">
              kiran@aws:~/portfolio — bash
            </span>
          </div>
          <div ref={scrollRef} className="p-5 font-mono text-sm h-80 overflow-y-auto space-y-1">
            {lines.map((l, i) => (
              <div key={i} className={l.type === "in" ? "text-foreground" : "text-accent/90"}>
                {l.type === "in" ? (
                  <>
                    <span className="text-emerald-400">kiran@aws</span>:
                    <span className="text-primary">~</span>$ {l.text}
                  </>
                ) : (
                  l.text
                )}
              </div>
            ))}
            <form onSubmit={submit} className="flex items-center gap-1 text-foreground">
              <span className="text-emerald-400">kiran@aws</span>:
              <span className="text-primary">~</span>$
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoFocus
                spellCheck={false}
                className="flex-1 bg-transparent outline-none font-mono"
                placeholder="type a command…"
              />
              <span className="animate-blink text-accent">▊</span>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
