"use client";

import { useState } from "react";
import { Calculator, CarFront, Clock3, Leaf, Wallet } from "lucide-react";

type Transport = "car" | "bus" | "train" | "motorcycle" | "bicycle" | "walking";
type Fuel = "petrol" | "diesel" | "electric" | "hybrid" | "na";

type Result = { emissions: number; cost: number; hours: number; recommendations: string[] };

const emissions: Record<Transport, Partial<Record<Fuel, number>>> = {
  car: { petrol: 0.192, diesel: 0.171, electric: 0.053, hybrid: 0.106 },
  bus: { petrol: 0.105, diesel: 0.089, electric: 0.025, hybrid: 0.065, na: 0.089 },
  train: { na: 0.041 },
  motorcycle: { petrol: 0.103, electric: 0.025, na: 0.103 },
  bicycle: { na: 0 },
  walking: { na: 0 },
};
const costs: Record<Transport, Partial<Record<Fuel, number>>> = {
  car: { petrol: 42, diesel: 24, electric: 10, hybrid: 28 },
  bus: { petrol: 12, diesel: 10, electric: 5, hybrid: 8, na: 10 },
  train: { na: 8 },
  motorcycle: { petrol: 16, electric: 5, na: 16 },
  bicycle: { na: 0 },
  walking: { na: 0 },
};
const speeds: Record<Transport, number> = { car: 22, bus: 18, train: 35, motorcycle: 25, bicycle: 12, walking: 4 };

function getRecommendations(mode: Transport, distance: number, monthlyEmissions: number) {
  const result: string[] = [];
  if (mode === "car") result.push("Consider the Galle–Matara railway line for longer commutes.", "Try carpooling to reduce the number of vehicles on the road.", "For trips within Galle Fort, walking can help protect the heritage streets.");
  if (mode === "motorcycle") result.push("Be mindful of pedestrian areas in Galle Fort.", "Consider lower-emission transport for short journeys.");
  if (mode === "bus" || mode === "train") result.push("Good choice: public transport can reduce the number of private vehicles on city roads.", "Use local bus and rail connections where they suit your route.");
  if (mode === "bicycle" || mode === "walking") result.push("Great low-emission choice for short trips and exploring Galle Fort.", "Choose safe routes and use suitable visibility gear when travelling after dark.");
  if (monthlyEmissions > 50) result.push("Your estimated emissions are relatively high. Consider public transport, carpooling or a lower-emission vehicle.");
  if (mode === "car" && distance < 3) result.push("For journeys under 3 km, walking or cycling may be practical alternatives.");
  return result;
}

