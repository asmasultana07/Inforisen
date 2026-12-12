"use client";

import { PrimaryCtaButton, Reveal, SectionHeader } from "./ui/SectionPrimitives";

function OrbitPaymentBadge({ type }) {
  switch (type) {
    case "amex":
      return (
        <span className="grid h-8 w-8 place-items-center rounded bg-[#1d6fb8] text-[7px] leading-tight font-extrabold text-white">
          AMERICAN
          <br />
          EXPRESS
        </span>
      );
    case "mastercard":
      return (
        <span className="flex items-center">
          <span className="h-5 w-5 rounded-full bg-[#eb001b]" />
          <span className="-ml-2 h-5 w-5 rounded-full bg-[#f79e1b]/90" />
        </span>
      );
    case "visa":
      return (
        <span className="text-[12px] font-black tracking-tight text-[#1a1f71] italic">
          VISA
        </span>
      );
    case "unionpay":
      return (
        <span className="flex h-6 w-9 items-center justify-center rounded bg-gradient-to-r from-[#e21836] via-[#00447c] to-[#007b84] px-1 text-[6.5px] font-bold text-white">
          UnionPay
        </span>
      );
    case "bkash":
      return (
        <span className="text-[10.5px] font-extrabold tracking-tight text-[#d12053]">
          bKash
        </span>
      );
    case "nagad":
      return (
        <span className="text-[10.5px] font-extrabold tracking-tight text-[#f05a28]">
          নগদ
        </span>
      );
    case "upay":
      return (
        <span className="flex flex-col items-center leading-none">
          <span className="text-[10px] font-black text-[#005aaa]">U</span>
          <span className="text-[7px] font-bold text-[#f7b500]">upay</span>
        </span>
      );
    default:
      return (
        <span className="text-[9px] font-extrabold tracking-tight text-[#0d9488]">
          Pay
        </span>
      );
  }
}

const orbitNodes = [
  { type: "amex", label: "American Express", pos: "left-[21%] top-[6%]" },
  { type: "mastercard", label: "Mastercard", pos: "right-[21%] top-[6%]" },
  { type: "pay", label: "Pay Station", pos: "left-1/2 top-[22%] -translate-x-1/2" },
  { type: "bkash", label: "bKash", pos: "left-[32%] top-[51%]" },
  { type: "nagad", label: "Nagad", pos: "right-[32%] top-[51%]" },
  { type: "visa", label: "Visa", pos: "left-[10%] bottom-[13%]" },
  { type: "unionpay", label: "UnionPay", pos: "left-1/2 bottom-[2%] -translate-x-1/2" },
  { type: "upay", label: "Upay", pos: "right-[10%] bottom-[13%]" },
];

export default function PaymentOrbit({ onOpenModal }) {
  return (
    <section
      id="payment-methods"
      className="relative overflow-hidden bg-black py-20 sm:py-24"
    >
      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1160px]">
        <Reveal>
          <SectionHeader
            badge="Payment Methods"
            title={
              <>
                <span className="block text-[#ff7f32]">
                  10+ Payment Methods Available
                </span>
                For International User and Local Users
              </>
            }
            subtitle="Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPay — all accepted. Every transaction is verified through Pay Station and EPS gateways."
          />

          <div className="mt-7 flex justify-center">
            <PrimaryCtaButton
              onClick={() => onOpenModal?.("signup")}
              className="px-7"
            >
              Create An Account
            </PrimaryCtaButton>
          </div>
        </Reveal>

        {/* 3D Perspective Orbital Stage matching ePAYMENT.PNG */}
        <Reveal delay={140}>
          <div className="relative mx-auto mt-12 h-[300px] w-full max-w-[780px] sm:h-[360px]">
            {/* Ambient core glow */}
            <div
              className="pointer-events-none absolute left-1/2 top-[20%] h-40 w-[440px] -translate-x-1/2 rounded-full bg-[#ff7f32]/15 blur-3xl"
              aria-hidden="true"
            />

            {/* Outer ellipse */}
            <div className="absolute inset-x-[4%] bottom-[8%] top-[14%] rounded-[50%] border border-white/[0.08] bg-gradient-to-b from-[#2b1a10]/35 via-[#17110d]/45 to-transparent shadow-[inset_0_1px_0_rgba(255,155,90,0.16)]" />

            {/* Middle ellipse */}
            <div className="absolute inset-x-[14%] bottom-[18%] top-[10%] rounded-[50%] border border-white/[0.08] bg-gradient-to-b from-[#332013]/40 via-[#16100c]/45 to-transparent" />

            {/* Inner ellipse */}
            <div className="absolute inset-x-[25%] bottom-[34%] top-[6%] rounded-[50%] border border-white/[0.08] bg-gradient-to-b from-[#3a2416]/45 via-[#18110c]/50 to-transparent" />

            {/* Orbiting indicator dots */}
            <span className="animate-orbit-dot absolute left-[28%] top-[33%] h-2 w-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
            <span className="animate-orbit-dot absolute right-[37%] top-[28%] h-2 w-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
            <span className="animate-orbit-dot absolute left-[17%] top-[44%] h-2 w-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
            <span className="animate-orbit-dot absolute right-[23%] top-[53%] h-2 w-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
            <span className="animate-orbit-dot absolute left-[27%] bottom-[16%] h-2 w-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
            <span className="animate-orbit-dot absolute right-[36%] bottom-[12%] h-2 w-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />

            {/* Floating white circular payment nodes */}
            {orbitNodes.map((node, index) => (
              <div
                key={node.label}
                title={node.label}
                style={{ animationDelay: `${index * 0.35}s` }}
                className={`animate-float-slow absolute ${node.pos} grid h-12 w-12 place-items-center rounded-full border border-white/60 bg-white shadow-[0_0_24px_rgba(255,255,255,0.28)] transition-transform duration-200 hover:scale-110 sm:h-14 sm:w-14`}
              >
                <OrbitPaymentBadge type={node.type} />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
