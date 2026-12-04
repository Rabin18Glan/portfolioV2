"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ChangeModeButton from "@/components/Button/ChangeModeButton";
import { pageList } from "@/app/pageList";
import useScrollToContext from "@/context/useScrollToContext";
import { WHATSAPP_URL } from "@/lib/constants/contact";

export default function Header() {
  const pathname = usePathname();
  const { handleScrollTo } = useScrollToContext();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname === "/resume") {
    return null;
  }

  const checkIsActive = (page: (typeof pageList)[0]) => {
    if (page.isRoute) {
      return pathname.startsWith(`/${page.page}`);
    }
    return pathname === "/";
  };

  let headerBgClass = "bg-transparent py-4";
  if (isScrolled) {
    headerBgClass = "bg-white dark:bg-dark-bg shadow-lg py-2";
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBgClass}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <div className="cursor-pointer" onClick={handleScrollTo("home")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/RG.png"
            alt="Rabin Glan - Full Stack Developer Logo"
            className="h-12 w-auto"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 md:mr-14">
          {pageList
            .filter((p) => p.showInHeader)
            .map((page) => {
              const isActive = checkIsActive(page);

              let textColorClass =
                "text-gray-700 dark:text-gray-200 group-hover:text-primary-600 dark:group-hover:text-primary-400";
              let filledPillClass =
                "w-0 opacity-0 group-hover:w-5 group-hover:opacity-100 transition-all duration-300";
              let outlinedPillClass =
                "w-0 opacity-0 group-hover:w-3 group-hover:opacity-100 transition-all duration-300 delay-75";

              if (isActive) {
                textColorClass = "text-primary-600 dark:text-primary-400";
                filledPillClass =
                  "w-5 opacity-100 group-hover:w-7 transition-all duration-300";
                outlinedPillClass =
                  "w-3 opacity-100 group-hover:w-5 transition-all duration-300";
              }

              return (
                <button
                  key={page.id}
                  onClick={handleScrollTo(page.page)}
                  className="inline-flex flex-col items-start group px-1.5 py-1 cursor-pointer"
                >
                  <span
                    className={`text-lg font-semibold tracking-tight transition-colors duration-200 ${textColorClass}`}
                  >
                    {page.title}
                  </span>
                  <span
                    className="flex items-center gap-0.5 mt-1 h-1"
                    aria-hidden="true"
                  >
                    <span
                      className={`h-1 rounded-full bg-primary-600 shadow-[0_0_8px_rgba(27,41,58,0.25)] dark:shadow-[0_0_10px_rgba(200,162,75,0.35)] ${filledPillClass}`}
                    />
                    <span
                      className={`h-1 rounded-full border border-primary-600 bg-transparent ${outlinedPillClass}`}
                    />
                  </span>
                </button>
              );
            })}

          {/* WhatsApp CTA Button */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Connect on WhatsApp"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[15px] font-semibold bg-primary-600 text-white hover:bg-primary-700 shadow-sm transition-all cursor-pointer"
          >
            <WhatsAppIcon aria-hidden="true" fontSize="small" />
            <span>WhatsApp</span>
          </a>
        </nav>

        {/* Mobile Menu Button & Mode Toggle */}
        <div className="md:hidden flex items-center gap-3">
          <ChangeModeButton />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-700 dark:text-gray-200 focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen && (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              )}
              {!mobileMenuOpen && (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Desktop: Dark/Light Mode Button at Top Right Corner */}
      <div className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2">
        <ChangeModeButton />
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-dark-bg border-t border-gray-100 dark:border-dark-border animate-slide-in-down">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {pageList
              .filter((p) => p.showInHeader)
              .map((page) => {
                const isActive = checkIsActive(page);

                let mobileActiveClass =
                  "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-card/50";
                if (isActive) {
                  mobileActiveClass =
                    "bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 font-bold";
                }

                return (
                  <button
                    key={page.id}
                    onClick={(e) => {
                      handleScrollTo(page.page)(e);
                      setMobileMenuOpen(false);
                    }}
                    className={`block w-full text-left px-3 py-2.5 rounded-xl text-lg font-semibold transition-all cursor-pointer ${mobileActiveClass}`}
                  >
                    <div className="inline-flex flex-col items-start">
                      <span>{page.title}</span>
                      {isActive && (
                        <span className="flex items-center gap-1 mt-1" aria-hidden="true">
                          <span className="w-5 h-1 rounded-full bg-primary-600 shadow-sm" />
                          <span className="w-3 h-1 rounded-full border border-primary-600 bg-transparent" />
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-lg text-sm font-semibold bg-primary-600 text-white hover:bg-primary-700 shadow-xs transition-colors cursor-pointer"
            >
              <WhatsAppIcon aria-hidden="true" fontSize="small" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
