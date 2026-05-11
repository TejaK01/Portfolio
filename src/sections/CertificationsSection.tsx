import React from "react";
import { FadeIn } from "../components/FadeIn";
import { Award, ExternalLink } from "lucide-react";

interface Cert {
  title: string;
  issuer: string;
  color: string;
}

const CERTIFICATIONS: Cert[] = [
  {
    title: "Google Cloud Fundamentals: Core Infrastructure",
    issuer: "Coursera",
    color: "#4DA8FF",
  },
  {
    title: "Advanced Software Engineering Job Simulation",
    issuer: "Walmart Global Tech – Forage",
    color: "#FFB347",
  },
  {
    title: "Java Programming Certification",
    issuer: "Satya Technologies",
    color: "#FF6AD5",
  },
  {
    title: "React + Redux",
    issuer: "SoloLearn",
    color: "#00E0B8",
  },
  {
    title: "SQL Certification",
    issuer: "SoloLearn",
    color: "#B600A8",
  },
];

export const CertificationsSection: React.FC = () => {
  return (
    <section
      id="certifications"
      className="relative bg-[#0C0C0C] px-6 md:px-10 py-24 sm:py-28 md:py-32 overflow-hidden border-t border-[#D7E2EA]/5"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={30}>
          <p className="font-mono-code text-[#4DA8FF] text-sm uppercase tracking-widest mb-4">
            // 05 — Certifications
          </p>
        </FadeIn>

        <FadeIn delay={0.1} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-[0.9] tracking-tight mb-14 sm:mb-16"
            style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
          >
            Credentials
          </h2>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, i) => (
            <FadeIn key={cert.title} delay={i * 0.08} y={30}>
              <div className="glass-card rounded-2xl p-6 h-full transition-all duration-300 hover:-translate-y-1 group">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${cert.color}1a`, border: `1px solid ${cert.color}40` }}
                  >
                    <Award size={20} style={{ color: cert.color }} />
                  </div>
                  <ExternalLink
                    size={16}
                    className="text-[#D7E2EA]/30 group-hover:text-[#4DA8FF] transition-colors"
                  />
                </div>
                <h3 className="text-white font-semibold text-base leading-snug mb-2">{cert.title}</h3>
                <p className="font-mono-code text-xs text-[#D7E2EA]/60 uppercase tracking-wider">
                  {cert.issuer}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
