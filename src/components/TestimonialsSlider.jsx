"use client";

import { useState } from "react";
import { TESTIMONIALS } from "@/data/landingData";
import { Reveal, SectionHeader } from "./ui/SectionPrimitives";

export default function TestimonialsSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const maxIndex = TESTIMONIALS.length - 1;

  // Show two primary cards at activeIndex and activeIndex+1 (wrapped)
  const visibleIndices = [
    (activeIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    activeIndex % TESTIMONIALS.length,
    (activeIndex + 1) % TESTIMONIALS.length,
    (activeIndex + 2) % TESTIMONIALS.length,
  ];

  const progressPct = (activeIndex / maxIndex) * 100;

  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24">
      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1280px]">
        <Reveal>
          <SectionHeader
            badge="Testimonial"
            title={
              <>
                Client feedback on our
                <span className="mt-1 block text-[#ff7f32]">
                  Cheap SMM Panel Services
                </span>
              </>
            }
            subtitle="Nothing speaks louder than the voices of satisfied customers. At Inforisen, we pride ourselves on the positive impacts we've made on our clients."
          />
        </Reveal>

        {/* Desktop 4-slot peek carousel matching mFEEDBACK.PNG; mobile/tablet responsive */}
        <Reveal delay={110}>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-[0.42fr_1fr_1fr_0.42fr]">
            {visibleIndices.map((itemIdx, slot) => {
              const item = TESTIMONIALS[itemIdx];
              const isEdge = slot === 0 || slot === 3;
              return (
                <div
                  key={`${slot}-${item.name}`}
                  onClick={() => setActiveIndex(itemIdx)}
                  className={`cursor-pointer transition-all duration-300 ${
                    isEdge
                      ? "hidden opacity-35 hover:opacity-65 lg:block"
                      : "opacity-100"
                  }`}
                >
                  <div className="relative rounded-2xl border border-[#ff8b44]/35 bg-gradient-to-b from-[#171311] to-[#080707] p-6 transition-colors hover:border-[#ff8b44]/65 sm:p-7">
                    {/* Star pill */}
                    <div className="inline-flex items-center gap-1 rounded-md bg-white/[0.08] px-2.5 py-1.5">
                      {Array.from({ length: item.stars }).map((_, s) => (
                        <svg
                          key={s}
                          className="h-3.5 w-3.5 fill-white"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>

                    <p className="mt-4 mb-0 text-[13px] leading-[1.65] text-[#e4dcd9]">
                      {item.quote}
                    </p>

                    {/* Speech bubble pointer */}
                    <div
                      className="absolute -bottom-2.5 left-9 h-4 w-4 rotate-45 border-r border-b border-[#ff8b44]/35 bg-[#0a0807]"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Author row */}
                  <div className="mt-5 flex items-center gap-3.5 pl-4">
                    <div
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-[#ff7f32] bg-gradient-to-br ${item.avatarBg} text-sm font-bold text-[#18181b] shadow-[0_0_16px_rgba(255,127,50,0.28)]`}
                    >
                      {item.initials}
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold text-[#ff7f32]">
                        {item.name}
                      </div>
                      <div className="text-[12px] text-[#9b9391]">
                        {item.role}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive gradient range slider matching mFEEDBACK.PNG */}
          <div className="mx-auto mt-10 max-w-[680px] px-2">
            <div className="relative flex h-6 items-center">
              {/* Background track */}
              <div className="h-[3px] w-full rounded-full bg-white/15" />

              {/* Colored progress fill */}
              <div
                className="pointer-events-none absolute left-0 h-[3.5px] rounded-full bg-gradient-to-r from-[#4ade80] via-[#fbbf24] to-[#fde047] transition-all duration-300"
                style={{ width: `${Math.max(progressPct, 12)}%` }}
              />

              {/* Tick marks */}
              <div className="pointer-events-none absolute inset-x-0 flex justify-between px-1">
                {TESTIMONIALS.map((_, idx) => (
                  <span key={idx} className="h-2.5 w-[1.5px] bg-white/25" />
                ))}
              </div>

              {/* Interactive native range input */}
              <input
                type="range"
                min={0}
                max={maxIndex}
                step={1}
                value={activeIndex}
                onChange={(e) => setActiveIndex(Number(e.target.value))}
                aria-label="Browse client testimonials"
                className="absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
              />

              {/* Visual glowing thumb */}
              <div
                className="pointer-events-none absolute z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#a855f7] bg-[#0a0a0a] shadow-[0_0_14px_rgba(168,85,247,0.8)] transition-all duration-300"
                style={{ left: `${progressPct}%` }}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
