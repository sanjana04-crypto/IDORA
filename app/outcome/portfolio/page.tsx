"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { useResumeStore } from "@/store/resume-store";

import {
ArrowLeft,
ArrowRight,
BriefcaseBusiness,
Code2,
FolderKanban,
GraduationCap,
Sparkles,
} from "lucide-react";

export default function PortfolioOutcomePage() {
const resumeData = useResumeStore((state) => state.resumeData);
const hasHydrated = useResumeStore((state) => state.hasHydrated);

if (!hasHydrated) {
return ( <main className="flex min-h-screen items-center justify-center bg-[#09090b] text-white"> <div className="text-center"> <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-violet-400/20 border-t-violet-400" /> <p className="mt-4 text-sm text-slate-500">
Building your portfolio... </p> </div> </main>
);
}

if (!resumeData) {
return ( <main className="flex min-h-screen items-center justify-center bg-[#09090b] px-6 text-center text-white"> <div className="max-w-lg"> <FolderKanban className="mx-auto text-violet-300" size={32} />

```
      <h1 className="editorial-font mt-6 text-4xl font-semibold">
        No profile found.
      </h1>

      <p className="mt-4 text-sm leading-7 text-slate-400">
        Build your professional identity first, then return here to create
        your portfolio.
      </p>

      <Link
        href="/import"
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-violet-500 px-7 py-4 text-sm font-semibold text-white"
      >
        Start building
        <ArrowRight size={18} />
      </Link>
    </div>
  </main>
);


}

const fullName = resumeData.fullName?.trim() || "Your Name";
const headline = resumeData.headline?.trim() || "";
const about = resumeData.about?.trim() || "";

const skills = resumeData.skills || [];
const experiences = resumeData.experiences || [];
const projects = resumeData.projects || [];
const education = resumeData.education || [];

return ( <main className="min-h-screen bg-[#09090b] text-white"> <nav className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/90 backdrop-blur-xl"> <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8"> <Link
         href="/outcome"
         className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
       > <ArrowLeft size={17} />
Back to Outcomes </Link>

      <Link
        href="/"
        className="editorial-font text-2xl font-bold tracking-[-0.1em]"
      >
        IDORA
      </Link>

      <Link
        href="/editor"
        className="text-sm text-violet-300 transition hover:text-violet-200"
      >
        Edit identity
      </Link>
    </div>
  </nav>

  <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="border-b border-white/10 pb-16"
    >
      <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-violet-300">
        <Sparkles size={14} />
        IDORA PORTFOLIO
      </div>

      <div className="mt-10 max-w-4xl">
        <h1 className="editorial-font text-5xl font-semibold tracking-[-0.06em] sm:text-6xl lg:text-7xl">
          {fullName}
        </h1>

        {headline && (
          <p className="mt-6 text-xl text-violet-200 sm:text-2xl">
            {headline}
          </p>
        )}

        {about && (
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400">
            {about}
          </p>
        )}
      </div>
    </motion.section>

    {skills.length > 0 && (
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-16"
      >
        <div className="flex items-center gap-3">
          <Code2 className="text-violet-300" size={21} />

          <h2 className="editorial-font text-3xl font-medium tracking-[-0.05em]">
            What I work with
          </h2>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          {skills.map((skill, index) => (
            <span
              key={`${skill}-${index}`}
              className="rounded-full border border-violet-400/20 bg-violet-500/[0.06] px-4 py-2.5 text-sm text-violet-100"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.section>
    )}

    {projects.length > 0 && (
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mt-20"
      >
        <div className="flex items-center gap-3">
          <FolderKanban className="text-violet-300" size={21} />

          <h2 className="editorial-font text-3xl font-medium tracking-[-0.05em]">
            Selected work
          </h2>
        </div>

        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
          A collection of projects and ideas that represent what I enjoy
          building and exploring.
        </p>

        <div className="mt-9 grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group rounded-[2rem] border border-white/10 bg-[#111116] p-8 transition hover:border-violet-400/30"
            >
              <div className="flex items-start justify-between gap-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                  <FolderKanban size={21} />
                </div>

                <ArrowRight className="text-slate-600" size={19} />
              </div>

              <h3 className="editorial-font mt-10 text-2xl font-medium">
                {project.title}
              </h3>

              {project.role && (
                <p className="mt-2 text-sm text-violet-300">
                  {project.role}
                </p>
              )}

              {project.description && (
                <p className="mt-5 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>
              )}

              {project.technologies && (
                <p className="mt-6 text-xs tracking-wide text-slate-500">
                  {project.technologies}
                </p>
              )}
            </div>
          ))}
        </div>
      </motion.section>
    )}

    {experiences.length > 0 && (
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-20"
      >
        <div className="flex items-center gap-3">
          <BriefcaseBusiness className="text-violet-300" size={21} />

          <h2 className="editorial-font text-3xl font-medium tracking-[-0.05em]">
            My journey
          </h2>
        </div>

        <div className="mt-9 space-y-5">
          {experiences.map((experience) => (
            <div
              key={experience.id}
              className="rounded-[1.75rem] border border-white/10 bg-white/[0.02] p-7 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row">
                <div>
                  <h3 className="editorial-font text-2xl font-medium">
                    {experience.role}
                  </h3>

                  {experience.company && (
                    <p className="mt-2 text-sm text-violet-300">
                      {experience.company}
                    </p>
                  )}
                </div>

                {experience.timeline && (
                  <p className="text-sm text-slate-500">
                    {experience.timeline}
                  </p>
                )}
              </div>

              {experience.description && (
                <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-400">
                  {experience.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </motion.section>
    )}

    {education.length > 0 && (
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="mt-20"
      >
        <div className="flex items-center gap-3">
          <GraduationCap className="text-violet-300" size={21} />

          <h2 className="editorial-font text-3xl font-medium tracking-[-0.05em]">
            Education
          </h2>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {education.map((item) => (
            <div
              key={item.id}
              className="rounded-[1.75rem] border border-white/10 bg-[#111116] p-7"
            >
              <h3 className="editorial-font text-xl font-medium">
                {item.degree}
              </h3>

              {item.institution && (
                <p className="mt-3 text-sm text-violet-300">
                  {item.institution}
                </p>
              )}

              {item.timeline && (
                <p className="mt-4 text-sm text-slate-500">
                  {item.timeline}
                </p>
              )}
            </div>
          ))}
        </div>
      </motion.section>
    )}

    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="mt-24 border-t border-white/10 py-16"
    >
      <div className="rounded-[2rem] border border-violet-400/20 bg-violet-500/[0.05] p-8 sm:p-12">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-violet-300">
              <Sparkles size={19} />
              <span className="text-xs tracking-[0.2em]">
                YOUR DIGITAL PRESENCE
              </span>
            </div>

            <h2 className="editorial-font mt-6 text-4xl font-medium tracking-[-0.05em] sm:text-5xl">
              Your story has
              <span className="block text-slate-500">
                more than one format.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-slate-400">
              Keep refining your identity as you grow. Every project, skill,
              and experience can become another part of the story you share
              with the world.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/outcome"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-slate-300 transition hover:border-violet-400/30 hover:text-white"
            >
              View outcomes
            </Link>

            <Link
              href="/editor"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-violet-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-400"
            >
              Keep building
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  </div>
</main>

);
}
