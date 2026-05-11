import React from "react";
import { FadeIn } from "../components/FadeIn";
import { Building2, Brain, Cloud, Layers, ArrowUpRight } from "lucide-react";

interface Service {
  number: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  tags: string[];
}

const SERVICES: Service[] = [
  {
    number: "01",
    title: "Enterprise Application Development",
    description:
      "Building scalable enterprise-grade applications using Java, Spring Boot, and Microservices architecture for high-traffic, mission-critical systems.",
    icon: Building2,
    color: "#4DA8FF",
    tags: ["Java", "Spring Boot", "Microservices"],
  },
  {
    number: "02",
    title: "AI-Powered Solutions",
    description:
      "Developing intelligent applications using OpenAI APIs, NLP, Machine Learning, and RAG architectures to automate workflows and unlock new capabilities.",
    icon: Brain,
    color: "#FF6AD5",
    tags: ["OpenAI", "NLP", "RAG", "Python"],
  },
  {
    number: "03",
    title: "Cloud & DevOps",
    description:
      "Deploying secure cloud-native applications using AWS, GCP, Docker, Kubernetes, and CI/CD automation for resilient, observable infrastructure.",
    icon: Cloud,
    color: "#00E0B8",
    tags: ["AWS", "GCP", "Docker", "Kubernetes"],
  },
  {
    number: "04",
    title: "Full Stack Development",
    description:
      "Creating responsive frontend applications with React.js and AngularJS integrated with scalable backend systems, optimized for performance and UX.",
    icon: Layers,
    color: "#FFB347",
    tags: ["React.js", "AngularJS", "Node.js"],
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="relative bg-[#0C0C0C] px-6 md:px-10 py-24 sm:py-28 md:py-32 overflow-hidden border-t border-[#D7E2EA]/5"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={30}>
          <p className="font-mono-code text-[#4DA8FF] text-sm uppercase tracking-widest mb-4">
            // 06 — Services
          </p>
        </FadeIn>

        <FadeIn delay={0.1} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-[0.9] tracking-tight mb-14 sm:mb-16"
            style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
          >
            What I Do
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <FadeIn key={service.number} delay={i * 0.1} y={30}>
                <div className="glass-card rounded-2xl p-6 sm:p-8 h-full transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden">
                  {/* Background glow */}
                  <div
                    className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"
                    style={{ background: service.color }}
                  />

                  <div className="relative">
                    <div className="flex items-start justify-between mb-5">
                      <span
                        className="font-black leading-none font-mono-code"
                        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: `${service.color}50` }}
                      >
                        {service.number}
                      </span>
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ background: `${service.color}1a`, border: `1px solid ${service.color}40` }}
                      >
                        <Icon size={20} style={{ color: service.color }} />
                      </div>
                    </div>

                    <h3 className="text-white font-bold text-xl sm:text-2xl uppercase tracking-tight mb-3 leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-[#D7E2EA]/70 text-sm sm:text-base leading-relaxed font-light mb-5">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap gap-2 items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-code text-[10px] px-2 py-1 rounded-md uppercase tracking-wider"
                            style={{ background: `${service.color}15`, color: service.color, border: `1px solid ${service.color}30` }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <ArrowUpRight
                        size={20}
                        className="text-[#D7E2EA]/40 group-hover:text-white group-hover:rotate-12 transition-all"
                      />
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};
