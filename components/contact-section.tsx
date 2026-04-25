"use client";

import { useState } from "react";
import { Copy, Check, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const email = "bobies431@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-background overflow-hidden relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-mono tracking-tighter mb-4">
              Get in <span className="text-primary">Touch</span>
            </h2>
            <p className="text-muted-foreground">
              Available for freelance projects, technical collaborations, or just a chat about systems design.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold font-mono mb-6">Contact Details</h3>
              <div className="space-y-6">
                <div className="p-4 rounded-xl border border-border bg-slate-gray/5 flex items-center justify-between group">
                  <div className="flex items-center space-x-4">
                    <Mail className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-mono tracking-widest">Email</p>
                      <p className="font-mono text-sm">{email}</p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={copyEmail}
                    className="hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>

                <div className="flex space-x-4">
                  <a 
                    href="https://github.com/oldvibe" 
                    target="_blank" 
                    className="flex-1 p-4 rounded-xl border border-border bg-slate-gray/5 flex items-center space-x-4 hover:border-primary/50 transition-colors group"
                  >
                    <GithubIcon className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
                    <span className="font-mono text-sm">GitHub</span>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/yasyn-nait-edderhm-260687247" 
                    target="_blank" 
                    className="flex-1 p-4 rounded-xl border border-border bg-slate-gray/5 flex items-center space-x-4 hover:border-primary/50 transition-colors group"
                  >
                    <LinkedinIcon className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
                    <span className="font-mono text-sm">LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold font-mono mb-6">Send a Message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Name" className="bg-slate-gray/5 border-border focus:border-primary/50" />
                  <Input placeholder="Email" type="email" className="bg-slate-gray/5 border-border focus:border-primary/50" />
                </div>
                <Input placeholder="Subject" className="bg-slate-gray/5 border-border focus:border-primary/50" />
                <textarea 
                  placeholder="Your message..." 
                  className="w-full min-h-[120px] p-3 rounded-md bg-slate-gray/5 border border-border focus:border-primary/50 focus:outline-none text-sm transition-colors"
                />
                <Button className="w-full font-bold py-6">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
