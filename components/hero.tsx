"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Profile Image */}
          <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-8">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse" />
            <div className="relative w-full h-full rounded-full border-2 border-primary/50 overflow-hidden bg-slate-gray/10">
              <Image 
                src="/profile.webp" 
                alt="Yasyn Nait Edderhem" 
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="inline-flex items-center space-x-2 bg-slate-gray/20 border border-slate-gray/30 rounded-full px-4 py-1 mb-8">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
              1337 & Zone 01 Student
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-mono tracking-tighter mb-6 text-balance">
            Engineering <span className="text-primary">Scalable Solutions</span> <br />
            from Low-Level to Full-Stack
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 text-balance">
            I build high-performance systems and web applications with technical rigor, 
            bridging the gap between hardware-level efficiency and modern user experiences.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link href="#projects">
              <Button size="lg" className="rounded-full px-8 h-12 text-base font-semibold group">
                View My Work
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="#contact">
              <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base font-semibold border-border hover:bg-slate-gray/10">
                Get in Touch
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-50 contrast-150" />
      <div 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
        style={{ 
          backgroundImage: `radial-gradient(circle at 2px 2px, var(--border) 1px, transparent 0)`,
          backgroundSize: '32px 32px' 
        }} 
      />
    </section>
  );
}
