"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  useResumeStore,
  type Experience,
  type Project,
  type Education,
} from "@/store/resume-store";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  FolderKanban,
  GraduationCap,
  Plus,
  Sparkles,
  Trash2,
  UserRound,
} from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#111116] px-4 py-3 text-sm text-white caret-violet-300 outline-none transition placeholder:text-slate-500 focus:border-violet-400/60 focus:bg-[#15151c]";

export default function EditorPage() {
  const { resumeData, setResumeData } = useResumeStore();

  const [fullName, setFullName] = useState("");
  const [headline, setHeadline] = useState("");
  const [about, setAbout] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [education, setEducation] = useState<Education[]>([]);

  useEffect(() => {
    if (!resumeData) return;

    setFullName(resumeData.fullName || "");
    setHeadline(resumeData.headline || "");
    setAbout(resumeData.about || "");
    setSkills(resumeData.skills || []);
    setExperiences(resumeData.experiences || []);
    setProjects(resumeData.projects || []);
    setEducation(resumeData.education || []);
  }, [resumeData]);

  const saveProfile = () => {
    setResumeData({
      rawText: resumeData?.rawText ?? "",
      fullName,
      headline,
      about,
      skills,
      experiences,
      projects,
      education,
    });
  };

  const addSkill = () => {
    const newSkill = skillInput.trim();

    if (!newSkill) return;

    const alreadyExists = skills.some(
      (skill) => skill.toLowerCase() === newSkill.toLowerCase()
    );

    if (alreadyExists) {
      setSkillInput("");
      return;
    }

    setSkills([...skills, newSkill]);
    setSkillInput("");
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((item) => item !== skill));
  };

  const addExperience = () => {
    setExperiences([
      ...experiences,
      {
        id: Date.now(),
        role: "",
        company: "",
        timeline: "",
        description: "",
      },
    ]);
  };

  const updateExperience = (
    id: number,
    field: keyof Experience,
    value: string
  ) => {
    setExperiences(
      experiences.map((experience) =>
        experience.id === id
          ? { ...experience, [field]: value }
          : experience
      )
    );
  };

  const removeExperience = (id: number) => {
    setExperiences(
      experiences.filter((experience) => experience.id !== id)
    );
  };

  const addProject = () => {
    setProjects([
      ...projects,
      {
        id: Date.now(),
        title: "",
        role: "",
        technologies: "",
        description: "",
      },
    ]);
  };

  const updateProject = (
    id: number,
    field: keyof Project,
    value: string
  ) => {
    setProjects(
      projects.map((project) =>
        project.id === id
          ? { ...project, [field]: value }
          : project
      )
    );
  };

  const removeProject = (id: number) => {
    setProjects(projects.filter((project) => project.id !== id));
  };

  const addEducation = () => {
    setEducation([
      ...education,
      {
        id: Date.now(),
        institution: "",
        degree: "",
        timeline: "",
      },
    ]);
  };

  const updateEducation = (
    id: number,
    field: keyof Education,
    value: string
  ) => {
    setEducation(
      education.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeEducation = (id: number) => {
    setEducation(education.filter((item) => item.id !== id));
  };

  const completedSections = [
    Boolean(fullName.trim() && headline.trim()),
    skills.length > 0,
    experiences.length > 0,
    projects.length > 0,
    education.length > 0,
  ].filter(Boolean).length;

  const completion = Math.round((completedSections / 5) * 100);

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <nav className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <Link
            href="/studio"
            className="flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Studio
          </Link>

          <Link
            href="/"
            className="editorial-font text-2xl font-bold tracking-[-0.1em] text-white transition hover:text-violet-200"
          >
            IDORA
          </Link>

          <Link
            href="/presence"
            onClick={saveProfile}
            className="flex items-center justify-center gap-3 rounded-full bg-violet-400 px-5 py-3 text-sm font-semibold text-[#09090b] transition hover:scale-[1.02] hover:bg-violet-300 sm:px-8 sm:py-4"
          >
            Preview your presence
            <ArrowRight size={18} />
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <section className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-violet-300">
              <Sparkles size={14} />
              IDENTITY EDITOR
            </div>

            <h1 className="editorial-font mt-5 text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl">
              Shape the story
              <span className="block text-slate-300">
                behind your work.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">
              Review your information, refine the details, and decide how your
              professional identity should be presented.
            </p>
          </div>

          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#111116] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs tracking-[0.15em] text-slate-400">
                PROFILE READINESS
              </span>

              <span className="text-sm font-medium text-violet-300">
                {completion}%
              </span>
            </div>

            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-violet-500 transition-all duration-500"
                style={{ width: `${completion}%` }}
              />
            </div>

            <p className="mt-3 text-xs text-slate-400">
              {completedSections} of 5 identity sections started
            </p>
          </div>
        </section>

        <div className="mt-10 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-2">
              {[
  ["Profile", UserRound],
  ["Skills", Code2],
  ["Experience", BriefcaseBusiness],
  ["Projects", FolderKanban],
  ["Education", GraduationCap],
].map(([label, Icon]) => {
  const SectionIcon = Icon as typeof UserRound;

  return (
    <a
      key={String(label)}
      href={`#${String(label).toLowerCase()}`}
      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
    >
      <SectionIcon size={17} />
      {String(label)}
    </a>
  );
})}
            </div>
          </aside>

          <div className="space-y-8">
            <EditorSection
              id="profile"
              icon={<UserRound size={18} />}
              number="01"
              title="Your profile"
              description="The first impression of your professional identity."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Full name"
                  value={fullName}
                  onChange={setFullName}
                  placeholder="Your full name"
                />

                <Field
                  label="Professional headline"
                  value={headline}
                  onChange={setHeadline}
                  placeholder="e.g. Data Analyst & Problem Solver"
                />
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-xs tracking-[0.12em] text-slate-400">
                  ABOUT YOU
                </label>

                <textarea
                  value={about}
                  onChange={(event) => setAbout(event.target.value)}
                  placeholder="Write a short introduction about your professional journey..."
                  rows={6}
                  className={`${inputClass} resize-none`}
                />
              </div>
            </EditorSection>

            <EditorSection
              id="skills"
              icon={<Code2 size={18} />}
              number="02"
              title="Skills"
              description="The tools, strengths, and capabilities you bring."
            >
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  value={skillInput}
                  onChange={(event) => setSkillInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      addSkill();
                    }
                  }}
                  placeholder="Add a skill"
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={addSkill}
                  className="flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-400"
                >
                  <Plus size={17} />
                  Add
                </button>
              </div>

              {skills.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <button
                      type="button"
                      key={skill}
                      onClick={() => removeSkill(skill)}
                      className="group flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-100 transition hover:border-red-400/40 hover:text-red-300"
                    >
                      {skill}
                      <span className="text-violet-300 group-hover:text-red-300">
                        ×
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <EmptyState text="No skills added yet." />
              )}
            </EditorSection>

            <EditorSection
              id="experience"
              icon={<BriefcaseBusiness size={18} />}
              number="03"
              title="Experience"
              description="The roles and moments that shaped your journey."
            >
              <div className="space-y-5">
                {experiences.map((experience, index) => (
                  <div
                    key={experience.id}
                    className="rounded-2xl border border-white/10 bg-[#0d0d12] p-5"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="text-xs tracking-[0.15em] text-violet-300">
                        EXPERIENCE {String(index + 1).padStart(2, "0")}
                      </span>

                      <DeleteButton
                        onClick={() => removeExperience(experience.id)}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <SmallField
                        placeholder="Role"
                        value={experience.role}
                        onChange={(value) =>
                          updateExperience(experience.id, "role", value)
                        }
                      />

                      <SmallField
                        placeholder="Company / Organization"
                        value={experience.company}
                        onChange={(value) =>
                          updateExperience(experience.id, "company", value)
                        }
                      />
                    </div>

                    <SmallField
                      className="mt-4"
                      placeholder="Timeline"
                      value={experience.timeline}
                      onChange={(value) =>
                        updateExperience(experience.id, "timeline", value)
                      }
                    />

                    <textarea
                      value={experience.description}
                      onChange={(event) =>
                        updateExperience(
                          experience.id,
                          "description",
                          event.target.value
                        )
                      }
                      placeholder="What did you do? What impact did you create?"
                      rows={4}
                      className={`${inputClass} mt-4 resize-none`}
                    />
                  </div>
                ))}
              </div>

              <AddButton label="Add experience" onClick={addExperience} />
            </EditorSection>

            <EditorSection
              id="projects"
              icon={<FolderKanban size={18} />}
              number="04"
              title="Projects"
              description="The things you imagined, built, and brought to life."
            >
              <div className="space-y-5">
                {projects.map((project, index) => (
                  <div
                    key={project.id}
                    className="rounded-2xl border border-white/10 bg-[#0d0d12] p-5"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="text-xs tracking-[0.15em] text-violet-300">
                        PROJECT {String(index + 1).padStart(2, "0")}
                      </span>

                      <DeleteButton
                        onClick={() => removeProject(project.id)}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <SmallField
                        placeholder="Project title"
                        value={project.title}
                        onChange={(value) =>
                          updateProject(project.id, "title", value)
                        }
                      />

                      <SmallField
                        placeholder="Your role"
                        value={project.role}
                        onChange={(value) =>
                          updateProject(project.id, "role", value)
                        }
                      />
                    </div>

                    <SmallField
                      className="mt-4"
                      placeholder="Technologies (React, Python, SQL...)"
                      value={project.technologies}
                      onChange={(value) =>
                        updateProject(project.id, "technologies", value)
                      }
                    />

                    <textarea
                      value={project.description}
                      onChange={(event) =>
                        updateProject(
                          project.id,
                          "description",
                          event.target.value
                        )
                      }
                      placeholder="Describe the problem, your approach, and what you built..."
                      rows={4}
                      className={`${inputClass} mt-4 resize-none`}
                    />
                  </div>
                ))}
              </div>

              <AddButton label="Add project" onClick={addProject} />
            </EditorSection>

            <EditorSection
              id="education"
              icon={<GraduationCap size={18} />}
              number="05"
              title="Education"
              description="The academic chapters behind your journey."
            >
              <div className="space-y-5">
                {education.map((item, index) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-white/10 bg-[#0d0d12] p-5"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="text-xs tracking-[0.15em] text-violet-300">
                        EDUCATION {String(index + 1).padStart(2, "0")}
                      </span>

                      <DeleteButton
                        onClick={() => removeEducation(item.id)}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <SmallField
                        placeholder="Institution"
                        value={item.institution}
                        onChange={(value) =>
                          updateEducation(
                            item.id,
                            "institution",
                            value
                          )
                        }
                      />

                      <SmallField
                        placeholder="Degree / Program"
                        value={item.degree}
                        onChange={(value) =>
                          updateEducation(item.id, "degree", value)
                        }
                      />
                    </div>

                    <SmallField
                      className="mt-4"
                      placeholder="Timeline"
                      value={item.timeline}
                      onChange={(value) =>
                        updateEducation(item.id, "timeline", value)
                      }
                    />
                  </div>
                ))}
              </div>

              <AddButton label="Add education" onClick={addEducation} />
            </EditorSection>

            <section className="rounded-[2rem] border border-violet-400/30 bg-[#15111f] p-8 sm:p-10">
              <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs tracking-[0.2em] text-violet-300">
                    NEXT CHAPTER
                  </p>

                  <h2 className="editorial-font mt-4 text-3xl font-medium tracking-[-0.05em] text-white">
                    See your story
                    <span className="block text-slate-300">
                      become a presence.
                    </span>
                  </h2>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                    When your information feels right, move into the next stage
                    and see how your professional identity takes shape.
                  </p>
                </div>

                <Link
                  href="/presence"
                  onClick={saveProfile}
                  className="flex shrink-0 items-center justify-center gap-3 rounded-full bg-violet-400 px-8 py-5 text-sm font-semibold text-[#09090b] transition hover:scale-[1.02] hover:bg-violet-300"
                >
                  Preview your presence
                  <ArrowRight size={18} />
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

