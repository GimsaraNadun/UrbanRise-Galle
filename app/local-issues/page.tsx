import "./tailwind.css";
import Link from "next/link";
import { ArrowRight, CloudSun, Droplets, Factory, Leaf, Recycle, Route, Trees, Wifi } from "lucide-react";
import PageHero from "@/components/PageHero";

const stats = [
  { value: "65%", label: "of Colombo commuters spend over 2 hours daily in traffic", icon: Route },
  { value: "1,500 MT", label: "of waste generated daily in urban areas", icon: Recycle },
  { value: "42%", label: "increase in urban energy consumption over 5 years", icon: Factory },
  { value: "17%", label: "of urban spaces are green areas", icon: Trees },
];

const issues = [
  {
    number: "01", title: "Traffic congestion", tag: "Mobility", icon: Route, tint: "bg-[#e7f2f2] text-[#087e79]",
    description: "Colombo and other major cities face severe traffic congestion, particularly during peak hours. Long commutes reduce productivity, increase fuel consumption and contribute to air pollution.",
    factors: ["Inadequate public transportation networks", "Increasing vehicle ownership", "Limited road infrastructure", "Centralised business districts"],
  },
  {
    number: "02", title: "Waste management", tag: "Environment", icon: Recycle, tint: "bg-[#edf4e8] text-[#5b8c4c]",
    description: "Urban areas in Sri Lanka generate significant amounts of solid waste. Inefficient collection systems and inadequate disposal methods can lead to environmental damage, health hazards and flooding during monsoons.",
    factors: ["Limited recycling infrastructure", "Inadequate waste segregation practices", "Improper landfill management", "Public awareness gaps"],
  },
  {
    number: "03", title: "Energy consumption", tag: "Energy", icon: Factory, tint: "bg-[#f8efe2] text-[#b77a2e]",
    description: "Growing energy demand places pressure on the national grid and can increase carbon emissions, especially when energy use depends on non-renewable sources.",
    factors: ["Inefficient building designs", "Increasing use of air conditioning and appliances", "Limited adoption of renewable energy", "Outdated infrastructure and energy loss"],
  },
  {
    number: "04", title: "Water management", tag: "Climate resilience", icon: Droplets, tint: "bg-[#e8f0fb] text-[#4f79b3]",
    description: "Despite abundant rainfall, urban areas can face water scarcity during dry seasons. Poor drainage and fewer permeable surfaces can also make monsoon flooding more severe.",
    factors: ["Inadequate rainwater harvesting systems", "Ageing water infrastructure and leakage", "Concrete surfaces reducing natural drainage", "Water pollution from industrial and domestic sources"],
  },
];

const communityIssues = [
  { title: "Public space availability", text: "Limited recreational spaces and parks for urban residents, particularly in high-density areas.", icon: Trees },
  { title: "Air quality", text: "Increasing pollution from vehicles and industrial activities can affect the health and comfort of residents.", icon: CloudSun },
  { title: "Digital connectivity", text: "Insufficient internet infrastructure and digital services in rapidly growing areas.", icon: Wifi },
];

export const metadata = { title: "Local Issues" };

export default function LocalIssuesPage() {
  return (
    <div className="local-issues-page">
      <PageHero eyebrow="Understand the city" title="Local Urban Challenges" description="Identifying key issues affecting Sri Lankan cities is the first step towards building places that work better for everyone." icon={<Route size={22}/>} />
      <section className="py-16 md:py-20">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center"><p className="eyebrow">The bigger picture</p><h2 className="section-heading mt-4">Major challenges facing <span className="text-[#087e79]">our cities.</span></h2><p className="mt-5 text-sm leading-7 text-[#6d8182] md:text-base">Sri Lankan urban areas face interconnected challenges that require practical, locally relevant solutions. The figures below are the reference statistics included in the original project.</p></div>
          <div className="mt-11 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(({ value, label, icon: Icon }) => <div key={value} className="rounded-[22px] border border-[#e3ece6] bg-white p-5 card-shadow"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9f4ee] text-[#087e79]"><Icon size={19}/></span><p className="display-font mt-5 text-3xl font-extrabold tracking-[-.06em] text-[#173d3d]">{value}</p><p className="mt-2 text-xs leading-5 text-[#748681]">{label}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-[#f2f6f1] py-16 md:py-20">
        <div className="container-shell">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">Key urban pressures</p><h2 className="section-heading mt-3">Four connected <span className="text-[#087e79]">challenges.</span></h2></div><p className="max-w-md text-sm leading-6 text-[#718580]">Each issue affects the quality of daily life and needs coordinated planning, infrastructure and community action.</p></div>
          <div className="grid gap-5 lg:grid-cols-2">
            {issues.map(({ number, title, tag, icon: Icon, tint, description, factors }) => <article key={number} className="issue-card">
              <div className="flex items-start justify-between gap-4"><div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tint}`}><Icon size={23}/></div><span className="rounded-full bg-[#f2f6f2] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.12em] text-[#728782]">{tag}</span></div>
              <div className="mt-6 flex items-baseline gap-3"><span className="text-xs font-extrabold text-[#a7b9b0]">{number}</span><h3 className="display-font text-2xl font-extrabold tracking-[-.05em] text-[#183e3d]">{title}</h3></div>
              <p className="mt-4 text-sm leading-7 text-[#718580]">{description}</p>
              <div className="mt-5 border-t border-[#edf1ec] pt-5"><p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-[#718580]">Key contributing factors</p><ul className="mt-3 grid gap-2 sm:grid-cols-2">{factors.map((factor) => <li key={factor} className="flex gap-2 text-xs leading-5 text-[#526d68]"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#69ae91]"/>{factor}</li>)}</ul></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center"><p className="eyebrow">Listen to local voices</p><h2 className="section-heading mt-4">Community-identified <span className="text-[#087e79]">issues.</span></h2><p className="mt-4 text-sm leading-7 text-[#6d8182]">Residents also highlight day-to-day challenges that deserve attention in urban planning and public services.</p></div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {communityIssues.map(({ title, text, icon: Icon }) => <div key={title} className="rounded-[24px] border border-[#e4ece6] bg-white p-6"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e9f4ee] text-[#087e79]"><Icon size={21}/></span><h3 className="mt-5 text-base font-extrabold text-[#1c4140]">{title}</h3><p className="mt-3 text-sm leading-6 text-[#738681]">{text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="pb-20"><div className="container-shell"><div className="flex flex-col items-start justify-between gap-6 rounded-[30px] bg-[#e9f3ed] p-8 sm:flex-row sm:items-center sm:p-11"><div className="max-w-xl"><p className="eyebrow">Be part of the solution</p><h2 className="display-font mt-3 text-3xl font-extrabold tracking-[-.055em] text-[#173d3d]">Help us address these challenges.</h2><p className="mt-3 text-sm leading-6 text-[#6d8182]">Explore practical ideas or share your own suggestion for improving urban spaces.</p></div><div className="flex flex-wrap gap-3"><Link href="/solutions" className="btn-primary">View solutions <ArrowRight size={16}/></Link><Link href="/feedback" className="btn-secondary">Share an idea</Link></div></div></div></section>
    </div>
  );
}
