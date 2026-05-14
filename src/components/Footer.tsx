import { Cloud, Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative pt-20 pb-10 px-6 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center gap-5">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-destructive grid place-items-center glow-aws">
              <Cloud className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-mono text-base font-semibold">
              kiran<span className="text-primary">.cloud</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Powered by AWS-inspired architecture. Designed and engineered with obsessive attention
            to detail.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/kiran-c861"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 grid place-items-center glass rounded-lg hover:border-accent hover:text-accent transition"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/kiran-c-568119291"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 grid place-items-center glass rounded-lg hover:border-accent hover:text-accent transition"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:tgkiran444@gmail.com"
              className="w-10 h-10 grid place-items-center glass rounded-lg hover:border-accent hover:text-accent transition"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
          <div className="font-mono text-xs text-muted-foreground pt-4 border-t border-border w-full">
            © {new Date().getFullYear()} Kiran C · ap-south-1 · uptime 99.99% · built with React ·
            Three.js · Framer Motion
          </div>
        </div>
      </div>
    </footer>
  );
}
