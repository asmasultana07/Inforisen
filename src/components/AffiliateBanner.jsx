"use client";

import Image from "next/image";
import {
  PrimaryCtaButton,
  Reveal,
  SectionHeader,
} from "./ui/SectionPrimitives";

export default function AffiliateBanner({ onOpenModal }) {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24">
      {/* Diagonal warm rays matching jWANT.PNG */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute right-[10%] top-[-80px] h-[440px] w-[520px] rotate-[24deg] bg-gradient-to-b from-[#ff7f32]/15 via-[#ff7f32]/4 to-transparent blur-3xl" />
        {/* Subtle square grid in center */}
        <div
          className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(circle at center, black 35%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-[calc(100%-32px)] max-w-[1160px] grid-cols-1 items-center gap-12 lg:grid-cols-[50%_50%]">
        <Reveal>
          <SectionHeader
            align="left"
            badge="Affiliate & Child Panel"
            title={
              <>
                Want To Earn Money With{" "}
                <span className="text-[#ff7f32]">
                  Affiliate &amp; Child Panel In Bangladesh?
                </span>
              </>
            }
          />

          <p className="mt-4 mb-0 max-w-[460px] text-[13.5px] leading-[1.68] text-[#bcb4b1]">
            If you&apos;re interested in partnering with us and starting to earn
            through our Affiliate or Child Panel program, this is the perfect
            opportunity for you. We provide high profit margins, a private child
            panel setup, and a super easy earning system — even if you have no
            technical skills.
          </p>
          <p className="mt-3 mb-0 text-[13px] font-medium text-[#d6cecb]">
            Contact Us Now &amp; Start Earning Instantly (Limited Offer).
          </p>

          <div className="mt-7">
            <PrimaryCtaButton
              icon="lock"
              onClick={() => onOpenModal?.("signup", "Affiliate & Child Panel")}
              className="px-6"
            >
              Sign Up for Free
            </PrimaryCtaButton>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative mx-auto flex h-[340px] w-full max-w-[420px] items-center justify-center sm:h-[380px]">
            {/* Rounded orange square backdrop matching jWANT.PNG */}
            <div className="relative h-[280px] w-[280px] rounded-[28px] bg-gradient-to-br from-[#f57e17] via-[#e96c10] to-[#c2410c] shadow-[0_24px_60px_rgba(245,126,23,0.3)] sm:h-[310px] sm:w-[310px]">
              <div className="absolute inset-x-0 bottom-0 top-[-46px] overflow-hidden rounded-b-[28px]">
                <Image
                  src="/asset/hero/Hero-Image.png"
                  alt="Inforisen affiliate partner"
                  fill
                  sizes="310px"
                  className="scale-110 object-cover object-top"
                />
              </div>
            </div>

            {/* Top-right 3-node affiliate network triangle */}
            <svg
              className="animate-float-slow absolute right-2 top-3 h-28 w-28 drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)] sm:right-4"
              viewBox="0 0 120 120"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M60 28L30 84H90L60 28Z"
                stroke="#ffffff"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              {[
                { cx: 60, cy: 28 },
                { cx: 30, cy: 84 },
                { cx: 90, cy: 84 },
              ].map((node, i) => (
                <g key={i}>
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r="16"
                    fill="#fbbf24"
                    stroke="#a855f7"
                    strokeWidth="2.5"
                  />
                  <circle cx={node.cx} cy={node.cy - 3} r="4.5" fill="#fef3c7" />
                  <path
                    d={`M${node.cx - 7} ${node.cy + 9}c1.5-3.5 12.5-3.5 14 0`}
                    stroke="#fef3c7"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </svg>

            {/* Bottom-left 3D control console widget */}
            <div className="absolute bottom-2 left-2 grid h-28 w-28 grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-gradient-to-br from-[#2a3132] to-[#131718] p-3.5 shadow-[0_20px_40px_rgba(0,0,0,0.65)] sm:left-4">
              <div className="col-span-2 flex items-center gap-1.5">
                <span className="h-2.5 flex-1 rounded-full bg-gradient-to-r from-[#ff7f32] to-[#fbbf24]" />
              </div>
              <span className="h-4 w-4 place-self-center rounded-full bg-[#fbbf24]" />
              <div className="col-span-3 flex items-center justify-between">
                <div className="flex flex-col gap-1.5">
                  <span className="h-1.5 w-4 rounded-full bg-[#ff7f32]" />
                  <span className="h-1.5 w-4 rounded-full bg-[#ff7f32]" />
                </div>
                <span className="h-8 w-8 rounded-full bg-gradient-to-b from-[#ff8b44] to-[#ea580c] shadow-[0_4px_12px_rgba(234,88,12,0.5)]" />
                <div className="flex flex-col gap-1.5">
                  <span className="h-1.5 w-4 rounded-full bg-[#4ade80]" />
                  <span className="h-1.5 w-4 rounded-full bg-[#4ade80]" />
                </div>
              </div>
              <span className="h-2 w-5 self-center rounded-full bg-[#f97316]" />
              <span className="h-3.5 w-3.5 place-self-center rounded-full bg-[#fb923c]" />
              <span className="h-3.5 w-3.5 place-self-center rounded-full bg-[#fb923c]" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
