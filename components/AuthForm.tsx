"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { signInAction, signUpAction } from "@/app/login/actions";
import { ArrowRight, LoaderCircle, LockKeyhole, Mail, UserRound } from "lucide-react";

type AuthMode = "signin" | "signup";

export default function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("signin");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setErrorMessage("");

    if (mode === "signup" && displayName.trim().length < 2) {
      setErrorMessage("Please enter your name (at least 2 characters).");
      return;
    }

    if (password.length < 8) {
      setErrorMessage("Your password must contain at least 8 characters.");
      return;
    }

    setSubmitting(true);

    try {
      const result = mode === "signup"
        ? await signUpAction({ displayName, email, password })
        : await signInAction({ email, password });

      if (!result.ok) {
        setErrorMessage(result.message);
        return;
      }

      if (result.redirectTo) {
        router.replace(result.redirectTo);
        router.refresh();
        return;
      }

      setMessage(result.message);
      if (result.requiresEmailConfirmation) {
        setMode("signin");
        setPassword("");
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-lg rounded-[28px] border border-[#e1eae4] bg-white p-6 shadow-[0_16px_44px_rgba(19,53,57,.08)] sm:p-8">
      <div className="mb-7">
        <p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#087e79]">
          UrbanRise Galle account
        </p>
        <h2 className="display-font mt-2 text-2xl font-extrabold tracking-[-.05em] text-[#193f3e]">
          {mode === "signin" ? "Welcome back" : "Create your account"}
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#71847e]">
          {mode === "signin"
            ? "Sign in to participate in community discussions and activities."
            : "Join the UrbanRise Galle community."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "signup" && (
          <div>
            <label htmlFor="display-name" className="form-label">Your name</label>
            <div className="relative">
              <UserRound size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8a9a93]" />
              <input
                id="display-name"
                name="displayName"
                className="form-field !pl-10"
                autoComplete="name"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                maxLength={60}
                minLength={2}
                required
              />
            </div>
          </div>
        )}

        <div>
          <label htmlFor="email" className="form-label">Email address</label>
          <div className="relative">
            <Mail size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8a9a93]" />
            <input
              id="email"
              name="email"
              className="form-field !pl-10"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="form-label">Password</label>
          <div className="relative">
            <LockKeyhole size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8a9a93]" />
            <input
              id="password"
              name="password"
              className="form-field !pl-10"
              type="password"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              maxLength={72}
              required
            />
          </div>
          {mode === "signup" && <p className="mt-1.5 text-[11px] text-[#8a9a93]">Use at least 8 characters.</p>}
        </div>

        {errorMessage && <p role="alert" className="rounded-xl bg-[#fff1f0] px-3 py-2.5 text-xs leading-5 text-[#b54747]">{errorMessage}</p>}
        {message && <p role="status" className="rounded-xl bg-[#eef8f1] px-3 py-2.5 text-xs leading-5 text-[#376b52]">{message}</p>}

        <button type="submit" className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60" disabled={submitting}>
          {submitting ? <LoaderCircle size={16} className="animate-spin" /> : <ArrowRight size={16} />}
          {submitting ? "Please wait..." : mode === "signin" ? "Sign in" : "Create account"}
        </button>
      </form>

      <div className="mt-6 border-t border-[#edf1ec] pt-5 text-center text-xs text-[#71847e]">
        {mode === "signin" ? "Don't have an account?" : "Already have an account?"}{" "}
        <button
          type="button"
          className="font-extrabold text-[#087e79] hover:underline"
          onClick={() => {
            setMode(mode === "signin" ? "signup" : "signin");
            setMessage("");
            setErrorMessage("");
          }}
        >
          {mode === "signin" ? "Sign up" : "Sign in"}
        </button>
      </div>
    </div>
  );
}
