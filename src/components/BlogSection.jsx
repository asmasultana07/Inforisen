"use client";

import { BLOG_POSTS } from "@/data/landingData";
import {
  ArrowUpRightIcon,
  PrimaryCtaButton,
  Reveal,
  SectionHeader,
} from "./ui/SectionPrimitives";

function BlogArtwork({ variant }) {
  if (variant === "brain") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#6d83f2] via-[#8b7be8] to-[#b993d6]">
        <div className="absolute -right-6 -top-8 h-36 w-36 rounded-full bg-[#fde68a]/65 blur-2xl" />
        <div className="absolute -bottom-8 -left-6 h-36 w-36 rounded-full bg-[#38bdf8]/45 blur-2xl" />
        <svg
          className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_14px_24px_rgba(30,27,75,0.45)]"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="brainGrad" x1="0" y1="0" x2="120" y2="120">
              <stop offset="0%" stopColor="#e0e7ff" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
          </defs>
          <path
            d="M44 26c-12 0-22 10-22 22 0 4 1 8 3 11-5 4-7 10-5 17 2 8 10 14 19 14h18V28c-4-1-8-2-13-2zm32 0c-5 0-9 1-13 2v62h18c9 0 17-6 19-14 2-7 0-13-5-17 2-3 3-7 3-11 0-12-10-22-22-22z"
            fill="url(#brainGrad)"
          />
          <path
            d="M35 45c6-4 14-2 16 4M32 62c8-2 15 2 16 8M85 45c-6-4-14-2-16 4M88 62c-8-2-15 2-16 8"
            stroke="#c7d2fe"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  if (variant === "cubes") {
    return (
      <div className="relative flex h-full w-full items-center justify-center gap-4 overflow-hidden bg-gradient-to-br from-[#f3d4f7] via-[#e9d5ff] to-[#dbeafe]">
        <div className="h-14 w-14 rotate-6 rounded-2xl border-4 border-[#f9a8d4] bg-gradient-to-br from-[#fbcfe8] to-[#f472b6]/45 shadow-[0_14px_24px_rgba(192,132,252,0.3)]" />
        <div className="grid h-16 w-16 -translate-y-1.5 place-items-center rounded-2xl bg-gradient-to-br from-[#fce7f3] to-[#f9a8d4] shadow-[0_18px_28px_rgba(168,85,247,0.28)]">
          <div className="h-7 w-7 rounded-full bg-gradient-to-b from-[#92400e] to-[#f59e0b]" />
        </div>
        <div className="h-14 w-14 -rotate-6 rounded-2xl border-4 border-[#fbcfe8] bg-gradient-to-br from-[#fef3c7]/80 to-[#f9a8d4]/60 shadow-[0_14px_24px_rgba(192,132,252,0.3)]" />
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#a855f7] via-[#7c3aed] to-[#38bdf8]">
      <div className="absolute inset-x-0 top-1/2 h-[1px] bg-white/30" />
      <svg
        className="h-28 w-24 drop-shadow-[0_16px_28px_rgba(30,41,59,0.45)]"
        viewBox="0 0 100 120"
        fill="none"
        aria-hidden="true"
      >
        <polygon points="50,10 85,62 50,82" fill="#e0f2fe" fillOpacity="0.92" />
        <polygon points="50,10 15,62 50,82" fill="#f0abfc" fillOpacity="0.88" />
        <polygon points="50,82 85,62 50,112" fill="#38bdf8" fillOpacity="0.9" />
        <polygon points="50,82 15,62 50,112" fill="#c084fc" fillOpacity="0.9" />
      </svg>
    </div>
  );
}

export default function BlogSection({ onOpenModal }) {
  return (
    <section
      id="blog"
      className="relative overflow-hidden bg-black py-20 sm:py-24"
    >
      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1160px]">
        <Reveal>
          <SectionHeader
            badge="Our Blogs"
            title={
              <>
                Recently Posted <span className="text-[#ff7f32]">Blog</span>
              </>
            }
            subtitle="This section addresses frequently asked questions to help you better understand our services, timelines, and how we deliver consistent, high-quality results."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {BLOG_POSTS.map((post, idx) => (
            <Reveal key={post.title} delay={idx * 80}>
              <article className="group flex h-full flex-col">
                <div className="relative h-[205px] w-full overflow-hidden rounded-2xl border border-white/[0.08] shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                    <BlogArtwork variant={post.variant} />
                  </div>
                  <span className="absolute right-3.5 bottom-3.5 rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold text-[#d9621d] shadow-md">
                    {post.tag}
                  </span>
                </div>

                <div className="mt-4 flex flex-1 flex-col">
                  <time className="text-[11.5px] font-medium text-[#ff7f32]">
                    {post.date}
                  </time>
                  <h3 className="mt-2 mb-0 text-[16px] leading-[1.4] font-semibold text-[#F7F2F2] transition-colors group-hover:text-[#ff9e55]">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 mb-0 flex-1 text-[12.5px] leading-[1.6] text-[#9b9391]">
                    {post.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenModal?.("blog", post.title)}
                    className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 text-[12.5px] font-semibold text-[#ff7f32] transition-colors hover:text-[#ff9e55]"
                  >
                    <span>Read More</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-11 flex justify-center">
          <PrimaryCtaButton
            onClick={() => onOpenModal?.("blog", "All Inforisen Blog Posts")}
            className="px-7"
          >
            View Our All Blog Post
          </PrimaryCtaButton>
        </div>
      </div>
    </section>
  );
}