function EditorSection({
  id,
  icon,
  number,
  title,
  description,
  children,
}: {
  id: string;
  icon: ReactNode;
  number: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 rounded-[2rem] border border-white/10 bg-[#0d0d12] p-6 sm:p-8"
    >
      <div className="flex gap-4 border-b border-white/10 pb-6">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
          {icon}
        </div>

        <div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-violet-300">{number}</span>

            <h2 className="editorial-font text-2xl font-medium text-white">
              {title}
            </h2>
          </div>

          <p className="mt-2 text-sm text-slate-400">{description}</p>
        </div>
      </div>

      <div className="pt-7">{children}</div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs tracking-[0.12em] text-slate-400">
        {label.toUpperCase()}
      </label>

      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

function SmallField({
  value,
  onChange,
  placeholder,
  className = "",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  className?: string;
}) {
  return (
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className={`${inputClass} ${className}`}
    />
  );
}

function EmptyState({ text }: { text: string }) {
  return <p className="mt-5 text-sm text-slate-400">{text}</p>;
}

function AddButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-5 flex items-center gap-2 text-sm text-violet-300 transition hover:text-violet-100"
    >
      <Plus size={17} />
      {label}
    </button>
  );
}

function DeleteButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-red-500/10 hover:text-red-300"
      aria-label="Delete"
    >
      <Trash2 size={17} />
    </button>
  );
}