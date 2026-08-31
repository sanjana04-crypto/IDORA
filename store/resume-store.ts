"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Experience = {
  id: number;
  role: string;
  company: string;
  timeline: string;
  description: string;
};

export type Project = {
  id: number;
  title: string;
  role: string;
  technologies: string;
  description: string;
};

export type Education = {
  id: number;
  institution: string;
  degree: string;
  timeline: string;
};

export type Achievement = {
  id: number;
  title: string;
  description: string;
};

export type Certification = {
  id: number;
  name: string;
  issuer: string;
  timeline: string;
};

export type Award = {
  id: number;
  title: string;
  issuer: string;
  timeline: string;
};

export type Publication = {
  id: number;
  title: string;
  publisher: string;
  description: string;
};

export type Course = {
  id: number;
  name: string;
  provider: string;
  timeline: string;
};

export type Volunteering = {
  id: number;
  role: string;
  organization: string;
  timeline: string;
  description: string;
};

export type Leadership = {
  id: number;
  role: string;
  organization: string;
  description: string;
};

export type Language = {
  id: number;
  name: string;
  proficiency: string;
};

export type Interest = {
  id: number;
  name: string;
};

export type CustomSection = {
  id: number;
  title: string;
  content: string;
};

export type ResumeData = {
  slug: string;
  rawText: string;
  fullName: string;
  headline: string;
  about: string;
  skills: string[];
  experiences: Experience[];
  projects: Project[];
  education: Education[];
  achievements: Achievement[];
  certifications: Certification[];
  awards: Award[];
  publications: Publication[];
  courses: Course[];
  volunteering: Volunteering[];
  leadership: Leadership[];
  languages: Language[];
  interests: Interest[];
  customSections: CustomSection[];
};

type ResumeStore = {
  hasHydrated: boolean;
  resumeData: ResumeData | null;

  setHasHydrated: (state: boolean) => void;
  setResumeData: (data: ResumeData) => void;
  updateResumeData: (data: Partial<ResumeData>) => void;
  clearResumeData: () => void;
};

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      hasHydrated: false,

      resumeData: null,

      setHasHydrated: (state) => {
        set({
          hasHydrated: state,
        });
      },

      setResumeData: (data) => {
        set({
          resumeData: data,
        });
      },

      updateResumeData: (data) => {
        set((state) => ({
          resumeData: state.resumeData
            ? {
                ...state.resumeData,
                ...data,
              }
            : null,
        }));
      },

      clearResumeData: () => {
        set({
          resumeData: null,
        });
      },
    }),
    {
      name: "idora-resume-data",

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);