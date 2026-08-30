"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function SignInPage() {
const supabase = createClient();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [errorMessage, setErrorMessage] = useState("");
const [loading, setLoading] = useState(false);

const handleSignIn = async (event: FormEvent<HTMLFormElement>) => {
event.preventDefault();

setErrorMessage("");
setLoading(true);

const { error } = await supabase.auth.signInWithPassword({
  email,
  password,
});

if (error) {
  setErrorMessage(error.message);
  setLoading(false);
  return;
}

window.location.href = "/studio";


};

return ( <main className="min-h-screen bg-[#09090b] text-white"> <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.12),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.08),transparent_35%)]" />

```
  <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
    <Link
      href="/"
      className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
    >
      <ArrowLeft size={17} />
      Back home
    </Link>

    <Link
      href="/"
      className="editorial-font text-2xl font-bold tracking-[-0.1em] text-white"
    >
      IDORA
    </Link>
  </nav>

  <section className="relative z-10 mx-auto flex min-h-[calc(100vh-88px)] max-w-md items-center px-6 pb-20">
    <div className="w-full rounded-[2rem] border border-white/10 bg-[#111116] p-8 sm:p-10">
      <div className="flex items-center gap-2 text-xs tracking-[0.18em] text-violet-300">
        <Sparkles size={14} />
        WELCOME BACK
      </div>

      <h1 className="editorial-font mt-5 text-4xl font-semibold tracking-[-0.05em]">
        Continue your
        <span className="block text-slate-400">professional story.</span>
      </h1>

      <p className="mt-4 text-sm leading-7 text-slate-400">
        Sign in to continue shaping your professional presence with IDORA.
      </p>

      <form onSubmit={handleSignIn} className="mt-8 space-y-5">
        <div>
          <label className="mb-2 block text-xs tracking-[0.12em] text-slate-500">
            EMAIL
          </label>

          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/60"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs tracking-[0.12em] text-slate-500">
            PASSWORD
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 pr-12 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/60"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-slate-500 transition hover:text-white"
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {errorMessage && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-full border border-violet-400/40 bg-violet-500/15 px-6 py-4 text-sm font-semibold text-violet-100 transition hover:border-violet-400 hover:bg-violet-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign in to IDORA"}
          {!loading && <ArrowRight size={18} />}
        </button>
      </form>

      <p className="mt-7 text-center text-sm text-slate-500">
        New to IDORA?{" "}
        <Link
          href="/signup"
          className="text-violet-300 transition hover:text-violet-200"
        >
          Create your account
        </Link>
      </p>
    </div>
  </section>
</main>


);
}
