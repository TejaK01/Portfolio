import React from "react";
import { FadeIn } from "../components/FadeIn";
import { ContactButton } from "../components/ContactButton";
import { Mail, MapPin, Send } from "lucide-react";

interface ContactSectionProps {
  onContactClick: () => void;
}

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.91 1.65-1.85 3.4-1.85 3.63 0 4.3 2.39 4.3 5.5v6.24zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const CONTACT_CARDS = [
  {
    label: "Location",
    value: "Saint Petersburg, Florida",
    icon: MapPin,
    href: "https://maps.google.com/?q=Saint+Petersburg+Florida",
    color: "#4DA8FF",
  },
  {
    label: "Email",
    value: "tejakonathala1998@gmail.com",
    icon: Mail,
    href: "mailto:tejakonathala1998@gmail.com",
    color: "#FF6AD5",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/teja0108",
    icon: LinkedinIcon as React.ElementType,
    href: "https://linkedin.com/in/teja0108",
    color: "#00E0B8",
  },
];

export const ContactSection: React.FC<ContactSectionProps> = ({ onContactClick }) => {
  return (
    <section
      id="contact"
      className="relative bg-[#0C0C0C] px-6 md:px-10 py-24 sm:py-28 md:py-32 overflow-hidden border-t border-[#D7E2EA]/5"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 radial-accent pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <FadeIn delay={0} y={30}>
          <p className="font-mono-code text-[#4DA8FF] text-sm uppercase tracking-widest mb-4">
            // 08 — Get In Touch
          </p>
        </FadeIn>

        <FadeIn delay={0.1} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-[0.95] tracking-tight mb-6"
            style={{ fontSize: "clamp(2.25rem, 7vw, 5.5rem)" }}
          >
            Let&apos;s Build <br /> Something Amazing <br /> Together
          </h2>
        </FadeIn>

        <FadeIn delay={0.2} y={20}>
          <p className="text-[#D7E2EA]/70 max-w-2xl mx-auto text-base sm:text-lg font-light leading-relaxed mb-12">
            Open to{" "}
            <span className="text-white font-medium">Software Developer</span>,{" "}
            <span className="text-white font-medium">Java Developer</span>,{" "}
            <span className="text-white font-medium">Full Stack Developer</span>, and{" "}
            <span className="text-white font-medium">AI Engineer</span> opportunities — let&apos;s connect.
          </p>
        </FadeIn>

        {/* Contact Info Cards */}
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-5 mb-12">
          {CONTACT_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <FadeIn key={card.label} delay={i * 0.1} y={30}>
                <a
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 group h-full"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${card.color}1a`, border: `1px solid ${card.color}40` }}
                  >
                    <Icon size={20} style={{ color: card.color }} />
                  </div>
                  <span className="font-mono-code text-[10px] uppercase tracking-widest text-[#D7E2EA]/50">
                    {card.label}
                  </span>
                  <span className="text-white text-sm sm:text-base font-medium group-hover:text-[#4DA8FF] transition-colors break-all">
                    {card.value}
                  </span>
                </a>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.4} y={20}>
          <ContactButton onClick={onContactClick} icon={<Send size={14} />} label="Send a Message" />
        </FadeIn>
      </div>
    </section>
  );
};
