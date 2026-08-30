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

export type ResumeData = {
  rawText: string;
  fullName: string;
  headline: string;
  about: string;
  skills: string[];
  experiences: Experience[];
  projects: Project[];
  education: Education[];
};

type ResumeStore = {
  resumeData: ResumeData | null;
  hasHydrated: boolean;

  setResumeData: (data: ResumeData) => void;

  updateResumeData: (data: Partial<ResumeData>) => void;

  clearResumeData: () => void;

  setHasHydrated: (state: boolean) => void;
};

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      resumeData: null,

      hasHydrated: false,

      setResumeData: (data) =>
        set({
          resumeData: data,
        }),

      updateResumeData: (data) =>
        set((state) => ({
          resumeData: state.resumeData
            ? {
                ...state.resumeData,
                ...data,
              }
            : null,
        })),

      clearResumeData: () =>
        set({
          resumeData: null,
        }),

      setHasHydrated: (state) =>
        set({
          hasHydrated: state,
        }),
    }),
    {
      name: "idora-resume-data",

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);