import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, Send } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { useState } from "react";

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="07 // UPLINK"
          title="Establish Contact"
          subtitle="Open a channel — let's build something cloud-scale together."
        />

        <div className="grid lg:grid-cols-5 gap-6">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="lg:col-span-3 glass-strong rounded-2xl p-6 relative overflow-hidden"
          >
            <div className="absolute -top-24 -left-24 w-60 h-60 bg-accent/20 blur-3xl rounded-full" />
            <div className="relative space-y-4">
              <div className="font-mono text-xs text-accent">/transmit.sh</div>
              <Input label="NAME" placeholder="your name" />
              <Input label="EMAIL" placeholder="you@domain.com" type="email" />
              <div>
                <label className="font-mono text-[10px] text-muted-foreground tracking-wider">
                  MESSAGE
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="tell me about your project…"
                  className="mt-1 w-full glass rounded-lg p-3 outline-none focus:border-accent transition resize-none text-sm"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center gap-2 bg-gradient-to-br from-primary to-destructive text-primary-foreground font-semibold px-5 py-3 rounded-lg glow-aws hover:scale-[1.02] transition"
              >
                <Send className="w-4 h-4 group-hover:translate-x-1 transition" />
                {sent ? "Transmission sent ✓" : "Transmit Message"}
              </button>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="lg:col-span-2 space-y-3"
          >
            <ContactCard
              icon={<Mail />}
              label="Email"
              value="tgkiran444@gmail.com"
              href="mailto:tgkiran444@gmail.com"
            />
            <ContactCard
              icon={<Phone />}
              label="Phone"
              value="+91-8618076622"
              href="tel:+918618076622"
            />
            <ContactCard
              icon={<Linkedin />}
              label="LinkedIn"
              value="kiran-c-568119291"
              href="https://linkedin.com/in/kiran-c-568119291"
            />
            <ContactCard
              icon={<Github />}
              label="GitHub"
              value="kiran-c861"
              href="https://github.com/kiran-c861"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Input({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="font-mono text-[10px] text-muted-foreground tracking-wider">{label}</label>
      <input
        required
        {...props}
        className="mt-1 w-full glass rounded-lg p-3 outline-none focus:border-accent transition text-sm"
      />
    </div>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-4 glass-strong rounded-xl p-4 hover:border-accent transition"
    >
      <div className="w-11 h-11 rounded-lg bg-accent/15 text-accent grid place-items-center group-hover:scale-110 transition">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
          {label}
        </div>
        <div className="font-medium truncate">{value}</div>
      </div>
    </a>
  );
}
