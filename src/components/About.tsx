import { motion } from "framer-motion";
import { GraduationCap, MapPin, User, Calendar, Award } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

export function About() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="01 // IDENTITY"
          title="About the Operator"
          subtitle="The human behind the cloud console."
        />

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass-strong rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-accent/20 blur-3xl rounded-full" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-primary/15 blur-3xl rounded-full" />
            <div className="relative">
              <div className="font-mono text-xs text-accent mb-3">~/profile/kiran.json</div>
              <p className="text-lg leading-relaxed text-foreground/90">
                Aspiring{" "}
                <span className="text-gradient-cyan font-semibold">Cloud and DevOps Engineer</span>{" "}
                with hands-on knowledge of AWS services including EC2, S3, IAM, CI/CD pipelines,
                Linux basics, GitHub Actions, database management, and scalable deployment
                solutions.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                I architect, build and ship — from infrastructure-as-code to polished frontends —
                treating every project like a production-grade system.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mt-8">
                <Info icon={<User className="w-4 h-4" />} label="Name" value="Kiran C" />
                <Info
                  icon={<MapPin className="w-4 h-4" />}
                  label="Location"
                  value="Mangalore, Karnataka"
                />
                <Info
                  icon={<GraduationCap className="w-4 h-4" />}
                  label="Education"
                  value="BCA (CT) · Nitte IPE"
                />
                <Info icon={<Award className="w-4 h-4" />} label="CGPA" value="8.02 / 10" />
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="glass rounded-2xl p-6"
          >
            <div className="font-mono text-xs text-accent mb-5 flex items-center gap-2">
              <Calendar className="w-3 h-3" /> TIMELINE
            </div>
            <ol className="relative border-l border-border/60 ml-2 space-y-6">
              <TimelineItem
                year="2027"
                title="BCA — Expected"
                body="Final year capstone in cloud-native systems."
              />
              <TimelineItem
                year="2025"
                title="Cloud Internships"
                body="Abhimo, Cognifyz, SystemTron."
              />
              <TimelineItem
                year="2024"
                title="AWS Deep Dive"
                body="EC2, S3, IAM, CI/CD pipelines."
              />
              <TimelineItem
                year="2023"
                title="BCA Started"
                body="Nitte Institute of Professional Education."
              />
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Info({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 glass rounded-lg p-3">
      <div className="w-8 h-8 rounded-md bg-accent/15 text-accent grid place-items-center">
        {icon}
      </div>
      <div>
        <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
          {label}
        </div>
        <div className="text-sm font-semibold">{value}</div>
      </div>
    </div>
  );
}

function TimelineItem({ year, title, body }: { year: string; title: string; body: string }) {
  return (
    <li className="ml-4 relative">
      <span className="absolute -left-[22px] top-1.5 w-3 h-3 rounded-full bg-accent shadow-[0_0_12px_oklch(0.82_0.16_200)]" />
      <div className="font-mono text-xs text-accent">{year}</div>
      <div className="font-semibold mt-0.5">{title}</div>
      <div className="text-xs text-muted-foreground mt-1">{body}</div>
    </li>
  );
}
