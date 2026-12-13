import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin, Waves } from "lucide-react";

const links = [
  ["Home", "/"],
  ["Local Issues", "/local-issues"],
  ["Solutions", "/solutions"],
  ["Community Events", "/community-events"],
  ["Feedback", "/feedback"],
];

export default function SiteFooter() {
  return (
    <footer className="mt-auto bg-[#102f34] text-white">
      <div className="container-shell grid gap-12 py-14 md:grid-cols-[1.4fr_.8fr_1fr] md:py-16">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#80d4bf]"><Waves size={23} /></span>
            <span className="display-font text-xl font-extrabold tracking-[-.06em]">UrbanRise <span className="text-[#80d4bf]">Galle</span></span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[#b7c8c7]">Creating sustainable and innovative urban solutions while preserving the character of Sri Lanka’s historic coastal city.</p>
          <div className="mt-6 flex gap-2">
            <a href="#" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#c9d9d7] transition hover:bg-[#087e79]"><Instagram size={16} /></a>
            <a href="#" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#c9d9d7] transition hover:bg-[#087e79]"><Linkedin size={16} /></a>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-[.16em] text-[#80d4bf]">Explore</h3>
          <ul className="mt-5 space-y-3">
            {links.map(([label, href]) => <li key={href}><Link href={href} className="text-sm text-[#c3d1d0] transition hover:text-white">{label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-[.16em] text-[#80d4bf]">Connect with us</h3>
          <p className="mt-5 text-sm leading-7 text-[#c3d1d0]">Have an idea for a smarter, greener Galle? Share it with the community.</p>
          <Link href="/feedback" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-[#80d4bf]">Share your vision <ArrowUpRight size={16} /></Link>
          <p className="mt-5 text-xs text-[#92aaa8]">info@urbanrisegalle.lk</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col gap-2 py-5 text-xs text-[#94aaa8] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 UrbanRise Galle. All rights reserved.</p>
          <p>Built for a smarter, more sustainable city.</p>
        </div>
      </div>
    </footer>
  );
}
