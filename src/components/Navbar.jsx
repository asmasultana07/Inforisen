"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const menuItems = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#key-features" },
  { label: "About Us", href: "#about-us" },
  { label: "Contact Us", href: "#faq" },
  { label: "Blog", href: "#blog" },
];

export default function Navbar({ onOpenModal }) {
  const [activeNav, setActiveNav] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [warmAmbient, setWarmAmbient] = useState(true);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#0a0a0a]/90 backdrop-blur-md">
      <nav
        className="mx-auto flex h-[72px] w-[calc(100%-32px)] max-w-[1160px] items-center justify-between"
        aria-label="Primary navigation"
      >
        <Link
          className="text-[22px] font-bold tracking-[-0.5px] text-white no-underline transition-opacity hover:opacity-90"
          href="/"
          aria-label="Inforisen home"
        >
          Inforisen
        </Link>

        <div className="hidden items-center justify-center gap-7 lg:flex">
          {menuItems.map((item) => {
            const isActive = activeNav === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveNav(item.label)}
                className={`text-[13.5px] no-underline transition-colors duration-150 ${
                  isActive
                    ? "font-semibold text-[#F7F2F2]"
                    : "font-normal text-[#b9b1b2] hover:text-[#F7F2F2]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => onOpenModal?.("signup")}
            className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-transparent px-2 py-1.5 text-[13.5px] font-semibold text-[#F7F2F2] transition-colors hover:border-white/10 hover:bg-white/[0.04]"
          >
            <svg
              className="h-3.5 w-3.5 fill-none stroke-current stroke-[1.8]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <rect x="5" y="10" width="14" height="11" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
            </svg>
            <span className="hidden sm:inline">Sign Up</span>
          </button>

          <button
            type="button"
            onClick={() => setWarmAmbient((prev) => !prev)}
            aria-label="Toggle desert glow theme"
            aria-pressed={warmAmbient}
            className={`relative h-[32px] w-[62px] cursor-pointer overflow-hidden rounded-full border p-[3px] transition-all duration-300 ${
              warmAmbient
                ? "border-[#ffd29d]/50 bg-[#F7A14F] shadow-[0_0_16px_rgba(247,161,79,0.35)]"
                : "border-white/15 bg-[#1b1918]"
            }`}
          >
            <Image
              src="/asset/icon/minimal-30-inswall.png"
              alt=""
              fill
              sizes="62px"
              className={`object-cover transition-opacity duration-300 ${
                warmAmbient ? "opacity-95" : "opacity-25"
              }`}
            />
            <span
              className={`relative z-10 grid h-[24px] w-[24px] place-items-center rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.35)] transition-transform duration-300 ${
                warmAmbient ? "translate-x-[30px]" : "translate-x-0"
              }`}
            >
              <span
                className={`h-3.5 w-3.5 rounded-full border-[2.5px] transition-colors ${
                  warmAmbient ? "border-[#ef8e47]" : "border-[#6b7280]"
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg border border-white/15 bg-white/[0.04] text-white lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0b0a0a] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => {
                  setActiveNav(item.label);
                  setMobileOpen(false);
                }}
                className={`rounded-lg px-3 py-2.5 text-sm no-underline transition-colors ${
                  activeNav === item.label
                    ? "bg-[#ff7f32]/15 font-semibold text-[#ff9e55]"
                    : "text-[#c7bfc0] hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2.5 pt-2 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal?.("signin");
                }}
                className="h-10 cursor-pointer rounded-lg bg-gradient-to-b from-[#ff9a5c] to-[#f17138] text-xs font-semibold text-white"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal?.("signup");
                }}
                className="h-10 cursor-pointer rounded-lg border border-[#ff8b44]/40 bg-black/50 text-xs font-semibold text-[#F7F2F2]"
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
