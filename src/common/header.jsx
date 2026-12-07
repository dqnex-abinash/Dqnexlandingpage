import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import logo from "../assets/LOGO.png";

const NAV_ITEMS = [
  { id: "solutions", label: "Solutions", href: "#solutions" },
  { id: "platform", label: "Platform", href: "#platform" },
  { id: "product-previews", label: "Product previews", href: "#product-previews" },
  { id: "how-it-works", label: "How it works", href: "#how-it-works" },
];

const HEADER_OFFSET = 64;

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 24 : false
  );
  const [activeSection, setActiveSection] = useState("solutions");
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollLockRef = useRef(null);

  useEffect(() => {
    const triggerY = HEADER_OFFSET + 120;

    const clearLock = () => {
      scrollLockRef.current = null;
    };

    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      if (scrollLockRef.current) {
        const { id, until } = scrollLockRef.current;
        const targetEl = document.getElementById(id);
        const reached =
          targetEl &&
          Math.abs(targetEl.getBoundingClientRect().top - HEADER_OFFSET) < 16;
        if (!reached && Date.now() < until) {
          return;
        }
        scrollLockRef.current = null;
      }

      let current = "solutions";
      let bestTop = -Infinity;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= triggerY && top > bestTop) {
          bestTop = top;
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", clearLock, { passive: true });
    window.addEventListener("touchstart", clearLock, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", clearLock);
      window.removeEventListener("touchstart", clearLock);
    };
  }, []);

  const scrollToSection = (e, id) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const top =
      target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    const isNavTab = NAV_ITEMS.some((item) => item.id === id);
    if (isNavTab) {
      scrollLockRef.current = { id, until: Date.now() + 900 };
      setActiveSection(id);
    }
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    setMobileOpen(false);
  };

  const handleLogoClick = () => {
    setMobileOpen(false);
    scrollLockRef.current = { id: "solutions", until: Date.now() + 900 };
    setActiveSection("solutions");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full">
      {/* ── SCROLLED GLASS BAR (slides down from top on scroll) ── */}
      <div
        aria-hidden="true"
        style={{ backgroundColor: "var(--dq-header-bg, rgba(8,18,36,0.72))" }}
        className={`pointer-events-none absolute inset-0 border-b border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_32px_rgba(2,8,20,0.45)] backdrop-blur-[28px] transition-all duration-300 ease-out ${
          isScrolled
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        }`}
      />

      <div
        className={`relative mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 transition-[height] duration-300 sm:px-10 lg:px-14 ${
          isScrolled ? "h-[64px]" : "h-[78px]"
        }`}
      >
        {/* ── LOGO ── */}
        <Link
          to="/"
          onClick={handleLogoClick}
          className="relative z-10 flex shrink-0 items-center"
        >
          <img
            src={logo}
            alt="DQNeX"
            className="h-9 w-auto object-contain md:h-10"
          />
        </Link>

        {/* ── DESKTOP CENTER PILL NAVBAR ── */}
        <nav
          aria-label="Primary navigation"
          className="hidden h-[48px] items-center gap-1 rounded-full border border-white/[0.10] bg-[#131d2f]/75 p-[4px] shadow-[0_8px_24px_rgba(0,0,0,0.28)] backdrop-blur-md lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`flex h-[38px] items-center justify-center whitespace-nowrap rounded-full border px-5 text-[14px] font-medium transition-all duration-200 focus:outline-none ${
                  isActive
                    ? "border-white/30 bg-[#3a4963]/80 px-6 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                    : "border-transparent text-white/90 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* ── RIGHT CTA BUTTON (desktop) ── */}
        <a
          href="#enquiry"
          onClick={(e) => scrollToSection(e, "enquiry")}
          className="hidden h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#4e77c9] px-6 text-[14px] font-medium text-white shadow-[0_6px_20px_rgba(78,119,201,0.35),inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-200 hover:bg-[#5b84d6] lg:inline-flex"
        >
          <span>Enquire now</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
        </a>

        {/* ── MOBILE MENU BUTTON ── */}
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="relative z-10 flex flex-col gap-[5px] lg:hidden"
        >
          <span
            className={`block h-[2px] w-7 bg-white transition-transform duration-300 ${
              mobileOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-7 bg-white transition-opacity duration-300 ${
              mobileOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-[2px] w-7 bg-white transition-transform duration-300 ${
              mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* ── MOBILE NAVIGATION ── */}
      {mobileOpen && (
        <div className="mx-4 mt-1 rounded-2xl border border-white/10 bg-[#081a2d]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className={`block rounded-xl px-4 py-3 text-[14px] font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <a
            href="#enquiry"
            onClick={(e) => scrollToSection(e, "enquiry")}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#4e77c9] px-5 py-3 text-[14px] font-medium text-white shadow-[0_6px_20px_rgba(78,119,201,0.35),inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-200 hover:bg-[#5b84d6]"
          >
            <span>Enquire now</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
