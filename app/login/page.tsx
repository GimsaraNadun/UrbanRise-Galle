import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="min-h-[75vh] bg-[#f7faf7] px-4 py-14 sm:py-20">
      <div className="mx-auto mb-8 max-w-lg text-center">
        <p className="eyebrow">Community access</p>
        <h1 className="display-font mt-3 text-3xl font-extrabold tracking-[-.06em] text-[#193f3e]">
          Be part of the conversation.
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#71847e]">
          Create an account or sign in to use UrbanRise Galle community features.
        </p>
      </div>
      <AuthForm />
      <p className="mt-6 text-center text-xs text-[#87968f]">
        <Link href="/" className="font-bold text-[#087e79] hover:underline">Return to home</Link>
      </p>
    </div>
  );
}
