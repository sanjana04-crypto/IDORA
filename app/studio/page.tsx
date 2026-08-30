"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import LogoutButton from "@/components/logout-button";

import { useResumeStore } from "@/store/resume-store";

import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Code2,
  FileUp,
  FolderKanban,
  GraduationCap,
  Sparkles,
} from "lucide-react";

export default function StudioPage() {
  const resumeData = useResumeStore((state) => state.resumeData);

  const fullName = resumeData?.fullName || "";
  const headline = resumeData?.headline || "";
  const about = resumeData?.about || "";

  const experienceCount = resumeData?.experiences.length || 0;
  const projectCount = resumeData?.projects.length || 0;
  const skillCount = resumeData?.skills.length || 0;
  const educationCount = resumeData?.education.length || 0;

  const identityStarted = Boolean(fullName || headline || about);

  const startedSections = [
    experienceCount > 0,
    projectCount > 0,
    skillCount > 0,
    educationCount > 0,
  ].filter(Boolean).length;

  const completedSections = [
    identityStarted,
    experienceCount > 0,
    projectCount > 0,
    skillCount > 0,
    educationCount > 0,
  ].filter(Boolean).length;

  const completion = Math.round((completedSections / 5) * 100);

  const sections = [
    {
      icon: BriefcaseBusiness,
      title: "Experience",
      description: "Add the work that shaped your journey.",
      href: "/editor?section=experience",
      count: experienceCount,
    },
    {
      icon: FolderKanban,
      title: "Projects",
      description: "Show what you have created.",
      href: "/editor?section=projects",
      count: projectCount,
    },
    {
      icon: Code2,
      title: "Skills",
      description: "Define what you bring to the table.",
      href: "/editor?section=skills",
      count: skillCount,
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "Build your academic story.",
      href: "/editor?section=education",
      count: educationCount,
    },
  ];

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      {/* TOP NAVIGATION */}
<nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
  <Link
    href="/"
    className="flex items-center transition hover:opacity-80"
  >
    <span className="editorial-font text-2xl font-bold tracking-[-0.1em] text-white">
      IDORA
    </span>
  </Link>

  <div className="flex items-center gap-3">
    <Link
      href="/"
      className="hidden rounded-full px-4 py-2 text-sm text-slate-400 transition hover:text-white sm:block"
    >
      Back to home
    </Link>

    {/* Profile initial */}
    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-medium text-white">
      {fullName ? fullName.charAt(0).toUpperCase() : "I"}
    </div>

    {/* Logout button */}
    <LogoutButton />
  </div>
</nav>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-10 lg:px-8">
        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm tracking-[0.2em] text-violet-300">
            YOUR STUDIO
          </p>

          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="editorial-font max-w-3xl text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">
  {resumeData ? (
    <>
      Shape {fullName.split(" ")[0]}'s
      <span className="block text-slate-500">
        professional presence.
      </span>
    </>
  ) : (
    <>
      Start shaping your
      <span className="block text-slate-500">
        professional presence.
      </span>
    </>
  )}
</h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-400">
                Your experience is more than a list of qualifications.
                Build, refine, and shape it into something worth exploring.
              </p>
            </div>

            <Link
              href="/import"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-violet-500 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-violet-400"
            >
              <FileUp size={18} />
              Import your story
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        {/* PROFILE READINESS */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-16 grid gap-5 lg:grid-cols-[1.4fr_0.6fr]"
        >
          <div className="glass rounded-[2rem] p-8 sm:p-10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-xs tracking-[0.2em] text-slate-500">
                  YOUR PRESENCE
                </p>

                <h2 className="editorial-font mt-4 text-4xl font-medium tracking-[-0.05em]">
                  It starts with
                  <span className="text-violet-300"> your story.</span>
                </h2>
              </div>

              <Sparkles className="text-violet-300" size={24} />
            </div>

            <div className="mt-10">
              <div className="flex items-end justify-between">
                <span className="editorial-font text-6xl font-semibold tracking-[-0.07em]">
                  {completion}%
                </span>

                <span className="pb-2 text-sm text-slate-500">
                  Profile readiness
                </span>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-violet-500 transition-all duration-500"
                  style={{ width: `${completion}%` }}
                />
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-sm leading-7 text-slate-500">
                {resumeData
                  ? "Your career identity is taking shape. Keep refining each section to strengthen your professional presence."
                  : "Import your resume or begin building your career identity manually. Every piece you add strengthens your presence."}
              </p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-violet-400/15 bg-violet-500/5 p-8">
            <p className="text-xs tracking-[0.2em] text-violet-300">
              {resumeData ? "NEXT STEP" : "FIRST STEP"}
            </p>

            <h3 className="editorial-font mt-5 text-3xl font-medium tracking-[-0.05em]">
              {resumeData ? "Keep building your" : "Bring your story"}
              <span className="block text-slate-500">
                {resumeData ? "professional identity." : "into the studio."}
              </span>
            </h3>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              {resumeData
                ? "Explore your professional presence or let IDORA analyze the strengths and gaps in your profile."
                : "Start with the resume you already have. IDORA will help turn it into a structured career identity."}
            </p>

            <Link
              href={resumeData ? "/editor" : "/import"}
              className="mt-8 flex items-center gap-2 text-sm font-medium text-violet-300 transition hover:text-violet-200"
            >
              {resumeData ? "Continue editing" : "Begin importing"}
              <ArrowRight size={17} />
            </Link>
          </div>
        </motion.section>

{/* INTELLIGENCE */}

<motion.section
  initial={{ opacity: 0, y: 25 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, delay: 0.15 }}
  className="mt-5"
>
  <div className="rounded-[2rem] border border-violet-400/15 bg-violet-500/[0.04] p-8 sm:p-10">
    <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
      <div>
        <div className="flex items-center gap-3 text-violet-300">
          <Sparkles size={18} />

          <span className="text-xs tracking-[0.2em]">
            IDORA INTELLIGENCE
          </span>
        </div>

        <h2 className="editorial-font mt-5 max-w-2xl text-4xl font-medium tracking-[-0.05em]">
          Understand what your
          <span className="block text-slate-500">
            profile is saying.
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400">
          Analyze your professional profile, discover your strengths,
          identify missing areas, and find the smartest next step for
          improving your career identity.
        </p>
      </div>

      <Link
        href="/intelligence"
        className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-violet-500 px-7 py-4 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-violet-400"
      >
        Explore Intelligence

        <ArrowUpRight size={17} />
      </Link>
    </div>
  </div>
</motion.section>

        {/* IDENTITY SECTIONS */}
        <section className="mt-16">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs tracking-[0.2em] text-slate-500">
                BUILD YOUR IDENTITY
              </p>

              <h2 className="editorial-font mt-3 text-3xl font-medium tracking-[-0.05em]">
                The pieces of your story.
              </h2>
            </div>

            <span className="hidden text-sm text-slate-600 sm:block">
              {startedSections} of 4 sections started
            </span>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {sections.map((section, index) => {
              const Icon = section.icon;

              return (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + index * 0.08 }}
                >
                  <Link
                    href={section.href}
                    className="group flex items-center justify-between rounded-[1.5rem] border border-white/10 bg-white/[0.02] p-6 transition hover:border-violet-400/30 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-violet-300">
                        <Icon size={21} />
                      </div>

                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="editorial-font text-xl font-medium">
                            {section.title}
                          </h3>

                          <span className="text-xs text-slate-600">
                            {section.count}
                          </span>
                        </div>

                        <p className="mt-1 text-sm text-slate-500">
                          {section.description}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-slate-600 transition group-hover:text-violet-300"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* EXPLORE IDORA */}
        <section className="mt-16">
          <div>
            <p className="text-xs tracking-[0.2em] text-violet-300">
              EXPLORE YOUR PROFILE
            </p>

            <h2 className="editorial-font mt-3 text-3xl font-medium tracking-[-0.05em]">
              See your story from
              <span className="block text-slate-500">
                different perspectives.
              </span>
            </h2>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {/* PRESENCE */}
            <Link
              href="/presence"
              className="group rounded-[2rem] border border-white/10 bg-white/[0.02] p-8 transition hover:border-violet-400/30 hover:bg-white/[0.04]"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-violet-300">
                  <Sparkles size={21} />
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-slate-600 transition group-hover:text-violet-300"
                />
              </div>

              <p className="mt-10 text-xs tracking-[0.2em] text-violet-300">
                IDORA PRESENCE
              </p>

              <h3 className="editorial-font mt-4 text-3xl font-medium tracking-[-0.05em]">
                See your work
                <span className="block text-slate-500">
                  come together.
                </span>
              </h3>

              <p className="mt-5 max-w-md text-sm leading-7 text-slate-500">
                Explore your professional identity as a living digital profile,
                not just a collection of resume sections.
              </p>
            </Link>

            {/* INTELLIGENCE */}
            <Link
              href="/intelligence"
              className="group rounded-[2rem] border border-violet-400/15 bg-violet-500/[0.05] p-8 transition hover:border-violet-400/40 hover:bg-violet-500/[0.08]"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                  <BarChart3 size={21} />
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-slate-600 transition group-hover:text-violet-300"
                />
              </div>

              <p className="mt-10 text-xs tracking-[0.2em] text-violet-300">
                IDORA INTELLIGENCE
              </p>

              <h3 className="editorial-font mt-4 text-3xl font-medium tracking-[-0.05em]">
                Understand your
                <span className="block text-slate-500">
                  professional potential.
                </span>
              </h3>

              <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
                Discover your profile strengths, improvement opportunities,
                skill evidence, and the next best steps for your career story.
              </p>
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}