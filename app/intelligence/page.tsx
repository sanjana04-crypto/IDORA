"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { useResumeStore } from "@/store/resume-store";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  CircleAlert,
  Lightbulb,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

export default function IntelligencePage() {
  const resumeData = useResumeStore((state) => state.resumeData);
  const hasHydrated = useResumeStore((state) => state.hasHydrated);

  if (!hasHydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#09090b] text-white">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-violet-400/20 border-t-violet-400" />
          <p className="mt-4 text-sm text-slate-500">
            Loading your intelligence...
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
            className="editorial-font text-2xl font-bold tracking-[-0.1em] text-white"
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
              IDORA INTELLIGENCE
            </p>

            <h1 className="editorial-font mt-5 text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
              Nothing to understand
              <span className="block text-slate-500">
                just yet.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-slate-400">
              Build your professional identity first. Once you add your
              experience, skills, projects, and education, IDORA can begin
              finding patterns in your story.
            </p>

            <Link
              href="/import"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-violet-500 px-7 py-4 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-violet-400"
            >
              Import your story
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

  const score = Math.round(
    (completedSections / totalSections) * 100
  );

  const strengths: string[] = [];
  const improvements: string[] = [];
  const nextSteps: string[] = [];

  if (identityComplete) {
    strengths.push(
      "Your core professional identity is clearly established with a name and professional headline."
    );
  }

  if (aboutComplete) {
    strengths.push(
      "Your professional story includes a personal introduction that gives your profile more context."
    );
  }

  if (skills.length >= 5) {
    strengths.push(
      `You have a strong skill foundation with ${skills.length} skills represented in your profile.`
    );
  } else if (skills.length > 0) {
    strengths.push(
      `${skills.length} professional skill${
        skills.length === 1 ? "" : "s"
      } help define what you bring to the table.`
    );
  }

  if (experiences.length > 0) {
    strengths.push(
      `${experiences.length} experience${
        experiences.length === 1 ? "" : "s"
      } help demonstrate how your professional journey has developed.`
    );
  }

  if (projects.length > 0) {
    strengths.push(
      `${projects.length} project${
        projects.length === 1 ? "" : "s"
      } provide practical evidence of your abilities.`
    );
  }

  if (education.length > 0) {
    strengths.push(
      "Your educational journey gives important context to your professional story."
    );
  }

  if (!fullName) {
    improvements.push(
      "Add your full name to establish your professional identity."
    );
  }

  if (!headline) {
    improvements.push(
      "Add a strong professional headline that clearly explains your direction."
    );
  }

  if (!about) {
    improvements.push(
      "Write a short introduction that connects your strengths, interests, and career goals."
    );
  }

  if (skills.length === 0) {
    improvements.push(
      "Add the technical and professional skills that define your capabilities."
    );
  } else if (skills.length < 5) {
    improvements.push(
      "Expand your skills section to create a more complete picture of your capabilities."
    );
  }

  if (experiences.length === 0) {
    improvements.push(
      "Add internships, work experience, volunteering, freelance work, or other relevant activities."
    );
  }

  if (projects.length === 0) {
    improvements.push(
      "Add projects that demonstrate how you apply your skills in practical situations."
    );
  }

  if (education.length === 0) {
    improvements.push(
      "Add your educational background to complete your professional journey."
    );
  }

  if (!identityComplete) {
    nextSteps.push(
      "Start with your name and professional headline."
    );
  }

  if (skills.length === 0) {
    nextSteps.push(
      "Define the skills you want your professional identity to be known for."
    );
  }

  if (projects.length === 0) {
    nextSteps.push(
      "Add a project that gives evidence to your skills."
    );
  }

  if (experiences.length === 0) {
    nextSteps.push(
      "Capture relevant experience, including internships and academic work."
    );
  }

  if (score === 100) {
    nextSteps.push(
      "Your core identity is complete. Refine descriptions and measurable achievements to make your presence even stronger."
    );
  }

  let profileState = "";
  let profileDescription = "";

  if (score < 50) {
    profileState = "just getting started.";
    profileDescription =
      "Your profile has its first building blocks. Focus on adding the missing foundations of your professional identity.";
  } else if (score < 80) {
    profileState = "building momentum.";
    profileDescription =
      "Your story is beginning to connect. Continue filling the missing areas to create a stronger professional picture.";
  } else if (score < 100) {
    profileState = "almost ready.";
    profileDescription =
      "Your professional identity is taking shape beautifully. A few more details will make the story feel complete.";
  } else {
    profileState = "ready to be seen.";
    profileDescription =
      "Your core professional identity is complete. You now have a strong foundation to refine, present, and eventually share.";
  }

  const isReady = score === 100;

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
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
            className="editorial-font text-2xl font-bold tracking-[-0.1em] text-white"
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
          className="border-b border-white/10 pb-12"
        >
          <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-violet-300">
            <Sparkles size={14} />
            IDORA INTELLIGENCE
          </div>

          <h1 className="editorial-font mt-5 max-w-4xl text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">
            Understand what your
            <span className="block text-slate-500">
              story is saying.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
            IDORA looks across your professional identity to understand what
            is already strong, what needs more evidence, and where your next
            step can make the biggest difference.
          </p>
        </motion.section>

        {/* SCORE + INSIGHT */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-10 grid gap-6 lg:grid-cols-3"
        >
          <div className="rounded-[2rem] border border-violet-400/20 bg-[#111116] p-8">
            <div className="flex items-center gap-3 text-violet-300">
              <BarChart3 size={20} />

              <span className="text-xs tracking-[0.15em]">
                PROFILE READINESS
              </span>
            </div>

            <div className="mt-8">
              <p className="editorial-font text-6xl font-semibold tracking-[-0.07em]">
                {score}%
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                {completedSections} of {totalSections} core identity areas
                completed.
              </p>
            </div>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${score}%` }}
                transition={{ duration: 0.8 }}
                className="h-full rounded-full bg-violet-500"
              />
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[#111116] p-8 lg:col-span-2">
            <div className="flex items-center gap-3 text-violet-300">
              <Lightbulb size={20} />

              <span className="text-xs tracking-[0.15em]">
                IDORA INSIGHT
              </span>
            </div>

            <h2 className="editorial-font mt-6 text-3xl font-medium tracking-[-0.05em] sm:text-4xl">
              Your presence is
              <span className="block text-slate-500">
                {profileState}
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
              {profileDescription}
            </p>
          </div>
        </motion.section>

        {/* STRENGTHS + OPPORTUNITIES */}

        <section className="mt-8 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="rounded-[2rem] border border-white/10 bg-[#111116] p-8"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2
                className="text-emerald-400"
                size={21}
              />

              <h2 className="editorial-font text-2xl font-medium">
                What is already strong
              </h2>
            </div>

            <div className="mt-7 space-y-4">
              {strengths.length > 0 ? (
                strengths.map((strength, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-white/5 bg-white/[0.03] p-4 text-sm leading-6 text-slate-300"
                  >
                    {strength}
                  </div>
                ))
              ) : (
                <p className="text-sm leading-7 text-slate-500">
                  Add more information to your identity and IDORA will begin
                  identifying the strengths in your story.
                </p>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-[2rem] border border-white/10 bg-[#111116] p-8"
          >
            <div className="flex items-center gap-3">
              <CircleAlert
                className="text-amber-400"
                size={21}
              />

              <h2 className="editorial-font text-2xl font-medium">
                Opportunities to improve
              </h2>
            </div>

            <div className="mt-7 space-y-4">
              {improvements.length > 0 ? (
                improvements.map((improvement, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-white/5 bg-white/[0.03] p-4 text-sm leading-6 text-slate-300"
                  >
                    {improvement}
                  </div>
                ))
              ) : (
                <p className="rounded-xl border border-violet-400/15 bg-violet-500/[0.05] p-4 text-sm leading-7 text-violet-100">
                  Your core professional identity is complete. The next level
                  is refining your descriptions, achievements, and evidence.
                </p>
              )}
            </div>
          </motion.div>
        </section>

        {/* NEXT BEST STEPS */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-8 rounded-[2rem] border border-white/10 bg-[#111116] p-8 sm:p-10"
        >
          <div className="flex items-center gap-3 text-violet-300">
            <Target size={20} />

            <span className="text-xs tracking-[0.2em]">
              YOUR NEXT BEST STEPS
            </span>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {nextSteps.slice(0, 4).map((step, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-violet-400/20 bg-violet-500/10 text-xs font-medium text-violet-300">
                  {index + 1}
                </span>

                <p className="text-sm leading-6 text-slate-300">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* FINAL ACTION */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 rounded-[2rem] border border-violet-400/20 bg-violet-500/[0.05] p-8 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3 text-violet-300">
                <TrendingUp size={19} />

                <span className="text-xs tracking-[0.2em]">
                  {isReady ? "READY" : "NEXT CHAPTER"}
                </span>
              </div>

              <h2 className="editorial-font mt-5 max-w-2xl text-3xl font-medium tracking-[-0.05em] sm:text-4xl">
                {isReady ? "Your identity is ready." : "Refine your identity"}
                <span className="block text-slate-400">
                  {isReady
                    ? "Take your presence into the world."
                    : "Make every detail count."}
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
                {isReady
                  ? "Your core professional story is complete. You can now view your finished presence and move toward the final IDORA experience."
                  : "Return to the Identity Editor and strengthen the areas IDORA identified as your biggest opportunities."}
              </p>
            </div>

            <Link
              href={isReady ? "/presence" : "/editor"}
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-violet-500 px-8 py-4 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-violet-400"
            >
              {isReady ? "View your presence" : "Improve your profile"}

              {isReady ? (
                <ArrowUpRight size={18} />
              ) : (
                <ArrowRight size={18} />
              )}
            </Link>
          </div>
        </motion.section>
      </div>
    </main>
  );
}