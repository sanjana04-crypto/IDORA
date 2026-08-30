"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { useResumeStore } from "@/store/resume-store";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Brain,
  BriefcaseBusiness,
  CheckCircle2,
  CircleAlert,
  Code2,
  GraduationCap,
  Lightbulb,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

export default function AnalyzePage() {
  const resumeData = useResumeStore((state) => state.resumeData);
  const hasHydrated = useResumeStore((state) => state.hasHydrated);

  if (!hasHydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#09090b] text-white">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-violet-400/20 border-t-violet-400" />

          <p className="mt-4 text-sm text-slate-500">
            Analyzing your professional story...
          </p>
        </div>
      </main>
    );
  }

  if (!resumeData) {
    return (
      <main className="min-h-screen bg-[#09090b] px-6 text-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between py-6">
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
              <Brain size={28} />
            </div>

            <p className="mt-8 text-xs tracking-[0.2em] text-violet-300">
              IDORA ANALYZE
            </p>

            <h1 className="editorial-font mt-5 text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
              Your story needs
              <span className="block text-slate-500">
                something to analyze.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-slate-400">
              Add your professional information first. Once your profile starts
              taking shape, IDORA can identify patterns, strengths, gaps, and
              possible next directions.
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

  const strengths: string[] = [];
  const opportunities: string[] = [];
  const recommendations: string[] = [];
  const signals: string[] = [];

  // PROFILE COMPLETENESS

  const identityScore =
    (fullName ? 50 : 0) +
    (headline ? 30 : 0) +
    (about ? 20 : 0);

  const skillsScore =
    skills.length >= 8
      ? 100
      : skills.length >= 5
      ? 75
      : skills.length >= 3
      ? 50
      : skills.length > 0
      ? 25
      : 0;

  const experienceScore =
    experiences.length >= 2
      ? 100
      : experiences.length === 1
      ? 60
      : 0;

  const projectScore =
    projects.length >= 3
      ? 100
      : projects.length === 2
      ? 75
      : projects.length === 1
      ? 45
      : 0;

  const educationScore = education.length > 0 ? 100 : 0;

  const overallScore = Math.round(
    (identityScore +
      skillsScore +
      experienceScore +
      projectScore +
      educationScore) /
      5
  );

  // STRENGTHS

  if (fullName && headline) {
    strengths.push(
      "Your profile has a clear professional identity, making it easier for someone to understand who you are and where you are heading."
    );
  }

  if (about) {
    strengths.push(
      "Your profile includes a personal introduction, giving your professional story more context and personality."
    );
  }

  if (skills.length >= 5) {
    strengths.push(
      `You have a solid skills foundation with ${skills.length} skills represented across your professional identity.`
    );
  } else if (skills.length > 0) {
    strengths.push(
      "You have begun defining your capabilities, creating an early foundation for your professional positioning."
    );
  }

  if (projects.length > 0) {
    strengths.push(
      `${projects.length} project${
        projects.length === 1 ? "" : "s"
      } provide practical evidence of what you can create and apply.`
    );
  }

  if (experiences.length > 0) {
    strengths.push(
      "Your experience section gives your profile real-world context beyond skills alone."
    );
  }

  if (education.length > 0) {
    strengths.push(
      "Your educational background helps connect your current knowledge with your broader professional journey."
    );
  }

  // OPPORTUNITIES

  if (!headline) {
    opportunities.push(
      "Your professional direction is not yet immediately clear. A strong headline can help communicate what you want to be known for."
    );
  }

  if (!about) {
    opportunities.push(
      "Your profile would benefit from a short professional introduction explaining your interests, strengths, and goals."
    );
  }

  if (skills.length < 5) {
    opportunities.push(
      "Your skills section could be expanded to give a clearer picture of your technical and professional capabilities."
    );
  }

  if (projects.length === 0) {
    opportunities.push(
      "There is currently little practical evidence showing how you apply your skills. Projects can help turn claims into proof."
    );
  }

  if (experiences.length === 0) {
    opportunities.push(
      "Your profile currently has limited real-world experience evidence. Internships, volunteering, freelance work, academic work, and leadership activities can all strengthen this area."
    );
  }

  if (education.length === 0) {
    opportunities.push(
      "Adding your educational journey would help complete the timeline of your professional development."
    );
  }

  // CAREER SIGNALS

  if (skills.length > 0 && projects.length > 0) {
    signals.push(
      "Builder signal: your profile shows that you are not only learning skills but also applying them."
    );
  }

  if (experiences.length > 0 && projects.length > 0) {
    signals.push(
      "Evidence signal: your profile combines practical experience with independent or structured project work."
    );
  }

  if (education.length > 0 && skills.length > 0) {
    signals.push(
      "Growth signal: your profile connects formal learning with practical capabilities."
    );
  }

  if (skills.length >= 5 && projects.length >= 2) {
    signals.push(
      "Portfolio signal: you are beginning to build enough evidence for a stronger professional presence."
    );
  }

  if (signals.length === 0) {
    signals.push(
      "Foundation signal: your professional identity is still being assembled, which means the next few additions can make a significant difference."
    );
  }

  // RECOMMENDATIONS

  if (!headline) {
    recommendations.push(
      "Create a professional headline that clearly communicates your current direction or career goal."
    );
  }

  if (skills.length < 5) {
    recommendations.push(
      "Add your strongest technical, professional, and transferable skills."
    );
  }

  if (projects.length === 0) {
    recommendations.push(
      "Add at least one strong project that demonstrates how you use your skills in practice."
    );
  }

  if (experiences.length === 0) {
    recommendations.push(
      "Include internships, volunteering, freelance work, academic responsibilities, or other meaningful experience."
    );
  }

  if (!about) {
    recommendations.push(
      "Write a concise professional introduction that connects your interests, strengths, and future direction."
    );
  }

  if (overallScore >= 80) {
    recommendations.push(
      "Refine your strongest entries by adding outcomes, achievements, measurable results, and clearer descriptions."
    );
  }

  const profileLevel =
    overallScore < 35
      ? "Foundation stage"
      : overallScore < 60
      ? "Taking shape"
      : overallScore < 80
      ? "Building momentum"
      : overallScore < 100
      ? "Strong professional foundation"
      : "Ready to be seen";

  const profileDescription =
    overallScore < 35
      ? "Your professional story has started, but there is still plenty of room to add the building blocks that will define your identity."
      : overallScore < 60
      ? "Your profile is beginning to connect. The next additions should focus on evidence and clarity."
      : overallScore < 80
      ? "Your professional identity has meaningful structure. Strengthening the missing areas will make your story more convincing."
      : overallScore < 100
      ? "Your profile is strong and well developed. Focus now on refining quality, achievements, and evidence."
      : "Your core professional identity is complete and ready to become a polished digital presence.";

  const topPriority =
    projects.length === 0
      ? "Add practical evidence"
      : skills.length < 5
      ? "Strengthen your skill foundation"
      : experiences.length === 0
      ? "Add relevant experience"
      : !headline
      ? "Clarify your professional direction"
      : overallScore < 100
      ? "Complete the remaining profile details"
      : "Refine your strongest evidence";

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <nav className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <Link
            href="/presence"
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Presence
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
          className="border-b border-white/10 pb-12"
        >
          <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-violet-300">
            <Brain size={15} />
            IDORA ANALYZE
          </div>

          <h1 className="editorial-font mt-5 max-w-4xl text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">
            Your profile has
            <span className="block text-slate-500">
              a story beneath the story.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400">
            IDORA looks beyond individual sections to understand how your
            skills, experience, projects, and education connect together.
          </p>
        </motion.section>

        {/* OVERVIEW */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-10 grid gap-6 lg:grid-cols-3"
        >
          <div className="rounded-[2rem] border border-violet-400/20 bg-[#111116] p-8">
            <div className="flex items-center gap-3 text-violet-300">
              <TrendingUp size={20} />

              <span className="text-xs tracking-[0.15em]">
                PROFILE SIGNAL
              </span>
            </div>

            <p className="editorial-font mt-8 text-6xl font-semibold tracking-[-0.07em]">
              {overallScore}%
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Overall professional profile strength.
            </p>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${overallScore}%` }}
                transition={{ duration: 0.9 }}
                className="h-full rounded-full bg-violet-500"
              />
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[#111116] p-8 lg:col-span-2">
            <div className="flex items-center gap-3 text-violet-300">
              <Lightbulb size={20} />

              <span className="text-xs tracking-[0.15em]">
                IDORA VERDICT
              </span>
            </div>

            <h2 className="editorial-font mt-6 text-3xl font-medium tracking-[-0.05em] sm:text-4xl">
              {profileLevel}
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
              {profileDescription}
            </p>

            <div className="mt-7 rounded-2xl border border-violet-400/15 bg-violet-500/[0.05] p-5">
              <p className="text-xs tracking-[0.16em] text-violet-300">
                BIGGEST PRIORITY
              </p>

              <p className="mt-2 text-lg text-white">{topPriority}</p>
            </div>
          </div>
        </motion.section>

        {/* PROFILE BREAKDOWN */}

        <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <ScoreCard
            icon={Sparkles}
            title="Identity"
            score={identityScore}
            description="Name, headline, and professional introduction."
          />

          <ScoreCard
            icon={Code2}
            title="Skills"
            score={skillsScore}
            description={`${skills.length} skill${
              skills.length === 1 ? "" : "s"
            } currently represented.`}
          />

          <ScoreCard
            icon={BriefcaseBusiness}
            title="Experience"
            score={experienceScore}
            description={`${experiences.length} experience entr${
              experiences.length === 1 ? "y" : "ies"
            } currently represented.`}
          />

          <ScoreCard
            icon={Target}
            title="Projects"
            score={projectScore}
            description={`${projects.length} project${
              projects.length === 1 ? "" : "s"
            } providing practical evidence.`}
          />

          <ScoreCard
            icon={GraduationCap}
            title="Education"
            score={educationScore}
            description="Academic background and learning journey."
          />

          <div className="rounded-[2rem] border border-violet-400/15 bg-violet-500/[0.04] p-7">
            <p className="text-xs tracking-[0.16em] text-violet-300">
              NEXT MOVE
            </p>

            <p className="editorial-font mt-5 text-2xl font-medium tracking-[-0.04em]">
              Focus your energy
              <span className="block text-slate-500">
                where it matters.
              </span>
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              {topPriority}
            </p>
          </div>
        </section>

        {/* STRENGTHS + OPPORTUNITIES */}

        <section className="mt-8 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="rounded-[2rem] border border-white/10 bg-[#111116] p-8"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-emerald-400" size={21} />

              <h2 className="editorial-font text-2xl font-medium">
                What is working
              </h2>
            </div>

            <div className="mt-7 space-y-4">
              {strengths.length > 0 ? (
                strengths.map((strength, index) => (
                  <div
                    key={`strength-${index}`}
                    className="rounded-xl border border-white/5 bg-white/[0.03] p-4 text-sm leading-6 text-slate-300"
                  >
                    {strength}
                  </div>
                ))
              ) : (
                <p className="text-sm leading-7 text-slate-500">
                  Add more information to your profile and IDORA will begin
                  identifying the strongest patterns in your story.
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
              <CircleAlert className="text-amber-400" size={21} />

              <h2 className="editorial-font text-2xl font-medium">
                What needs attention
              </h2>
            </div>

            <div className="mt-7 space-y-4">
              {opportunities.length > 0 ? (
                opportunities.map((opportunity, index) => (
                  <div
                    key={`opportunity-${index}`}
                    className="rounded-xl border border-white/5 bg-white/[0.03] p-4 text-sm leading-6 text-slate-300"
                  >
                    {opportunity}
                  </div>
                ))
              ) : (
                <p className="rounded-xl border border-violet-400/15 bg-violet-500/[0.05] p-4 text-sm leading-7 text-violet-100">
                  Your core profile areas are complete. The next level is
                  improving the quality and evidence behind each entry.
                </p>
              )}
            </div>
          </motion.div>
        </section>

        {/* CAREER SIGNALS */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-8 rounded-[2rem] border border-white/10 bg-[#111116] p-8 sm:p-10"
        >
          <div className="flex items-center gap-3 text-violet-300">
            <Brain size={20} />

            <span className="text-xs tracking-[0.2em]">
              CAREER SIGNALS
            </span>
          </div>

          <h2 className="editorial-font mt-5 text-3xl font-medium tracking-[-0.05em]">
            Patterns IDORA can see
            <span className="block text-slate-500">
              in your professional story.
            </span>
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {signals.map((signal, index) => (
              <div
                key={`signal-${index}`}
                className="rounded-2xl border border-white/5 bg-white/[0.02] p-5"
              >
                <p className="text-sm leading-7 text-slate-300">{signal}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* RECOMMENDATIONS */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 rounded-[2rem] border border-white/10 bg-[#111116] p-8 sm:p-10"
        >
          <div className="flex items-center gap-3 text-violet-300">
            <Target size={20} />

            <span className="text-xs tracking-[0.2em]">
              IDORA RECOMMENDS
            </span>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {recommendations.slice(0, 4).map((recommendation, index) => (
              <div
                key={`recommendation-${index}`}
                className="flex gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-violet-400/20 bg-violet-500/10 text-xs font-medium text-violet-300">
                  {index + 1}
                </span>

                <p className="text-sm leading-7 text-slate-300">
                  {recommendation}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* FINAL ACTION */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-8 rounded-[2rem] border border-violet-400/20 bg-violet-500/[0.05] p-8 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3 text-violet-300">
                <TrendingUp size={19} />

                <span className="text-xs tracking-[0.2em]">
                  YOUR NEXT CHAPTER
                </span>
              </div>

              <h2 className="editorial-font mt-5 max-w-2xl text-3xl font-medium tracking-[-0.05em] sm:text-4xl">
                Turn these insights
                <span className="block text-slate-400">
                  into a stronger presence.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
                Use what IDORA discovered to improve your profile, then return
                to your Presence and see how your complete professional story
                comes together.
              </p>
            </div>

            <Link
              href="/editor"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-violet-500 px-8 py-4 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-violet-400"
            >
              Improve my profile
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.section>
      </div>
    </main>
  );
}

function ScoreCard({
  icon: Icon,
  title,
  score,
  description,
}: {
  icon: React.ElementType;
  title: string;
  score: number;
  description: string;
}) {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-[#111116] p-7">
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-violet-300">
          <Icon size={20} />
        </div>

        <span className="text-sm text-violet-300">{score}%</span>
      </div>

      <h3 className="editorial-font mt-7 text-2xl font-medium">{title}</h3>

      <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>

      <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-violet-500 transition-all duration-500"
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}