import type { ReactNode } from "react";

export default function PageHero({ eyebrow, title, description, icon }: { eyebrow: string; title: string; description: string; icon?: ReactNode }) {
  return (
    <section className="page-hero relative isolate overflow-hidden py-16 text-white md:py-20">
      <div className="pattern-dots absolute inset-0 -z-10 opacity-30" />
      <div className="absolute -right-24 -top-48 -z-10 h-[450px] w-[450px] rounded-full border border-white/10" />
      <div className="absolute -right-8 -top-32 -z-10 h-[310px] w-[310px] rounded-full border border-white/10" />
      <div className="container-shell relative">
        <div className="flex max-w-3xl items-start gap-4">
          {icon && <span className="mt-1 hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#a9e0cf] sm:flex">{icon}</span>}
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-[#a9e0cf]">{eyebrow}</p>
            <h1 className="display-font mt-4 text-4xl font-extrabold leading-[1.04] tracking-[-.06em] sm:text-5xl md:text-6xl">{title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#d3e2df] md:text-lg">{description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
