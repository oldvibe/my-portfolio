"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Star, GitFork, Code2, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getProjects, GitHubRepo } from "@/lib/github";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  "C++": "#f34b7d",
  C: "#555555",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Go: "#00ADD8",
  Rust: "#dea584",
};

export function ProjectsSection() {
  const [projects, setProjects] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      const data = await getProjects();
      setProjects(data.slice(0, 10)); // Top 10 projects for the bento grid
      setLoading(false);
    }
    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-mono tracking-tighter mb-4">
              GitHub <span className="text-primary">Ecosystem</span>
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Real-time synchronization with my GitHub repositories. Prioritizing low-level systems and full-stack excellence.
            </p>
          </div>
          <a 
            href="https://github.com/oldvibe" 
            target="_blank" 
            className="mt-6 md:mt-0 inline-flex items-center text-sm font-medium hover:text-primary transition-colors"
          >
            View all on GitHub <GithubIcon className="ml-2 w-4 h-4" />
          </a>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 rounded-xl bg-slate-gray/5 border border-border animate-pulse flex items-center justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-slate-gray/20" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project, index) => {
              // Bento grid layout logic
              const isLarge = index === 0 || index === 3;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={isLarge ? "md:col-span-2" : "md:col-span-1"}
                >
                  <Card className="h-full bg-slate-gray/5 border-border hover:border-primary/50 hover:bg-slate-gray/10 transition-all duration-300 group overflow-hidden flex flex-col">
                    <CardContent className="p-6 md:p-8 flex flex-col h-full">
                      <div className="flex items-center justify-between mb-6">
                        <div className="p-3 rounded-lg bg-background border border-border group-hover:border-primary/50 transition-colors">
                          <Code2 className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex items-center space-x-3 text-xs font-mono text-muted-foreground">
                          {project.stargazers_count > 0 && (
                            <span className="flex items-center"><Star className="w-3 h-3 mr-1 fill-yellow-500 text-yellow-500" /> {project.stargazers_count}</span>
                          )}
                          {project.forks_count > 0 && (
                            <span className="flex items-center"><GitFork className="w-3 h-3 mr-1" /> {project.forks_count}</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-bold font-mono mb-3 truncate">{project.name}</h3>
                        <p className="text-sm md:text-base text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
                          {project.description || "No description provided."}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-auto pt-6 border-t border-border/50">
                        <div className="flex items-center space-x-4">
                          {project.language && (
                            <div className="flex items-center text-xs font-mono">
                              <span 
                                className="w-3 h-3 rounded-full mr-2" 
                                style={{ backgroundColor: languageColors[project.language] || "#888" }}
                              />
                              {project.language}
                            </div>
                          )}
                        </div>
                        
                        <a 
                          href={project.html_url} 
                          target="_blank"
                          className="inline-flex items-center text-xs font-bold text-primary hover:underline"
                        >
                          View Code <ExternalLink className="ml-1 w-3 h-3" />
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
