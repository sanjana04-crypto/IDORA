"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { useResumeStore } from "@/store/resume-store";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  CircleAlert,
  FileText,
  FolderKanban,
  GraduationCap,
  Sparkles,
  BriefcaseBusiness,
  Code2,
} from "lucide-react";

export default function ReadyPage() {
  const resumeData = useResumeStore((state) => state.resumeData);
  const hasHydrated = useResumeStore((state) => state.hasHydrated);

  if (!hasHydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#09090b] text-white">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-violet-400/20 border-t-violet-400" />
          <p className="mt-4 text-sm text-slate-500">
            Preparing your final profile...
          </p>
        </div>
      </main>
    );
  }

  if (!resumeData) {
    return (
      <main className="min-h-screen bg-[#09090b] px-6 text-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between py-6 lg:px-2">
          <Link
            href="/studio"
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Studio
          </Link>

          <Link
            href="/"
            className="editorial-font text-2xl font-bold tracking-[-0.1em]"
          >
            IDORA
          </Link>

          <div className="w-[100px]" />
        </nav>

        <section className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center text-center">
          <div>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
              <Sparkles size={28} />
            </div>

            <p className="mt-8 text-xs tracking-[0.2em] text-violet-300">
              FINAL OUTCOME
            </p>

            <h1 className="editorial-font mt-5 text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
              Your story hasn't started
              <span className="block text-slate-500">just yet.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-slate-400">
              Build your professional identity first. Once your story has
              enough detail, IDORA can bring everything together into your
              final professional presence.
            </p>

            <Link
              href="/import"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-violet-500 px-7 py-4 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-violet-400"
            >
              Begin building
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

  const profileItems = [
    {
      label: "Professional identity",
      complete: Boolean(fullName && headline),
    },
    {
      label: "About",
      complete: Boolean(about),
    },
    {
      label: "Skills",
      complete: skills.length > 0,
    },
    {
      label: "Experience",
      complete: experiences.length > 0,
    },
    {
      label: "Projects",
      complete: projects.length > 0,
    },
    {
      label: "Education",
      complete: education.length > 0,
    },
  ];

  const completedItems = profileItems.filter(
    (item) => item.complete
  ).length;

  const completion = Math.round(
    (completedItems / profileItems.length) * 100
  );

  const missingItems = profileItems
    .filter((item) => !item.complete)
    .map((item) => item.label);

  const isComplete = completion === 100;

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      {/* NAVIGATION */}

      <nav className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <Link
            href="/studio"
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Studio
          </Link>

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
            Edit profile
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        {/* HERO */}

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
            <CheckCircle2 size={30} />
          </div>

          <p className="mt-8 text-xs tracking-[0.2em] text-violet-300">
            FINAL OUTCOME
          </p>

          <h1 className="editorial-font mt-5 text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">
            {isComplete ? (
              <>
                Your identity is
                <span className="block text-violet-300">ready.</span>
              </>
            ) : (
              <>
                Your story is
                <span className="block text-slate-500">taking shape.</span>
              </>
            )}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400">
            {isComplete
              ? "Your professional identity has all of its core pieces. Everything is now connected into one complete story."
              : "Your professional identity is already forming. Complete the remaining areas to bring your full story together."}
          </p>
        </motion.section>

        {/* PROFILE SUMMARY */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-14 rounded-[2rem] border border-white/10 bg-[#111116] p-8 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3 text-violet-300">
                <Sparkles size={19} />

                <span className="text-xs tracking-[0.2em]">
                  YOUR PROFESSIONAL IDENTITY
                </span>
              </div>

              <h2 className="editorial-font mt-6 text-4xl font-medium tracking-[-0.05em]">
                {fullName || "Your professional story"}
              </h2>

              {headline && (
                <p className="mt-3 text-lg text-violet-200">
                  {headline}
                </p>
              )}

              {about && (
                <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400">
                  {about}
                </p>
              )}
            </div>

            <div className="shrink-0 text-left lg:text-right">
              <p className="text-xs tracking-[0.15em] text-slate-500">
                PROFILE READINESS
              </p>

              <p className="editorial-font mt-3 text-6xl font-semibold tracking-[-0.07em] text-violet-300">
                {completion}%
              </p>
            </div>
          </div>

          <div className="mt-10 h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completion}%` }}
              transition={{ duration: 0.9 }}
              className="h-full rounded-full bg-violet-500"
            />
          </div>
        </motion.section>

        {/* CORE PROFILE AREAS */}

        <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <OutcomeCard
            icon={Code2}
            title="Skills"
            value={`${skills.length} added`}
            complete={skills.length > 0}
          />

          <OutcomeCard
            icon={BriefcaseBusiness}
            title="Experience"
            value={`${experiences.length} added`}
            complete={experiences.length > 0}
          />

          <OutcomeCard
            icon={FolderKanban}
            title="Projects"
            value={`${projects.length} added`}
            complete={projects.length > 0}
          />

          <OutcomeCard
            icon={GraduationCap}
            title="Education"
            value={`${education.length} added`}
            complete={education.length > 0}
          />

          <OutcomeCard
            icon={FileText}
            title="Professional story"
            value={about ? "Added" : "Not added"}
            complete={Boolean(about)}
          />

          <OutcomeCard
            icon={Sparkles}
            title="Identity"
            value={fullName && headline ? "Complete" : "Needs detail"}
            complete={Boolean(fullName && headline)}
          />
        </section>

        {/* COMPLETION STATUS */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-8 rounded-[2rem] border border-white/10 bg-[#111116] p-8 sm:p-10"
        >
          <div className="flex items-center gap-3">
            {isComplete ? (
              <CheckCircle2 className="text-violet-300" size={22} />
            ) : (
              <CircleAlert className="text-amber-400" size={22} />
            )}

            <h2 className="editorial-font text-2xl font-medium">
              {isComplete
                ? "Everything is in place"
                : "A few pieces are still missing"}
            </h2>
          </div>

          {missingItems.length > 0 ? (
            <div className="mt-7 flex flex-wrap gap-3">
              {missingItems.map((section, index) => (
                <span
                  key={`${section}-${index}`}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-400"
                >
                  {section}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400">
              Your core identity is complete. You now have a structured
              professional story that can be explored, refined, and presented
              through IDORA.
            </p>
          )}
        </motion.section>

        {/* WHAT COMES NEXT */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-8 rounded-[2rem] border border-violet-400/20 bg-violet-500/[0.05] p-8 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs tracking-[0.2em] text-violet-300">
                {isComplete ? "THE NEXT CHAPTER" : "KEEP BUILDING"}
              </p>

              <h2 className="editorial-font mt-5 max-w-2xl text-3xl font-medium tracking-[-0.05em] sm:text-4xl">
                {isComplete
                  ? "Your presence is ready to explore."
                  : "Complete your professional story."}
                <span className="block text-slate-500">
                  {isComplete
                    ? "See everything come together."
                    : "Every detail strengthens your identity."}
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
                {isComplete
                  ? "Explore your complete IDORA Presence and see your professional identity as one connected story."
                  : "Return to the editor and complete the remaining areas before moving into your final professional presence."}
              </p>
            </div>

            <Link
              href={isComplete ? "/presence" : "/editor"}
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-violet-500 px-8 py-4 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-violet-400"
            >
              {isComplete
                ? "Explore your presence"
                : "Continue building"}

              <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.section>

        {/* BOTTOM ACTIONS */}

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/presence"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm text-slate-300 transition hover:border-violet-400/30 hover:text-white"
          >
            View Presence
            <ArrowUpRight size={16} />
          </Link>

          <Link
            href="/studio"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm text-slate-500 transition hover:text-white"
          >
            Return to Studio
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
}

function OutcomeCard({
  icon: Icon,
  title,
  value,
  complete,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  value: string;
  complete: boolean;
}) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.02] p-6">
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-violet-300">
          <Icon size={20} />
        </div>

        {complete && (
          <Check
            size={18}
            className="text-violet-300"
          />
        )}
      </div>

      <h3 className="editorial-font mt-8 text-xl font-medium">
        {title}
      </h3>

      <p
        className={`mt-2 text-sm ${
          complete ? "text-slate-400" : "text-slate-600"
        }`}
      >
        {value}
      </p>
    </div>
  );
}