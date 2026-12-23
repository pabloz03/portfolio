import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found — Pablo Rodriguez" };

export default function NotFound() {
  return (
    <main className="min-h-svh bg-[#f3f4f6] flex items-center px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto w-full">
        <h1 className="font-display text-6xl md:text-8xl text-black leading-[0.95] mb-6">
          This page
          <br />
          does not exist.
        </h1>
        <p className="font-sans text-[#555] text-lg mb-10 max-w-md">
          The link may be old. The projects are one click away.
        </p>
        <div className="flex gap-3">
          <Link href="/#work" className="px-6 py-4 bg-black text-white text-xs font-sans tracking-[0.15em] uppercase">
            See the work
          </Link>
          <Link href="/" className="px-6 py-4 border border-black text-black text-xs font-sans tracking-[0.15em] uppercase">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
