"use client";

import { Reveal, SectionHeader } from "./ui/SectionPrimitives";

function FiveStars() {
  return (
    <div className="mt-4 flex items-center justify-center gap-1.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className="h-4 w-4 fill-[#ff7f32]"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function TrustBadges() {
  return (
    <section className="relative overflow-hidden bg-black py-16 sm:py-20">
      {/* Diagonal glowing beams matching kUSER.PNG */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[360px] w-[900px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,127,50,0.22)_0%,rgba(120,53,15,0.12)_45%,transparent_75%)] blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1040px]">
        <Reveal>
          <SectionHeader badge="Why Choose Us" title="Why Users Choose Us?" />
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* Google */}
            <div className="group flex flex-col items-center justify-center rounded-2xl border border-[#ff8b44]/35 bg-white/[0.03] px-6 py-10 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#ff8b44]/70">
              <div className="text-[36px] font-medium tracking-[-1px] select-none">
                <span className="text-[#4285F4]">G</span>
                <span className="text-[#EA4335]">o</span>
                <span className="text-[#FBBC05]">o</span>
                <span className="text-[#4285F4]">g</span>
                <span className="text-[#34A853]">l</span>
                <span className="text-[#EA4335]">e</span>
              </div>
              <FiveStars />
            </div>

            {/* Trustpilot */}
            <div className="group flex flex-col items-center justify-center rounded-2xl border border-[#ff8b44]/35 bg-white/[0.03] px-6 py-10 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#ff8b44]/70">
              <div className="flex items-center gap-2 select-none">
                <svg className="h-9 w-9 fill-[#00B67A]" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2l2.9 6.8L22 9.7l-5.3 4.8L18.2 22 12 18.2 5.8 22l1.5-7.5L2 9.7l7.1-.9L12 2z" />
                </svg>
                <span className="text-[28px] font-bold tracking-tight text-white">
                  Trustpilot
                </span>
              </div>
              <FiveStars />
            </div>

            {/* Facebook */}
            <div className="group flex flex-col items-center justify-center rounded-2xl border border-[#ff8b44]/35 bg-white/[0.03] px-6 py-10 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#ff8b44]/70">
              <div className="text-[32px] font-bold tracking-[-1px] text-[#1877F2] select-none">
                facebook
              </div>
              <FiveStars />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
