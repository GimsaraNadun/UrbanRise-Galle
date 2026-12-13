"use client";

import { useEffect, useMemo, useState } from "react";
import { Activity, Clock3, MapPin, Radio } from "lucide-react";

type City = "galle" | "colombo" | "kandy";
type Point = { x: number; y: number; intensity: number; label: string };

const startingPoints: Record<City, Point[]> = {
  galle: [
    { x: 25, y: 40, intensity: 8, label: "Fort Gate" },
    { x: 30, y: 35, intensity: 9, label: "Dutch Church" },
    { x: 35, y: 30, intensity: 7, label: "Lighthouse St." },
    { x: 20, y: 45, intensity: 6, label: "Railway Station" },
    { x: 40, y: 25, intensity: 5, label: "Rampart St." },
    { x: 45, y: 40, intensity: 8, label: "Hospital Jct." },
    { x: 50, y: 35, intensity: 6, label: "Unawatuna Rd." },
    { x: 55, y: 45, intensity: 4, label: "Hirimbura" },
    { x: 40, y: 55, intensity: 7, label: "Magalle Jct." },
    { x: 35, y: 60, intensity: 5, label: "Bus Stand" },
    { x: 60, y: 40, intensity: 3, label: "Baddegama Rd." },
    { x: 25, y: 25, intensity: 4, label: "Flag Rock" },
    { x: 30, y: 20, intensity: 2, label: "Dutch Hospital" },
    { x: 45, y: 20, intensity: 3, label: "Closenberg" },
    { x: 65, y: 50, intensity: 2, label: "Walahanduwa" },
    { x: 70, y: 45, intensity: 1, label: "Baddegama" },
  ],
  colombo: [
    { x: 15, y: 30, intensity: 9, label: "Fort" },
    { x: 35, y: 25, intensity: 8, label: "Pettah" },
    { x: 55, y: 35, intensity: 7, label: "Bambalapitiya" },
    { x: 75, y: 40, intensity: 5, label: "Mount Lavinia" },
  ],
  kandy: [
    { x: 30, y: 35, intensity: 8, label: "City Centre" },
    { x: 45, y: 30, intensity: 6, label: "Peradeniya Rd." },
    { x: 60, y: 40, intensity: 4, label: "Katugastota" },
  ],
};

const cityNames: Record<City, string> = { galle: "Galle City", colombo: "Colombo", kandy: "Kandy" };

function intensityColor(intensity: number) {
  if (intensity <= 3) return "#33a77c";
  if (intensity <= 6) return "#e6a53b";
  return "#e65c4f";
}

