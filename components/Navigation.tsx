"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { X, Menu } from "lucide-react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isCase = pathname.startsWith("/case-study");
  const [overHero, setOverHero] = useState(true);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    /* A new page starts at the top, so the bar must not fade from the old state */
    setLastPath(pathname);
    setScrolled(false);
    setOverHero(true);
    setMenuOpen(false);
  }
  const onDark = isCase && overHero && !menuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      const hero = document.querySelector<HTMLElement>("main section");
      const dark = [...document.querySelectorAll("main [data-dark]")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 30 && r.bottom > 30;
      });
      setOverHero(!hero || window.scrollY < hero.offsetHeight - 60 || dark);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <nav
        aria-label="Main"
        key={pathname}
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-24 transition-all duration-300 ${
          scrolled || menuOpen
            ? `py-4 backdrop-blur-md border-b ${onDark ? "bg-black/70 border-white/10" : "bg-white/95 border-black/10"}`
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className={`font-display text-xl tracking-widest hover:opacity-60 transition duration-200 ${onDark ? "text-white" : "text-black"}`}
            onClick={() => setMenuOpen(false)}
          >
            Pablo Rodriguez
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-xs font-sans transition-colors duration-200 tracking-[0.15em] uppercase ${onDark ? "text-white/80 hover:text-white" : "text-[#666] hover:text-black"}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className={`hidden md:block text-xs font-sans px-5 py-2.5 tracking-widest uppercase transition-colors duration-200 ${onDark ? "bg-white text-black hover:bg-white/80" : "bg-black text-white hover:bg-[#333]"}`}
            >
              Let&apos;s Talk
            </a>

            {/* Mobile hamburger */}
            <button
              className={`md:hidden p-3 -mr-3 ${onDark ? "text-white" : "text-black"}`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            id="mobile-menu"
            className="fixed inset-0 z-40 bg-white flex flex-col pt-24 px-6"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-0 border-t border-[#e0e0e0]">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-6 border-b border-[#e0e0e0] font-display text-4xl text-black tracking-widest hover:opacity-50 transition-opacity"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                onClick={() => setMenuOpen(false)}
                className="py-6 border-b border-[#e0e0e0] font-display text-4xl text-black tracking-widest hover:opacity-50 transition-opacity"
              >
                Contact
              </a>
            </nav>

            <div className="mt-auto pb-12">
              <p className="font-sans text-xs text-[#6b6b6b] tracking-widest uppercase">
                Guatemala City, Guatemala
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
