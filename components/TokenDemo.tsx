"use client";
import { useState } from "react";
import { Check, Search } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

const COLORS = [
  { name: "Green", value: "#0b7a47", on: "#ffffff" },
  { name: "Orange", value: "#f28a05", on: "#17211c" },
  { name: "Blue", value: "#1d4ed8", on: "#ffffff" },
] as const;
const RADII = [
  { name: "Square", value: 2 },
  { name: "Soft", value: 10 },
  { name: "Round", value: 22 },
] as const;
const SPACES = [
  { name: "Compact", value: 10 },
  { name: "Comfortable", value: 16 },
] as const;

function Options<T extends { name: string }>({
  label,
  items,
  value,
  onChange,
  swatch,
}: {
  label: string;
  items: readonly T[];
  value: T;
  onChange: (v: T) => void;
  swatch?: (v: T) => string;
}) {
  return (
    <fieldset>
      <legend className="font-sans text-sm text-[#a9b8b0] mb-3">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const on = item.name === value.name;
          return (
            <label
              key={item.name}
              className={`relative flex items-center gap-2 min-h-11 px-4 rounded-full border text-sm font-sans cursor-pointer transition-colors duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-white ${
                on ? "bg-white text-black border-white" : "text-white border-white/30 hover:border-white"
              }`}
            >
              <input type="radio" name={label} className="sr-only" checked={on} onChange={() => onChange(item)} />
              {swatch && <span className="size-3.5 rounded-full ring-1 ring-black/20" style={{ background: swatch(item) }} />}
              {item.name}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

const ease = "transition-all duration-300 ease-out";
const btn = `inline-flex items-center justify-center font-medium text-sm bg-[var(--primary)] text-[var(--on)] rounded-[var(--r)] px-[calc(var(--s)*1.4)] py-[calc(var(--s)*0.8)] ${ease}`;
const card = `bg-white text-[#17211c] rounded-[calc(var(--r)*1.4)] p-[calc(var(--s)*1.5)] ${ease}`;
const field = `border-[1.5px] border-[#8b968f] rounded-[var(--r)] px-[var(--s)] py-[calc(var(--s)*0.7)] text-sm ${ease}`;

export function TokenDemo() {
  const [color, setColor] = useState<(typeof COLORS)[number]>(COLORS[0]);
  const [radius, setRadius] = useState<(typeof RADII)[number]>(RADII[1]);
  const [space, setSpace] = useState<(typeof SPACES)[number]>(SPACES[1]);

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#12301f] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-14 items-center">
        <ScrollReveal>
          <h2 className="font-display text-5xl md:text-6xl text-white leading-none mb-6">
            Change one token.
            <br />
            <span className="text-[#f9a83a]">Three products follow.</span>
          </h2>
          <p className="font-sans text-[#c3cfc8] leading-relaxed max-w-md mb-8">
            Components read decisions by name, not by value. Pick orange and the button text turns dark, because the
            contrast rule travels with the color.
          </p>
          <div className="space-y-6">
            <Options label="Primary color" items={COLORS} value={color} onChange={setColor} swatch={(c) => c.value} />
            <Options label="Corner radius" items={RADII} value={radius} onChange={setRadius} />
            <Options label="Spacing" items={SPACES} value={space} onChange={setSpace} />
          </div>
        </ScrollReveal>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans"
          style={
            {
              "--primary": color.value,
              "--on": color.on,
              "--r": `${radius.value}px`,
              "--s": `${space.value}px`,
            } as React.CSSProperties
          }
        >
          <div className={`${card} sm:row-span-2`} aria-hidden="true">
            <p className="text-xs text-[#5b6760] mb-3">Mobile</p>
            <p className="text-2xl font-bold mb-4">Send money</p>
            <div className={`${field} mb-3`}>
              <span className="block text-xs text-[#5b6760]">To</span>Savings account
            </div>
            <div className={`${field} mb-3 !border-[var(--primary)]`}>
              <span className="block text-xs text-[#5b6760]">Amount</span>250.00
            </div>
            <div className="flex items-center gap-2 text-sm my-5">
              <span className={`grid place-items-center size-5 rounded-[min(var(--r),6px)] bg-[var(--primary)] text-[var(--on)] ${ease}`}>
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              Save this recipient
            </div>
            <span className={`${btn} w-full`}>Continue</span>
          </div>
          <div className={card} aria-hidden="true">
            <p className="text-xs text-[#5b6760] mb-3">Internal tool</p>
            <div className={`${field} flex items-center gap-2 text-[#5b6760] mb-3`}>
              <Search className="size-4" /> Search a request
            </div>
            {["Request 1042", "Request 1043"].map((t) => (
              <div key={t} className={`flex items-center justify-between text-sm border-t border-[#e3e7e4] py-[calc(var(--s)*0.6)] ${ease}`}>
                {t}
                <span className={`text-xs font-medium px-2.5 py-1 rounded-[var(--r)] bg-[var(--primary)] text-[var(--on)] ${ease}`}>New</span>
              </div>
            ))}
          </div>
          <div className={`${card} !bg-[var(--primary)] !text-[var(--on)]`} aria-hidden="true">
            <p className="text-xs mb-3">Campaign</p>
            <p className="text-xl font-bold leading-snug mb-4">Open your account from home</p>
            <span className={`${btn} !bg-[var(--on)] !text-[var(--primary)] ${color.name === "Orange" ? "!text-white" : ""}`}>Start</span>
          </div>
          <p className="sm:col-span-2 text-sm text-[#c3cfc8]">
            Simplified simulation. These are not Aurora&apos;s real components.
          </p>
        </div>
      </div>
    </section>
  );
}
