import React from "react";
import { FadeIn } from "../components/FadeIn";
import { Code2, Cloud, Database, Brain } from "lucide-react";

const STATS = [
  { value: "4+", label: "Years of Experience", icon: Code2 },
  { value: "20+", label: "REST APIs Delivered", icon: Cloud },
  { value: "35%", label: "Performance Improved", icon: Database },
  { value: "AI/ML", label: "OpenAI · NLP · RAG", icon: Brain },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-[#0C0C0C] px-6 md:px-10 py-24 sm:py-28 md:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 radial-accent pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <FadeIn delay={0} y={30}>
          <p className="font-mono-code text-[#4DA8FF] text-sm uppercase tracking-widest mb-4">
            // 01 — About Me
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">
          {/* Heading */}
          <FadeIn delay={0.1} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-[0.9] tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
            >
              About <br /> Me
            </h2>
            <div className="mt-8 flex items-center gap-3">
              <div className="h-px w-12 bg-[#4DA8FF]" />
              <p className="font-mono-code text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                Engineer · Builder · Problem Solver
              </p>
            </div>
          </FadeIn>

          {/* Body */}
          <div className="flex flex-col gap-6">
            <FadeIn delay={0.2} y={30}>
              <p className="text-[#D7E2EA]/80 font-light text-base sm:text-lg leading-relaxed">
                I am a Software Developer with strong expertise in{" "}
                <span className="text-white font-medium">Java, Spring Boot, Microservices, React.js, Node.js</span>, and{" "}
                <span className="text-white font-medium">AI-powered applications</span>. I specialize in
                building scalable backend systems, secure RESTful APIs, cloud-native deployments, and
                intelligent applications powered by OpenAI APIs and machine learning technologies.
              </p>
            </FadeIn>

            <FadeIn delay={0.3} y={30}>
              <p className="text-[#D7E2EA]/70 font-light text-base sm:text-lg leading-relaxed">
                I have experience working across the complete{" "}
                <span className="text-[#4DA8FF]">Software Development Lifecycle (SDLC)</span> in Agile
                environments, contributing to enterprise applications in healthcare, research, and
                business domains.
              </p>
            </FadeIn>

            <FadeIn delay={0.4} y={30}>
              <p className="text-[#D7E2EA]/70 font-light text-base sm:text-lg leading-relaxed">
                My technical strengths include backend engineering, cloud infrastructure, database
                optimization, DevOps automation, and AI integration.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-16 sm:mt-20">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <FadeIn key={stat.label} delay={i * 0.1} y={30}>
                <div className="glass-card rounded-2xl p-5 sm:p-6 h-full transition-all duration-300 hover:-translate-y-1">
                  <Icon className="text-[#4DA8FF] mb-3" size={22} />
                  <p className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-none">
                    {stat.value}
                  </p>
                  <p className="font-mono-code text-[10px] sm:text-xs uppercase tracking-wider text-[#D7E2EA]/60 mt-2">
                    {stat.label}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};
