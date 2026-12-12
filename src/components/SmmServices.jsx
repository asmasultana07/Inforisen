"use client";

import Image from "next/image";
import { useState } from "react";
import { PLATFORM_SERVICES } from "@/data/landingData";
import {
  PrimaryCtaButton,
  Reveal,
  SectionHeader,
} from "./ui/SectionPrimitives";

export default function SmmServices({ onOpenModal }) {
  const [selectedId, setSelectedId] = useState("facebook");
  const active =
    PLATFORM_SERVICES.find((item) => item.id === selectedId) ||
    PLATFORM_SERVICES[0];

  const row1 = PLATFORM_SERVICES.slice(0, 6);
  const row2 = PLATFORM_SERVICES.slice(6);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#070707] py-20 sm:py-24"
    >
      {/* Subtle organic dark glow backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-[-12%] top-[10%] h-[420px] w-[420px] rounded-full bg-white/[0.02] blur-3xl" />
        <div className="absolute right-[-10%] bottom-[12%] h-[420px] w-[420px] rounded-full bg-[#ff7f32]/[0.05] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1160px]">
        <Reveal>
          <SectionHeader
            badge="SMM Panel Services"
            title={
              <>
                Our Affordable{" "}
                <span className="text-[#ff7f32]">SMM Panel Services</span> for
                Your Brand Success
              </>
            }
            subtitle="Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing."
          />
        </Reveal>

        {/* Platform selector tabs (2 centered rows matching cSMM.PNG) */}
        <Reveal delay={90}>
          <div className="mt-10 flex flex-col items-center gap-2.5">
            <div className="flex flex-wrap justify-center gap-2.5">
              {row1.map((item) => {
                const isActive = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`flex h-[42px] min-w-[140px] cursor-pointer items-center justify-center gap-2.5 rounded-[9px] px-4 text-[13px] font-medium transition-all duration-200 ${
                      isActive
                        ? "border border-[#ffb480]/40 bg-gradient-to-b from-[#ff9a5c] to-[#f17138] text-white shadow-[0_8px_24px_rgba(245,113,49,0.35)]"
                        : "border border-[#ff8b44]/25 bg-[#111010] text-[#ddd5d2] hover:border-[#ff8b44]/60 hover:bg-[#191615]"
                    }`}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px] rounded object-contain"
                    />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              {row2.map((item) => {
                const isActive = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`flex h-[42px] min-w-[132px] cursor-pointer items-center justify-center gap-2.5 rounded-[9px] px-4 text-[13px] font-medium transition-all duration-200 ${
                      isActive
                        ? "border border-[#ffb480]/40 bg-gradient-to-b from-[#ff9a5c] to-[#f17138] text-white shadow-[0_8px_24px_rgba(245,113,49,0.35)]"
                        : "border border-[#ff8b44]/25 bg-[#111010] text-[#ddd5d2] hover:border-[#ff8b44]/60 hover:bg-[#191615]"
                    }`}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px] rounded object-contain"
                    />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Showcase card */}
        <Reveal delay={160}>
          <div className="mt-8 overflow-hidden rounded-[18px] border border-[#ff8b44]/35 bg-[#111010]/95 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            <div className="grid grid-cols-1 items-center gap-6 px-6 py-8 md:grid-cols-[44%_56%] md:px-10 md:py-9">
              {/* Left 3D-inspired composite showcase */}
              <div className="relative mx-auto flex h-[280px] w-full max-w-[380px] items-center justify-center sm:h-[310px]">
                {/* Rounded orange pedestal */}
                <div className="relative h-[220px] w-[260px] rounded-3xl bg-gradient-to-br from-[#ff8b3d] via-[#f97316] to-[#c2410c] shadow-[0_20px_50px_rgba(249,115,22,0.32)]">
                  {/* Woman cutout from hero illustration framed cleanly */}
                  <div className="absolute inset-x-0 bottom-0 top-[-36px] overflow-hidden rounded-b-3xl">
                    <Image
                      src="/asset/hero/Hero-Image.png"
                      alt={`${active.name} SMM service specialist`}
                      fill
                      sizes="280px"
                      className="scale-110 object-cover object-top"
                    />
                  </div>
                </div>

                {/* Floating 3D-style platform emblem on upper right */}
                <div className="animate-float-slow absolute right-2 top-3 grid h-[88px] w-[88px] place-items-center rounded-full border border-white/25 bg-[#1a1817]/95 p-4 shadow-[0_18px_36px_rgba(0,0,0,0.65)] backdrop-blur-md">
                  <Image
                    src={active.icon}
                    alt={active.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-2xl object-contain"
                  />
                </div>

                {/* Floating red heart badge on upper left */}
                <div className="absolute left-3 top-6 grid h-14 w-14 -rotate-12 place-items-center rounded-2xl border border-white/20 bg-gradient-to-br from-[#ff4d6d] to-[#c9184a] shadow-[0_14px_28px_rgba(201,24,74,0.4)]">
                  <svg
                    className="h-7 w-7 fill-white"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 21s-7.2-4.6-9.5-9.1C.8 8.4 2.7 4.5 6.5 4.5c2 0 3.7 1.1 4.5 2.6.8-1.5 2.5-2.6 4.5-2.6 3.8 0 5.7 3.9 4 7.4C19.2 16.4 12 21 12 21z" />
                  </svg>
                </div>

                {/* Floating target pill bottom left */}
                <div className="absolute bottom-3 left-2 flex items-center gap-2 rounded-full border border-white/15 bg-[#171514]/95 px-3 py-1.5 shadow-lg">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff7f32]" />
                  <span className="text-[11px] font-semibold text-[#f3ecea]">
                    {active.metrics}
                  </span>
                </div>
              </div>

              {/* Right content */}
              <div className="md:pl-4">
                <h3 className="m-0 text-[22px] font-bold text-[#ff7f32] sm:text-[26px]">
                  {active.headline}
                </h3>
                <p className="mt-3.5 mb-0 max-w-[520px] text-[13.5px] leading-[1.7] text-[#ccc4c1] sm:text-[14px]">
                  {active.description}
                </p>
                <div className="mt-6">
                  <PrimaryCtaButton
                    onClick={() => onOpenModal?.("signup", active.name)}
                    className="px-6"
                  >
                    {active.cta}
                  </PrimaryCtaButton>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-9 flex justify-center">
          <PrimaryCtaButton
            onClick={() => onOpenModal?.("signup")}
            className="px-7"
          >
            View More Services &amp; Prices
          </PrimaryCtaButton>
        </div>
      </div>
    </section>
  );
}