export default function TrafficHeatmap() {
  const [city, setCity] = useState<City>("galle");
  const [points, setPoints] = useState<Record<City, Point[]>>(startingPoints);
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const updateTime = () => setTime(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" }).format(new Date()));
    updateTime();
    const timer = window.setInterval(() => {
      setPoints((current) => ({
        ...current,
        [city]: current[city].map((point) => ({ ...point, intensity: Math.max(1, Math.min(10, point.intensity + Math.floor(Math.random() * 3) - 1)) })),
      }));
      updateTime();
    }, 20000);
    return () => window.clearInterval(timer);
  }, [city]);

  const mapDecor = useMemo(() => {
    if (city === "galle") return { outline: "M20 20 L60 20 L70 30 L70 60 L60 70 L20 70 L10 60 L10 30 Z", fill: "#eee6d5", roads: ["M20 40 L70 40", "M35 20 L35 70", "M15 55 L70 55", "M50 30 L70 30"] };
    if (city === "kandy") return { outline: "M20 20 C40 10 60 10 80 20 C90 40 90 60 80 80 C60 90 40 90 20 80 C10 60 10 40 20 20 Z", fill: "#e4e9de", roads: ["M20 50 C30 40 70 40 80 50", "M50 20 C60 30 60 70 50 80", "M30 30 C40 40 60 60 70 70"] };
    return { outline: "M10 10 L90 10 L90 90 L10 90 Z", fill: "#e8e9df", roads: ["M10 50 L90 50", "M30 10 L30 90", "M60 10 L60 90", "M10 70 L90 70", "M10 30 L90 30"] };
  }, [city]);

  const visiblePoints = points[city];

  return (
    <div className="overflow-hidden rounded-[28px] border border-[#e1eae4] bg-white card-shadow">
      <div className="flex flex-col gap-4 border-b border-[#eaf0eb] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#173b3c]"><Activity size={17} className="text-[#087e79]" /> Traffic activity overview</div>
          <p className="mt-1 text-xs text-[#768b8b]">Illustrative sample traffic conditions · updated every 20 seconds</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Select city">
          {(["galle", "colombo", "kandy"] as City[]).map((key) => <button key={key} type="button" onClick={() => setCity(key)} className={`rounded-full px-4 py-2 text-xs font-bold transition ${city === key ? "bg-[#087e79] text-white shadow-md shadow-teal-900/10" : "bg-[#f0f5f1] text-[#5b7472] hover:bg-[#e1eee7]"}`}>{cityNames[key]}</button>)}
        </div>
      </div>
      <div className="grid lg:grid-cols-[1fr_230px]">
        <div className="relative min-h-[320px] overflow-hidden bg-[#f3f5ed] p-3 sm:min-h-[390px] sm:p-6">
          <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "radial-gradient(#cdd9cc 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
          <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-white/80 bg-white/85 px-3 py-2 text-[11px] font-bold text-[#56706d] shadow-sm"><MapPin size={13} className="text-[#087e79]" /> {cityNames[city]}</div>
          <div className="absolute right-5 top-5 z-10 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-2 text-[11px] font-bold text-[#506c69] shadow-sm"><Clock3 size={13} /> {time}</div>
          <svg viewBox="0 0 100 100" className="relative z-0 h-full min-h-[300px] w-full" role="img" aria-label={`${cityNames[city]} illustrative traffic heatmap`}>
            {city === "galle" && <path d="M0 20 L20 20 L10 30 L15 55 L20 70 L0 70 Z" fill="#a9d8df" opacity=".9" />}
            {city === "colombo" && <path d="M0 40 L100 40 L100 100 L0 100 Z" fill="#b7dce0" opacity=".9" />}
            {city === "kandy" && <ellipse cx="50" cy="50" rx="15" ry="10" fill="#a9d8df" opacity=".95" />}
            <path d={mapDecor.outline} fill={mapDecor.fill} stroke="#a9b8a9" strokeWidth="1.2" />
            {city === "galle" && <path d="M20 30 L50 30 L55 35 L55 55 L50 60 L20 60 L15 55 L15 35 Z" fill="none" stroke="#9b7960" strokeWidth="2.2" />}
            {mapDecor.roads.map((road) => <path key={road} d={road} stroke="#fffdf5" strokeWidth="2.2" fill="none" strokeLinecap="round" />)}
            {mapDecor.roads.map((road) => <path key={`${road}-line`} d={road} stroke="#b1b9a9" strokeWidth=".45" fill="none" strokeDasharray="1 1.5" />)}
            {visiblePoints.map((point, index) => <g key={`${city}-${index}`}>
              <circle cx={point.x} cy={point.y} r={point.intensity * 2.25} fill={intensityColor(point.intensity)} opacity=".16" />
              <circle cx={point.x} cy={point.y} r={point.intensity * 1.05} fill={intensityColor(point.intensity)} opacity=".17" />
              <circle cx={point.x} cy={point.y} r="1.35" fill={intensityColor(point.intensity)} stroke="white" strokeWidth=".55" />
              {index % 3 === 0 && <text x={point.x + 2.2} y={point.y - 2.2} fontSize="2.35" fill="#50615d" fontWeight="600">{point.label}</text>}
            </g>)}
          </svg>
        </div>
        <aside className="flex flex-col justify-between border-t border-[#eaf0eb] p-5 lg:border-l lg:border-t-0">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#839592]">Traffic level</p>
            <div className="mt-4 space-y-3">
              {[{ c: "#33a77c", t: "Light traffic", d: "Flowing smoothly" }, { c: "#e6a53b", t: "Moderate traffic", d: "Some slowdowns" }, { c: "#e65c4f", t: "Heavy traffic", d: "Congestion likely" }].map((item) => <div key={item.t} className="flex items-center gap-3"><span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.c }} /><div><p className="text-xs font-bold text-[#314e4c]">{item.t}</p><p className="text-[10px] text-[#8a9a96]">{item.d}</p></div></div>)}
            </div>
          </div>
          <div className="mt-7 rounded-2xl bg-[#f2f7f3] p-4">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#245a55]"><Radio size={14} /> Demo visualization</div>
            <p className="mt-2 text-[11px] leading-5 text-[#718581]">Traffic intensity points fluctuate to demonstrate how a city dashboard could look. This is not live road data.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
