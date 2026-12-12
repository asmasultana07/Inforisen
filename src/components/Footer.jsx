"use client";

import Image from "next/image";
import Link from "next/link";
import { FOOTER_SOCIALS } from "@/data/landingData";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Sign Up", action: "signup" },
];

const helpLinks = [
  { label: "API", href: "#key-features" },
  { label: "Payment Method", href: "#payment-methods" },
  { label: "Blog", href: "#blog" },
  { label: "Tutorial Video", href: "#services" },
];

const serviceLinks = [
  "Facebook SMM Panel",
  "Youtube SMM Channel",
  "TikTok SMM Channel",
  "X(Twitter) SMM Channel",
  "Telegram SMM Channel",
  "Spotify SMM Channel",
];

const areaLinks = [
  "SMM Panel BD",
  "SMM Panel UK",
  "SMM Panel India",
  "SMM Panel Indonesia",
  "SMM Panel Thailand",
  "SMM Panel Pakistan",
];

export default function Footer({ onOpenModal }) {
  return (
    <footer className="relative overflow-hidden bg-black pt-14">
      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1160px]">
        {/* Top brand + social row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#ff8b44]/35 pb-8 md:flex-row md:items-end">
          <div className="max-w-[380px]">
            <Link
              href="/"
              className="nav-outline-wordmark text-[34px] leading-none font-extrabold tracking-tight no-underline"
            >
              Inforisen
            </Link>
            <p className="mt-3 mb-0 text-[12px] leading-[1.6] text-[#a9a19e]">
              We are the World&apos;s best and cheapest wholesale SMM Panel
              services provider. All of our panels are cost-effective and
              genuine, with no bots or fake content.
            </p>
          </div>

          <div>
            <p className="mt-0 mb-2.5 text-[12.5px] font-semibold text-[#ff7f32]">
              Follow Us On Social Media
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {FOOTER_SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-[#ff8b44]/35 bg-[#120e0c] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff8b44]"
                >
                  <Image
                    src={social.icon}
                    alt={social.name}
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] rounded object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 5-column link grid matching rFOOTER.PNG */}
        <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-3 lg:grid-cols-[1.25fr_0.85fr_0.9fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-1">
            <h3 className="m-0 text-[13px] font-semibold text-[#ff7f32]">
              Address
            </h3>
            <p className="mt-2 mb-0 text-[12px] leading-[1.6] text-[#b4aca9]">
              Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
            </p>
            <h3 className="mt-5 mb-0 text-[13px] font-semibold text-[#ff7f32]">
              Email
            </h3>
            <a
              href="mailto:info@dummy.com"
              className="mt-1.5 inline-block text-[12px] text-[#b4aca9] no-underline transition-colors hover:text-white"
            >
              info@dummy.com
            </a>
          </div>

          <div>
            <h3 className="m-0 text-[13px] font-semibold text-[#ff7f32]">
              Quick Links
            </h3>
            <ul className="mt-3 list-none space-y-2.5 p-0">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  {item.action ? (
                    <button
                      type="button"
                      onClick={() => onOpenModal?.(item.action)}
                      className="cursor-pointer border-0 bg-transparent p-0 text-[12px] text-[#b4aca9] transition-colors hover:text-white"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className="text-[12px] text-[#b4aca9] no-underline transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="m-0 text-[13px] font-semibold text-[#ff7f32]">
              Help
            </h3>
            <ul className="mt-3 list-none space-y-2.5 p-0">
              {helpLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[12px] text-[#b4aca9] no-underline transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="m-0 text-[13px] font-semibold text-[#ff7f32]">
              Our Services
            </h3>
            <ul className="mt-3 list-none space-y-2.5 p-0">
              {serviceLinks.map((label) => (
                <li key={label}>
                  <a
                    href="#services"
                    className="text-[12px] text-[#b4aca9] no-underline transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="m-0 text-[13px] font-semibold text-[#ff7f32]">
              Service Area
            </h3>
            <ul className="mt-3 list-none space-y-2.5 p-0">
              {areaLinks.map((label) => (
                <li key={label}>
                  <a
                    href="#services"
                    className="text-[12px] text-[#b4aca9] no-underline transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="flex flex-col justify-between gap-3 border-t border-white/[0.08] py-5 text-[11px] text-[#9b9390] sm:flex-row sm:items-center">
          <p className="m-0">
            &copy; Copyright 2026 Inforisen | Owned and Operated by IT ORM | Trade
            License (TRAD/CHTG/001212/2025)
          </p>
          <div className="flex items-center gap-5">
            <a
              href="#faq"
              className="text-[#9b9390] no-underline transition-colors hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="#faq"
              className="text-[#9b9390] no-underline transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>

      {/* Giant bottom outlined Inforisen watermark with scanlines & sunrise glow */}
      <div
        className="relative mt-2 flex h-[150px] items-end justify-center overflow-hidden select-none sm:h-[200px]"
        aria-hidden="true"
      >
        <div className="pointer-events-none absolute -bottom-16 left-1/2 h-44 w-[480px] -translate-x-1/2 rounded-full bg-[#ffd8b0]/35 blur-3xl" />

        <div className="footer-outline-wordmark relative z-0 translate-y-4 text-[76px] leading-none font-extrabold tracking-[-0.02em] sm:text-[135px] lg:text-[185px]">
          Inforisen
        </div>

        {/* Horizontal louvered scanlines across bottom */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[62%] flex-col justify-between bg-gradient-to-b from-black/15 via-black/45 to-black/75">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-[1px] w-full bg-white/[0.14]"
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
