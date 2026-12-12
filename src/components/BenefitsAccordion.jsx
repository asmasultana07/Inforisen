"use client";

import { BENEFIT_ITEMS } from "@/data/landingData";
import OrangeAccordion from "./ui/OrangeAccordion";
import {
  PrimaryCtaButton,
  Reveal,
  SectionHeader,
} from "./ui/SectionPrimitives";

export default function BenefitsAccordion({ onOpenModal }) {
  return (
    <section className="relative overflow-hidden bg-[#060505] py-20 sm:py-24">
      {/* Subtle wavy contour lines background matching iBENEFIT.PNG */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 1440 700"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 14 }).map((_, i) => {
          const offset = i * 26;
          return (
            <path
              key={i}
              d={`M-80 ${220 + offset} C 260 ${40 + offset}, 520 ${420 + offset}, 900 ${190 + offset} S 1260 ${320 + offset}, 1520 ${160 + offset}`}
              stroke="#9a4b1b"
              strokeWidth="1"
              strokeOpacity={0.55 - i * 0.025}
            />
          );
        })}
      </svg>

      <div className="relative z-10 mx-auto grid w-[calc(100%-32px)] max-w-[1160px] grid-cols-1 items-start gap-10 lg:grid-cols-[40%_60%] lg:gap-14">
        <Reveal>
          <SectionHeader
            align="left"
            badge="Who can benefit"
            title={
              <>
                <span className="text-[#ff7f32]">Who Can Benefit</span> From Our
                SMM Services?
              </>
            }
            subtitle="From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social media growth at a price that makes sense for their budget."
          />

          <div className="mt-7">
            <PrimaryCtaButton
              onClick={() => onOpenModal?.("signup")}
              className="px-6"
            >
              Don&apos;t Wait
            </PrimaryCtaButton>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <OrangeAccordion items={BENEFIT_ITEMS} keyField="title" />
        </Reveal>
      </div>
    </section>
  );
}
