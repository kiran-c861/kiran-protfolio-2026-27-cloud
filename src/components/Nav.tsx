import { motion } from "framer-motion";
import { Cloud, Github, Linkedin } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#terminal", label: "Terminal" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2 glass-strong rounded-full px-4 sm:px-6 py-2.5 flex items-center gap-2 sm:gap-6 shadow-2xl"
    >
      <div className="flex items-center gap-2 pr-2 sm:pr-3 border-r border-border/50">
        <div className="w-7 h-7 rounded-md bg-gradient-to-br from-primary to-destructive grid place-items-center">
          <Cloud className="w-4 h-4 text-primary-foreground" />
        </div>
        <span className="font-mono text-xs sm:text-sm font-semibold tracking-tight">
          kiran<span className="text-primary">.cloud</span>
        </span>
      </div>
      <ul className="hidden md:flex items-center gap-5 text-xs font-medium text-muted-foreground">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="hover:text-foreground transition-colors relative group">
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent group-hover:w-full transition-all" />
            </a>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-2 pl-2 sm:pl-3 border-l border-border/50">
        <a
          href="https://github.com/kiran-c861"
          target="_blank"
          rel="noreferrer"
          className="text-muted-foreground hover:text-foreground transition"
        >
          <Github className="w-4 h-4" />
        </a>
        <a
          href="https://linkedin.com/in/kiran-c-568119291"
          target="_blank"
          rel="noreferrer"
          className="text-muted-foreground hover:text-foreground transition"
        >
          <Linkedin className="w-4 h-4" />
        </a>
      </div>
    </motion.nav>
  );
}
