"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Waves, UserRound } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const links = [
  { href: "/", label: "Home" },
  { href: "/local-issues", label: "Local Issues" },
  { href: "/solutions", label: "Solutions" },
  { href: "/community-events", label: "Community Events" },
  { href: "/feedback", label: "Feedback" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();
      setIsSignedIn(Boolean(data.user));
    };

    void loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsSignedIn(Boolean(session?.user));
    });

    return () => subscription.unsubscribe();
  }, []);

  const profileHref = isSignedIn ? "/account" : "/login";
  const profileLabel = isSignedIn ? "Open your account" : "Sign in";

  return (
    <header className="sticky top-0 z-50 border-b border-[#e6eee9] bg-white/95 backdrop-blur-xl">
      <div className="site-header-shell flex h-[76px] items-center justify-between gap-3">
        <Link href="/" className="group flex shrink-0 items-center gap-3" onClick={() => setOpen(false)} aria-label="UrbanRise Galle home">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#e7f4ef] text-[#087e79] transition group-hover:bg-[#d8eee5]"><Waves size={22} strokeWidth={2.4} /></span>
          <span className="leading-tight">
            <span className="display-font block text-[19px] font-extrabold tracking-[-.06em] text-[#173239]">UrbanRise <span className="text-[#087e79]">Galle</span></span>
            <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[.18em] text-[#789096]">Heritage · People · Future</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.map((link) => {
            const active = pathname === link.href;
            return <Link key={link.href} href={link.href} className={`rounded-full px-4 py-2.5 text-[13px] font-bold transition ${active ? "bg-[#e8f4ef] text-[#087e79]" : "text-[#587076] hover:bg-[#f1f6f3] hover:text-[#173239]"}`}>{link.label}</Link>;
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <Link href="/feedback" className="inline-flex items-center gap-1.5 rounded-full bg-[#123b3d] px-3.5 py-2.5 text-[11px] font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#087e79] sm:gap-2 sm:px-4 sm:text-[12px]">
            Get involved <ArrowUpRight size={15} />
          </Link>
          <Link
            href={profileHref}
            onClick={() => setOpen(false)}
            aria-label={profileLabel}
            title={profileLabel}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${pathname === profileHref ? "border-[#087e79] bg-[#e8f4ef] text-[#087e79]" : "border-[#dce8e2] bg-white text-[#34545a] hover:border-[#087e79] hover:bg-[#f1f7f3] hover:text-[#087e79]"}`}
          >
            <UserRound size={19} strokeWidth={2} />
          </Link>
          <button type="button" onClick={() => setOpen((value) => !value)} className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e0eae5] text-[#173239] lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && <nav className="border-t border-[#e6eee9] bg-white px-5 py-3 shadow-lg lg:hidden" aria-label="Mobile navigation">
        <div className="container-shell flex flex-col gap-1">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={`rounded-xl px-4 py-3 text-sm font-bold ${pathname === link.href ? "bg-[#e8f4ef] text-[#087e79]" : "text-[#49636a] hover:bg-[#f3f7f4]"}`}>{link.label}</Link>)}
        </div>
      </nav>}
    </header>
  );
}
