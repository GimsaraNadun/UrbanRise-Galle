"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Check, Clock3, MapPin, X, Sprout, Waves, Cpu, Code2, ArrowUpRight, Mail, CalendarPlus } from "lucide-react";
import { events, type CommunityEvent, type EventCategory } from "@/lib/data";

const filters: { label: string; value: "all" | EventCategory }[] = [
  { label: "All events", value: "all" },
  { label: "Workshops", value: "workshop" },
  { label: "Clean-up drives", value: "cleanup" },
  { label: "Tech expos", value: "expo" },
  { label: "Hackathons", value: "hackathon" },
];

const categoryLabel: Record<EventCategory, string> = { workshop: "Workshop", cleanup: "Clean-up", expo: "Tech expo", hackathon: "Hackathon" };
const categoryIcon: Record<EventCategory, typeof Sprout> = { workshop: Sprout, cleanup: Waves, expo: Cpu, hackathon: Code2 };

export default function EventsExplorer() {
  const [filter, setFilter] = useState<"all" | EventCategory>("all");
  const [selected, setSelected] = useState<CommunityEvent | null>(null);
  const [notice, setNotice] = useState("");
  const visibleEvents = events.filter((event) => filter === "all" || event.category === filter);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKeyDown); document.body.style.overflow = ""; };
  }, [selected]);

  const demoMessage = (eventName: string, action: "registration" | "calendar") => {
    setNotice(action === "registration" ? `Thanks for your interest in “${eventName}”. Registration requires a backend and is not submitted in this demo.` : `Calendar integration for “${eventName}” is not connected in this demo.`);
    window.setTimeout(() => setNotice(""), 5500);
  };

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {filters.map((item) => <button type="button" key={item.value} onClick={() => setFilter(item.value)} className={`rounded-full px-4 py-2.5 text-xs font-extrabold transition ${filter === item.value ? "bg-[#087e79] text-white shadow-md shadow-teal-900/10" : "border border-[#dce8df] bg-white text-[#637a73] hover:border-[#9fcdb9] hover:bg-[#f2f7f2]"}`}>{item.label}</button>)}
      </div>
      {notice && <div className="mx-auto mt-5 flex max-w-3xl items-start gap-3 rounded-2xl border border-[#d3e9dc] bg-[#eef8f1] px-4 py-3 text-xs leading-5 text-[#376b52]" role="status"><Check size={16} className="mt-0.5 shrink-0"/>{notice}<button type="button" onClick={() => setNotice("")} className="ml-auto text-[#548268]" aria-label="Dismiss message"><X size={15}/></button></div>}
      <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visibleEvents.map((event) => {
          const Icon = categoryIcon[event.category];
          return <article key={event.id} className="group overflow-hidden rounded-[25px] border border-[#e2ebe4] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#224d47]/[.08]">
            <div className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${event.visual}`}>
              <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.7) 1px, transparent 1px)", backgroundSize: "17px 17px" }}/>
              <div className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-white/20"/><div className="absolute -right-1 -top-5 h-32 w-32 rounded-full border border-white/20"/>
              <span className="relative flex h-20 w-20 items-center justify-center rounded-[26px] border border-white/25 bg-white/15 text-white shadow-xl backdrop-blur-sm transition duration-300 group-hover:scale-105"><Icon size={34} strokeWidth={1.5}/></span>
              <div className="absolute left-4 top-4 rounded-xl bg-white px-3 py-2 text-center shadow-sm"><span className="display-font block text-xl font-extrabold leading-none text-[#173e3d]">{event.day}</span><span className="mt-1 block text-[9px] font-extrabold uppercase tracking-[.1em] text-[#6b817b]">{event.month}</span></div>
              <span className="absolute bottom-4 right-4 rounded-full border border-white/20 bg-black/15 px-3 py-1.5 text-[10px] font-bold text-white backdrop-blur">{categoryLabel[event.category]}</span>
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="display-font min-h-[54px] text-xl font-extrabold leading-7 tracking-[-.04em] text-[#1b4140]">{event.title}</h3>
              <div className="mt-4 space-y-2 text-xs text-[#7b8d86]"><p className="flex items-center gap-2"><MapPin size={14} className="shrink-0 text-[#087e79]"/>{event.location}</p><p className="flex items-center gap-2"><Clock3 size={14} className="shrink-0 text-[#087e79]"/>{event.time}</p></div>
              <p className="mt-4 line-clamp-3 min-h-[66px] text-xs leading-6 text-[#748780]">{event.description}</p>
              <div className="mt-6 flex gap-2 border-t border-[#edf1ec] pt-4"><button type="button" onClick={() => demoMessage(event.title, "registration")} className="btn-primary flex-1 !px-3 !py-2.5 !text-xs">Register <ArrowUpRight size={14}/></button><button type="button" onClick={() => setSelected(event)} className="btn-secondary flex-1 !px-3 !py-2.5 !text-xs">More details</button></div>
            </div>
          </article>;
        })}
      </div>
      {visibleEvents.length === 0 && <div className="mt-10 rounded-2xl border border-dashed border-[#dce8df] py-12 text-center text-sm text-[#718580]">No events found in this category.</div>}

      {selected && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a282a]/70 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-labelledby="event-modal-title" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
        <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[26px] bg-white shadow-2xl">
          <div className={`relative overflow-hidden bg-gradient-to-br ${selected.visual} px-6 py-8 text-white sm:px-8`}>
            <button type="button" onClick={() => setSelected(null)} className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25" aria-label="Close details"><X size={19}/></button>
            <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-white/75">{categoryLabel[selected.category]} · {selected.day} {selected.month}</p>
            <h2 id="event-modal-title" className="display-font mt-4 max-w-lg text-3xl font-extrabold leading-tight tracking-[-.05em]">{selected.title}</h2>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-white/85"><span className="inline-flex items-center gap-2"><CalendarDays size={14}/>{selected.day} {selected.month}, 2025</span><span className="inline-flex items-center gap-2"><Clock3 size={14}/>{selected.time}</span><span className="inline-flex items-center gap-2"><MapPin size={14}/>{selected.location}</span></div>
          </div>
          <div className="p-6 sm:p-8">
            <div><h3 className="text-sm font-extrabold text-[#1b4140]">About this event</h3><p className="mt-2 text-sm leading-7 text-[#718580]">{selected.about}</p></div>
            <div className="mt-7"><h3 className="text-sm font-extrabold text-[#1b4140]">Event schedule</h3><ol className="mt-3 space-y-2">{selected.agenda.map((item, index) => <li key={item} className="flex gap-3 rounded-xl bg-[#f5f8f4] px-3 py-2.5 text-xs text-[#627872]"><span className="font-extrabold text-[#087e79]">{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol></div>
            <div className="mt-7 rounded-2xl border border-[#e3ece5] p-4"><p className="text-xs font-extrabold text-[#1b4140]">Organiser</p><p className="mt-1 text-sm text-[#627872]">{selected.organizer}</p><p className="mt-2 flex items-center gap-2 text-xs text-[#718580]"><Mail size={13}/>{selected.contact}</p></div>
            <div className="mt-6 flex flex-wrap gap-2"><button type="button" onClick={() => demoMessage(selected.title, "registration")} className="btn-primary flex-1">Register now <ArrowUpRight size={15}/></button><button type="button" onClick={() => demoMessage(selected.title, "calendar")} className="btn-secondary flex-1"><CalendarPlus size={15}/> Add to calendar</button></div>
            <p className="mt-4 text-center text-[10px] leading-4 text-[#97a49e]">Registration and calendar integrations are demo-only; no booking is submitted.</p>
          </div>
        </div>
      </div>}
    </>
  );
}
