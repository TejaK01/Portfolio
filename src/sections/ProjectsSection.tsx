import React from "react";
import { FadeIn } from "../components/FadeIn";
import { TechBadge } from "../components/TechBadge";
import { ExternalLink, Star, GitFork, Brain, ShieldAlert, Boxes } from "lucide-react";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  icon: React.ElementType;
  accent: string;
  stats: { stars: string; forks: string };
  githubUrl: string;
  demoUrl?: string;
  category: string;
  codeSnippet: string;
}

const PROJECTS: Project[] = [
  {
    title: "AI Techniques in Serious Games Decision-Making",
    description:
      "Research-focused AI project exploring intelligent decision-making techniques in serious gaming environments using machine learning algorithms and predictive analysis.",
    technologies: ["Python", "Machine Learning", "TensorFlow", "AI Algorithms"],
    icon: Brain,
    accent: "#4DA8FF",
    stats: { stars: "48", forks: "12" },
    githubUrl: "https://github.com/teja0108",
    category: "Research / AI",
    codeSnippet: "# decision_engine.py\nmodel = train_rl_agent(env)\naction = model.predict(state)",
  },
  {
    title: "Medicare Hospital Fraud Detection",
    description:
      "Developed a supervised learning model to detect fraudulent healthcare claims using data preprocessing, feature engineering, and predictive analytics.",
    technologies: ["Python", "Scikit-learn", "Pandas", "Machine Learning"],
    icon: ShieldAlert,
    accent: "#FF6AD5",
    stats: { stars: "62", forks: "18" },
    githubUrl: "https://github.com/teja0108",
    category: "Healthcare / ML",
    codeSnippet: "# fraud_detector.py\nclf = RandomForestClassifier()\nclf.fit(X_train, y_train)",
  },
  {
    title: "Alcohol Mart Inventory Management",
    description:
      "Built a full-stack inventory management system for stock tracking, analytics, and secure transaction management using Django and SQLite.",
    technologies: ["Python", "Django", "SQLite", "Bootstrap"],
    icon: Boxes,
    accent: "#00E0B8",
    stats: { stars: "34", forks: "9" },
    githubUrl: "https://github.com/teja0108",
    category: "Full-Stack",
    codeSnippet: "# views.py\n@login_required\ndef inventory(request):\n    return render(...)",
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative bg-[#0C0C0C] px-6 md:px-10 py-24 sm:py-28 md:py-32 overflow-hidden border-t border-[#D7E2EA]/5"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={30}>
          <p className="font-mono-code text-[#4DA8FF] text-sm uppercase tracking-widest mb-4">
            // 04 — Featured Projects
          </p>
        </FadeIn>

        <div className="flex flex-wrap justify-between items-end gap-6 mb-14 sm:mb-16">
          <FadeIn delay={0.1} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-[0.9] tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
            >
              Projects
            </h2>
          </FadeIn>
          <FadeIn delay={0.15} y={20}>
            <a
              href="https://github.com/teja0108"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#D7E2EA]/70 hover:text-[#4DA8FF] font-mono-code text-sm transition-colors"
            >
              View all on GitHub <ExternalLink size={14} />
            </a>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <FadeIn key={project.title} delay={i * 0.1} y={40}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const Icon = project.icon;
  return (
    <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col group transition-all duration-300 hover:-translate-y-1">
      {/* GitHub-style top bar */}
      <div className="px-5 py-3 border-b border-[#D7E2EA]/10 flex items-center justify-between bg-[#0a0a0c]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
        </div>
        <span className="font-mono-code text-[10px] uppercase tracking-widest text-[#D7E2EA]/40">
          {project.category}
        </span>
      </div>

      {/* Code preview */}
      <div
        className="px-5 py-5 font-mono-code text-xs leading-relaxed border-b border-[#D7E2EA]/10 relative overflow-hidden"
        style={{ background: `linear-gradient(180deg, ${project.accent}10 0%, transparent 100%)` }}
      >
        <pre className="text-[#D7E2EA]/70 whitespace-pre-wrap">{project.codeSnippet}</pre>
        <Icon
          size={64}
          className="absolute -right-3 -bottom-3 opacity-10"
          style={{ color: project.accent }}
        />
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: `${project.accent}20`, border: `1px solid ${project.accent}40` }}
          >
            <Icon size={16} style={{ color: project.accent }} />
          </div>
          <h3 className="text-white font-semibold text-lg leading-tight">{project.title}</h3>
        </div>

        <p className="text-[#D7E2EA]/65 text-sm leading-relaxed font-light mb-4 flex-1">
          {project.description}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>

        {/* Footer with stats and links */}
        <div className="flex items-center justify-between pt-4 border-t border-[#D7E2EA]/10">
          <div className="flex items-center gap-4 text-[#D7E2EA]/50 text-xs font-mono-code">
            <span className="inline-flex items-center gap-1">
              <Star size={12} /> {project.stats.stars}
            </span>
            <span className="inline-flex items-center gap-1">
              <GitFork size={12} /> {project.stats.forks}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-md border border-[#D7E2EA]/20 text-[#D7E2EA] hover:border-[#4DA8FF] hover:text-[#4DA8FF] transition-all font-mono-code text-xs"
            >
              Code
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-md font-mono-code text-xs text-white inline-flex items-center gap-1"
                style={{ background: `${project.accent}30`, border: `1px solid ${project.accent}60` }}
              >
                Demo <ExternalLink size={10} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
