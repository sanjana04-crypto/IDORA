"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useResumeStore } from "@/store/resume-store";

import {
ArrowLeft,
ArrowUpRight,
BarChart3,
BriefcaseBusiness,
CheckCircle2,
Code2,
FolderKanban,
GraduationCap,
Sparkles,
} from "lucide-react";

export default function PresencePage() {
const resumeData = useResumeStore((state) => state.resumeData);
const hasHydrated = useResumeStore((state) => state.hasHydrated);

if (!hasHydrated) {
return ( <main className="flex min-h-screen items-center justify-center bg-[#09090b] text-white"> <div className="text-center"> <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-violet-400/20 border-t-violet-400" /> <p className="mt-4 text-sm text-slate-500">
Building your presence... </p> </div> </main>
);
}

if (!resumeData) {
return ( <main className="min-h-screen bg-[#09090b] px-6 text-white"> <nav className="mx-auto flex max-w-7xl items-center justify-between py-6"> <Link
         href="/studio"
         className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
       > <ArrowLeft size={17} />
Back to Studio </Link>

```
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
          IDORA PRESENCE
        </p>

        <h1 className="editorial-font mt-5 text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
          Your presence
          <span className="block text-slate-500">
            starts with your story.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-slate-400">
          Build your professional identity first. Once your story takes
          shape, IDORA brings everything together here.
        </p>

        <Link
          href="/import"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-violet-500 px-7 py-4 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-violet-400"
        >
          Start building
          <ArrowUpRight size={18} />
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

const stats = [
{
label: "Skills",
value: skills.length,
icon: Code2,
complete: skillsComplete,
},
{
label: "Experience",
value: experiences.length,
icon: BriefcaseBusiness,
complete: experienceComplete,
},
{
label: "Projects",
value: projects.length,
icon: FolderKanban,
complete: projectsComplete,
},
{
label: "Education",
value: education.length,
icon: GraduationCap,
complete: educationComplete,
},
];

const missingSections = [
!identityComplete && "Professional identity",
!aboutComplete && "About your story",
!skillsComplete && "Skills",
!experienceComplete && "Experience",
!projectsComplete && "Projects",
!educationComplete && "Education",
].filter(Boolean);

return ( <main className="min-h-screen bg-[#09090b] text-white">
{/* NAVIGATION */} <nav className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/90 backdrop-blur-xl"> <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8"> <Link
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

      <Link
        href="/editor"
        className="rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-200 transition hover:border-violet-400/40 hover:bg-violet-500 hover:text-white"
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
      className="border-b border-white/10 pb-14"
    >
      <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-violet-300">
        <Sparkles size={14} />
        IDORA PRESENCE
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-4xl">
          <h1 className="editorial-font text-5xl font-semibold tracking-[-0.06em] sm:text-6xl lg:text-7xl">
            {fullName || "Your professional"}
            <span className="block text-slate-500">
              presence.
            </span>
          </h1>

          {headline && (
            <p className="mt-7 text-xl leading-8 text-violet-200 sm:text-2xl">
              {headline}
            </p>
          )}

          {about && (
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">
              {about}
            </p>
          )}
        </div>

        {/* READINESS CARD */}
        <div className="rounded-[2rem] border border-violet-400/20 bg-violet-500/[0.05] p-6">
          <p className="text-xs tracking-[0.18em] text-violet-300">
            PROFILE STATUS
          </p>

          <div className="mt-5 flex items-end gap-4">
            <p className="editorial-font text-5xl font-semibold tracking-[-0.07em]">
              {completion}%
            </p>

            <p className="pb-2 text-sm text-slate-500">
              complete
            </p>
          </div>

          <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completion}%` }}
              transition={{ duration: 0.9 }}
              className="h-full rounded-full bg-violet-500"
            />
          </div>

          <div className="mt-5 flex items-center gap-2">
            <CheckCircle2
              size={16}
              className={
                isReady
                  ? "text-emerald-400"
                  : "text-violet-300"
              }
            />

            <p className="text-sm text-slate-400">
              {isReady
                ? "Ready to be seen."
                : "Still taking shape."}
            </p>
          </div>
        </div>
      </div>
    </motion.section>

    {/* PROFILE OVERVIEW */}
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="mt-12"
    >
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-xs tracking-[0.2em] text-slate-500">
            PROFILE OVERVIEW
          </p>

          <h2 className="editorial-font mt-3 text-3xl font-medium tracking-[-0.05em]">
            The shape of your story.
          </h2>
        </div>

        <p className="hidden text-sm text-slate-500 sm:block">
          {completedSections} of {totalSections} identity areas complete
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-[1.5rem] border border-white/10 bg-white/[0.02] p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-violet-300">
                  <Icon size={20} />
                </div>

                {stat.complete && (
                  <CheckCircle2
                    size={17}
                    className="text-emerald-400"
                  />
                )}
              </div>

              <p className="editorial-font mt-8 text-3xl font-medium">
                {stat.value}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>
    </motion.section>

    {/* INCOMPLETE PROFILE */}
    {!isReady && (
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mt-8 rounded-[2rem] border border-violet-400/15 bg-violet-500/[0.04] p-8 sm:p-10"
      >
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs tracking-[0.2em] text-violet-300">
              STILL BUILDING
            </p>

            <h2 className="editorial-font mt-5 text-3xl font-medium tracking-[-0.05em] sm:text-4xl">
              A few pieces are
              <span className="block text-slate-500">
                still missing.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
              Your profile is already taking shape. Complete the remaining
              areas to create a stronger and more complete professional
              presence.
            </p>

            {missingSections.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-3">
                {missingSections.map((section, index) => (
                  <span
                    key={`${section}-${index}`}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-400"
                  >
                    {section}
                  </span>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/editor"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-violet-500 px-7 py-4 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-violet-400"
          >
            Continue building
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </motion.section>
    )}

    {/* SKILLS */}
    {skills.length > 0 && (
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-16"
      >
        <div className="flex items-center gap-3">
          <Code2 className="text-violet-300" size={21} />

          <h2 className="editorial-font text-3xl font-medium tracking-[-0.05em]">
            What I bring
          </h2>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-violet-400/20 bg-violet-500/[0.06] px-4 py-2.5 text-sm text-violet-100"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.section>
    )}

    {/* EXPERIENCE */}
    {experiences.length > 0 && (
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="mt-16"
      >
        <div className="flex items-center gap-3">
          <BriefcaseBusiness className="text-violet-300" size={21} />

          <h2 className="editorial-font text-3xl font-medium tracking-[-0.05em]">
            Experience
          </h2>
        </div>

        <div className="mt-8 space-y-5">
          {experiences.map((experience) => (
            <div
              key={experience.id}
              className="rounded-[1.75rem] border border-white/10 bg-[#111116] p-7 sm:p-8"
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

    {/* PROJECTS */}
    {projects.length > 0 && (
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-16"
      >
        <div className="flex items-center gap-3">
          <FolderKanban className="text-violet-300" size={21} />

          <h2 className="editorial-font text-3xl font-medium tracking-[-0.05em]">
            Selected work
          </h2>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-[1.75rem] border border-white/10 bg-[#111116] p-7 sm:p-8"
            >
              <h3 className="editorial-font text-2xl font-medium">
                {project.title}
              </h3>

              {project.role && (
                <p className="mt-2 text-sm text-violet-300">
                  {project.role}
                </p>
              )}

              {project.technologies && (
                <p className="mt-5 text-sm text-slate-500">
                  {project.technologies}
                </p>
              )}

              {project.description && (
                <p className="mt-5 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </motion.section>
    )}

    {/* EDUCATION */}
    {education.length > 0 && (
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="mt-16"
      >
        <div className="flex items-center gap-3">
          <GraduationCap className="text-violet-300" size={21} />

          <h2 className="editorial-font text-3xl font-medium tracking-[-0.05em]">
            Education
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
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

    {/* INTELLIGENCE CONNECTION */}
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.38 }}
      className="mt-16 rounded-[2rem] border border-violet-400/20 bg-violet-500/[0.05] p-8 sm:p-10"
    >
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-violet-300">
            <BarChart3 size={20} />
            <span className="text-xs tracking-[0.2em]">
              IDORA INTELLIGENCE
            </span>
          </div>

          <h2 className="editorial-font mt-5 text-3xl font-medium tracking-[-0.05em] sm:text-4xl">
            Understand what your
            <span className="block text-slate-500">
              profile is saying.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-400">
            Discover what is already strong in your professional identity,
            identify missing areas, and find the next best steps for
            strengthening your profile.
          </p>
        </div>

        <Link
          href="/intelligence"
          className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-violet-500 px-7 py-4 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-violet-400"
        >
          Analyze profile
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </motion.section>

    {/* FINAL READY STATE */}
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4 }}
      className="mt-16 border-t border-white/10 py-16"
    >
      <div className="rounded-[2rem] border border-violet-400/20 bg-violet-500/[0.05] p-8 sm:p-12">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-violet-300">
              <Sparkles size={19} />

              <span className="text-xs tracking-[0.2em]">
                {isReady
                  ? "YOUR IDENTITY IS READY"
                  : "YOUR STORY CONTINUES"}
              </span>
            </div>

            <h2 className="editorial-font mt-6 text-4xl font-medium tracking-[-0.05em] sm:text-5xl">
              {isReady
                ? "Ready to be seen."
                : "Still becoming."}

              <span className="block text-slate-500">
                {isReady
                  ? "This is your professional presence."
                  : "Every new chapter can shape it."}
              </span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-slate-400">
              {isReady
                ? "Your core professional identity is complete. Keep refining it as your experience grows, your skills evolve, and your story moves forward."
                : "Your professional story is never frozen in time. Continue building it, refining it, and returning whenever something new becomes part of your journey."}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/editor"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-slate-300 transition hover:border-violet-400/30 hover:text-white"
            >
              Edit identity
            </Link>

            <Link
              href="/intelligence"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-violet-400/30 bg-violet-500/10 px-6 py-3.5 text-sm font-semibold text-violet-200 transition hover:bg-violet-500 hover:text-white"
            >
              Analyze profile
              <BarChart3 size={17} />
            </Link>

            <Link
              href="/outcome"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-violet-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-violet-400"
            >
              Explore outcomes
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  </div>
</main>


);
}
