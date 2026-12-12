"use client";

import { COUNTRY_ITEMS } from "@/data/landingData";
import { Reveal, SectionHeader } from "./ui/SectionPrimitives";

function CountryFlagsRow() {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
      {/* USA */}
      <svg className="h-9 w-14 rounded shadow-md" viewBox="0 0 60 36" aria-label="USA flag">
        <rect width="60" height="36" fill="#fff" />
        {[0, 5.5, 11, 16.5, 22, 27.5, 33].map((y, idx) => (
          <rect key={idx} y={y} width="60" height="2.8" fill="#B22234" />
        ))}
        <rect width="26" height="19" fill="#3C3B6E" />
        <g fill="#fff">
          <circle cx="5" cy="4" r="1" />
          <circle cx="11" cy="4" r="1" />
          <circle cx="17" cy="4" r="1" />
          <circle cx="22" cy="4" r="1" />
          <circle cx="8" cy="8" r="1" />
          <circle cx="14" cy="8" r="1" />
          <circle cx="20" cy="8" r="1" />
          <circle cx="5" cy="12" r="1" />
          <circle cx="11" cy="12" r="1" />
          <circle cx="17" cy="12" r="1" />
          <circle cx="22" cy="12" r="1" />
          <circle cx="8" cy="16" r="1" />
          <circle cx="14" cy="16" r="1" />
          <circle cx="20" cy="16" r="1" />
        </g>
      </svg>

      {/* India */}
      <svg className="h-9 w-14 rounded shadow-md" viewBox="0 0 60 36" aria-label="India flag">
        <rect width="60" height="12" fill="#FF9933" />
        <rect y="12" width="60" height="12" fill="#FFFFFF" />
        <rect y="24" width="60" height="12" fill="#138808" />
        <circle cx="30" cy="18" r="4.5" fill="none" stroke="#000080" strokeWidth="1.2" />
        <circle cx="30" cy="18" r="1" fill="#000080" />
      </svg>

      {/* Bangladesh */}
      <svg className="h-9 w-14 rounded shadow-md" viewBox="0 0 60 36" aria-label="Bangladesh flag">
        <rect width="60" height="36" fill="#006A4E" />
        <circle cx="27" cy="18" r="10" fill="#F42A41" />
      </svg>

      {/* England / UK St George Cross matching nCOUNTRY.PNG */}
      <svg className="h-9 w-14 rounded shadow-md" viewBox="0 0 60 36" aria-label="UK flag">
        <rect width="60" height="36" fill="#FFFFFF" />
        <rect x="26" width="8" height="36" fill="#CE1124" />
        <rect y="14" width="60" height="8" fill="#CE1124" />
      </svg>
    </div>
  );
}

export default function CountriesSection() {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24">
      {/* Side warm vignette glows */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-[25%] h-80 w-80 rounded-full bg-[#ff7f32]/15 blur-[120px]" />
        <div className="absolute -right-24 bottom-[15%] h-80 w-80 rounded-full bg-[#ff7f32]/15 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1040px]">
        <Reveal>
          <SectionHeader
            badge="SMM Panel Provider"
            title={
              <>
                Best SMM Panel Provider{" "}
                <span className="text-[#ff7f32]">By Countries</span>
              </>
            }
            subtitle="The best SMM panel provider by country varies based on specific needs and preferences, but several stand out in key regions."
          />
        </Reveal>

        {/* Timeline grid */}
        <div className="relative mt-14">
          {/* Central vertical orange/amber spine on md+ */}
          <div
            className="pointer-events-none absolute bottom-10 left-1/2 top-10 hidden w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#ff7f32] via-[#fbbf24]/70 to-[#ff7f32] md:block"
            aria-hidden="true"
          />

          <div className="space-y-8 md:space-y-6">
            {COUNTRY_ITEMS.map((item, idx) => {
              const isLeft = item.side === "left";
              return (
                <Reveal key={item.title} delay={idx * 80}>
                  <div className="relative grid grid-cols-1 items-center gap-4 md:grid-cols-2 md:gap-16">
                    {/* Center node dot + dotted connector */}
                    <div
                      className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block"
                      aria-hidden="true"
                    >
                      <span className="block h-3.5 w-3.5 rounded-full bg-[#ff7f32] shadow-[0_0_16px_rgba(255,127,50,0.85)] ring-4 ring-black" />
                    </div>

                    <div
                      className={
                        isLeft
                          ? "md:col-start-1"
                          : "md:col-start-2"
                      }
                    >
                      <div className="relative rounded-xl border border-[#ff8b44]/25 bg-[#121010]/95 p-6 transition-all duration-300 hover:border-[#ff8b44]/60">
                        {/* Glowing corner bracket matching nCOUNTRY.PNG */}
                        <div
                          className={`pointer-events-none absolute -top-2 -bottom-2 hidden w-6 border-2 border-[#ff8b44]/55 md:block ${
                            isLeft
                              ? "-right-2.5 rounded-r-2xl border-l-0"
                              : "-left-2.5 rounded-l-2xl border-r-0"
                          }`}
                          aria-hidden="true"
                        />
                        <h3 className="m-0 text-[16px] font-semibold text-[#ff7f32]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 mb-0 text-[12.5px] leading-[1.65] text-[#bab2af]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Bottom summary box with flags */}
        <Reveal delay={160}>
          <div className="mx-auto mt-14 max-w-[660px] rounded-2xl border border-white/[0.09] bg-[#141110]/95 px-6 py-6 text-center shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
            <p className="m-0 text-[12.5px] leading-[1.6] text-[#c7bfbc]">
              These providers excel in their respective countries by offering
              tailored solutions, understanding local dynamics, and delivering
              results that meet the unique needs of businesses and individuals
              in the{" "}
              <span className="font-medium text-[#ff7f32]">
                UK, USA, India, and Bangladesh.
              </span>
            </p>
            <CountryFlagsRow />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
