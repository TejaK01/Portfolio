import React from "react";
import { FadeIn } from "../components/FadeIn";
import { TechBadge } from "../components/TechBadge";
import { Server, Layout, Database, Cloud, Brain, Shield } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ElementType;
  color: string;
  items: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Backend Development",
    icon: Server,
    color: "#4DA8FF",
    items: ["Java", "Spring Boot", "Microservices", "REST APIs", "Node.js", "Express.js", "Python"],
  },
  {
    title: "Frontend Development",
    icon: Layout,
    color: "#00E0B8",
    items: ["React.js", "AngularJS", "JavaScript", "TypeScript", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    title: "Databases",
    icon: Database,
    color: "#FFB347",
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQL Server", "SQLite"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    color: "#B600A8",
    items: ["AWS", "Google Cloud (GCP)", "Docker", "Kubernetes", "GitHub Actions", "CI/CD Pipelines"],
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    color: "#FF6AD5",
    items: ["OpenAI APIs", "NLP", "RAG Applications", "Scikit-learn", "Pandas", "Jupyter", "Google Colab"],
  },
  {
    title: "Security & Testing",
    icon: Shield,
    color: "#7DF9FF",
    items: ["JWT Authentication", "OAuth2", "JUnit", "Postman"],
  },
];

// Top skills with proficiency for animated progress bars
const TOP_SKILLS = [
  { name: "Java / Spring Boot", level: 95 },
  { name: "REST APIs & Microservices", level: 92 },
  { name: "React.js / Frontend", level: 85 },
  { name: "AWS / GCP / Docker", level: 82 },
  { name: "AI & OpenAI Integration", level: 80 },
  { name: "PostgreSQL / MongoDB", level: 88 },
];

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="relative bg-[#0C0C0C] px-6 md:px-10 py-24 sm:py-28 md:py-32 overflow-hidden border-t border-[#D7E2EA]/5"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={30}>
          <p className="font-mono-code text-[#4DA8FF] text-sm uppercase tracking-widest mb-4">
            // 02 — Skills & Technologies
          </p>
        </FadeIn>

        <FadeIn delay={0.1} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-[0.9] tracking-tight mb-4"
            style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
          >
            Tech Stack
          </h2>
        </FadeIn>

        <FadeIn delay={0.15} y={20}>
          <p className="text-[#D7E2EA]/60 max-w-2xl text-base sm:text-lg font-light leading-relaxed mb-14 sm:mb-16">
            A modern toolset spanning backend engineering, cloud infrastructure, and AI — battle-tested
            in production across enterprise applications.
          </p>
        </FadeIn>

        {/* Skill category cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <FadeIn key={cat.title} delay={i * 0.07} y={30}>
                <div className="glass-card rounded-2xl p-6 h-full transition-all duration-300 hover:-translate-y-1 group">
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{ background: `${cat.color}1a`, border: `1px solid ${cat.color}40` }}
                    >
                      <Icon size={20} style={{ color: cat.color }} />
                    </div>
                    <h3 className="text-white font-semibold text-lg uppercase tracking-wide">
                      {cat.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((skill) => (
                      <TechBadge key={skill} label={skill} />
                    ))}
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Animated proficiency bars */}
        <FadeIn delay={0.2} y={30} className="mt-16 sm:mt-20">
          <div className="glass-card rounded-2xl p-6 sm:p-8 md:p-10">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-white font-semibold text-lg sm:text-xl uppercase tracking-wide">
                Core Proficiencies
              </h3>
              <span className="font-mono-code text-xs text-[#D7E2EA]/40">// proficiency.json</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
              {TOP_SKILLS.map((skill, i) => (
                <ProgressBar key={skill.name} skill={skill} delay={i * 0.1} />
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const ProgressBar: React.FC<{ skill: { name: string; level: number }; delay: number }> = ({ skill, delay }) => {
  return (
    <FadeIn delay={delay} y={10}>
      <div>
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-[#D7E2EA] font-medium text-sm sm:text-base">{skill.name}</span>
          <span className="font-mono-code text-xs text-[#4DA8FF]">{skill.level}%</span>
        </div>
        <div className="h-1.5 w-full bg-[#1a1c20] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${skill.level}%`,
              background: "linear-gradient(90deg, #4DA8FF 0%, #00E0B8 50%, #B600A8 100%)",
              animation: `growBar 1.4s ease-out ${delay + 0.2}s both`,
            }}
          />
        </div>
      </div>
      <style>{`
        @keyframes growBar {
          from { width: 0%; }
          to { width: ${skill.level}%; }
        }
      `}</style>
    </FadeIn>
  );
};
