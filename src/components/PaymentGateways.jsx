"use client";

import Image from "next/image";
import { EPS_METHODS, PAYSTATION_METHODS } from "@/data/landingData";
import { Reveal } from "./ui/SectionPrimitives";

function GatewayLogo({ id, label }) {
  switch (id) {
    case "visa":
      return (
        <span className="text-[17px] font-black tracking-tight text-[#1e60d5] italic">
          VISA
        </span>
      );
    case "mastercard":
      return (
        <span className="flex items-center">
          <span className="h-5 w-5 rounded-full bg-[#eb001b]" />
          <span className="-ml-2 h-5 w-5 rounded-full bg-[#f79e1b]/95" />
        </span>
      );
    case "amex":
      return (
        <span className="text-center text-[9.5px] leading-[1.1] font-extrabold tracking-tight text-[#38bdf8]">
          AMERICAN
          <br />
          EXPRESS
        </span>
      );
    case "unionpay":
      return (
        <span className="rounded bg-gradient-to-r from-[#e21836] via-[#00447c] to-[#007b84] px-2 py-0.5 text-[9.5px] font-bold text-white">
          UnionPay
        </span>
      );
    case "bkash":
      return (
        <span className="text-[13px] font-extrabold tracking-tight text-[#e2136e]">
          বিকাশ
        </span>
      );
    case "nagad":
      return (
        <span className="text-[13px] font-extrabold tracking-tight text-[#f36f21]">
          নগদ
        </span>
      );
    case "rocket":
      return (
        <span className="text-[12.5px] font-extrabold tracking-tight text-[#a855f7]">
          রকেট
        </span>
      );
    case "upay":
      return (
        <span className="rounded bg-white px-2 py-0.5 text-[11px] font-black text-[#005aaa]">
          upay
        </span>
      );
    case "okwallet":
      return (
        <span className="text-[14px] font-black tracking-tight text-[#facc15]">
          ok
        </span>
      );
    case "tap":
      return (
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#ef4444] text-[10px] font-bold text-white ring-2 ring-[#22c55e]">
          tap
        </span>
      );
    case "islamic":
      return (
        <span className="rounded bg-white px-1.5 py-0.5 text-[8.5px] font-bold text-[#0f766e]">
          Islamic
        </span>
      );
    case "cellfin":
      return (
        <span className="rounded bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#16a34a]">
          CellFin
        </span>
      );
    case "mtb":
      return (
        <span className="text-[13px] font-black tracking-tight text-[#ef4444]">
          MTB
        </span>
      );
    case "citytouch":
      return (
        <span className="rounded bg-[#dc2626] px-1.5 py-0.5 text-[9.5px] font-bold text-white">
          citytouch
        </span>
      );
    case "dmoney":
      return (
        <span className="text-[11px] font-bold text-[#fbbf24]">Dmoney</span>
      );
    case "mcash":
      return (
        <span className="text-[12px] font-extrabold text-[#22c55e]">MCash</span>
      );
    case "meghnapay":
      return (
        <span className="text-center text-[10px] leading-tight font-bold text-[#38bdf8]">
          meghna
          <span className="block text-[11px] font-extrabold">pay</span>
        </span>
      );
    default:
      return (
        <span className="flex items-center gap-1 text-[10px] font-bold text-[#e5e7eb]">
          <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-r from-[#22c55e] via-[#ef4444] to-[#3b82f6]" />
          <span>{label}</span>
        </span>
      );
  }
}

export default function PaymentGateways() {
  return (
    <section className="relative overflow-hidden bg-black py-16 sm:py-20">
      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1040px] space-y-12">
        {/* Verified by PayStation box */}
        <Reveal>
          <div className="relative rounded-2xl border border-[#ff8b44]/40 bg-[#080707] px-5 pt-9 pb-6 shadow-[0_18px_50px_rgba(0,0,0,0.65)] sm:px-7">
            <div className="absolute -top-5 left-7 flex items-center gap-2 bg-black px-3 py-0.5">
              <div className="grid h-8 w-8 place-items-center rounded-lg border border-[#a855f7]/50 bg-[#1a1026] text-[12px] font-black text-[#a855f7]">
                P
              </div>
              <div className="leading-none">
                <span className="block text-[9.5px] font-medium text-[#b4adc0]">
                  Verified by
                </span>
                <span className="text-[18px] font-extrabold tracking-tight text-[#7c3aed]">
                  Pay<span className="text-[10px] font-semibold text-[#94a3b8]">station</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {PAYSTATION_METHODS.map((method) => (
                <div
                  key={method.id}
                  title={method.label}
                  className="flex h-[54px] items-center justify-center rounded-lg border border-[#ff8b44]/25 bg-[#0e0b0a] px-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff8b44]/70"
                >
                  <GatewayLogo id={method.id} label={method.label} />
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Pay With EPS box */}
        <Reveal delay={100}>
          <div className="relative rounded-2xl border border-[#ff8b44]/40 bg-[#080707] px-5 pt-9 pb-6 shadow-[0_18px_50px_rgba(0,0,0,0.65)] sm:px-7">
            <div className="absolute -top-5 left-7 flex items-center bg-black px-3 py-0.5">
              <Image
                src="/asset/icon/Group 2085665111.png"
                alt="Pay With EPS"
                width={156}
                height={38}
                className="h-9 w-auto object-contain"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {EPS_METHODS.map((method) => (
                <div
                  key={method.id}
                  title={method.label}
                  className="flex h-[54px] items-center justify-center rounded-lg border border-[#ff8b44]/25 bg-[#0e0b0a] px-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff8b44]/70"
                >
                  <GatewayLogo id={method.id} label={method.label} />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
