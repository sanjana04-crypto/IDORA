"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Sparkles,
  UserRound,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (password.length < 6) {
      setError("Your password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { data, error: signupError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
          },
        },
      });

      if (signupError) {
        setError(signupError.message);
        setLoading(false);
        return;
      }

      if (data.user) {
        router.push("/studio");
        router.refresh();
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090b] text-white">
      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute right-[-15%] top-[-10%] h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[450px] w-[450px] rounded-full bg-purple-500/10 blur-[120px]" />
      </div>

      {/* NAVBAR */}
      <nav className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <Link
          href="/"
          className="editorial-font text-2xl font-bold tracking-[-0.1em] text-white transition hover:opacity-80"
        >
          IDORA
        </Link>

        <div className="flex items-center gap-3 text-sm text-slate-400">
          <span className="hidden sm:inline">Already have an account?</span>

          <Link
            href="/signin"
            className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-white transition hover:border-violet-400/40 hover:bg-violet-500/10"
          >
            Sign in
          </Link>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-88px)] max-w-7xl items-center px-6 pb-16 pt-8 lg:px-8">
        <div className="grid w-full items-center gap-16 lg:grid-cols-[1fr_480px]">
          {/* LEFT SIDE */}
          <div className="max-w-2xl">
            <div className="flex w-fit items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs tracking-[0.12em] text-violet-200">
              <Sparkles size={14} />
              BEGIN YOUR IDORA
            </div>

            <h1 className="editorial-font mt-8 text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Create the space
              <span className="block text-slate-500">
                where your story lives.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Your resume is only the beginning. Build a professional identity
              that brings together your skills, experience, projects, and the
              story behind your work.
            </p>

            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              <InfoItem
                number="01"
                text="Bring your experience together."
              />
              <InfoItem
                number="02"
                text="Shape the details that matter."
              />
              <InfoItem
                number="03"
                text="Turn your journey into a presence."
              />
            </div>
          </div>

          {/* SIGNUP CARD */}
          <div className="rounded-[2rem] border border-white/10 bg-[#111116]/95 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8">
            <div>
              <p className="text-xs tracking-[0.2em] text-violet-300">
                CREATE ACCOUNT
              </p>

              <h2 className="editorial-font mt-4 text-3xl font-semibold tracking-[-0.04em]">
                Start with your story.
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Create your account and begin building your professional
                presence.
              </p>
            </div>

            <form onSubmit={handleSignup} className="mt-8 space-y-4">
              {/* FULL NAME */}
              <div>
                <label className="mb-2 block text-xs tracking-[0.12em] text-slate-500">
                  FULL NAME
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type="text"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder="Your full name"
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.025] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/60 focus:bg-white/[0.04]"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-xs tracking-[0.12em] text-slate-500">
                  EMAIL ADDRESS
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.025] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/60 focus:bg-white/[0.04]"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="mb-2 block text-xs tracking-[0.12em] text-slate-500">
                  PASSWORD
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.025] py-3 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/60 focus:bg-white/[0.04]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-violet-300"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label className="mb-2 block text-xs tracking-[0.12em] text-slate-500">
                  CONFIRM PASSWORD
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.025] py-3 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/60 focus:bg-white/[0.04]"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-violet-300"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <div className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-full border border-violet-400/40 bg-violet-500/15 px-6 py-4 text-sm font-semibold text-violet-100 transition hover:scale-[1.01] hover:border-violet-400 hover:bg-violet-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating your account..." : "Create your account"}

                {!loading && (
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>

              <p className="pt-2 text-center text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  href="/signin"
                  className="text-violet-300 transition hover:text-violet-200"
                >
                  Sign in
                </Link>
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoItem({
  number,
  text,
}: {
  number: string;
  text: string;
}) {
  return (
    <div className="border-l border-white/10 pl-4">
      <p className="text-xs tracking-[0.15em] text-violet-300">{number}</p>

      <p className="mt-3 text-sm leading-6 text-slate-400">{text}</p>
    </div>
  );
}

