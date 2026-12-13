import "./tailwind.css";
import Link from "next/link";
import { ArrowRight, CalendarDays, HandHeart, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import EventsExplorer from "@/components/EventsExplorer";

export const metadata = { title: "Community Events" };

export default function CommunityEventsPage() {
  return (
    <div className="community-events-page">
      <PageHero eyebrow="Learn · connect · take part" title="Community Events" description="Join workshops, clean-up drives and technology gatherings to help build smarter, more sustainable urban spaces." icon={<CalendarDays size={22}/>} />
      <section className="py-14 md:py-16">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center"><p className="eyebrow">Get involved</p><h2 className="section-heading mt-4">Community <span className="text-[#087e79]">event examples.</span></h2><p className="mt-4 text-sm leading-7 text-[#6d8182]">These sample listings are retained from the original prototype to demonstrate community initiatives. The displayed dates are 2025 examples and are not confirmed current events.</p></div>
          <div className="mt-9"><EventsExplorer /></div>
        </div>
      </section>
      <section className="bg-[#f1f6f1] py-16 md:py-20"><div className="container-shell grid items-center gap-9 lg:grid-cols-[.9fr_1.1fr]">
        <div><p className="eyebrow">Bring your idea to life</p><h2 className="section-heading mt-4">Want to host an <span className="text-[#087e79]">event?</span></h2><p className="mt-4 text-sm leading-7 text-[#6d8182]">Have an idea for a community event related to smart-city initiatives? Share it with the community and help create opportunities for learning, volunteering and local action.</p><Link href="/feedback" className="btn-primary mt-7">Propose an event idea <ArrowRight size={16}/></Link></div>
        <div className="grid gap-3 sm:grid-cols-2"><div className="event-principle-card bg-[#dfeee4]"><HandHeart size={24} className="text-[#087e79]"/><h3 className="mt-5 text-base font-extrabold text-[#1b4140]">Community-first</h3><p className="mt-2 text-xs leading-6 text-[#6d817b]">Create welcoming activities that bring neighbours together around local needs.</p></div><div className="event-principle-card bg-[#e5eee9]"><Users size={24} className="text-[#087e79]"/><h3 className="mt-5 text-base font-extrabold text-[#1b4140]">Shared action</h3><p className="mt-2 text-xs leading-6 text-[#6d817b]">Connect residents, students and organisations through positive city projects.</p></div></div>
      </div></section>
      <section className="py-14"><div className="container-shell flex flex-col items-start justify-between gap-5 rounded-[26px] border border-[#e3ece5] p-7 sm:flex-row sm:items-center"><div><h2 className="text-lg font-extrabold text-[#1b4140]">Have a local idea worth discussing?</h2><p className="mt-1 text-sm text-[#718580]">Start a conversation in the community forum.</p></div><Link href="/feedback" className="btn-secondary">Visit feedback forum <ArrowRight size={16}/></Link></div></section>
    </div>
  );
}
