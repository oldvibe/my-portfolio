"use client";

import { motion } from "framer-motion";
import { Zap, Globe, Layers, Cpu } from "lucide-react";

const services = [
  {
    title: "Custom Web Apps",
    description: "Building scalable, high-performance web applications using modern frameworks like Next.js and robust backends.",
    icon: <Globe className="w-8 h-8 text-primary" />,
  },
  {
    title: "Performance Optimization",
    description: "Analyzing and optimizing system performance, from low-level C code to web vitals and database queries.",
    icon: <Zap className="w-8 h-8 text-primary" />,
  },
  {
    title: "API Development",
    description: "Designing secure, well-documented RESTful and GraphQL APIs for seamless integration and scalability.",
    icon: <Layers className="w-8 h-8 text-primary" />,
  },
  {
    title: "System Architecture",
    description: "Designing efficient systems that bridge the gap between low-level hardware constraints and high-level requirements.",
    icon: <Cpu className="w-8 h-8 text-primary" />,
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-background/50 border-y border-border">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-mono tracking-tighter mb-4">
            Freelance <span className="text-primary">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Leveraging a unique blend of systems engineering and modern web development to deliver exceptional digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl border border-border bg-background hover:border-primary/50 transition-all group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold font-mono mb-3">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
