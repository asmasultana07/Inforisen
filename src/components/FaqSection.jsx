"use client";

import { FAQ_ITEMS } from "@/data/landingData";
import OrangeAccordion from "./ui/OrangeAccordion";
import {
  PrimaryCtaButton,
  Reveal,
  SectionHeader,
} from "./ui/SectionPrimitives";

export default function FaqSection({ onOpenModal }) {
  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#060607] py-20 sm:py-24"
    >
      {/* Atmospheric cyber/ambient glow backdrop matching oFQA.PNG */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_25%_45%,rgba(234,88,12,0.18)_0%,rgba(139,92,246,0.14)_40%,transparent_75%)] blur-2xl" />
        <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_80%_40%,rgba(20,184,166,0.08)_0%,transparent_65%)] blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto grid w-[calc(100%-32px)] max-w-[1160px] grid-cols-1 items-start gap-10 lg:grid-cols-[40%_60%] lg:gap-14">
        <Reveal>
          <SectionHeader
            align="left"
            badge="Frequently Asked Question"
            title={
              <>
                <span className="text-[#ff7f32]">Most Asked Questions</span>
                <span className="mt-1 block">On Our SMM Panel</span>
              </>
            }
            subtitle="See our replies to some of the most asked questions about SMM panels."
          />

          <div className="mt-7">
            <PrimaryCtaButton
              onClick={() => onOpenModal?.("contact")}
              className="px-6"
            >
              Contact Us
            </PrimaryCtaButton>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <OrangeAccordion items={FAQ_ITEMS} keyField="question" />
        </Reveal>
      </div>
    </section>
  );
}
