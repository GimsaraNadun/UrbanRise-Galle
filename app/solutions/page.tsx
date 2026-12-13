import "./tailwind.css";
import Link from "next/link";
import { ArrowRight, Handshake, Lightbulb, Leaf, Scaling, Sparkles } from "lucide-react";
import PageHero from "@/components/PageHero";
import CommuteCalculator from "@/components/CommuteCalculator";

const pillars = [
  { icon: Lightbulb, title: "Innovation", text: "Using modern technology and adapting it to local needs and everyday city challenges." },
  { icon: Leaf, title: "Sustainability", text: "Ensuring proposed solutions support environmental wellbeing and long-term resilience." },
  { icon: Handshake, title: "Community", text: "Involving citizens in the design of solutions and encouraging local participation." },
  { icon: Scaling, title: "Scalability", text: "Creating practical ideas that can grow and adapt as cities and communities change." },
];

export const metadata = { title: "Smart Solutions" };

export default function SolutionsPage() {
  return (
    <div className="solutions-page">
      <PageHero eyebrow="Ideas into action" title="Smart Solutions" description="Innovative approaches to transform Sri Lankan urban spaces with solutions that balance technology, sustainability and local context." icon={<Sparkles size={22}/>} />
      <section className="py-16 md:py-20">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center"><p className="eyebrow">Our approach to smart cities</p><h2 className="section-heading mt-4">Progress built on <span className="text-[#087e79]">four pillars.</span></h2><p className="mt-4 text-sm leading-7 text-[#6d8182]">The project proposes practical, technology-driven thinking tailored to Sri Lankan urban areas and their social and economic context.</p></div>
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, text }, index) => <article key={title} className="pillar-card hover:-translate-y-1 hover:shadow-xl hover:shadow-[#214d47]/[.07]"><div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e9f4ee] text-[#087e79]"><Icon size={22}/></span><span className="text-xs font-extrabold text-[#b3c6bd]">0{index + 1}</span></div><h3 className="mt-7 text-lg font-extrabold text-[#1b4140]">{title}</h3><p className="mt-3 text-sm leading-6 text-[#718580]">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-[#f1f6f1] py-16 md:py-20">
        <div className="container-shell">
          <div className="mb-10 max-w-2xl"><p className="eyebrow">Try a practical tool</p><h2 className="section-heading mt-4">Smart commute <span className="text-[#087e79]">calculator.</span></h2><p className="mt-4 text-sm leading-7 text-[#6d8182]">Explore how your travel mode can affect estimated carbon emissions, travel costs and time.</p></div>
          <CommuteCalculator />
        </div>
      </section>

      <section className="py-16 md:py-20"><div className="container-shell"><div className="grid items-center gap-8 rounded-[30px] bg-[#123f41] px-7 py-10 text-white sm:px-11 md:grid-cols-[1fr_auto] md:py-12"><div><p className="text-[10px] font-extrabold uppercase tracking-[.17em] text-[#a4dfce]">Take the next step</p><h2 className="display-font mt-3 text-3xl font-extrabold tracking-[-.05em]">See smart city thinking in action.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-[#c4d9d3]">Join a community event to learn about sustainable urban initiatives and share ideas.</p></div><Link href="/community-events" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#b9e7d6] px-6 py-3.5 text-sm font-extrabold text-[#143b3b] transition hover:-translate-y-1 hover:bg-white">Explore events <ArrowRight size={16}/></Link></div></div></section>
    </div>
  );
}
