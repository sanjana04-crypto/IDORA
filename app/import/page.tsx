"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import {
  useResumeStore,
  type ResumeData,
} from "@/store/resume-store";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Upload,
  X,
  Sparkles,
  FileUp,
  AlertCircle,
  BrainCircuit,
  UserRound,
  BriefcaseBusiness,
  FolderKanban,
  GraduationCap,
  Code2,
} from "lucide-react";

type ProcessingState =
  | "idle"
  | "uploading"
  | "extracting"
  | "ready"
  | "error";

export default function ImportPage() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);

  const [processingState, setProcessingState] =
    useState<ProcessingState>("idle");

  const [errorMessage, setErrorMessage] = useState("");

  const resumeData = useResumeStore((state) => state.resumeData);

  const setResumeData = useResumeStore(
    (state) => state.setResumeData
  );

  const handleFile = (selectedFile: File | undefined) => {
    if (!selectedFile) return;

    const isValidExtension =
      selectedFile.name.toLowerCase().endsWith(".pdf") ||
      selectedFile.name.toLowerCase().endsWith(".docx");

    if (!isValidExtension) {
      setErrorMessage("Please upload a PDF or DOCX file.");
      setProcessingState("error");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setErrorMessage(
        "Please upload a file smaller than 10 MB."
      );
      setProcessingState("error");
      return;
    }

    setFile(selectedFile);
    setProcessingState("idle");
    setErrorMessage("");
  };

  const handleUpload = async () => {
    if (!file) return;

    try {
      setErrorMessage("");
      setProcessingState("uploading");

      const formData = new FormData();

      formData.append("file", file);

      setProcessingState("extracting");

      const response = await fetch("/api/resume/extract", {
        method: "POST",
        body: formData,
      });

      const contentType =
        response.headers.get("content-type") || "";

      if (!contentType.includes("application/json")) {
        const responseText = await response.text();

        console.error(
          "Resume API returned non-JSON:",
          responseText
        );

        throw new Error(
          "The resume server returned an invalid response. Please check the development server terminal."
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Something went wrong while reading your resume."
        );
      }

      if (!data.text) {
        throw new Error(
          "We couldn't extract any text from this resume."
        );
      }

      if (!data.resumeData) {
        throw new Error(
          "The resume was read, but profile information could not be created."
        );
      }

      const extractedText = data.text.trim();

      setResumeData(data.resumeData as ResumeData);

      localStorage.setItem(
        "idora_resume_text",
        extractedText
      );

      localStorage.setItem(
        "idora_resume_filename",
        data.fileName || file.name
      );

      setProcessingState("ready");
    } catch (error) {
      console.error("Resume upload error:", error);

      setProcessingState("error");

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while reading your resume."
      );
    }
  };

  const removeFile = () => {
    setFile(null);
    setProcessingState("idle");
    setErrorMessage("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${Math.round(bytes / 1024)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const isProcessing =
    processingState === "uploading" ||
    processingState === "extracting";

  const getPreviewItems = () => {
    if (!resumeData) {
      return [];
    }

    return [
      {
        icon: UserRound,
        label: "Professional Identity",
        value:
          resumeData.fullName ||
          resumeData.headline ||
          "Details ready to review",
      },
      {
        icon: BriefcaseBusiness,
        label: "Experience",
        value: `${resumeData.experiences.length} ${
          resumeData.experiences.length === 1
            ? "entry"
            : "entries"
        } found`,
      },
      {
        icon: FolderKanban,
        label: "Projects",
        value: `${resumeData.projects.length} ${
          resumeData.projects.length === 1
            ? "project"
            : "projects"
        } found`,
      },
      {
        icon: Code2,
        label: "Skills",
        value: `${resumeData.skills.length} ${
          resumeData.skills.length === 1
            ? "skill"
            : "skills"
        } found`,
      },
      {
        icon: GraduationCap,
        label: "Education",
        value: `${resumeData.education.length} ${
          resumeData.education.length === 1
            ? "entry"
            : "entries"
        } found`,
      },
    ];
  };

  const previewItems = getPreviewItems();

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <Link
          href="/studio"
          className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Studio
        </Link>

        <Link
          href="/"
          className="flex items-center transition hover:opacity-80"
        >
          <span className="editorial-font text-2xl font-bold tracking-[-0.1em] text-white">
            IDORA
          </span>
        </Link>

        <div className="w-[120px]" />
      </nav>

      <section className="mx-auto max-w-5xl px-6 pb-20 pt-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-violet-400/15 bg-violet-500/10 px-4 py-2 text-xs text-violet-200">
            <Sparkles size={14} />
            IMPORT YOUR STORY
          </div>

          <h1 className="editorial-font mt-7 text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">
            Start with what
            <span className="block text-violet-300">
              already exists.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-400">
            Upload your resume and IDORA will read your experience,
            organize your career information, and prepare it for
            deeper analysis.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-14"
        >
          {!file ? (
            <label
              className="group flex min-h-[360px] cursor-pointer flex-col items-center justify-center rounded-[2rem] border border-dashed border-white/15 bg-white/[0.02] px-6 text-center transition hover:border-violet-400/40 hover:bg-violet-500/[0.03]"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                handleFile(event.dataTransfer.files?.[0]);
              }}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf,.docx"
                className="hidden"
                onChange={(event) =>
                  handleFile(event.target.files?.[0])
                }
              />

              <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] border border-violet-400/20 bg-violet-500/10 text-violet-300 transition group-hover:scale-105">
                <Upload size={30} />
              </div>

              <h2 className="editorial-font mt-7 text-2xl font-medium">
                Drop your resume here
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                or click anywhere to browse your files
              </p>

              <div className="mt-8 flex items-center gap-3 text-xs text-slate-600">
                <span>PDF</span>
                <span className="h-1 w-1 rounded-full bg-slate-700" />
                <span>DOCX</span>
                <span className="h-1 w-1 rounded-full bg-slate-700" />
                <span>Maximum 10 MB</span>
              </div>
            </label>
          ) : (
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02]">
              <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div className="flex items-center gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-violet-400/15 bg-violet-500/10 text-violet-300">
                    <FileText size={26} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-base font-medium text-white">
                      {file.name}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>

                {!isProcessing &&
                  processingState !== "ready" && (
                    <button
                      type="button"
                      onClick={removeFile}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-500 transition hover:border-red-400/30 hover:text-red-300"
                      aria-label="Remove file"
                    >
                      <X size={18} />
                    </button>
                  )}

                {processingState === "ready" && (
                  <div className="flex items-center gap-2 text-sm text-emerald-300">
                    <Check size={18} />
                    Resume understood
                  </div>
                )}
              </div>

              {processingState === "error" && (
                <div className="border-t border-red-400/10 bg-red-500/[0.04] px-6 py-5 sm:px-8">
                  <div className="flex items-start gap-3 text-sm text-red-300">
                    <AlertCircle
                      size={18}
                      className="mt-0.5 shrink-0"
                    />

                    <div>
                      <p className="font-medium">
                        We couldn&apos;t read this file.
                      </p>

                      <p className="mt-1 text-red-300/70">
                        {errorMessage}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {isProcessing && (
                <div className="border-t border-white/10 px-6 py-6 sm:px-8">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">
                      {processingState === "uploading"
                        ? "Uploading your resume..."
                        : "Understanding your professional story..."}
                    </span>

                    <span className="text-violet-300">
                      {processingState === "uploading"
                        ? "1 / 2"
                        : "2 / 2"}
                    </span>
                  </div>

                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{
                        width:
                          processingState === "uploading"
                            ? "50%"
                            : "85%",
                      }}
                      transition={{ duration: 0.5 }}
                      className="h-full rounded-full bg-violet-500"
                    />
                  </div>
                </div>
              )}

              {processingState === "ready" && (
                <div className="border-t border-white/10 px-6 py-7 sm:px-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                      <Check size={20} />
                    </div>

                    <div>
                      <p className="text-sm font-medium">
                        Your resume is ready to explore.
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        Review what IDORA found, then analyze your
                        professional profile.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {previewItems.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.label}
                          className="rounded-2xl border border-white/5 bg-[#09090b] p-4"
                        >
                          <Icon
                            size={18}
                            className="text-violet-300"
                          />

                          <p className="mt-4 text-xs text-slate-500">
                            {item.label}
                          </p>

                          <p className="mt-1 text-sm text-slate-300">
                            {item.value}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="border-t border-white/10 bg-white/[0.015] p-6 sm:p-8">
                {processingState === "ready" ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Link
                      href="/editor"
                      className="flex items-center justify-center gap-3 rounded-full border border-white/10 px-6 py-4 text-sm font-semibold text-slate-300 transition hover:border-violet-400/30 hover:text-white"
                    >
                      Review & edit profile
                      <ArrowRight size={18} />
                    </Link>

                    <Link
                      href="/intelligence"
                      className="flex items-center justify-center gap-3 rounded-full bg-violet-500 px-6 py-4 text-sm font-semibold text-white transition hover:scale-[1.01] hover:bg-violet-400"
                    >
                      <BrainCircuit size={18} />
                      Analyze with IDORA
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleUpload}
                    disabled={
                      isProcessing ||
                      processingState === "error"
                    }
                    className="flex w-full items-center justify-center gap-3 rounded-full border border-violet-400/40 bg-violet-500/15 px-6 py-4 text-sm font-medium text-violet-100 transition hover:bg-violet-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Reading your story
                      </>
                    ) : (
                      <>
                        <FileUp size={18} />
                        Continue with this resume
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                )}

                {processingState === "error" && (
                  <button
                    type="button"
                    onClick={removeFile}
                    className="mt-4 w-full text-center text-sm text-slate-500 transition hover:text-white"
                  >
                    Choose another file
                  </button>
                )}
              </div>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-4"
        >
          {[
            ["01", "Upload", "Bring the story you already have."],
            [
              "02",
              "Understand",
              "Extract and organize your career data.",
            ],
            [
              "03",
              "Analyze",
              "Discover strengths and improvement areas.",
            ],
            [
              "04",
              "Shape",
              "Refine your professional presence.",
            ],
          ].map(([number, title, description]) => (
            <div
              key={number}
              className="rounded-2xl border border-white/5 bg-white/[0.015] p-5"
            >
              <p className="text-xs text-violet-300">
                {number}
              </p>

              <h3 className="editorial-font mt-5 text-lg font-medium">
                {title}
              </h3>

              <p className="mt-2 text-xs leading-5 text-slate-600">
                {description}
              </p>
            </div>
          ))}
        </motion.div>
      </section>
    </main>
  );
}