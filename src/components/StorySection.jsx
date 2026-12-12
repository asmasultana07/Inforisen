"use client";

import {
  PrimaryCtaButton,
  Reveal,
  SectionHeader,
} from "./ui/SectionPrimitives";

export default function StorySection({ onOpenModal }) {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24">
      {/* Diagonal warm light rays from top right matching gSTORY.PNG */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-20 -top-24 h-[480px] w-[520px] rotate-[28deg] bg-gradient-to-b from-[#ff7f32]/16 via-[#ff7f32]/4 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto grid w-[calc(100%-32px)] max-w-[1160px] grid-cols-1 items-center gap-12 lg:grid-cols-[48%_52%]">
        <Reveal>
          <SectionHeader
            align="left"
            badge="SMM Panel Services Provider"
            title={
              <>
                The Story Behind{" "}
                <span className="text-[#ff7f32]">Inforisen</span>
              </>
            }
          />

          <div className="mt-5 space-y-4 text-[13.5px] leading-[1.68] text-[#bcb4b1]">
            <p className="m-0">
              Inforisen started in 2020 after our founder experienced overpriced
              panels, frequent scams, slow delivery, and poor refunds firsthand.
              So we built what the market was missing.
            </p>
            <p className="m-0">
              Today, a team of 10 runs the platform 24/7, delivering 2.4M+
              orders across 20+ countries, including the USA, UK, India,
              Thailand, Philippines, and Nigeria. We never ask for your password
              or bank details. Our Trade License is publicly listed, and every
              transaction runs through verified payment gateways.
            </p>
            <p className="m-0">
              We exist because resellers, creators, and businesses deserve a
              panel they can actually trust.
            </p>
          </div>

          <div className="mt-7">
            <PrimaryCtaButton
              icon="lock"
              onClick={() => onOpenModal?.("signup")}
              className="px-6"
            >
              Sign Up for Free
            </PrimaryCtaButton>
          </div>
        </Reveal>

        {/* Right concentric Bitcoin emblem matching gSTORY.PNG */}
        <Reveal delay={120}>
          <div className="relative mx-auto flex h-[340px] w-full max-w-[440px] items-center justify-center sm:h-[400px]">
            {/* Subtle dark grid behind center */}
            <div
              className="pointer-events-none absolute inset-6 opacity-25"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
                backgroundSize: "26px 26px",
                maskImage:
                  "radial-gradient(circle at center, black 35%, transparent 75%)",
              }}
              aria-hidden="true"
            />

            {/* 4 concentric amber/orange rings */}
            <div className="absolute h-[350px] w-[350px] rounded-full border border-[#ff7f32]/20 sm:h-[390px] sm:w-[390px]" />
            <div className="absolute h-[290px] w-[290px] rounded-full border border-[#ff7f32]/30 bg-[#ff7f32]/[0.02] sm:h-[325px] sm:w-[325px]" />
            <div className="absolute h-[232px] w-[232px] rounded-full border border-[#ff7f32]/40 bg-[#ff7f32]/[0.03] sm:h-[260px] sm:w-[260px]" />
            <div className="animate-pulse-glow absolute h-[176px] w-[176px] rounded-full border border-[#ff7f32]/50 bg-[#ff7f32]/[0.05] sm:h-[196px] sm:w-[196px]" />

            {/* Core orange circle with tilted B */}
            <div className="animate-float-slow relative z-10 grid h-[136px] w-[136px] place-items-center rounded-full bg-gradient-to-br from-[#ff882e] to-[#f46414] shadow-[0_0_55px_rgba(255,119,28,0.45)] sm:h-[154px] sm:w-[154px]">
              <svg
                className="h-20 w-20 rotate-[12deg] fill-white sm:h-24 sm:w-24"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M14.2 11.4c1.2-.5 2-1.5 2-2.9 0-2.1-1.6-3.3-4.2-3.5V3h-1.8v2H8.8V3H7v2H4.5v1.9h1.2c.6 0 .8.3.8.8v8.6c0 .5-.2.8-.8.8H4.5V19H7v2h1.8v-2h1.4v2H12v-2c2.9-.2 4.8-1.4 4.8-3.8 0-1.9-1-3.2-2.6-3.8zM9.2 7h2.4c1.3 0 2.1.6 2.1 1.7s-.8 1.8-2.1 1.8H9.2V7zm2.8 10H9.2v-4.2H12c1.6 0 2.5.7 2.5 2.1S13.6 17 12 17z" />
              </svg>
            </div>

            {/* Top-right curly orange arrow */}
            <svg
              className="absolute right-4 top-5 h-14 w-16 stroke-[#ff8b44] fill-none"
              viewBox="0 0 80 60"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M68 12C54 6 42 18 46 28c4 9 14 4 12-5-2-9-19-10-42 6" />
              <path d="M24 20l-9 9 12 2" />
            </svg>

            {/* Bottom-left curly orange arrow */}
            <svg
              className="absolute bottom-5 left-4 h-14 w-16 stroke-[#ff8b44] fill-none"
              viewBox="0 0 80 60"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 42C24 52 38 42 35 30c-3-10-13-4-10 6 3 10 21 10 42-6" />
              <path d="M58 29l10 1-5 10" />
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
