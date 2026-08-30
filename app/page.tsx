"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import LogoutButton from "@/components/logout-button";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setIsLoggedIn(!!user);
      setLoading(false);
    };

    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session?.user);
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const primaryHref = isLoggedIn ? "/studio" : "/signup";

  return (
    <main className="min-h-screen overflow-hidden bg-[#09090b] text-white">
      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.12),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.08),transparent_35%)]" />

      {/* NAVBAR */}
      <nav className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        {/* LOGO */}
        <Link
          href="/"
          className="flex items-center transition hover:opacity-80"
        >
          <span className="editorial-font text-2xl font-bold tracking-[-0.1em] text-white">
            IDORA
          </span>
        </Link>

        {/* NAVIGATION */}
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#experience"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            Experience
          </a>

          <a
            href="#process"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            Process
          </a>

          {loading ? null : isLoggedIn ? (
            <Link
              href="/studio"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Studio
            </Link>
          ) : (
            <Link
              href="/signin"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Sign in
            </Link>
          )}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          {!loading && isLoggedIn && (
            <div className="hidden sm:block">
              <LogoutButton />
            </div>
          )}

          <Link
            href={primaryHref}
            className="flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-5 py-3 text-sm font-medium text-violet-200 transition hover:border-violet-400/60 hover:bg-violet-500 hover:text-white"
          >
            {isLoggedIn ? "Enter Studio" : "Enter IDORA"}
            <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="experience"
        className="relative z-10 mx-auto flex min-h-[calc(100vh-90px)] max-w-7xl flex-col justify-center px-6 pb-24 pt-12 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-6xl"
        >
          {/* BADGE */}
          <div className="flex w-fit items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs tracking-[0.08em] text-violet-200">
            <Sparkles size={14} />
            DIGITAL CAREER IDENTITY
          </div>

          {/* TITLE */}
          <h1 className="editorial-font mt-10 max-w-6xl text-6xl font-semibold leading-[0.95] tracking-[-0.07em] sm:text-7xl lg:text-8xl xl:text-9xl">
            Your experience
            <br />
            deserves a{" "}
            <span className="bg-gradient-to-r from-violet-200 via-violet-300 to-violet-500 bg-clip-text text-transparent">
              presence.
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            IDORA transforms your experience into a living professional
            identity. Bring your story, shape your presence, and create
            something that feels unmistakably yours.
          </p>

          {/* HERO BUTTONS */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href={primaryHref}
              className="group flex w-fit items-center justify-center gap-3 rounded-full border border-violet-400/40 bg-violet-500/15 px-7 py-4 text-sm font-semibold text-violet-100 transition hover:scale-[1.02] hover:border-violet-400 hover:bg-violet-500 hover:text-white"
            >
              {isLoggedIn ? "Continue to Studio" : "Begin with IDORA"}

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <a
              href="#process"
              className="flex w-fit items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-7 py-4 text-sm font-medium text-slate-300 transition hover:border-violet-400/30 hover:bg-violet-500/[0.06] hover:text-white"
            >
              See how it works
            </a>
          </div>
        </motion.div>

        {/* BOTTOM LINE */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-20 border-t border-white/10 pt-8"
        >
          <div className="grid gap-8 text-sm sm:grid-cols-3">
            <div>
              <p className="text-xs tracking-[0.18em] text-violet-300">
                01
              </p>

              <p className="mt-3 text-slate-400">
                Start with the story you already have.
              </p>
            </div>

            <div>
              <p className="text-xs tracking-[0.18em] text-violet-300">
                02
              </p>

              <p className="mt-3 text-slate-400">
                Shape the details that define your journey.
              </p>
            </div>

            <div>
              <p className="text-xs tracking-[0.18em] text-violet-300">
                03
              </p>

              <p className="mt-3 text-slate-400">
                Turn your professional story into a presence.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* PROCESS SECTION */}
      <section
        id="process"
        className="relative z-10 border-t border-white/10 bg-white/[0.015]"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-violet-300">
              THE PROCESS
            </p>

            <h2 className="editorial-font mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              Your story,
              <span className="block text-slate-500">
                thoughtfully structured.
              </span>
            </h2>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            <ProcessCard
              number="01"
              title="Upload"
              description="Bring your existing resume and let IDORA use it as the starting point."
            />

            <ProcessCard
              number="02"
              title="Shape"
              description="Refine your skills, experience, projects, and academic journey."
            />

            <ProcessCard
              number="03"
              title="Become"
              description="Transform your information into a professional presence that feels like you."
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function ProcessCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-[#0d0d10] p-7 transition hover:border-violet-400/30 hover:bg-violet-500/[0.04]">
      <p className="text-xs tracking-[0.15em] text-violet-300">
        {number}
      </p>

      <h3 className="editorial-font mt-8 text-2xl font-medium">
        {title}
      </h3>

      <p className="mt-4 text-sm leading-7 text-slate-500">
        {description}
      </p>
    </div>
  );
}