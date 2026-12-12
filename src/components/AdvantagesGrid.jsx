"use client";

import Image from "next/image";
import { ADVANTAGES_LIST } from "@/data/landingData";
import {
  PrimaryCtaButton,
  Reveal,
  SectionHeader,
} from "./ui/SectionPrimitives";

export default function AdvantagesGrid({ onOpenModal }) {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24">
      {/* Warm amber cross-glow behind the 3x3 cards matching hTOP.PNG */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-[54%] h-[540px] w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b45309]/25 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1160px]">
        <Reveal>
          <SectionHeader
            badge="The key Power"
            title={
              <>
                Advantages of Using{" "}
                <span className="text-[#ff7f32]">
                  Our Top SMM Panels Services
                </span>
              </>
            }
            subtitle="Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES_LIST.map((item, idx) => (
            <Reveal key={item.title} delay={(idx % 3) * 70}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0b0807]/90 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#ff8b44]/45">
                {/* Subtle warm glow at bottom edge of card */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#ff7f32]/[0.09] to-transparent opacity-70 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="h-12 w-12 overflow-hidden rounded-xl border border-[#ff8b44]/35 shadow-md">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={48}
                      height={48}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <h3 className="mt-5 mb-0 text-[16px] leading-[1.35] font-semibold text-[#ff7f32]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 mb-0 text-[12.5px] leading-[1.65] text-[#bab2af]">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <PrimaryCtaButton
            onClick={() => onOpenModal?.("signup")}
            className="px-7"
          >
            Buy Now
          </PrimaryCtaButton>
        </div>
      </div>
    </section>
  );
}
