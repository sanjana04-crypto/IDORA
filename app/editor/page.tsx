"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";

import {
  useResumeStore,
  type Experience,
  type Project,
  type Education,
  type Achievement,
  type Certification,
  type Award,
  type Publication,
  type Course,
  type Volunteering,
  type Leadership,
  type Language,
  type Interest,
  type CustomSection,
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
  Trophy,
  Award as AwardIcon,
  BadgeCheck,
  BookOpen,
  HeartHandshake,
  Users,
  Languages,
  Star,
  FileText,
} from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#111116] px-4 py-3 text-sm text-white caret-violet-300 outline-none transition placeholder:text-slate-500 focus:border-violet-400/60 focus:bg-[#15151c]";

export default function EditorPage() {
  const { resumeData, setResumeData, hasHydrated } = useResumeStore();

  const [fullName, setFullName] = useState("");
  const [headline, setHeadline] = useState("");
  const [about, setAbout] = useState("");

  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");

  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [awards, setAwards] = useState<Award[]>([]);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [volunteering, setVolunteering] = useState<Volunteering[]>([]);
  const [leadership, setLeadership] = useState<Leadership[]>([]);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [interests, setInterests] = useState<Interest[]>([]);
  const [customSections, setCustomSections] = useState<CustomSection[]>([]);

  const [activeOptionalSections, setActiveOptionalSections] = useState<
    string[]
  >([]);

  useEffect(() => {
    if (!hasHydrated || !resumeData) return;

    setFullName(resumeData.fullName || "");
    setHeadline(resumeData.headline || "");
    setAbout(resumeData.about || "");

    setSkills(resumeData.skills || []);
    setExperiences(resumeData.experiences || []);
    setProjects(resumeData.projects || []);
    setEducation(resumeData.education || []);
    setAchievements(resumeData.achievements || []);
    setCertifications(resumeData.certifications || []);
    setAwards(resumeData.awards || []);
    setPublications(resumeData.publications || []);
    setCourses(resumeData.courses || []);
    setVolunteering(resumeData.volunteering || []);
    setLeadership(resumeData.leadership || []);
    setLanguages(resumeData.languages || []);
    setInterests(resumeData.interests || []);
    setCustomSections(resumeData.customSections || []);

    const active: string[] = [];

    if ((resumeData.achievements || []).length > 0) {
      active.push("achievements");
    }

    if ((resumeData.certifications || []).length > 0) {
      active.push("certifications");
    }

    if ((resumeData.awards || []).length > 0) {
      active.push("awards");
    }

    if ((resumeData.publications || []).length > 0) {
      active.push("publications");
    }

    if ((resumeData.courses || []).length > 0) {
      active.push("courses");
    }

    if ((resumeData.volunteering || []).length > 0) {
      active.push("volunteering");
    }

    if ((resumeData.leadership || []).length > 0) {
      active.push("leadership");
    }

    if ((resumeData.languages || []).length > 0) {
      active.push("languages");
    }

    if ((resumeData.interests || []).length > 0) {
      active.push("interests");
    }

    setActiveOptionalSections(active);
  }, [hasHydrated, resumeData]);

  const saveProfile = () => {
    setResumeData({
      slug: resumeData?.slug ?? "",
      rawText: resumeData?.rawText ?? "",
      fullName,
      headline,
      about,
      skills,
      experiences,
      projects,
      education,
      achievements,
      certifications,
      awards,
      publications,
      courses,
      volunteering,
      leadership,
      languages,
      interests,
      customSections,
    });
  };

  const toggleOptionalSection = (section: string) => {
    setActiveOptionalSections((current) => {
      if (current.includes(section)) {
        return current.filter((item) => item !== section);
      }

      return [...current, section];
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

    setSkills((current) => [...current, newSkill]);
    setSkillInput("");
  };

  const removeSkill = (skill: string) => {
    setSkills((current) => current.filter((item) => item !== skill));
  };

  const addExperience = () => {
    setExperiences((current) => [
      ...current,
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
    setExperiences((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeExperience = (id: number) => {
    setExperiences((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const addProject = () => {
    setProjects((current) => [
      ...current,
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
    setProjects((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeProject = (id: number) => {
    setProjects((current) => current.filter((item) => item.id !== id));
  };

  const addEducation = () => {
    setEducation((current) => [
      ...current,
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
    setEducation((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeEducation = (id: number) => {
    setEducation((current) => current.filter((item) => item.id !== id));
  };

  const addAchievement = () => {
    setAchievements((current) => [
      ...current,
      {
        id: Date.now(),
        title: "",
        description: "",
      },
    ]);
  };

  const updateAchievement = (
    id: number,
    field: keyof Achievement,
    value: string
  ) => {
    setAchievements((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeAchievement = (id: number) => {
    setAchievements((current) => current.filter((item) => item.id !== id));
  };

  const addCertification = () => {
    setCertifications((current) => [
      ...current,
      {
        id: Date.now(),
        name: "",
        issuer: "",
        timeline: "",
      },
    ]);
  };

  const updateCertification = (
    id: number,
    field: keyof Certification,
    value: string
  ) => {
    setCertifications((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeCertification = (id: number) => {
    setCertifications((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const addAward = () => {
    setAwards((current) => [
      ...current,
      {
        id: Date.now(),
        title: "",
        issuer: "",
        timeline: "",
      },
    ]);
  };

  const updateAward = (
    id: number,
    field: keyof Award,
    value: string
  ) => {
    setAwards((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeAward = (id: number) => {
    setAwards((current) => current.filter((item) => item.id !== id));
  };

  const addPublication = () => {
    setPublications((current) => [
      ...current,
      {
        id: Date.now(),
        title: "",
        publisher: "",
        description: "",
      },
    ]);
  };

  const updatePublication = (
    id: number,
    field: keyof Publication,
    value: string
  ) => {
    setPublications((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removePublication = (id: number) => {
    setPublications((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const addCourse = () => {
    setCourses((current) => [
      ...current,
      {
        id: Date.now(),
        name: "",
        provider: "",
        timeline: "",
      },
    ]);
  };

  const updateCourse = (
    id: number,
    field: keyof Course,
    value: string
  ) => {
    setCourses((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeCourse = (id: number) => {
    setCourses((current) => current.filter((item) => item.id !== id));
  };

  const addVolunteering = () => {
    setVolunteering((current) => [
      ...current,
      {
        id: Date.now(),
        role: "",
        organization: "",
        timeline: "",
        description: "",
      },
    ]);
  };

  const updateVolunteering = (
    id: number,
    field: keyof Volunteering,
    value: string
  ) => {
    setVolunteering((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeVolunteering = (id: number) => {
    setVolunteering((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const addLeadership = () => {
    setLeadership((current) => [
      ...current,
      {
        id: Date.now(),
        role: "",
        organization: "",
        description: "",
      },
    ]);
  };

  const updateLeadership = (
    id: number,
    field: keyof Leadership,
    value: string
  ) => {
    setLeadership((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeLeadership = (id: number) => {
    setLeadership((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const addLanguage = () => {
    setLanguages((current) => [
      ...current,
      {
        id: Date.now(),
        name: "",
        proficiency: "",
      },
    ]);
  };

  const updateLanguage = (
    id: number,
    field: keyof Language,
    value: string
  ) => {
    setLanguages((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeLanguage = (id: number) => {
    setLanguages((current) => current.filter((item) => item.id !== id));
  };

  const addInterest = () => {
    setInterests((current) => [
      ...current,
      {
        id: Date.now(),
        name: "",
      },
    ]);
  };

  const updateInterest = (id: number, value: string) => {
    setInterests((current) =>
      current.map((item) =>
        item.id === id ? { ...item, name: value } : item
      )
    );
  };

  const removeInterest = (id: number) => {
    setInterests((current) => current.filter((item) => item.id !== id));
  };

  const addCustomSection = () => {
    setCustomSections((current) => [
      ...current,
      {
        id: Date.now(),
        title: "",
        content: "",
      },
    ]);
  };

  const updateCustomSection = (
    id: number,
    field: keyof CustomSection,
    value: string
  ) => {
    setCustomSections((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeCustomSection = (id: number) => {
    setCustomSections((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const completedSections = [
    Boolean(fullName.trim() && headline.trim()),
    skills.length > 0,
    experiences.length > 0,
    projects.length > 0,
    education.length > 0,
  ].filter(Boolean).length;

  const completion = Math.round((completedSections / 5) * 100);

  if (!hasHydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#09090b] text-white">
        <p className="text-sm text-slate-400">
          Preparing your identity...
        </p>
      </main>
    );
  }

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
              {completedSections} of 5 core sections started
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
                ["Additional", Plus],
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
                    <CardHeader
                      title={`EXPERIENCE ${String(index + 1).padStart(
                        2,
                        "0"
                      )}`}
                      onDelete={() => removeExperience(experience.id)}
                    />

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

              <AddButton
                label="Add experience"
                onClick={addExperience}
              />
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
                    <CardHeader
                      title={`PROJECT ${String(index + 1).padStart(
                        2,
                        "0"
                      )}`}
                      onDelete={() => removeProject(project.id)}
                    />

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
                      placeholder="Technologies"
                      value={project.technologies}
                      onChange={(value) =>
                        updateProject(
                          project.id,
                          "technologies",
                          value
                        )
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
                    <CardHeader
                      title={`EDUCATION ${String(index + 1).padStart(
                        2,
                        "0"
                      )}`}
                      onDelete={() => removeEducation(item.id)}
                    />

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

            <EditorSection
              id="additional"
              icon={<Sparkles size={18} />}
              number="06"
              title="Additional sections"
              description="Add only what makes your professional story stronger."
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <OptionalButton
                  label="Achievements"
                  icon={<Trophy size={17} />}
                  active={activeOptionalSections.includes("achievements")}
                  onClick={() =>
                    toggleOptionalSection("achievements")
                  }
                />

                <OptionalButton
                  label="Certifications"
                  icon={<BadgeCheck size={17} />}
                  active={activeOptionalSections.includes(
                    "certifications"
                  )}
                  onClick={() =>
                    toggleOptionalSection("certifications")
                  }
                />

                <OptionalButton
                  label="Awards"
                  icon={<AwardIcon size={17} />}
                  active={activeOptionalSections.includes("awards")}
                  onClick={() => toggleOptionalSection("awards")}
                />

                <OptionalButton
                  label="Publications"
                  icon={<FileText size={17} />}
                  active={activeOptionalSections.includes(
                    "publications"
                  )}
                  onClick={() =>
                    toggleOptionalSection("publications")
                  }
                />

                <OptionalButton
                  label="Courses"
                  icon={<BookOpen size={17} />}
                  active={activeOptionalSections.includes("courses")}
                  onClick={() => toggleOptionalSection("courses")}
                />

                <OptionalButton
                  label="Volunteering"
                  icon={<HeartHandshake size={17} />}
                  active={activeOptionalSections.includes(
                    "volunteering"
                  )}
                  onClick={() =>
                    toggleOptionalSection("volunteering")
                  }
                />

                <OptionalButton
                  label="Leadership"
                  icon={<Users size={17} />}
                  active={activeOptionalSections.includes("leadership")}
                  onClick={() =>
                    toggleOptionalSection("leadership")
                  }
                />

                <OptionalButton
                  label="Languages"
                  icon={<Languages size={17} />}
                  active={activeOptionalSections.includes("languages")}
                  onClick={() =>
                    toggleOptionalSection("languages")
                  }
                />

                <OptionalButton
                  label="Interests"
                  icon={<Star size={17} />}
                  active={activeOptionalSections.includes("interests")}
                  onClick={() =>
                    toggleOptionalSection("interests")
                  }
                />
              </div>

              {activeOptionalSections.includes("achievements") && (
                <OptionalBlock title="Achievements">
                  {achievements.map((item, index) => (
                    <SimpleCard
                      key={item.id}
                      title={`ACHIEVEMENT ${String(index + 1).padStart(
                        2,
                        "0"
                      )}`}
                      onDelete={() => removeAchievement(item.id)}
                    >
                      <SmallField
                        placeholder="Achievement title"
                        value={item.title}
                        onChange={(value) =>
                          updateAchievement(item.id, "title", value)
                        }
                      />

                      <textarea
                        value={item.description}
                        onChange={(event) =>
                          updateAchievement(
                            item.id,
                            "description",
                            event.target.value
                          )
                        }
                        placeholder="Describe your achievement..."
                        rows={3}
                        className={`${inputClass} mt-4 resize-none`}
                      />
                    </SimpleCard>
                  ))}

                  <AddButton
                    label="Add achievement"
                    onClick={addAchievement}
                  />
                </OptionalBlock>
              )}

              {activeOptionalSections.includes("certifications") && (
                <OptionalBlock title="Certifications">
                  {certifications.map((item) => (
                    <SimpleCard
                      key={item.id}
                      title="CERTIFICATION"
                      onDelete={() => removeCertification(item.id)}
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <SmallField
                          placeholder="Certification name"
                          value={item.name}
                          onChange={(value) =>
                            updateCertification(item.id, "name", value)
                          }
                        />

                        <SmallField
                          placeholder="Issuer"
                          value={item.issuer}
                          onChange={(value) =>
                            updateCertification(item.id, "issuer", value)
                          }
                        />
                      </div>

                      <SmallField
                        className="mt-4"
                        placeholder="Timeline"
                        value={item.timeline}
                        onChange={(value) =>
                          updateCertification(
                            item.id,
                            "timeline",
                            value
                          )
                        }
                      />
                    </SimpleCard>
                  ))}

                  <AddButton
                    label="Add certification"
                    onClick={addCertification}
                  />
                </OptionalBlock>
              )}

              {activeOptionalSections.includes("awards") && (
                <OptionalBlock title="Awards">
                  {awards.map((item) => (
                    <SimpleCard
                      key={item.id}
                      title="AWARD"
                      onDelete={() => removeAward(item.id)}
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <SmallField
                          placeholder="Award title"
                          value={item.title}
                          onChange={(value) =>
                            updateAward(item.id, "title", value)
                          }
                        />

                        <SmallField
                          placeholder="Issuer"
                          value={item.issuer}
                          onChange={(value) =>
                            updateAward(item.id, "issuer", value)
                          }
                        />
                      </div>

                      <SmallField
                        className="mt-4"
                        placeholder="Timeline"
                        value={item.timeline}
                        onChange={(value) =>
                          updateAward(item.id, "timeline", value)
                        }
                      />
                    </SimpleCard>
                  ))}

                  <AddButton label="Add award" onClick={addAward} />
                </OptionalBlock>
              )}

              {activeOptionalSections.includes("publications") && (
                <OptionalBlock title="Publications">
                  {publications.map((item) => (
                    <SimpleCard
                      key={item.id}
                      title="PUBLICATION"
                      onDelete={() => removePublication(item.id)}
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <SmallField
                          placeholder="Publication title"
                          value={item.title}
                          onChange={(value) =>
                            updatePublication(item.id, "title", value)
                          }
                        />

                        <SmallField
                          placeholder="Publisher"
                          value={item.publisher}
                          onChange={(value) =>
                            updatePublication(item.id, "publisher", value)
                          }
                        />
                      </div>

                      <textarea
                        value={item.description}
                        onChange={(event) =>
                          updatePublication(
                            item.id,
                            "description",
                            event.target.value
                          )
                        }
                        placeholder="Description..."
                        rows={3}
                        className={`${inputClass} mt-4 resize-none`}
                      />
                    </SimpleCard>
                  ))}

                  <AddButton
                    label="Add publication"
                    onClick={addPublication}
                  />
                </OptionalBlock>
              )}

              {activeOptionalSections.includes("courses") && (
                <OptionalBlock title="Courses">
                  {courses.map((item) => (
                    <SimpleCard
                      key={item.id}
                      title="COURSE"
                      onDelete={() => removeCourse(item.id)}
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <SmallField
                          placeholder="Course name"
                          value={item.name}
                          onChange={(value) =>
                            updateCourse(item.id, "name", value)
                          }
                        />

                        <SmallField
                          placeholder="Provider"
                          value={item.provider}
                          onChange={(value) =>
                            updateCourse(item.id, "provider", value)
                          }
                        />
                      </div>

                      <SmallField
                        className="mt-4"
                        placeholder="Timeline"
                        value={item.timeline}
                        onChange={(value) =>
                          updateCourse(item.id, "timeline", value)
                        }
                      />
                    </SimpleCard>
                  ))}

                  <AddButton label="Add course" onClick={addCourse} />
                </OptionalBlock>
              )}

              {activeOptionalSections.includes("volunteering") && (
                <OptionalBlock title="Volunteering">
                  {volunteering.map((item) => (
                    <SimpleCard
                      key={item.id}
                      title="VOLUNTEERING"
                      onDelete={() => removeVolunteering(item.id)}
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <SmallField
                          placeholder="Role"
                          value={item.role}
                          onChange={(value) =>
                            updateVolunteering(item.id, "role", value)
                          }
                        />

                        <SmallField
                          placeholder="Organization"
                          value={item.organization}
                          onChange={(value) =>
                            updateVolunteering(
                              item.id,
                              "organization",
                              value
                            )
                          }
                        />
                      </div>

                      <SmallField
                        className="mt-4"
                        placeholder="Timeline"
                        value={item.timeline}
                        onChange={(value) =>
                          updateVolunteering(
                            item.id,
                            "timeline",
                            value
                          )
                        }
                      />

                      <textarea
                        value={item.description}
                        onChange={(event) =>
                          updateVolunteering(
                            item.id,
                            "description",
                            event.target.value
                          )
                        }
                        placeholder="What did you do?"
                        rows={3}
                        className={`${inputClass} mt-4 resize-none`}
                      />
                    </SimpleCard>
                  ))}

                  <AddButton
                    label="Add volunteering"
                    onClick={addVolunteering}
                  />
                </OptionalBlock>
              )}

              {activeOptionalSections.includes("leadership") && (
                <OptionalBlock title="Leadership">
                  {leadership.map((item) => (
                    <SimpleCard
                      key={item.id}
                      title="LEADERSHIP"
                      onDelete={() => removeLeadership(item.id)}
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <SmallField
                          placeholder="Role"
                          value={item.role}
                          onChange={(value) =>
                            updateLeadership(item.id, "role", value)
                          }
                        />

                        <SmallField
                          placeholder="Organization"
                          value={item.organization}
                          onChange={(value) =>
                            updateLeadership(
                              item.id,
                              "organization",
                              value
                            )
                          }
                        />
                      </div>

                      <textarea
                        value={item.description}
                        onChange={(event) =>
                          updateLeadership(
                            item.id,
                            "description",
                            event.target.value
                          )
                        }
                        placeholder="Describe your leadership experience..."
                        rows={3}
                        className={`${inputClass} mt-4 resize-none`}
                      />
                    </SimpleCard>
                  ))}

                  <AddButton
                    label="Add leadership"
                    onClick={addLeadership}
                  />
                </OptionalBlock>
              )}

              {activeOptionalSections.includes("languages") && (
                <OptionalBlock title="Languages">
                  {languages.map((item) => (
                    <SimpleCard
                      key={item.id}
                      title="LANGUAGE"
                      onDelete={() => removeLanguage(item.id)}
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <SmallField
                          placeholder="Language"
                          value={item.name}
                          onChange={(value) =>
                            updateLanguage(item.id, "name", value)
                          }
                        />

                        <SmallField
                          placeholder="Proficiency"
                          value={item.proficiency}
                          onChange={(value) =>
                            updateLanguage(
                              item.id,
                              "proficiency",
                              value
                            )
                          }
                        />
                      </div>
                    </SimpleCard>
                  ))}

                  <AddButton
                    label="Add language"
                    onClick={addLanguage}
                  />
                </OptionalBlock>
              )}

              {activeOptionalSections.includes("interests") && (
                <OptionalBlock title="Interests">
                  {interests.map((item) => (
                    <SimpleCard
                      key={item.id}
                      title="INTEREST"
                      onDelete={() => removeInterest(item.id)}
                    >
                      <SmallField
                        placeholder="Interest or hobby"
                        value={item.name}
                        onChange={(value) =>
                          updateInterest(item.id, value)
                        }
                      />
                    </SimpleCard>
                  ))}

                  <AddButton
                    label="Add interest"
                    onClick={addInterest}
                  />
                </OptionalBlock>
              )}

              <div className="mt-8 border-t border-white/10 pt-8">
                <div className="mb-5">
                  <p className="text-xs tracking-[0.15em] text-violet-300">
                    MAKE IT YOUR OWN
                  </p>

                  <h3 className="editorial-font mt-3 text-2xl text-white">
                    Create your own section
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    Add anything that does not fit into a standard resume
                    section.
                  </p>
                </div>

                {customSections.map((section, index) => (
                  <div
                    key={section.id}
                    className="mb-5 rounded-2xl border border-violet-400/20 bg-violet-500/[0.04] p-5"
                  >
                    <CardHeader
                      title={`CUSTOM SECTION ${String(
                        index + 1
                      ).padStart(2, "0")}`}
                      onDelete={() =>
                        removeCustomSection(section.id)
                      }
                    />

                    <SmallField
                      placeholder="Section title"
                      value={section.title}
                      onChange={(value) =>
                        updateCustomSection(
                          section.id,
                          "title",
                          value
                        )
                      }
                    />

                    <textarea
                      value={section.content}
                      onChange={(event) =>
                        updateCustomSection(
                          section.id,
                          "content",
                          event.target.value
                        )
                      }
                      placeholder="Write anything you want to include in your professional profile..."
                      rows={5}
                      className={`${inputClass} mt-4 resize-none`}
                    />
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addCustomSection}
                  className="flex items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/10 px-5 py-3 text-sm font-medium text-violet-200 transition hover:bg-violet-500/20"
                >
                  <Plus size={17} />
                  Create custom section
                </button>
              </div>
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

          <p className="mt-2 text-sm text-slate-400">
            {description}
          </p>
        </div>
      </div>

      <div className="pt-7">{children}</div>
    </section>
  );
}

function OptionalBlock({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mt-8 border-t border-white/10 pt-8">
      <h3 className="editorial-font mb-5 text-2xl text-white">
        {title}
      </h3>

      <div className="space-y-5">{children}</div>
    </div>
  );
}

function SimpleCard({
  title,
  children,
  onDelete,
}: {
  title: string;
  children: ReactNode;
  onDelete: () => void;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#111116] p-5">
      <CardHeader title={title} onDelete={onDelete} />
      {children}
    </div>
  );
}

function CardHeader({
  title,
  onDelete,
}: {
  title: string;
  onDelete: () => void;
}) {
  return (
    <div className="mb-5 flex items-center justify-between">
      <span className="text-xs tracking-[0.15em] text-violet-300">
        {title}
      </span>

      <DeleteButton onClick={onDelete} />
    </div>
  );
}

function OptionalButton({
  label,
  icon,
  active,
  onClick,
}: {
  label: string;
  icon: ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-between rounded-xl border px-4 py-4 text-left text-sm transition ${
        active
          ? "border-violet-400/50 bg-violet-500/10 text-violet-200"
          : "border-white/10 bg-[#111116] text-slate-300 hover:border-white/20 hover:text-white"
      }`}
    >
      <span className="flex items-center gap-3">
        {icon}
        {label}
      </span>

      <Plus
        size={17}
        className={`transition ${
          active ? "rotate-45 text-violet-300" : ""
        }`}
      />
    </button>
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