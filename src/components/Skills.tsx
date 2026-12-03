
import { resume } from "@/data/resume";
import {
  Code2,
  Database,
  Globe,
  Monitor,
  Brain,
  MessageCircle,
  Terminal,
  Layers,
  Cpu,
  Sparkles
} from "lucide-react";

const skillDetails = [
  {
    name: "HTML",
    category: "Frontend Development",
    level: "Web Structure",
    icon: Globe
  },
  {
    name: "CSS",
    category: "Frontend Development",
    level: "Web Styling",
    icon: Monitor
  },
  {
    name: "JavaScript",
    category: "Programming",
    level: "Web Interactivity",
    icon: Code2
  },
  {
    name: "Java",
    category: "Programming",
    level: "Core Programming",
    icon: Terminal
  },
  {
    name: "Basics of Python",
    category: "Programming",
    level: "Fundamentals",
    icon: Brain
  },
  {
    name: "DBMS",
    category: "Database",
    level: "Database Concepts",
    icon: Database
  },
  {
    name: "React.js",
    category: "Frontend Framework",
    level: "Component Development",
    icon: Layers
  },
  {
    name: "Next.js",
    category: "Web Framework",
    level: "Modern Web Development",
    icon: Cpu
  },
  {
    name: "Communication",
    category: "Professional Skill",
    level: "Collaboration",
    icon: MessageCircle
  }
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#07111f] px-6 py-28"
    >
      {/* Background decoration */}

      <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-cyan-500/5 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}

        <div className="mb-16 text-center">

          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm font-semibold text-cyan-300">
            <Sparkles size={16} />
            MY EXPERTISE
          </span>

          <h2 className="text-4xl font-black text-white sm:text-5xl">
            Skills &
            <span className="text-cyan-400"> Technologies</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400">
            My technical skills and professional abilities that
            help me transform ideas into meaningful digital experiences.
          </p>

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-cyan-400" />

        </div>

        {/* Skills grid */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {skillDetails
            .filter((skill) => resume.skills.includes(skill.name))
            .map((skill, index) => {
              const Icon = skill.icon;

              return (
                <div
                  key={skill.name}
                  className="group relative overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/70 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/60 hover:shadow-xl hover:shadow-cyan-500/10"
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >

                  {/* Hover glow */}

                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/0 blur-3xl transition-all duration-500 group-hover:bg-cyan-400/10" />

                  <div className="relative">

                    <div className="mb-6 flex items-center justify-between">

                      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-cyan-400 transition duration-300 group-hover:scale-110 group-hover:bg-cyan-400 group-hover:text-slate-950">

                        <Icon size={27} />

                      </div>

                      <span className="text-xs font-semibold tracking-wider text-slate-500">
                        0{index + 1}
                      </span>

                    </div>

                    <h3 className="text-xl font-bold text-white transition group-hover:text-cyan-300">
                      {skill.name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                      {skill.category}
                    </p>

                    <div className="mt-6 flex items-center gap-2 border-t border-slate-700/70 pt-5">

                      <span className="h-2 w-2 rounded-full bg-cyan-400" />

                      <span className="text-xs font-medium text-slate-400">
                        {skill.level}
                      </span>

                    </div>

                  </div>

                </div>
              );
            })}

        </div>

        {/* Bottom highlight */}

        <div className="mt-14 rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-cyan-400/10 via-slate-900 to-blue-500/10 p-8 text-center">

          <h3 className="text-xl font-bold text-white">
            Always Learning. Always Building.
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            I continuously work on improving my programming knowledge,
            exploring modern technologies and developing practical projects.
          </p>

        </div>

      </div>

    </section>
  );
}
