"use client";
import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";

interface Metric {
  label: string;
  before: string;
  after: string;
  delta: string;
}

interface AnimatedMetricsProps {
  metrics: Metric[];
}

function getDeltaColor(delta: string): string {
  if (delta.startsWith("↑") || delta.startsWith("+")) return "text-black";
  if (delta.startsWith("↓")) return "text-[#666]";
  return "text-[#666]";
}

export function AnimatedMetrics({ metrics }: AnimatedMetricsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isInView) setVisible(true);
  }, [isInView]);

  return (
    <div ref={ref}>
      <table className="w-full border-collapse block sm:table">
        <thead className="sr-only sm:not-sr-only sm:table-header-group">
          <tr className="border-b border-black">
            {["Metric", "Before", "After", "Delta"].map((h) => (
              <th
                key={h}
                className="text-left py-4 pr-6 text-[10px] font-sans text-[#767676] tracking-[0.2em] uppercase"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block sm:table-row-group border-t border-black sm:border-0">
          {metrics.map((metric, i) => (
            <tr
              key={metric.label}
              className="grid grid-cols-2 gap-x-4 gap-y-3 py-5 sm:table-row border-b border-[#e0e0e0] transition-[opacity,transform] duration-300 ease-out"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(12px)",
                transitionDelay: `${i * 60}ms`,
              }}
            >
              <td className="sm:py-5 sm:pr-6 font-sans text-sm text-black">{metric.label}</td>
              <td className="order-3 sm:py-5 sm:pr-6 font-sans font-light text-sm text-[#767676]">
                <span className="block sm:hidden text-[10px] tracking-[0.2em] uppercase mb-1">Before</span>
                {metric.before}
              </td>
              <td className="order-4 text-right sm:text-left sm:py-5 sm:pr-6 font-sans text-sm text-black">
                <span className="block sm:hidden text-[10px] text-[#767676] tracking-[0.2em] uppercase mb-1">After</span>
                {metric.after}
              </td>
              <td
                className={`order-2 text-right sm:text-left sm:py-5 font-display text-xl leading-tight ${getDeltaColor(metric.delta)}`}
              >
                {metric.delta}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