export default function CommuteCalculator() {
  const [distance, setDistance] = useState("10");
  const [transport, setTransport] = useState<Transport>("car");
  const [fuel, setFuel] = useState<Fuel>("petrol");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const calculate = () => {
    const km = Number(distance);
    if (!Number.isFinite(km) || km <= 0 || km > 100) {
      setError("Enter a daily distance between 1 and 100 km.");
      setResult(null);
      return;
    }
    setError("");
    const factor = emissions[transport][fuel] ?? emissions[transport].na ?? 0;
    const costPerKm = costs[transport][fuel] ?? costs[transport].na ?? 0;
    const monthlyEmissions = 2 * km * 22 * factor;
    const monthlyCost = 2 * km * 22 * costPerKm;
    const annualHours = (2 * km * 365) / speeds[transport];
    setResult({ emissions: monthlyEmissions, cost: monthlyCost, hours: annualHours, recommendations: getRecommendations(transport, km, monthlyEmissions) });
  };

  return (
    <div className="overflow-hidden rounded-[28px] border border-[#e0eae3] bg-white card-shadow">
      <div className="grid lg:grid-cols-[.92fr_1.08fr]">
        <div className="bg-[#f0f6f1] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#1a4542]"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#dceee4] text-[#087e79]"><Calculator size={18}/></span> Your daily commute</div>
          <p className="mt-3 text-xs leading-5 text-[#778983]">Enter your usual one-way distance and travel mode to estimate your monthly impact.</p>
          <div className="mt-7 space-y-5">
            <div><label className="form-label" htmlFor="distance">Daily commute distance (km)</label><input id="distance" className="form-field" type="number" min="1" max="100" value={distance} onChange={(event) => setDistance(event.target.value)} /></div>
            <div><label className="form-label" htmlFor="transport">Current transportation method</label><select id="transport" className="form-field" value={transport} onChange={(event) => { setTransport(event.target.value as Transport); setResult(null); }}><option value="car">Private car</option><option value="bus">Public bus</option><option value="train">Train</option><option value="motorcycle">Motorcycle</option><option value="bicycle">Bicycle</option><option value="walking">Walking</option></select></div>
            <div><label className="form-label" htmlFor="fuel">Fuel type (for vehicles)</label><select id="fuel" className="form-field" value={fuel} onChange={(event) => { setFuel(event.target.value as Fuel); setResult(null); }}><option value="petrol">Petrol</option><option value="diesel">Diesel</option><option value="electric">Electric</option><option value="hybrid">Hybrid</option><option value="na">Not applicable</option></select></div>
            {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700" role="alert">{error}</p>}
            <button type="button" onClick={calculate} className="btn-primary w-full">Calculate my impact <Calculator size={16}/></button>
            <p className="text-[10px] leading-4 text-[#91a09b]">Estimates use the project's sample emission, cost and average-speed factors. Monthly estimates assume 22 working days and a return journey.</p>
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4"><div><p className="eyebrow">Your estimated impact</p><h3 className="display-font mt-2 text-2xl font-extrabold tracking-[-.05em] text-[#183e3d]">The numbers behind your journey.</h3></div><span className="hidden h-11 w-11 items-center justify-center rounded-2xl bg-[#e9f4ee] text-[#087e79] sm:flex"><CarFront size={22}/></span></div>
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#f5f8f4] p-4"><Leaf size={18} className="text-[#087e79]"/><p className="mt-3 text-[10px] font-extrabold uppercase tracking-[.1em] text-[#82918a]">Monthly CO₂</p><p className="display-font mt-1 text-xl font-extrabold tracking-[-.05em] text-[#1a4944]">{result ? `${result.emissions.toFixed(2)}` : "0.00"}</p><p className="text-[10px] text-[#84958e]">kg CO₂</p></div>
            <div className="rounded-2xl bg-[#f5f8f4] p-4"><Wallet size={18} className="text-[#b77a2e]"/><p className="mt-3 text-[10px] font-extrabold uppercase tracking-[.1em] text-[#82918a]">Monthly cost</p><p className="display-font mt-1 text-xl font-extrabold tracking-[-.05em] text-[#1a4944]">{result ? result.cost.toLocaleString("en-LK", { maximumFractionDigits: 2 }) : "0.00"}</p><p className="text-[10px] text-[#84958e]">LKR</p></div>
            <div className="rounded-2xl bg-[#f5f8f4] p-4"><Clock3 size={18} className="text-[#6487af]"/><p className="mt-3 text-[10px] font-extrabold uppercase tracking-[.1em] text-[#82918a]">Annual time</p><p className="display-font mt-1 text-xl font-extrabold tracking-[-.05em] text-[#1a4944]">{result ? result.hours.toFixed(2) : "0.00"}</p><p className="text-[10px] text-[#84958e]">hours</p></div>
          </div>
          <div className="mt-7 rounded-[22px] border border-[#e7eee8] p-5">
            <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#68b28e]"/><h4 className="text-sm font-extrabold text-[#1b4541]">Recommended alternatives</h4></div>
            <ul className="mt-4 space-y-3">{(result?.recommendations ?? ["Use public transport where it suits your route to reduce emissions.", "Consider carpooling with colleagues or neighbours.", "For shorter distances, try walking or cycling when safe."]).map((item) => <li key={item} className="flex gap-3 text-xs leading-5 text-[#71847e]"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7ebc9a]"/>{item}</li>)}</ul>
          </div>
          {!result && <p className="mt-4 text-center text-[11px] text-[#96a49e]">Your results will appear here after you calculate.</p>}
        </div>
      </div>
    </div>
  );
}
