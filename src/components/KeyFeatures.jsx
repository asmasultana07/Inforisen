"use client";

import Image from "next/image";
import { useState } from "react";
import { KEY_FEATURE_SLIDES } from "@/data/landingData";
import { Reveal, SectionHeader } from "./ui/SectionPrimitives";

export default function KeyFeatures() {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentCards = KEY_FEATURE_SLIDES[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) =>
      prev === 0 ? KEY_FEATURE_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSlideIndex((prev) =>
      prev === KEY_FEATURE_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="key-features"
      className="relative overflow-hidden bg-black py-20 sm:py-24"
    >
      {/* Subtle right-side warm glow */}
      <div
        className="pointer-events-none absolute right-[-8%] top-[20%] h-[380px] w-[380px] rounded-full bg-[#ff7f32]/12 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1160px]">
        <Reveal>
          <SectionHeader
            badge="Key Features"
            title={
              <>
                Key Features of{" "}
                <span className="text-[#ff7f32]">Our SMM Panel</span>
              </>
            }
            subtitle="From API integration to drip-feed control, every feature in our SMM panel is built to give resellers, creators, and agencies full control over how their orders run."
          />
        </Reveal>

        <Reveal delay={110}>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {currentCards.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-[#ff8b44]/35 bg-[#151211]/95 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff8b44]/75 hover:shadow-[0_18px_40px_rgba(255,127,50,0.12)] sm:p-7"
              >
                <div className="grid h-14 w-14 place-items-center rounded-xl border border-[#ff8b44]/40 bg-[#1e1917] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  {feature.icon === "drip-feed" ? (
                    <svg
                      className="h-9 w-9"
                      viewBox="0 0 40 40"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="20" cy="20" r="13" fill="#ff7f32" />
                      <path
                        d="M20 7a13 13 0 1 1-11.2 6.4"
                        stroke="#ffd3b0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M20 13v7l4.5 2.5"
                        stroke="#1e1917"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <Image
                      src={feature.icon}
                      alt={feature.title}
                      width={40}
                      height={40}
                      className="h-9 w-9 object-contain"
                    />
                  )}
                </div>

                <h3 className="mt-6 mb-0 text-[18px] font-semibold text-[#ff7f32]">
                  {feature.title}
                </h3>
                <p className="mt-3 mb-0 text-[13px] leading-[1.68] text-[#bcb4b1]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Carousel controls matching fKEY.PNG */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous key features"
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[#a69e9c] transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <div className="flex items-center gap-2">
              {KEY_FEATURE_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Feature slide ${idx + 1}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                    idx === slideIndex
                      ? "w-7 bg-[#ff7f32]"
                      : "w-2 bg-white/25 hover:bg-white/45"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next key features"
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[#ff8b44] transition-colors hover:bg-[#ff8b44]/15"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
