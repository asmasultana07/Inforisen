"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GLOBAL_STATS } from "@/data/landingData";
import {
  PrimaryCtaButton,
  Reveal,
  SectionPill,
} from "./ui/SectionPrimitives";

function formatStatNumber(num, format) {
  if (format === "indian") {
    return num.toLocaleString("en-IN");
  }
  return num.toLocaleString("en-US");
}

function AnimatedStatValue({ target, fallback, format }) {
  const [display, setDisplay] = useState(fallback);
  const ref = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 1100;
          const start = performance.now();

          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * eased);
            setDisplay(formatStatNumber(current, format));
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplay(fallback);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, fallback, format]);

  return <span ref={ref}>{display}</span>;
}

function StatIcon({ type }) {
  const cls = "h-8 w-8 stroke-[#ff8b44] fill-none stroke-[1.5]";
  switch (type) {
    case "users3":
      return (
        <svg className={cls} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="7" r="3" />
          <path d="M6.5 19c0-2.8 2.5-5 5.5-5s5.5 2.2 5.5 5" />
          <circle cx="5.5" cy="9" r="2.2" />
          <path d="M2 18c0-2 1.5-3.5 3.5-3.8" />
          <circle cx="18.5" cy="9" r="2.2" />
          <path d="M22 18c0-2-1.5-3.5-3.5-3.8" />
        </svg>
      );
    case "gear":
      return (
        <svg className={cls} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.42 1.09H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51.91z" />
        </svg>
      );
    case "users2":
      return (
        <svg className={cls} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 19c0-2.8 2.5-5 5.5-5s5.5 2.2 5.5 5" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M16.5 14.3c2.4.4 4 2.1 4 4.7" />
        </svg>
      );
    case "clipboard":
      return (
        <svg className={cls} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="6" y="4" width="12" height="16" rx="2" />
          <path d="M9 4.5h6v2H9zM9.5 10l1.2 1.2L13 9M9.5 14l1.2 1.2L13 13M14.5 10.5h1.5M14.5 14.5h1.5" />
        </svg>
      );
    case "package":
      return (
        <svg className={cls} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
          <circle cx="17.5" cy="16.5" r="3" className="fill-[#ff8b44]/20" />
          <path d="M16.3 16.5l.8.8 1.6-1.6" />
        </svg>
      );
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.5a1.5 1.5 0 0 0 0 3V15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.5a1.5 1.5 0 0 0 0-3V9z" />
          <path d="M10 10h4M10 14h4" />
        </svg>
      );
  }
}

export default function GlobalPlatform({ onOpenModal }) {
  const topRow = GLOBAL_STATS.slice(0, 4);
  const bottomRow = GLOBAL_STATS.slice(4);

  return (
    <section
      id="about-us"
      className="relative overflow-hidden bg-black py-20 sm:py-24"
    >
      {/* Side amber glow backdrop matching bGloval.PNG */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/asset/hero/Bg.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.45)_55%,rgba(0,0,0,0.96)_100%)]" />
        {/* Scattered 4-point orange sparkles */}
        <svg
          className="absolute left-[7%] top-[36%] h-7 w-7 fill-[#ff8b44]/35"
          viewBox="0 0 24 24"
        >
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
        </svg>
        <svg
          className="absolute left-[26%] top-[28%] h-10 w-10 fill-[#ff8b44]/30"
          viewBox="0 0 24 24"
        >
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
        </svg>
        <svg
          className="absolute right-[8%] top-[14%] h-4 w-4 fill-[#ff8b44]/40"
          viewBox="0 0 24 24"
        >
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1160px]">
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <SectionPill>Global Leader in SMM</SectionPill>
              <h2 className="mt-4 mb-0 text-[26px] font-bold tracking-[-0.02em] text-[#ff7f32] sm:text-[32px]">
                #1 Global Growth Platform
              </h2>
              <p className="mt-3 mb-0 max-w-[520px] text-[22px] leading-[1.35] font-medium text-[#f1ecea] sm:text-[26px]">
                Join us today, and let&apos;s take your social media expertise
                to the next level!
              </p>
            </div>

            <div className="lg:pt-4">
              <p className="m-0 max-w-[460px] text-[13.5px] leading-[1.65] text-[#bdb5b3]">
                We started as a wholesale SMM panel built for resellers. We grew
                into a platform trusted by creators, agencies, and brands across
                20+ countries, with one dashboard, fast delivery, and pricing
                that actually leaves room for profit.
              </p>
              <div className="mt-5">
                <PrimaryCtaButton
                  onClick={() => onOpenModal?.("contact")}
                  className="h-[42px] px-5 text-[13px]"
                >
                  Get In Touch
                </PrimaryCtaButton>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Stat cards: 4 top + 2 centered bottom */}
        <Reveal delay={120}>
          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topRow.map((stat) => (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#161312]/90 px-5 py-7 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#ff8b44]/40"
              >
                <div
                  className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-[#ff7f32]/20 blur-2xl transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -right-10 -bottom-10 h-28 w-28 rounded-full bg-[#ff7f32]/20 blur-2xl transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <StatIcon type={stat.icon} />
                  <span className="mt-3 text-[12px] font-medium text-[#b5adaa]">
                    {stat.label}
                  </span>
                  <div className="mt-1 text-[26px] font-bold tracking-tight text-[#ff7f32]">
                    <AnimatedStatValue
                      target={stat.numeric}
                      fallback={stat.value}
                      format={stat.format}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-4 grid max-w-[572px] grid-cols-1 gap-4 sm:grid-cols-2">
            {bottomRow.map((stat) => (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#161312]/90 px-5 py-7 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#ff8b44]/40"
              >
                <div
                  className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-[#ff7f32]/20 blur-2xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -right-10 -bottom-10 h-28 w-28 rounded-full bg-[#ff7f32]/20 blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <StatIcon type={stat.icon} />
                  <span className="mt-3 text-[12px] font-medium text-[#b5adaa]">
                    {stat.label}
                  </span>
                  <div className="mt-1 text-[26px] font-bold tracking-tight text-[#ff7f32]">
                    <AnimatedStatValue
                      target={stat.numeric}
                      fallback={stat.value}
                      format={stat.format}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 flex justify-center">
          <PrimaryCtaButton href="#services" className="px-7">
            Starting Prices
          </PrimaryCtaButton>
        </div>
      </div>
    </section>
  );
}
