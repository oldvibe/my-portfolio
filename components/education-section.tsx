"use client";

import { motion } from "framer-motion";
import { BookOpen, Award, Users, Target } from "lucide-react";

const education = [
  {
    school: "Zone 01 Oujda",
    focus: "Full-stack Focus",
    description: "Deep dive into modern web architectures, distributed systems, and scalable application development.",
    icon: <Target className="w-6 h-6 text-primary" />,
  },
  {
    school: "1337 School / 42 Network",
    focus: "System & Low-level Focus",
    description: "Mastering C/C++, memory management, networking protocols, and Unix fundamentals from the ground up.",
    icon: <Award className="w-6 h-6 text-primary" />,
  },
];

export function EducationSection() {
  return (
    <section id="education" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-mono tracking-tighter mb-4">
              The <span className="text-primary">Peer-learning</span> Pedigree
            </h2>
            <div className="inline-flex items-center space-x-2 bg-slate-gray/10 border border-slate-gray/20 rounded-full px-4 py-1 mb-6">
              <BookOpen className="w-4 h-4 text-primary" />
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                No teachers • No lectures • 100% Project-based
              </span>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My technical foundation was built in elite environments that prioritize autonomy and collective intelligence. 
              This unique methodology fosters the ability to solve complex problems without traditional instruction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl border border-border bg-slate-gray/5 hover:border-primary/50 transition-all group"
              >
                <div className="mb-6 p-3 rounded-lg bg-background border border-border w-fit group-hover:border-primary/50 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold font-mono mb-1">{item.school}</h3>
                <p className="text-primary text-sm font-mono mb-4">{item.focus}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-xl border border-border bg-background flex items-center space-x-6">
            <div className="hidden sm:flex p-4 rounded-full bg-primary/10">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h4 className="font-bold font-mono text-sm uppercase tracking-tighter text-foreground mb-1">Peer-to-Peer Excellence</h4>
              <p className="text-sm text-muted-foreground">
                Collaborating with top-tier talent to build complex software, emphasizing code reviews, 
                architectural discussions, and self-directed learning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
