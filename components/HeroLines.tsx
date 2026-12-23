interface HeroLinesProps {
  lines: { text: string; className?: string }[];
  delay?: number;
}

/* Same look as MaskedLines, in CSS only, for text above the fold */
export function HeroLines({ lines, delay = 0 }: HeroLinesProps) {
  return lines.map((line, i) => (
    <span key={line.text} className="block overflow-hidden">
      <span
        className={`line-rise block ${line.className ?? ""}`}
        style={{ "--d": `${delay + i * 0.06}s` } as React.CSSProperties}
      >
        {line.text}
      </span>
    </span>
  ));
}
