"use client";

import { useEffect, useState } from "react";

export default function AuthModal({ modalState, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!modalState) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalState, onClose]);

  if (!modalState) return null;

  const { mode, context } = modalState;
  const isContact = mode === "contact";
  const isBlog = mode === "blog";
  const isSignin = mode === "signin";

  const title = isBlog
    ? context || "Inforisen Blog"
    : isContact
    ? "Contact Our 24/7 Support Team"
    : isSignin
    ? "Sign In to Inforisen"
    : "Create Your Free SMM Account";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[440px] rounded-2xl border border-[#ff8b44]/40 bg-[#110f0e] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-[#c7bfc0] transition-colors hover:text-white"
        >
          ✕
        </button>

        <span className="inline-flex rounded-full border border-[#ff8b44]/40 bg-[#1a1310] px-3 py-0.5 text-[10.5px] font-semibold text-[#ff9e55]">
          {context ? context : "Inforisen SMM Panel"}
        </span>

        <h3 className="mt-3 mb-0 text-[20px] font-bold text-[#F7F2F2]">
          {title}
        </h3>

        {isBlog ? (
          <div className="mt-4 space-y-3 text-[13px] leading-[1.65] text-[#bdb5b3]">
            <p className="m-0">
              Inforisen publishes practical guides on wholesale social media
              marketing, drip-feed delivery strategies, API automation, and
              regional payment setup across 20+ countries.
            </p>
            <p className="m-0">
              Ready to explore live pricing starting at $0.01/1K across 4,562+
              services?
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 h-11 w-full cursor-pointer rounded-xl bg-gradient-to-b from-[#ff9a5c] to-[#f17138] text-sm font-semibold text-white"
            >
              Back to Landing Page
            </button>
          </div>
        ) : submitted ? (
          <div className="mt-5 rounded-xl border border-[#ff8b44]/35 bg-[#1b1410] p-4 text-center">
            <p className="m-0 text-sm font-semibold text-[#ff9e55]">
              Request Received
            </p>
            <p className="mt-1.5 mb-0 text-xs leading-relaxed text-[#ccc4c1]">
              {isContact
                ? "Our Telegram & ticket specialists reply in under 5 minutes."
                : "Your Inforisen demo workspace is ready to explore."}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 h-10 w-full cursor-pointer rounded-lg bg-gradient-to-b from-[#ff9a5c] to-[#f17138] text-xs font-semibold text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mt-5 space-y-3.5"
          >
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#d4ccca]">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="h-10 w-full rounded-lg border border-white/15 bg-black/60 px-3 text-sm text-white placeholder-[#6f6866] focus:border-[#ff8b44] focus:outline-none"
              />
            </div>

            {isContact ? (
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#d4ccca]">
                  Message
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tell us about your campaign or child panel inquiry..."
                  className="w-full rounded-lg border border-white/15 bg-black/60 p-3 text-sm text-white placeholder-[#6f6866] focus:border-[#ff8b44] focus:outline-none"
                />
              </div>
            ) : (
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#d4ccca]">
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="h-10 w-full rounded-lg border border-white/15 bg-black/60 px-3 text-sm text-white placeholder-[#6f6866] focus:border-[#ff8b44] focus:outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              className="mt-2 h-11 w-full cursor-pointer rounded-xl bg-gradient-to-b from-[#ff9a5c] to-[#f17138] text-sm font-semibold text-white shadow-[0_8px_24px_rgba(245,113,49,0.34)] transition-all hover:brightness-105"
            >
              {isContact
                ? "Send Message"
                : isSignin
                ? "Sign In"
                : "Create Account"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
