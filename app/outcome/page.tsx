"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import LogoutButton from "@/components/logout-button";
import { useResumeStore } from "@/store/resume-store";

import {
ArrowLeft,
ArrowRight,
BriefcaseBusiness,
CheckCircle2,
FileText,
Globe2,
Sparkles,
} from "lucide-react";

export default function OutcomePage() {
const resumeData = useResumeStore((state) => state.resumeData);
const hasHydrated = useResumeStore((state) => state.hasHydrated);

if (!hasHydrated) {
return ( <main className="flex min-h-screen items-center justify-center bg-[#09090b] text-white"> <div className="text-center"> <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-violet-400/20 border-t-violet-400" />

```
      <p className="mt-4 text-sm text-slate-500">
        Preparing your outcomes...
      </p>
    </div>
  </main>
);


}

if (!resumeData) {
return ( <main className="min-h-screen bg-[#09090b] px-6 text-white"> <nav className="mx-auto flex max-w-7xl items-center justify-between py-6 lg:px-2"> <Link
         href="/studio"
         className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
       > <ArrowLeft size={17} />
Back to Studio </Link>


      <Link
        href="/"
        className="editorial-font text-2xl font-bold tracking-[-0.1em]"
      >
        IDORA
      </Link>

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-medium text-white">
          I
        </div>

        <LogoutButton />
      </div>
    </nav>

    <section className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center text-center">
      <div>
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
          <Sparkles size={28} />
        </div>

        <p className="mt-8 text-xs tracking-[0.2em] text-violet-300">
          IDORA OUTCOMES
        </p>

        <h1 className="editorial-font mt-5 text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
          Nothing to create
          <span className="block text-slate-500">just yet.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-slate-400">
          Build your professional identity first. Once your story is ready,
          IDORA can help you turn it into something you can actually use.
        </p>

        <Link
          href="/import"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-violet-500 px-7 py-4 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-violet-400"
        >
          Start building
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  </main>
);

}

const fullName = resumeData.fullName?.trim() || "";
const headline = resumeData.headline?.trim() || "";
const about = resumeData.about?.trim() || "";

const skills = resumeData.skills || [];
const experiences = resumeData.experiences || [];
const projects = resumeData.projects || [];
const education = resumeData.education || [];

const identityComplete = Boolean(fullName && headline);
const aboutComplete = Boolean(about);
const skillsComplete = skills.length > 0;
const experienceComplete = experiences.length > 0;
const projectsComplete = projects.length > 0;
const educationComplete = education.length > 0;

const completedSections = [
identityComplete,
aboutComplete,
skillsComplete,
experienceComplete,
projectsComplete,
educationComplete,
].filter(Boolean).length;

const totalSections = 6;

const completion = Math.round(
(completedSections / totalSections) * 100
);

const isReady = completion === 100;

const profileName = fullName || "Your professional identity";

return ( <main className="min-h-screen bg-[#09090b] text-white">

  {/* NAVIGATION */}
  <nav className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/90 backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">

      {/* Back */}
      <Link
        href="/presence"
        className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
      >
        <ArrowLeft size={17} />
        Back to Presence
      </Link>

      {/* Logo */}
      <Link
        href="/"
        className="editorial-font text-2xl font-bold tracking-[-0.1em]"
      >
        IDORA
      </Link>

      {/* Account controls */}
      <div className="flex items-center gap-3">
        <Link
          href="/editor"
          className="hidden text-sm text-violet-300 transition hover:text-violet-200 sm:block"
        >
          Edit identity
        </Link>

        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-medium text-white">
          {fullName ? fullName.charAt(0).toUpperCase() : "I"}
        </div>

        <LogoutButton />
      </div>

    </div>
  </nav>

  <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

    {/* HERO */}
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="border-b border-white/10 pb-14"
    >
      <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-violet-300">
        <Sparkles size={14} />
        IDORA OUTCOMES
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-4xl">
          <h1 className="editorial-font text-5xl font-semibold tracking-[-0.06em] sm:text-6xl lg:text-7xl">
            Turn your story
            <span className="block text-slate-500">
              into something real.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400">
            Your professional identity is the foundation. Now you can shape
            that identity into different outcomes for different moments,
            opportunities, and audiences.
          </p>
        </div>

        <div className="rounded-[2rem] border border-violet-400/20 bg-violet-500/[0.05] p-6">
          <p className="text-xs tracking-[0.18em] text-violet-300">
            PROFILE FOUNDATION
          </p>

          <div className="mt-5 flex items-end gap-3">
            <p className="editorial-font text-5xl font-semibold tracking-[-0.07em]">
              {completion}%
            </p>

            <p className="pb-2 text-sm text-slate-500">
              complete
            </p>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completion}%` }}
              transition={{ duration: 0.9 }}
              className="h-full rounded-full bg-violet-500"
            />
          </div>
        </div>
      </div>
    </motion.section>

    {/* PROFILE CONTEXT */}
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="mt-10 rounded-[2rem] border border-white/10 bg-[#111116] p-7 sm:p-8"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs tracking-[0.18em] text-slate-500">
            YOUR FOUNDATION
          </p>

          <h2 className="editorial-font mt-3 text-2xl font-medium tracking-[-0.04em]">
            {profileName}
          </h2>

          {headline && (
            <p className="mt-2 text-sm text-violet-300">
              {headline}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <CheckCircle2
            size={19}
            className={
              isReady
                ? "text-emerald-400"
                : "text-violet-300"
            }
          />

          <p className="text-sm text-slate-400">
            {isReady
              ? "Your core identity is ready."
              : `${completedSections} of ${totalSections} identity areas are complete.`}
          </p>
        </div>
      </div>
    </motion.section>

    {/* OUTCOME OPTIONS */}
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className="mt-14"
    >
      <div>
        <p className="text-xs tracking-[0.2em] text-slate-500">
          CHOOSE YOUR OUTCOME
        </p>

        <h2 className="editorial-font mt-3 text-3xl font-medium tracking-[-0.05em] sm:text-4xl">
          One identity.
          <span className="block text-slate-500">
            Different ways to use it.
          </span>
        </h2>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">

        {/* RESUME */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="rounded-[2rem] border border-violet-400/20 bg-violet-500/[0.04] p-8 sm:p-10"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
            <FileText size={25} />
          </div>

          <p className="mt-8 text-xs tracking-[0.18em] text-violet-300">
            PROFESSIONAL RESUME
          </p>

          <h3 className="editorial-font mt-4 text-3xl font-medium tracking-[-0.05em]">
            A focused version
            <span className="block text-slate-500">
              for opportunities.
            </span>
          </h3>

          <p className="mt-6 max-w-lg text-sm leading-7 text-slate-400">
            Shape your professional identity into a clean, structured
            resume that brings together your experience, skills, projects,
            and education.
          </p>

          <div className="mt-8 space-y-3 text-sm text-slate-400">
            <p>• Structured professional layout</p>
            <p>• Built from your IDORA identity</p>
            <p>• Ready for printing and PDF export</p>
          </div>

          <Link
            href="/outcome/resume"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-violet-500 px-7 py-4 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-violet-400"
          >
            Build resume
            <ArrowRight size={18} />
          </Link>
        </motion.div>

        {/* PORTFOLIO */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="rounded-[2rem] border border-white/10 bg-[#111116] p-8 sm:p-10"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-violet-300">
            <Globe2 size={25} />
          </div>

          <p className="mt-8 text-xs tracking-[0.18em] text-slate-500">
            PORTFOLIO PROFILE
          </p>

          <h3 className="editorial-font mt-4 text-3xl font-medium tracking-[-0.05em]">
            A richer way
            <span className="block text-slate-500">
              to tell your story.
            </span>
          </h3>

          <p className="mt-6 max-w-lg text-sm leading-7 text-slate-400">
            Turn your identity into a portfolio-style experience that gives
            your projects, journey, skills, and professional story more
            space to breathe.
          </p>

          <div className="mt-8 space-y-3 text-sm text-slate-400">
            <p>• Story-driven professional profile</p>
            <p>• Project-focused presentation</p>
            <p>• Foundation for future sharing</p>
          </div>

          <Link
            href="/outcome/portfolio"
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-7 py-4 text-sm font-medium text-slate-200 transition hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white"
          >
            Explore portfolio
            <ArrowRight size={18} />
          </Link>
        </motion.div>

      </div>
    </motion.section>

    {/* FINAL MESSAGE */}
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25 }}
      className="mt-14 rounded-[2rem] border border-white/10 bg-white/[0.02] p-8 sm:p-10"
    >
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-violet-300">
            <BriefcaseBusiness size={20} />
            <span className="text-xs tracking-[0.2em]">
              THE IDORA IDEA
            </span>
          </div>

          <h2 className="editorial-font mt-5 text-3xl font-medium tracking-[-0.05em] sm:text-4xl">
            Your profile should not
            <span className="block text-slate-500">
              live in just one format.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-400">
            IDORA begins with one professional identity and helps you
            transform that foundation depending on what you need next.
            A resume, a portfolio, and eventually a shareable public
            presence can all grow from the same story.
          </p>
        </div>

        <Link
          href="/presence"
          className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-7 py-4 text-sm font-medium text-slate-300 transition hover:border-violet-400/30 hover:text-white"
        >
          View your presence
          <ArrowRight size={18} />
        </Link>
      </div>
    </motion.section>

  </div>
</main>

);
}
