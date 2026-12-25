"use server";

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export type AuthActionResult = {
  ok: boolean;
  message: string;
  redirectTo?: string;
  requiresEmailConfirmation?: boolean;
};

function getString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

async function getRequestOrigin(): Promise<string> {
  const headerStore = await headers();
  const origin = headerStore.get("origin");

  if (origin) {
    return origin;
  }

  const forwardedHost = headerStore.get("x-forwarded-host");
  const host = forwardedHost ?? headerStore.get("host");

  if (!host) {
    throw new Error("Could not determine the website URL. Please try again.");
  }

  const protocol = headerStore.get("x-forwarded-proto") ?? "http";
  return `${protocol}://${host}`;
}

export async function signUpAction(input: {
  displayName: string;
  email: string;
  password: string;
}): Promise<AuthActionResult> {
  const displayName = getString(input?.displayName);
  const email = getString(input?.email).toLowerCase();
  const password = typeof input?.password === "string" ? input.password : "";

  if (displayName.length < 2 || displayName.length > 60) {
    return { ok: false, message: "Please enter a name between 2 and 60 characters." };
  }

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  if (password.length < 8 || password.length > 72) {
    return { ok: false, message: "Your password must contain between 8 and 72 characters." };
  }

  try {
    const supabase = await createClient();
    const origin = await getRequestOrigin();
    const emailRedirectTo = new URL("/auth/callback?next=/account", origin).toString();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: displayName },
        emailRedirectTo,
      },
    });

    if (error) {
      return { ok: false, message: error.message };
    }

    if (data.session) {
      return {
        ok: true,
        message: "Your account has been created successfully.",
        redirectTo: "/account",
      };
    }

    return {
      ok: true,
      requiresEmailConfirmation: true,
      message: "Your account was created. Please check your email and confirm your email address before signing in.",
    };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Unable to create your account. Please try again.",
    };
  }
}

export async function signInAction(input: {
  email: string;
  password: string;
}): Promise<AuthActionResult> {
  const email = getString(input?.email).toLowerCase();
  const password = typeof input?.password === "string" ? input.password : "";

  if (!email || !/^\S+@\S+\.\S+$/.test(email) || !password) {
    return { ok: false, message: "Please enter your email address and password." };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      return { ok: false, message: error.message };
    }

    return {
      ok: true,
      message: "You are signed in.",
      redirectTo: "/account",
    };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Unable to sign in. Please try again.",
    };
  }
}
