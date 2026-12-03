
import { resume } from "@/data/resume";
import {
  ArrowRight,
  Code2,
  Sparkles,
  GraduationCap,
  BriefcaseBusiness
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-slate-950 px-6 pb-20 pt-32"
    >
      {/* Background effects */}

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      {/* Main content */}

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">

        {/* LEFT SIDE */}

        <div>

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
            <Sparkles size={16} />
            Aspiring Software Developer
          </div>

          <p className="mb-5 text-sm font-bold tracking-[0.3em] text-slate-400">
            HELLO, I'M
          </p>

          <h1 className="text-5xl font-black leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            {resume.name}
            <span className="mt-2 block text-cyan-400">
              Developer.
            </span>
          </h1>

          <h2 className="mt-7 text-xl font-semibold text-slate-300">
            {resume.role}
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">
            {resume.summary}
          </p>

          {/* Education details */}

          <div className="mt-7 space-y-4 text-sm text-slate-400">

            <div className="flex items-start gap-3">
              <GraduationCap className="mt-1 text-cyan-400" size={20} />
              <div>
                <p className="font-semibold text-white">
                  {resume.college}
                </p>
                <p>{resume.department}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <BriefcaseBusiness className="text-cyan-400" size={19} />
              <p>Passionate about building modern web experiences</p>
            </div>

          </div>

          {/* Action buttons */}

          <div className="mt-9 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="flex items-center gap-3 rounded-xl bg-cyan-400 px-7 py-4 font-bold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300"
            >
              Explore Projects
              <ArrowRight size={19} />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-3 rounded-xl border border-slate-700 px-7 py-4 font-semibold text-white transition duration-300 hover:border-cyan-400 hover:text-cyan-400"
            >
              Contact Me
            </a>

          </div>

          {/* Social links */}

          <div className="mt-10 flex items-center gap-5 text-slate-400">

            <span className="text-sm">
              Connect with me:
            </span>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold transition hover:text-cyan-400"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold transition hover:text-cyan-400"
            >
              LinkedIn
            </a>

          </div>

        </div>

        {/* RIGHT SIDE - DEVELOPER CARD */}

        <div className="relative mx-auto flex w-full max-w-md items-center justify-center">

          <div className="absolute h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative w-full rounded-3xl border border-cyan-400/20 bg-slate-900/80 p-7 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">

            {/* Window header */}

            <div className="mb-7 flex items-center gap-2 border-b border-slate-700 pb-5">

              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />

              <span className="ml-auto text-xs text-slate-500">
                developer.tsx
              </span>

            </div>

            <Code2 size={55} className="mb-6 text-cyan-400" />

            <p className="font-mono text-sm text-slate-500">
              const developer = {"{"}
            </p>

            <div className="space-y-5 py-5 pl-5 font-mono text-sm">

              <p>
                <span className="text-purple-400">name:</span>{" "}
                <span className="text-green-400">
                  "Nishanth S"
                </span>
              </p>

              <p>
                <span className="text-purple-400">role:</span>{" "}
                <span className="text-green-400">
                  "Software Developer"
                </span>
              </p>

              <p>
                <span className="text-purple-400">skills:</span>{" "}
                <span className="text-yellow-300">
                  ["React", "Next.js"]
                </span>
              </p>

              <p>
                <span className="text-purple-400">mindset:</span>{" "}
                <span className="text-green-400">
                  "Always Learning"
                </span>
              </p>

              <p>
                <span className="text-purple-400">goal:</span>{" "}
                <span className="text-green-400">
                  "Building the Future"
                </span>
              </p>

            </div>

            <p className="font-mono text-sm text-slate-500">
              {"}"}
            </p>

            {/* Bottom highlight */}

            <div className="mt-7 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">

              <p className="text-sm font-semibold text-cyan-300">
                <Sparkles className="mr-2 inline" size={16} />
                Building ideas into reality.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
