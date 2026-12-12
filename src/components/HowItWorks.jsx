"use client";

import Image from "next/image";
import { HOW_IT_WORKS_STEPS } from "@/data/landingData";
import {
  LockIcon,
  PrimaryCtaButton,
  Reveal,
  SectionHeader,
} from "./ui/SectionPrimitives";

export default function HowItWorks({ onOpenModal }) {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24">
      {/* Dotted globe watermark behind steps matching dHOW.PNG */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/asset/hero/Vector.png"
          alt=""
          width={1260}
          height={753}
          className="absolute left-1/2 top-[28%] h-auto w-[860px] max-w-none -translate-x-1/2 opacity-20"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgba(255,127,50,0.09)_0%,rgba(0,0,0,0.92)_68%)]" />
      </div>

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1000px]">
        <Reveal>
          <SectionHeader
            badge="How does SMM Panel Work?"
            title={
              <>
                Want To Start Placing Orders On Our Panel?
                <span className="mt-1 block text-[#ff7f32]">
                  Follow These Easy Steps.
                </span>
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <Reveal key={step.title} delay={idx * 70}>
              <div className="diamond-card-pattern group flex h-full flex-col justify-between rounded-2xl border border-[#ff8b44]/25 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff8b44]/55 sm:p-7">
                <div>
                  <div className="flex items-center gap-3.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-gradient-to-b from-[#ff9a5c] to-[#e96a2b] text-[12px] font-bold text-white shadow-[0_4px_14px_rgba(245,113,49,0.35)]">
                      {step.roman}
                    </span>
                    <h3 className="m-0 text-[18px] font-semibold text-[#F7F2F2]">
                      {step.title}
                    </h3>
                  </div>

                  <p className="mt-3.5 mb-0 pl-[46px] text-[13px] leading-[1.6] text-[#aba3a0]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pl-[46px]">
                  {step.primary ? (
                    <button
                      type="button"
                      onClick={() => onOpenModal?.("signup")}
                      className="inline-flex h-[40px] cursor-pointer items-center gap-2 rounded-[9px] border border-[#ffb480]/30 bg-gradient-to-b from-[#ff9a5c] to-[#f17138] px-5 text-[12.5px] font-semibold text-white shadow-[0_8px_22px_rgba(245,113,49,0.34)] transition-all duration-200 hover:brightness-105"
                    >
                      <LockIcon className="h-3.5 w-3.5" />
                      <span>{step.cta}</span>
                    </button>
                  ) : step.href ? (
                    <a
                      href={step.href}
                      className="inline-flex h-[40px] items-center rounded-[9px] border border-[#ff8b44]/35 bg-black/30 px-5 text-[12.5px] font-semibold text-[#ff9e55] no-underline transition-all duration-200 hover:border-[#ff8b44]/75 hover:bg-[#ff8b44]/10"
                    >
                      {step.cta}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenModal?.("signup")}
                      className="inline-flex h-[40px] cursor-pointer items-center rounded-[9px] border border-[#ff8b44]/35 bg-black/30 px-5 text-[12.5px] font-semibold text-[#ff9e55] transition-all duration-200 hover:border-[#ff8b44]/75 hover:bg-[#ff8b44]/10"
                    >
                      {step.cta}
                    </button>
                  )}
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
            Get Started
          </PrimaryCtaButton>
        </div>
      </div>
    </section>
  );
}
