"use client";

import { useEffect, useRef, useState } from "react";

export function SparkleCluster({ align = "center" }) {
  return (
    <div
      className={`mb-2.5 flex items-center gap-1.5 ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
      aria-hidden="true"
    >
      <span className="h-1 w-1 rounded-full bg-white/75" />
      <svg className="h-2.5 w-2.5 fill-white/85" viewBox="0 0 24 24">
        <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2Z" />
      </svg>
      <svg className="h-4 w-4 fill-white" viewBox="0 0 24 24">
        <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2Z" />
      </svg>
      <svg className="h-2.5 w-2.5 fill-white/85" viewBox="0 0 24 24">
        <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2Z" />
      </svg>
      <span className="h-1 w-1 rounded-full bg-white/75" />
    </div>
  );
}

export function SectionPill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#ff8b44]/35 bg-[#1a1310]/90 px-3.5 py-1 text-[11px] font-medium tracking-wide text-[#ff9e55] shadow-[0_0_20px_rgba(255,127,50,0.08)]">
      {children}
    </span>
  );
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  showSparkles = true,
  className = "",
}) {
  const isCentered = align === "center";
  return (
    <div
      className={`${
        isCentered ? "mx-auto text-center" : "text-left"
      } ${className}`}
    >
      {showSparkles && <SparkleCluster align={align} />}
      {badge && (
        <div className="mb-3.5">
          <SectionPill>{badge}</SectionPill>
        </div>
      )}
      <h2 className="m-0 text-[28px] leading-[1.2] font-bold tracking-[-0.02em] text-[#F7F2F2] sm:text-[34px] lg:text-[36px]">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3.5 mb-0 text-[13px] leading-[1.6] text-[#a9a1a0] sm:text-[14px] ${
            isCentered ? "mx-auto max-w-[660px]" : "max-w-[500px]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function ArrowUpRightIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function LockIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
    </svg>
  );
}

export function PrimaryCtaButton({
  children,
  onClick,
  href,
  icon = "arrow",
  className = "",
}) {
  const baseClass = `group inline-flex h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#ffb480]/30 bg-gradient-to-b from-[#ff9a5c] to-[#f17138] px-6 text-[13.5px] font-semibold text-white shadow-[0_8px_28px_rgba(245,113,49,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_12px_34px_rgba(245,113,49,0.48)] active:translate-y-0 ${className}`;

  const iconEl =
    icon === "lock" ? (
      <LockIcon className="h-3.5 w-3.5" />
    ) : icon === "arrow" ? (
      <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    ) : null;

  if (href) {
    return (
      <a href={href} className={baseClass}>
        {icon === "lock" && iconEl}
        <span>{children}</span>
        {icon === "arrow" && iconEl}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {icon === "lock" && iconEl}
      <span>{children}</span>
      {icon === "arrow" && iconEl}
    </button>
  );
}

export function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
