"use client";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { Button } from "@/components/ui/buttons/button";
import { Hl } from "@/lib/highlight";
import type { HomeTextConfig } from "../types";
import { HomeHeroScene } from "../components/HomeHeroScene";

type HeroSectionProps = {
  text: HomeTextConfig["heroMain"];
};

/** 교육용 작품 vs 상용 서비스·제품 */
function Contrast({ contrast }: { contrast: HomeTextConfig["heroMain"]["contrast"] }) {
  return (
    <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-[1fr_auto_1.2fr] sm:items-stretch">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="mb-2 text-xs font-semibold text-white/40">{contrast.before.label}</div>
        <ul className="space-y-1.5">
          {contrast.before.items.map((t) => (
            <li key={t} className="flex items-start gap-2 text-sm text-white/40">
              <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/25" />
              <span className="line-through decoration-white/20">
                <Hl text={t} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center justify-center text-2xl font-black text-violet-300">
        <span className="rotate-90 sm:rotate-0">→</span>
      </div>
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.07] p-4">
        <div className="mb-2 text-xs font-bold text-emerald-300">{contrast.after.label}</div>
        <ul className="space-y-1.5">
          {contrast.after.items.map((t) => (
            <li key={t} className="flex items-start gap-2 text-sm font-medium text-white">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span>
                <Hl text={t} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function HeroSection({ text }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gray-950">
      <div className="ai-glow pointer-events-none absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-violet-600/20 blur-[120px]" />
      <div
        className="ai-glow pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-cyan-500/15 blur-[100px]"
        style={{ animationDelay: "2s" }}
      />
      <div className="ai-grid-bg pointer-events-none absolute inset-0 opacity-30" />
      <div className="star-field pointer-events-none absolute inset-0" />

      <div className="container relative mx-auto px-4 pb-20 pt-14 md:pt-16">
        <div className="mx-auto max-w-5xl text-center">
          <div className="hero-slide-up mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 font-mono text-xs tracking-wide text-violet-300 md:text-sm">
            <span className="ai-blink h-1.5 w-1.5 rounded-full bg-violet-400" />
            {text.badge}
          </div>

          <h1
            className="hero-slide-up mb-5 break-keep text-[2rem] font-extrabold leading-tight text-white sm:text-4xl md:text-5xl xl:text-6xl"
            style={{ animationDelay: "0.1s" }}
          >
            <Hl text={text.titleTop} />
            <br />
            <span className="ai-gradient-text">{text.titleBottom}</span>
          </h1>

          <p
            className="hero-slide-up mx-auto mb-7 max-w-2xl break-keep text-base leading-relaxed text-white/60 md:text-lg"
            style={{ animationDelay: "0.2s" }}
          >
            <Hl text={text.subtitle} />
          </p>

          <div
            className="hero-slide-up mb-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
            style={{ animationDelay: "0.3s" }}
          >
            <Button
              size="lg"
              className="group bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400 px-8 text-white shadow-xl shadow-violet-500/30 hover:shadow-violet-500/50"
              asChild
            >
              <Link href={text.primaryCta.href}>
                {text.primaryCta.label}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 bg-transparent px-8 text-white hover:bg-white/10" asChild>
              <Link href={text.secondaryCta.href}>{text.secondaryCta.label}</Link>
            </Button>
          </div>
        </div>

        <div className="hero-slide-up mx-auto max-w-5xl" style={{ animationDelay: "0.45s" }}>
          <HomeHeroScene className="mx-auto h-auto w-full" />
        </div>

        <div className="hero-slide-up mt-10" style={{ animationDelay: "0.6s" }}>
          <Contrast contrast={text.contrast} />
        </div>
      </div>

      <div className="absolute -bottom-1 left-0 right-0 h-24 bg-gradient-to-t from-gray-950 to-transparent" />
    </section>
  );
}
