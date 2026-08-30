"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";

import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setErrorMessage("");

    if (!email.trim() || !password) {
      setErrorMessage("Please enter your email and password.");
      return;
    }

    setLoading(true);

    const supabase = createClient();

    const { error } =
      await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

    if (error) {
      setErrorMessage(error.message);
      setLoading(false);
      return;
    }

    router.push("/studio");
    router.refresh();
  };

  return (
    <main className="min-h-screen bg-[#09090b] px-6 py-8 text-white">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#111116] lg:grid-cols-2">

          <section className="hidden border-r border-white/10 bg-violet-500/[0.06] p-12 lg:flex lg:flex-col lg:justify-between">
            <Link
              href="/"
              className="editorial-font text-3xl font-bold tracking-[-0.1em]"
            >
              IDORA
            </Link>

            <div>
              <p className="text-xs tracking-[0.2em] text-violet-300">
                WELCOME BACK
              </p>

              <h1 className="editorial-font mt-5 text-5xl font-semibold tracking-[-0.06em]">
                Continue shaping
                <span className="block text-slate-400">
                  your professional story.
                </span>
              </h1>

              <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
                Return to your workspace, refine your identity,
                and continue building a professional presence
                that feels like yours.
              </p>
            </div>

            <p className="text-sm text-slate-500">
              Your story. Your presence. Your IDORA.
            </p>
          </section>

          <section className="p-8 sm:p-12">
            <div className="lg:hidden">
              <Link
                href="/"
                className="editorial-font text-3xl font-bold tracking-[-0.1em]"
              >
                IDORA
              </Link>
            </div>

            <div className="mt-12 lg:mt-0">
              <p className="text-xs tracking-[0.2em] text-violet-300">
                LOGIN
              </p>

              <h2 className="editorial-font mt-4 text-4xl font-semibold tracking-[-0.05em]">
                Welcome back.
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                Enter your details to continue to IDORA.
              </p>

              <form
                onSubmit={handleLogin}
                className="mt-8 space-y-5"
              >
                <div>
                  <label className="mb-2 block text-xs tracking-[0.12em] text-slate-500">
                    EMAIL
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-violet-400/60"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs tracking-[0.12em] text-slate-500">
                    PASSWORD
                  </label>

                  <div className="relative">
                    <input
                      type={
                        showPassword ? "text" : "password"
                      }
                      value={password}
                      onChange={(event) =>
                        setPassword(event.target.value)
                      }
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 pr-12 text-sm text-white outline-none placeholder:text-slate-600 focus:border-violet-400/60"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                {errorMessage && (
                  <div className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-violet-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2
                        size={18}
                        className="animate-spin"
                      />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Continue to IDORA
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              <p className="mt-7 text-center text-sm text-slate-400">
                New to IDORA?{" "}
                <Link
                  href="/signup"
                  className="font-medium text-violet-300 transition hover:text-violet-200"
                >
                  Create an account
                </Link>
              </p>

              <Link
                href="/"
                className="mt-8 block text-center text-sm text-slate-500 transition hover:text-white"
              >
                ← Back to home
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}