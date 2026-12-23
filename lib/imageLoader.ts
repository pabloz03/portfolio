"use client";

/* Static export: each .webp has width variants made by scripts/variants.py */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return src.replace(/\.webp$/, `-w${width}.webp`);
}
