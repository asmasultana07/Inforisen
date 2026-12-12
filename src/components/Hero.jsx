"use client";

import Image from "next/image";
import { LockIcon } from "./ui/SectionPrimitives";

export default function Hero({ onOpenModal }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-black pt-6 md:h-[620px] md:pt-0"
    >
      {/* Background layered globe, orange ring, vertical pill mask & edge vignette */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/asset/hero/Mask group.png"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        <Image
          src="/asset/hero/Ellipse 1113.png"
          alt=""
          width={1632}
          height={929}
          preload
          className="animate-pulse-glow absolute left-1/2 top-[-30%] h-auto w-[960px] max-w-none -translate-x-1/2 opacity-50 md:top-[-40%] md:w-[1260px]"
        />
        <Image
          src="/asset/hero/Vector.png"
          alt=""
          width={1260}
          height={753}
          preload
          className="absolute left-1/2 top-[10%] h-auto w-[820px] max-w-none -translate-x-1/2 opacity-50 md:top-[4%] md:w-[1040px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,transparent_0%,rgba(0,0,0,0.28)_48%,#000_82%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-b from-transparent to-black" />
      </div>

      <div className="relative z-10 mx-auto grid w-[calc(100%-32px)] max-w-[1160px] grid-cols-1 items-center gap-8 md:h-full md:grid-cols-[48%_52%] md:gap-4">
        <div className="relative z-20 pt-8 pb-4 md:py-0">
          <span className="mb-4 inline-flex rounded-full border border-[#FF8B44]/65 bg-black/55 px-3 py-1 text-[10.5px] font-bold tracking-wide text-[#ff9e55] shadow-[0_0_20px_rgba(255,139,68,0.16)]">
            World&apos;s #1 SMM PANEL
          </span>

          <h1 className="m-0 max-w-[540px] text-[36px] leading-[1.06] font-extrabold tracking-[-1.2px] text-[#F7F2F2] sm:text-[44px] lg:text-[48px]">
            World&apos;s Best and{" "}
            <span className="block text-[#ff7f32]">Cheapest SMM Panel</span>
            Services Provider
          </h1>

          <p className="mt-4 mb-0 max-w-[500px] text-[13.5px] leading-[1.6] text-[#ddd4d1] sm:text-[14px]">
            4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting
            at $0.01/1K. Orders begin in 1 minute.
          </p>
          <p className="mt-1.5 mb-0 text-[12.5px] leading-[1.55] text-[#c9bebd] sm:text-[13px]">
            Special Offer: Deposit $100 and get a 5% Bonus instantly.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenModal?.("signin")}
              className="flex h-[44px] w-[156px] cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#ffb480]/30 bg-gradient-to-b from-[#ff9a5c] to-[#f17138] text-[14px] font-semibold text-white shadow-[0_10px_28px_rgba(245,113,49,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_14px_34px_rgba(245,113,49,0.48)]"
            >
              <LockIcon className="h-3.5 w-3.5" />
              <span>Sign In</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal?.("signup")}
              className="h-[44px] w-[184px] cursor-pointer rounded-[10px] border border-[#ff8b44]/40 bg-black/50 text-[14px] font-semibold text-[#F7F2F2] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff8b44]/75 hover:bg-white/[0.06]"
            >
              Create An Account
            </button>
          </div>
        </div>

        <div className="relative mx-auto h-[380px] w-full max-w-[540px] self-end sm:h-[460px] md:h-[560px] md:max-w-none">
          <Image
            src="/asset/hero/Hero-Image.png"
            alt="Inforisen SMM panel growth illustration"
            fill
            sizes="(max-width: 768px) 94vw, 560px"
            preload
            className="animate-float-slow object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
