import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { EducationSection } from "@/components/education-section";
import { ProjectsSection } from "@/components/projects-section";
import { ServicesSection } from "@/components/services-section";
import { ContactSection } from "@/components/contact-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <EducationSection />
      <ProjectsSection />
      <ServicesSection />
      <ContactSection />
      
      <footer className="py-12 border-t border-border bg-background/50">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm text-muted-foreground font-mono">
            © {new Date().getFullYear()} oldvibe. Built with technical rigor and Next.js 15.
          </p>
        </div>
      </footer>
    </main>
  );
}
