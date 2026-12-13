import "./tailwind.css";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Leaf, ShieldCheck, Ship, Users, Waves, Landmark, Sprout, Trees } from "lucide-react";
import TrafficHeatmap from "@/components/TrafficHeatmap";

const features = [
  { icon: Landmark, number: "01", title: "Heritage-smart infrastructure", text: "Technology that respects and protects Galle Fort’s World Heritage character while improving everyday city life." },
  { icon: Ship, number: "02", title: "Coastal management", text: "Smarter monitoring concepts for sea-level rise, coastal erosion and the city’s maritime environment." },
  { icon: Users, number: "03", title: "Sustainable tourism", text: "Visitor-flow ideas that balance tourism opportunities with community needs and heritage preservation." },
  { icon: Sprout, number: "04", title: "Coastal greening", text: "Climate-adapted landscaping and mangrove restoration to strengthen urban resilience." },
];

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(88,179,151,.28),transparent_38%),linear-gradient(115deg,#10383e_0%,#075b59_58%,#087d73_100%)]" />
        <div className="absolute inset-0 -z-10 opacity-20 soft-grid" />
        <div className="absolute -right-24 top-[-160px] -z-10 h-[550px] w-[550px] rounded-full border border-white/10" />
        <div className="absolute -right-8 top-[-90px] -z-10 h-[420px] w-[420px] rounded-full border border-white/10" />
        <div className="container-shell grid min-h-[600px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#a4ded0]/25 bg-white/10 px-4 py-2 text-[11px] font-bold tracking-[.12em] text-[#b7e7d9]"><span className="h-2 w-2 rounded-full bg-[#90dfbd]" /> A SMARTER FUTURE FOR GALLE</div>
            <h1 className="display-font mt-7 text-[clamp(3.2rem,6.7vw,5.8rem)] font-extrabold leading-[.98] tracking-[-.075em]">Reimagining<br /><span className="text-[#a5e1cf]">Historic Galle.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#d0e1dd] md:text-lg">Building smarter, sustainable and heritage-sensitive urban solutions for Sri Lanka’s treasured coastal city.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/solutions" className="inline-flex items-center gap-3 rounded-full bg-[#b9e7d6] px-6 py-3.5 text-sm font-extrabold text-[#143b3b] shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-white">Discover smart solutions <ArrowUpRight size={17} /></Link>
              <Link href="/local-issues" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">Explore city challenges <ArrowRight size={16} /></Link>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-7 text-xs font-semibold text-[#bbd5cf]">
              <span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-[#9addc6]" /> Heritage first</span>
              <span className="inline-flex items-center gap-2"><Leaf size={15} className="text-[#9addc6]" /> Sustainable by design</span>
              <span className="inline-flex items-center gap-2"><Users size={15} className="text-[#9addc6]" /> Community-led ideas</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[530px]">
            <div className="absolute -inset-8 rounded-[44px] bg-[#a3dac5]/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[34px] border border-white/15 bg-[#e8e6d6] p-4 shadow-[0_35px_90px_rgba(0,0,0,.25)] sm:p-6">
              <div className="flex items-center justify-between px-1 pb-4 text-[#42645f]">
                <div><p className="text-[10px] font-extrabold uppercase tracking-[.18em]">The city outlook</p><p className="mt-1 display-font text-lg font-extrabold tracking-[-.04em]">Coast meets heritage</p></div>
                <span className="rounded-full bg-white/70 px-3 py-1.5 text-[10px] font-extrabold text-[#087e79]">SOUTHERN PROVINCE</span>
              </div>
              <div className="relative overflow-hidden rounded-[26px] bg-[#b7d7d3]">
                <svg viewBox="0 0 520 425" className="h-auto w-full" role="img" aria-label="Stylised illustration of Galle Fort by the coast">
                  <defs>
                    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c5e2d9"/><stop offset="1" stopColor="#edf0d8"/></linearGradient>
                    <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3d9d9a"/><stop offset="1" stopColor="#176d78"/></linearGradient>
                  </defs>
                  <rect width="520" height="425" fill="url(#sky)" />
                  <circle cx="407" cy="82" r="38" fill="#f8d69a" opacity=".95" />
                  <path d="M0 200 C95 175 170 210 255 191 C360 165 435 190 520 160 L520 425 L0 425Z" fill="url(#sea)" />
                  <path d="M0 257 C110 234 170 265 270 242 C360 222 445 250 520 220" fill="none" stroke="#bde2cf" strokeWidth="4" opacity=".6" />
                  <path d="M44 215 L88 174 L120 184 L155 142 L220 151 L255 176 L310 164 L365 181 L420 154 L475 171 L500 214Z" fill="#b6b79d" />
                  <path d="M45 219 L110 185 L145 193 L190 158 L252 169 L290 195 L340 178 L385 196 L430 174 L480 195 L500 219" fill="none" stroke="#8f9a82" strokeWidth="5" />
                  <g fill="#f4ead6" stroke="#aa9478" strokeWidth="2">
                    <rect x="70" y="171" width="56" height="56" rx="3"/><path d="M64 172 L98 139 L133 172Z" />
                    <rect x="151" y="154" width="71" height="74" rx="3"/><path d="M145 156 L187 123 L228 156Z" />
                    <rect x="247" y="180" width="58" height="50" rx="3"/><path d="M242 181 L276 151 L310 181Z" />
                    <rect x="330" y="167" width="68" height="61" rx="3"/><path d="M323 168 L364 133 L405 168Z" />
                  </g>
                  <g fill="#517b72"><rect x="88" y="190" width="9" height="19" rx="4"/><rect x="108" y="190" width="9" height="19" rx="4"/><rect x="176" y="176" width="10" height="24" rx="4"/><rect x="194" y="176" width="10" height="24" rx="4"/><rect x="265" y="196" width="9" height="18" rx="4"/><rect x="350" y="186" width="10" height="20" rx="4"/><rect x="370" y="186" width="10" height="20" rx="4"/></g>
                  <g fill="#2d6b5b"><path d="M16 225 Q30 162 43 225Z"/><path d="M4 227 Q18 180 31 227Z"/><path d="M465 220 Q482 150 499 220Z"/><path d="M485 225 Q503 177 516 225Z"/></g>
                  <path d="M0 282 C80 265 160 292 250 273 C360 250 425 286 520 262" fill="none" stroke="#d8eee0" strokeWidth="2" opacity=".6" />
                  <path d="M0 326 C80 300 160 338 252 313 C355 286 432 331 520 304" fill="none" stroke="#d8eee0" strokeWidth="2" opacity=".42" />
                  <g transform="translate(30 305)"><rect width="150" height="54" rx="12" fill="#f5f1e6" opacity=".95"/><text x="15" y="21" fill="#55746b" fontSize="10" fontWeight="700" letterSpacing="1.5">GALLE FORT</text><text x="15" y="40" fill="#173f3f" fontSize="17" fontWeight="800">A living heritage</text></g>
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-4">
                <div className="rounded-2xl bg-white/80 p-3"><Waves size={16} className="text-[#087e79]"/><p className="mt-2 text-[10px] font-bold text-[#6d817c]">Coastal city</p></div>
                <div className="rounded-2xl bg-white/80 p-3"><Landmark size={16} className="text-[#087e79]"/><p className="mt-2 text-[10px] font-bold text-[#6d817c]">World heritage</p></div>
                <div className="rounded-2xl bg-white/80 p-3"><Trees size={16} className="text-[#087e79]"/><p className="mt-2 text-[10px] font-bold text-[#6d817c]">Green future</p></div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/40 bg-white px-4 py-3 text-[#254e4b] shadow-xl sm:block"><div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#3baf85]"/><span className="text-[10px] font-extrabold uppercase tracking-[.15em]">People-powered progress</span></div><p className="mt-1 text-xs text-[#718782]">Ideas for a resilient city</p></div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">A city with a future</p>
            <h2 className="section-heading mt-4">Smart city thinking.<br /><span className="text-[#087e79]">Galle’s own character.</span></h2>
            <p className="mt-5 text-sm leading-7 text-[#6d8182] md:text-base">UrbanRise Galle brings together ideas for a city that can grow responsibly without losing the heritage, coast and community that make it special.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, number, title, text }) => <article key={number} className="home-feature-card group hover:-translate-y-1 hover:border-[#b9d9ce] hover:shadow-xl hover:shadow-[#214d47]/[.07]">
              <div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e9f4ee] text-[#087e79] transition group-hover:bg-[#087e79] group-hover:text-white"><Icon size={22}/></span><span className="text-xs font-extrabold text-[#b3c6bd]">{number}</span></div>
              <h3 className="mt-7 text-base font-extrabold leading-6 text-[#183d3e]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#748681]">{text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="bg-[#f0f5f0] py-20 md:py-24">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Why UrbanRise Galle</p>
            <h2 className="section-heading mt-4">Protect what makes Galle <span className="text-[#087e79]">unique.</span></h2>
            <p className="mt-6 text-sm leading-7 text-[#6d8182] md:text-base">Galle’s future depends on finding the right balance between progress and preservation. Our platform creates a place to explore urban issues, discover practical ideas and bring local voices into the conversation.</p>
            <p className="mt-4 text-sm leading-7 text-[#6d8182] md:text-base">We connect heritage-aware planning, environmental responsibility and community participation to help imagine a better everyday experience for residents and visitors.</p>
            <Link href="/local-issues" className="btn-primary mt-8">Explore Galle’s challenges <ArrowRight size={16}/></Link>
          </div>
          <div className="relative overflow-hidden rounded-[30px] bg-[#16494a] p-7 text-white sm:p-10">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10"/><div className="absolute -right-2 -top-7 h-40 w-40 rounded-full border border-white/10"/>
            <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#a7ddcd]">Our shared ambition</p>
            <h3 className="display-font mt-5 max-w-lg text-3xl font-extrabold leading-tight tracking-[-.05em] sm:text-4xl">A city where modern life and living heritage move forward together.</h3>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[{n:"01",t:"Understand",d:"Listen to the city"},{n:"02",t:"Imagine",d:"Explore smart solutions"},{n:"03",t:"Participate",d:"Build ideas together"}].map((step)=><div key={step.n} className="border-t border-white/20 pt-4"><span className="text-xs font-extrabold text-[#a7ddcd]">{step.n}</span><p className="mt-2 text-sm font-extrabold">{step.t}</p><p className="mt-1 text-xs text-[#c1d8d1]">{step.d}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-shell">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl"><p className="eyebrow">Explore the dashboard</p><h2 className="section-heading mt-4">Galle traffic <span className="text-[#087e79]">heatmap.</span></h2><p className="mt-4 text-sm leading-7 text-[#6d8182]">An illustrative view of traffic intensity around city landmarks and key routes.</p></div>
            <span className="inline-flex items-center gap-2 text-xs font-bold text-[#718783]"><Compass size={16} className="text-[#087e79]"/> City overview demo</span>
          </div>
          <TrafficHeatmap />
          <p className="mt-4 text-center text-[11px] leading-5 text-[#849591]">Note: The displayed heatmap is a prototype visualisation using simulated data, not a real-time traffic monitoring service.</p>
        </div>
      </section>

      <section className="pb-20 md:pb-24">
        <div className="container-shell">
          <div className="relative overflow-hidden rounded-[32px] bg-[#e9f3ed] px-7 py-12 text-center sm:px-12 md:py-16">
            <div className="absolute -left-16 -top-24 h-64 w-64 rounded-full bg-[#d3e9dd]"/><div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-[#d4e8df]"/>
            <div className="relative mx-auto max-w-2xl"><p className="eyebrow">Be part of the change</p><h2 className="display-font mt-4 text-3xl font-extrabold tracking-[-.055em] text-[#173d3d] sm:text-4xl">Your ideas can shape Galle’s next chapter.</h2><p className="mt-4 text-sm leading-7 text-[#6d8182]">Share your ideas for heritage-sensitive urban solutions and be part of the city’s sustainable transformation.</p><Link href="/feedback" className="btn-primary mt-7">Share your vision <ArrowUpRight size={16}/></Link></div>
          </div>
        </div>
      </section>
    </div>
  );
}
