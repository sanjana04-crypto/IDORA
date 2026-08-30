"use client";

import Link from "next/link";
import { useReactToPrint } from "react-to-print";
import { useRef } from "react";

import { useResumeStore } from "@/store/resume-store";

import {
  ArrowLeft,
  ArrowRight,
  Download,
  FileText,
  Printer,
  Sparkles,
} from "lucide-react";

export default function ResumeOutcomePage() {
  const resumeData = useResumeStore((state) => state.resumeData);
  const hasHydrated = useResumeStore((state) => state.hasHydrated);

  const resumeRef = useRef<HTMLDivElement>(null);

  const fileName =
    resumeData?.fullName?.trim().replace(/\s+/g, "-") || "IDORA-Resume";

  const handlePrint = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: fileName,
  });

  if (!hasHydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#09090b] text-white">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-violet-400/20 border-t-violet-400" />

          <p className="mt-4 text-sm text-slate-500">
            Preparing your resume...
          </p>
        </div>
      </main>
    );
  }

  if (!resumeData) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#09090b] px-6 text-center text-white">
        <div className="max-w-lg">
          <FileText className="mx-auto text-violet-300" size={32} />

          <h1 className="editorial-font mt-6 text-4xl font-semibold">
            No profile found.
          </h1>

          <p className="mt-4 text-sm leading-7 text-slate-400">
            Build your professional identity first, then return here to create
            your resume.
          </p>

          <Link
            href="/import"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-violet-500 px-7 py-4 text-sm font-semibold text-white transition hover:bg-violet-400"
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

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      {/* SCREEN NAVIGATION */}

      <nav className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/90 backdrop-blur-xl print:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <Link
            href="/outcome"
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Outcomes
          </Link>

          <Link
            href="/"
            className="editorial-font text-2xl font-bold tracking-[-0.1em]"
          >
            IDORA
          </Link>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-400"
          >
            <Printer size={16} />
            Print / Save PDF
          </button>
        </div>
      </nav>

      {/* PAGE HEADER */}

      <section className="mx-auto max-w-7xl px-6 pb-8 pt-10 print:hidden lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-violet-300">
              <Sparkles size={14} />
              IDORA RESUME
            </div>

            <h1 className="editorial-font mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              Your story,
              <span className="block text-slate-500">
                structured for opportunity.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
              Review your professional resume below. When you&apos;re ready,
              print it or choose Save as PDF from your browser&apos;s print
              dialog.
            </p>
          </div>

          <button
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-slate-200 transition hover:border-violet-400/30 hover:text-white"
          >
            <Download size={17} />
            Export as PDF
          </button>
        </div>
      </section>

      {/* RESUME PREVIEW */}

      <div className="mx-auto max-w-7xl px-6 pb-20 print:max-w-none print:p-0 lg:px-8">
        <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-2xl print:rounded-none print:shadow-none">
          <div
            ref={resumeRef}
            className="mx-auto min-h-[1123px] max-w-[794px] bg-white px-8 py-10 text-[#171717] sm:px-14 sm:py-12 print:max-w-none print:px-12 print:py-10"
          >
            {/* HEADER */}

            <header className="border-b-2 border-neutral-900 pb-7">
              <h1 className="text-4xl font-bold tracking-tight">
                {fullName}
              </h1>

              {headline && (
                <p className="mt-3 text-lg font-medium text-violet-700">
                  {headline}
                </p>
              )}

              {about && (
                <p className="mt-5 max-w-3xl text-sm leading-7 text-neutral-600">
                  {about}
                </p>
              )}
            </header>

            {/* SKILLS */}

            {skills.length > 0 && (
              <section className="mt-8 break-inside-avoid">
                <h2 className="border-b border-neutral-200 pb-2 text-xs font-bold tracking-[0.2em] text-neutral-500">
                  SKILLS
                </h2>

                <div className="mt-4 flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="rounded-md bg-neutral-100 px-3 py-1.5 text-xs font-medium text-neutral-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* EXPERIENCE */}

            {experiences.length > 0 && (
              <section className="mt-9">
                <h2 className="border-b border-neutral-200 pb-2 text-xs font-bold tracking-[0.2em] text-neutral-500">
                  EXPERIENCE
                </h2>

                <div className="mt-5 space-y-7">
                  {experiences.map((experience) => (
                    <article
                      key={experience.id}
                      className="break-inside-avoid"
                    >
                      <div className="flex flex-col justify-between gap-2 sm:flex-row print:flex-row">
                        <div>
                          <h3 className="text-base font-semibold">
                            {experience.role}
                          </h3>

                          {experience.company && (
                            <p className="mt-1 text-sm font-medium text-violet-700">
                              {experience.company}
                            </p>
                          )}
                        </div>

                        {experience.timeline && (
                          <p className="shrink-0 text-sm text-neutral-500">
                            {experience.timeline}
                          </p>
                        )}
                      </div>

                      {experience.description && (
                        <p className="mt-3 text-sm leading-6 text-neutral-600">
                          {experience.description}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* PROJECTS */}

            {projects.length > 0 && (
              <section className="mt-9">
                <h2 className="border-b border-neutral-200 pb-2 text-xs font-bold tracking-[0.2em] text-neutral-500">
                  PROJECTS
                </h2>

                <div className="mt-5 space-y-7">
                  {projects.map((project) => (
                    <article
                      key={project.id}
                      className="break-inside-avoid"
                    >
                      <h3 className="text-base font-semibold">
                        {project.title}
                      </h3>

                      {project.role && (
                        <p className="mt-1 text-sm font-medium text-violet-700">
                          {project.role}
                        </p>
                      )}

                      {project.technologies && (
                        <p className="mt-2 text-xs font-medium text-neutral-500">
                          {project.technologies}
                        </p>
                      )}

                      {project.description && (
                        <p className="mt-3 text-sm leading-6 text-neutral-600">
                          {project.description}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* EDUCATION */}

            {education.length > 0 && (
              <section className="mt-9">
                <h2 className="border-b border-neutral-200 pb-2 text-xs font-bold tracking-[0.2em] text-neutral-500">
                  EDUCATION
                </h2>

                <div className="mt-5 space-y-6">
                  {education.map((item) => (
                    <article
                      key={item.id}
                      className="flex break-inside-avoid flex-col justify-between gap-2 sm:flex-row print:flex-row"
                    >
                      <div>
                        <h3 className="text-base font-semibold">
                          {item.degree}
                        </h3>

                        {item.institution && (
                          <p className="mt-1 text-sm text-neutral-600">
                            {item.institution}
                          </p>
                        )}
                      </div>

                      {item.timeline && (
                        <p className="shrink-0 text-sm text-neutral-500">
                          {item.timeline}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* EMPTY PROFILE FALLBACK */}

            {skills.length === 0 &&
              experiences.length === 0 &&
              projects.length === 0 &&
              education.length === 0 && (
                <section className="mt-10">
                  <p className="text-sm leading-7 text-neutral-500">
                    Continue building your professional identity in IDORA to add
                    skills, experience, projects, and education to your resume.
                  </p>
                </section>
              )}
          </div>
        </div>

        {/* EXPORT HELP */}

        <div className="mx-auto mt-8 max-w-[794px] print:hidden">
          <div className="flex flex-col justify-between gap-5 rounded-[1.5rem] border border-violet-400/15 bg-violet-500/[0.05] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-violet-200">
                Ready to use your resume?
              </p>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Choose Print / Save PDF, then select Save as PDF in your
                browser&apos;s print window.
              </p>
            </div>

            <button
              onClick={handlePrint}
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-violet-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-violet-400"
            >
              <Download size={17} />
              Save as PDF
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}