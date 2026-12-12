"use client";

import { useState } from "react";

export default function OrangeAccordion({ items, keyField = "title" }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-1">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const heading = item[keyField] ?? item.question ?? item.title;
        const body = item.description ?? item.answer;

        return (
          <div
            key={heading}
            className={`transition-all duration-300 ${
              isOpen
                ? "mb-2 rounded-xl bg-gradient-to-b from-[#ef681d] to-[#dd5411] p-5 shadow-[0_14px_34px_rgba(234,88,12,0.28)] sm:p-6"
                : "border-b border-white/[0.1] px-2 py-4"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
            >
              <span
                className={`text-[15px] font-semibold sm:text-[16px] ${
                  isOpen ? "text-white" : "text-[#ede6e3]"
                }`}
              >
                {heading}
              </span>

              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-[5px] text-sm font-bold transition-colors ${
                  isOpen
                    ? "bg-white text-[#e95713]"
                    : "bg-[#ff7f32] text-white"
                }`}
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>

            {isOpen && (
              <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-white/95">
                {body}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
