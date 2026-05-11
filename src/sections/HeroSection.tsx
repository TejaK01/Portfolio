import React from "react";
import { FadeIn } from "../components/FadeIn";
import { Magnet } from "../components/Magnet";
import { ContactButton } from "../components/ContactButton";
import { TechBadge } from "../components/TechBadge";
import { ArrowDownToLine, FolderGit2, Mail, MapPin, Sparkles } from "lucide-react";

// Inline brand SVGs (since lucide brand icons vary across versions)
const GithubIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.27-5.24-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.17.91-.25 1.89-.38 2.86-.38.97 0 1.95.13 2.86.38 2.18-1.48 3.14-1.17 3.14-1.17.62 1.59.23 2.76.11 3.05.74.8 1.18 1.82 1.18 3.07 0 4.4-2.69 5.36-5.25 5.65.41.36.78 1.06.78 2.13v3.16c0 .31.21.68.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/></svg>
);
const LinkedinIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.91 1.65-1.85 3.4-1.85 3.63 0 4.3 2.39 4.3 5.5v6.24zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z"/></svg>
);

interface HeroSectionProps {
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-x-clip tech-grid-bg">
      {/* Top Navbar */}
      <FadeIn delay={0} y={-20} as="nav" className="w-full flex justify-between items-center pt-6 md:pt-8 px-6 md:px-10 z-30">
        <div className="flex items-center gap-2 font-mono-code text-sm md:text-base text-[#D7E2EA]">
          <span className="text-[#4DA8FF]">&lt;</span>
          <span className="font-semibold">teja</span>
          <span className="text-[#B600A8]">/</span>
          <span className="text-[#4DA8FF]">&gt;</span>
        </div>
        <div className="hidden md:flex gap-8 lg:gap-10">
          {[
            { id: "about", label: "About" },
            { id: "skills", label: "Skills" },
            { id: "experience", label: "Experience" },
            { id: "projects", label: "Projects" },
            { id: "contact", label: "Contact" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm lg:text-base hover:text-[#4DA8FF] transition-colors duration-200 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
        <button
          onClick={onContactClick}
          className="md:hidden text-[#D7E2EA] font-medium uppercase tracking-wider text-sm hover:opacity-70"
        >
          Menu
        </button>
      </FadeIn>

      {/* Main Hero Body */}
      <div className="flex-1 grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-12 items-center px-6 md:px-10 py-12 lg:py-20 relative z-10">
        {/* Left content */}
        <div className="flex flex-col gap-6 sm:gap-8">
          <FadeIn delay={0.15} y={20}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#4DA8FF]/30 bg-[#4DA8FF]/10 text-[#4DA8FF] font-mono-code text-xs sm:text-sm">
              <span className="w-2 h-2 rounded-full bg-[#00E0B8] animate-pulse" />
              Available for new opportunities
            </span>
          </FadeIn>

          <div className="overflow-hidden">
            <FadeIn delay={0.2} y={40}>
              <h1
                className="hero-heading font-black uppercase tracking-tight leading-[0.9]"
                style={{ fontSize: "clamp(2.5rem, 9vw, 9rem)" }}
              >
                Teja <br className="sm:hidden" />Konathala
              </h1>
            </FadeIn>
          </div>

          <FadeIn delay={0.3} y={20}>
            <p className="font-mono-code text-[#4DA8FF] text-sm sm:text-base md:text-lg flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-[#D7E2EA]/40">$</span>
              <span>Software Developer</span>
              <span className="text-[#D7E2EA]/30">|</span>
              <span>Java</span>
              <span className="text-[#D7E2EA]/30">|</span>
              <span>Spring Boot</span>
              <span className="text-[#D7E2EA]/30">|</span>
              <span>AI-Powered Apps</span>
            </p>
          </FadeIn>

          <FadeIn delay={0.4} y={20}>
            <p className="text-[#D7E2EA]/70 font-light text-base sm:text-lg leading-relaxed max-w-2xl">
              Results-driven Software Developer with{" "}
              <span className="text-white font-semibold">4+ years of experience</span> building
              scalable, secure, and cloud-native applications using Java, Spring Boot, React.js, and AI
              technologies. Experienced in enterprise systems, REST APIs, microservices, and intelligent
              AI-driven solutions with AWS, GCP, Docker, and Kubernetes.
            </p>
          </FadeIn>

          <FadeIn delay={0.5} y={20}>
            <div className="flex flex-wrap gap-2 sm:gap-3 max-w-2xl">
              {["Java", "Spring Boot", "React.js", "Node.js", "AWS", "Docker", "Kubernetes", "OpenAI"].map((tech) => (
                <TechBadge key={tech} label={tech} />
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.6} y={20}>
            <div className="flex flex-wrap gap-3 sm:gap-4 items-center">
              <button
                onClick={() => scrollToSection("projects")}
                className="rounded-full font-medium uppercase tracking-widest text-xs sm:text-sm text-white px-7 py-3 sm:px-9 sm:py-3.5 inline-flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, #4DA8FF 0%, #2563EB 100%)",
                  boxShadow: "0 8px 24px rgba(77, 168, 255, 0.25)",
                }}
              >
                <FolderGit2 size={16} />
                View Projects
              </button>
              <a
                href="/Teja_Konathala_Resume.pdf"
                download
                className="rounded-full font-medium uppercase tracking-widest text-xs sm:text-sm text-[#D7E2EA] border border-[#D7E2EA]/40 hover:border-white hover:bg-white/5 px-7 py-3 sm:px-9 sm:py-3.5 inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <ArrowDownToLine size={16} />
                Download Resume
              </a>
              <ContactButton onClick={onContactClick} icon={<Mail size={14} />} />
            </div>
          </FadeIn>

          <FadeIn delay={0.75} y={20}>
            <div className="flex flex-wrap items-center gap-5 pt-2 text-[#D7E2EA]/60 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[#4DA8FF]" /> Saint Petersburg, FL
              </span>
              <a href="mailto:tejakonathala1998@gmail.com" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                <Mail size={14} className="text-[#4DA8FF]" /> tejakonathala1998@gmail.com
              </a>
              <a href="https://linkedin.com/in/teja0108" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                <span className="text-[#4DA8FF]"><LinkedinIcon /></span> linkedin.com/in/teja0108
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                <span className="text-[#4DA8FF]"><GithubIcon /></span> GitHub
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Right Portrait + Decorative Elements */}
        <FadeIn delay={0.6} y={30} className="relative w-full flex justify-center lg:justify-end">
          <Magnet
            padding={150}
            strength={6}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-[#4DA8FF]/30 via-[#7621B0]/20 to-transparent blur-3xl" />

              {/* Portrait */}
              <div className="relative w-[260px] sm:w-[320px] md:w-[380px] lg:w-[440px] aspect-[4/5] rounded-[32px] overflow-hidden border border-[#D7E2EA]/15 shadow-2xl">
                <img
                  src="/images/teja-portrait.png"
                  alt="Teja Konathala — Software Developer"
                  className="w-full h-full object-cover select-none"
                  draggable={false}
                />
                {/* Gradient overlay for text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/90 via-transparent to-transparent" />

                {/* Bottom info card */}
                <div className="absolute bottom-4 left-4 right-4 glass-card rounded-2xl p-3 sm:p-4 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4DA8FF] to-[#B600A8] flex items-center justify-center">
                      <Sparkles size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm leading-tight">4+ Years</p>
                      <p className="text-[#D7E2EA]/60 text-xs uppercase tracking-wider">Engineering Experience</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating tech badges */}
              <div className="absolute -top-4 -left-6 hidden sm:block animate-pulse">
                <div className="font-mono-code text-xs px-3 py-2 rounded-lg bg-[#1a1c20] border border-[#4DA8FF]/40 text-[#4DA8FF] shadow-xl">
                  &#123; java &#125;
                </div>
              </div>
              <div className="absolute top-1/3 -right-6 hidden sm:block">
                <div className="font-mono-code text-xs px-3 py-2 rounded-lg bg-[#1a1c20] border border-[#00E0B8]/40 text-[#00E0B8] shadow-xl">
                  @SpringBoot
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 hidden sm:block">
                <div className="font-mono-code text-xs px-3 py-2 rounded-lg bg-[#1a1c20] border border-[#B600A8]/40 text-[#ff6ad5] shadow-xl">
                  AI / ML
                </div>
              </div>
            </div>
          </Magnet>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <FadeIn delay={1} y={10} className="text-center pb-6 text-[#D7E2EA]/40 font-mono-code text-xs uppercase tracking-widest">
        Scroll to explore ↓
      </FadeIn>
    </section>
  );
};
