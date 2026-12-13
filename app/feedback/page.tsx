import "./tailwind.css";
import { MessageSquareText, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import FeedbackForum from "@/components/FeedbackForum";

export const metadata = { title: "Community Feedback Forum" };

const guidelines = [
  "Be respectful and considerate of other people’s opinions.",
  "Stay on topic and keep comments relevant to urban development.",
  "Share constructive feedback and practical solutions.",
  "Provide details when discussing specific local challenges.",
  "Support claims with evidence when possible.",
  "Avoid personal attacks, offensive language, spam and promotional content.",
];

export default function FeedbackPage() {
  return (
    <div className="feedback-page">
      <PageHero eyebrow="Community voice" title="Community Feedback Forum" description="Share your ideas and join the conversation about smart urban solutions. Your insights can help shape better places to live." icon={<MessageSquareText size={22}/>} />
      <section className="py-14 md:py-16">
        <div className="container-shell">
          <div className="mx-auto mb-9 max-w-2xl text-center"><p className="eyebrow">Your voice matters</p><h2 className="section-heading mt-4">Good ideas start with <span className="text-[#087e79]">a conversation.</span></h2><p className="mt-4 text-sm leading-7 text-[#6d8182]">Use the community forum to share ideas, discuss solutions and collaborate on making our cities smarter.</p></div>
          <FeedbackForum />
        </div>
      </section>
      <section className="bg-[#f1f6f1] py-14 md:py-16"><div className="container-shell grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
        <div><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#dceee4] text-[#087e79]"><ShieldCheck size={23}/></div><p className="eyebrow mt-5">A respectful space</p><h2 className="section-heading mt-3">Community <span className="text-[#087e79]">guidelines.</span></h2><p className="mt-4 text-sm leading-7 text-[#6d8182]">Help keep conversations safe, helpful and focused on positive urban change.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">{guidelines.map((item, index) => <div key={item} className="guideline-card"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#e9f4ee] text-[10px] font-extrabold text-[#087e79]">0{index + 1}</span><p className="text-xs leading-6 text-[#657a73]">{item}</p></div>)}</div>
      </div></section>
    </div>
  );
}
