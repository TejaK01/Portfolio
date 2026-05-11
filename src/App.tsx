import { useState } from "react";
import { HeroSection } from "./sections/HeroSection";
import { AboutSection } from "./sections/AboutSection";
import { SkillsSection } from "./sections/SkillsSection";
import { ExperienceSection } from "./sections/ExperienceSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { CertificationsSection } from "./sections/CertificationsSection";
import { ServicesSection } from "./sections/ServicesSection";
import { ContactSection } from "./sections/ContactSection";
import { ContactModal } from "./components/ContactModal";
import { Heart, ArrowUp } from "lucide-react";

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="relative bg-[#0C0C0C] min-h-screen text-[#D7E2EA] overflow-x-clip">
      {/* Sections — Hero · About · Skills · Experience · Projects · Certifications · Services · Contact */}
      <HeroSection onContactClick={() => setIsContactOpen(true)} />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <CertificationsSection />
      <ServicesSection />
      <ContactSection onContactClick={() => setIsContactOpen(true)} />

      {/* Footer */}
      <footer className="bg-[#0a0a0c] border-t border-[#D7E2EA]/5 px-6 md:px-10 py-12 text-[#D7E2EA]/60 text-sm relative z-30">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-2 text-center md:text-left">
            <span className="font-mono-code text-base text-[#D7E2EA]">
              <span className="text-[#4DA8FF]">&lt;</span>
              <span className="font-semibold text-white">teja konathala</span>
              <span className="text-[#B600A8]">/</span>
              <span className="text-[#4DA8FF]">&gt;</span>
            </span>
            <p className="text-xs text-gray-500 max-w-[320px]">
              Software Developer · Java · Spring Boot · AI-Powered Applications
            </p>
          </div>

          <div className="flex flex-col gap-3 items-center md:items-end">
            <div className="flex flex-wrap gap-5 uppercase tracking-wider text-xs font-semibold justify-center">
              {["about", "skills", "experience", "projects", "certifications", "services", "contact"].map(
                (id) => (
                  <a key={id} href={`#${id}`} className="hover:text-[#4DA8FF] transition-colors">
                    {id}
                  </a>
                )
              )}
            </div>
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} Teja Konathala. Built with{" "}
              <Heart size={10} className="inline text-[#B600A8] fill-[#B600A8] mx-0.5" /> using React,
              TypeScript & Tailwind.
            </p>
          </div>
        </div>
      </footer>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#1a1c20] border border-[#4DA8FF]/30 text-[#4DA8FF] hover:bg-[#4DA8FF] hover:text-white transition-all flex items-center justify-center shadow-xl cursor-pointer"
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>

      {/* Contact Modal */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
