import Link from "next/link";
import { redirect } from "next/navigation";
import { signOut } from "@/app/account/actions";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "My Account" };

export default async function AccountPage() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name, created_at")
    .eq("id", user.id)
    .maybeSingle();

  return (
    <section className="min-h-[75vh] bg-[#f7faf7] px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-2xl rounded-[28px] border border-[#e1eae4] bg-white p-6 shadow-[0_16px_44px_rgba(19,53,57,.08)] sm:p-9">
        <p className="eyebrow">Account</p>
        <h1 className="display-font mt-3 text-3xl font-extrabold tracking-[-.06em] text-[#193f3e]">
          Welcome, {profile?.display_name || "UrbanRise member"}!
        </h1>
        <div className="mt-7 space-y-3 rounded-2xl bg-[#f5f8f4] p-4 text-sm text-[#526b63]">
          <p><span className="font-bold">Email:</span> {user.email}</p>
          <p><span className="font-bold">Member since:</span> {profile?.created_at ? new Date(profile.created_at).toLocaleDateString("en-GB") : "Recently"}</p>
          <p className="break-all"><span className="font-bold">User ID:</span> {user.id}</p>
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/feedback" className="btn-primary">Go to community forum</Link>
          <form action={signOut}>
            <button type="submit" className="btn-secondary">Sign out</button>
          </form>
        </div>
      </div>
    </section>
  );
}
