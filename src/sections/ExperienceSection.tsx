import React from "react";
import { FadeIn } from "../components/FadeIn";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

interface JobExperience {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

const EXPERIENCES: JobExperience[] = [
  {
    company: "Power Mind Solutions",
    role: "Software Developer (Java)",
    period: "November 2024 – Present",
    current: true,
    highlights: [
      "Developed and deployed 20+ RESTful APIs using Java and Apache Jersey.",
      "Built scalable full-stack applications using React.js, Node.js, and Express.js.",
      "Integrated AI/ML solutions for automating laboratory workflows.",
      "Developed machine learning models using Python, Pandas, and Scikit-learn.",
      "Worked with OpenAI APIs, NLP, and RAG concepts for intelligent applications.",
      "Optimized MySQL and MongoDB queries improving performance by 35%.",
      "Automated AWS deployments using CI/CD pipelines.",
      "Implemented JWT and OAuth authentication.",
      "Created unit tests using JUnit.",
      "Collaborated in Agile development environments.",
    ],
  },
  {
    company: "Teck Fortune",
    role: "Software Developer (Java)",
    period: "July 2023 – November 2024",
    highlights: [
      "Developed microservices-based applications using Java and Spring Boot.",
      "Designed optimized PostgreSQL database schemas and SQL queries.",
      "Built secure REST APIs with scalable architecture.",
      "Improved application performance on Google Cloud Platform.",
      "Developed frontend applications using AngularJS and JavaScript.",
      "Integrated third-party services and payment gateways.",
      "Deployed Java SE 11 applications on Tomcat.",
    ],
  },
  {
    company: "SAM Computronics",
    role: "Web Developer",
    period: "December 2019 – July 2021",
    highlights: [
      "Developed backend systems using Python and Django.",
      "Built inventory management modules with SQLite integration.",
      "Designed APIs for analytics and reporting.",
      "Improved database performance and query optimization.",
      "Managed Kubernetes deployments and containerized services.",
      "Developed secure and user-friendly web applications.",
    ],
  },
];

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative bg-[#0C0C0C] px-6 md:px-10 py-24 sm:py-28 md:py-32 overflow-hidden border-t border-[#D7E2EA]/5"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={30}>
          <p className="font-mono-code text-[#4DA8FF] text-sm uppercase tracking-widest mb-4">
            // 03 — Work Experience
          </p>
        </FadeIn>

        <FadeIn delay={0.1} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-[0.9] tracking-tight mb-14 sm:mb-16"
            style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
          >
            Experience
          </h2>
        </FadeIn>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#4DA8FF]/0 via-[#4DA8FF]/40 to-[#4DA8FF]/0" />

          <div className="flex flex-col gap-10 sm:gap-12">
            {EXPERIENCES.map((job, i) => (
              <FadeIn key={job.company} delay={i * 0.1} y={30}>
                <div className="relative pl-12 sm:pl-20">
                  {/* Timeline node */}
                  <div className="absolute left-0 sm:left-1 top-1">
                    <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#0C0C0C] border-2 border-[#4DA8FF] flex items-center justify-center">
                      <Briefcase size={16} className="text-[#4DA8FF]" />
                      {job.current && (
                        <span className="absolute -inset-1 rounded-full border-2 border-[#00E0B8] animate-ping opacity-40" />
                      )}
                    </div>
                  </div>

                  {/* Card */}
                  <div className="glass-card rounded-2xl p-6 sm:p-8 transition-all hover:-translate-y-1 duration-300">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-white font-bold text-xl sm:text-2xl uppercase tracking-tight">
                          {job.company}
                        </h3>
                        <p className="text-[#4DA8FF] font-mono-code text-sm mt-1">{job.role}</p>
                      </div>
                      <div className="flex flex-col items-start sm:items-end gap-1">
                        <span className="inline-flex items-center gap-1.5 text-[#D7E2EA]/70 text-xs font-mono-code">
                          <Calendar size={12} />
                          {job.period}
                        </span>
                        {job.current && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#00E0B8]/10 border border-[#00E0B8]/30 text-[#00E0B8] font-mono-code text-[10px] uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00E0B8] animate-pulse" />
                            Current
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-[#D7E2EA]/40 text-xs font-mono-code">
                          <MapPin size={12} /> Remote / On-site
                        </span>
                      </div>
                    </div>

                    <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 mt-5">
                      {job.highlights.map((h, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-[#D7E2EA]/75 text-sm leading-relaxed">
                          <CheckCircle2 size={14} className="text-[#4DA8FF] mt-1 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
