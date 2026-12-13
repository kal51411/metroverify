"use client";

import React, { type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface OrbitCardItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeTone?: "emerald" | "cyan" | "amber" | "rose";
  metric?: string;
  icon: LucideIcon;
  onClick?: () => void;
}

export interface OrbitHeroProps {
  brand?: string;
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
  ringSeconds?: number;
  cards: OrbitCardItem[];
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<OrbitCardItem["badgeTone"]>, string> = {
  emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  cyan: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  amber: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  rose: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

const CUSTOM_EASE = [0.16, 1, 0.3, 1] as const;

export function OrbitHero({
  brand = "Legal Metrology Act, 2009 · Statutory Verification Platform",
  titleLine1 = "Verify every instrument",
  titleLine2 = "before it enters trade.",
  subtitle = "Statutory MPE tolerance determinations, live weighbridge sensor telemetry, and cryptographic Form VI certification in one unified command hub.",
  primaryCta = "Open Command Hub",
  secondaryCta = "Launch IoT Telemetry",
  ringSeconds = 46,
  cards,
  onPrimaryClick,
  onSecondaryClick,
  className,
}: OrbitHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  const orbitStyle: CSSProperties = shouldReduceMotion
    ? {}
    : {
        animation: `orbit-spin ${ringSeconds}s linear infinite`,
      };

  const counterOrbitStyle: CSSProperties = shouldReduceMotion
    ? {}
    : {
        animation: `orbit-spin-reverse ${ringSeconds}s linear infinite`,
      };

  return (
    <section
      className={cn(
        "relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-12 py-24 sm:py-28 max-w-[1400px] mx-auto",
        className
      )}
    >
      <style>{`
        @keyframes orbit-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit-spin-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .orbit-ring-group:hover .orbit-spin-target {
          animation-play-state: paused !important;
        }
      `}</style>

      {/* Subtle Grid & Radial Ambience */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 45%, rgba(14,165,233,0.16) 0%, transparent 65%),
            linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)`,
          backgroundSize: "100% 100%, 48px 48px, 48px 48px",
        }}
      />

      {/* Inward Connector Lines SVG */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25 hidden lg:block"
        viewBox="0 0 1200 760"
        fill="none"
      >
        <motion.path
          d="M120 150 L490 340"
          stroke="url(#orbitLineGrad)"
          strokeWidth="1"
          strokeDasharray="4 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: CUSTOM_EASE }}
        />
        <motion.path
          d="M1080 150 L710 340"
          stroke="url(#orbitLineGrad)"
          strokeWidth="1"
          strokeDasharray="4 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease: CUSTOM_EASE }}
        />
        <motion.path
          d="M140 620 L490 430"
          stroke="url(#orbitLineGrad)"
          strokeWidth="1"
          strokeDasharray="4 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.4, ease: CUSTOM_EASE }}
        />
        <motion.path
          d="M1060 620 L710 430"
          stroke="url(#orbitLineGrad)"
          strokeWidth="1"
          strokeDasharray="4 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.5, ease: CUSTOM_EASE }}
        />
        <defs>
          <linearGradient id="orbitLineGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center Editorial Content */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-3xl mx-auto">
        {/* Rotating Status Pill */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55, ease: CUSTOM_EASE }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-7 shadow-[0_0_24px_rgba(14,165,233,0.12)]"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[11px] sm:text-xs text-zinc-300 tracking-wider uppercase">
            {brand}
          </span>
        </motion.div>

        {/* Editorial Headline */}
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.65, delay: 0.1, ease: CUSTOM_EASE }}
          className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.05] text-[#FAFAFA] mb-6"
          style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
        >
          <span className="block">{titleLine1}</span>
          <span
            className="block italic font-normal text-cyan-300 mt-1"
            style={{ fontFamily: "'Newsreader', 'Playfair Display', Georgia, serif" }}
          >
            {titleLine2}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.2, ease: CUSTOM_EASE }}
          className="max-w-2xl text-zinc-400 text-base sm:text-lg leading-relaxed mb-9 px-2"
        >
          {subtitle}
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: CUSTOM_EASE }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16 lg:mb-20"
        >
          <motion.button
            whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
            onClick={onPrimaryClick}
            className="w-full sm:w-auto group flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-semibold text-sm transition-all shadow-[0_0_36px_rgba(14,165,233,0.35)] hover:from-cyan-400 hover:to-blue-500"
          >
            <span>{primaryCta}</span>
            <ArrowUpRight className="w-4 h-4 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>

          {secondaryCta && (
            <motion.button
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              onClick={onSecondaryClick}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#111113] border border-white/10 text-[#FAFAFA] font-medium text-sm hover:border-white/25 hover:bg-white/5 transition-all"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>{secondaryCta}</span>
            </motion.button>
          )}
        </motion.div>
      </div>

      {/* Orbiting Ring Showcase (Desktop 3D-feel ring + Mobile/Tablet clean grid) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        {/* Subtle Orbital Track Ring on Desktop */}
        <div className="hidden lg:flex items-center justify-center relative h-[360px] orbit-ring-group">
          <div className="absolute w-[640px] h-[300px] rounded-full border border-dashed border-cyan-500/20 pointer-events-none" />
          <div className="absolute w-[420px] h-[200px] rounded-full border border-white/5 pointer-events-none" />

          {/* Gentle Orbital Rotator */}
          <div
            className="orbit-spin-target relative w-[640px] h-[300px]"
            style={orbitStyle}
          >
            {cards.slice(0, 4).map((card, index) => {
              const Icon = card.icon;
              const positions = [
                "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
                "top-1/2 right-0 translate-x-1/2 -translate-y-1/2",
                "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
                "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2",
              ];
              return (
                <div
                  key={card.id}
                  className={cn("absolute w-64", positions[index % 4])}
                >
                  <div className="orbit-spin-target" style={counterOrbitStyle}>
                    <motion.button
                      type="button"
                      onClick={card.onClick}
                      whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.03 }}
                      className="w-full text-left p-4 rounded-2xl bg-[#111113]/90 backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 shadow-[0_12px_36px_rgba(0,0,0,0.6)] transition-colors group"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span
                          className={cn(
                            "font-mono text-[10px] px-2 py-0.5 rounded-full border uppercase tracking-wider truncate",
                            TONE_CLASSES[card.badgeTone || "cyan"]
                          )}
                        >
                          {card.badge}
                        </span>
                      </div>
                      <div className="font-sans font-semibold text-sm text-[#FAFAFA] group-hover:text-cyan-300 transition-colors">
                        {card.title}
                      </div>
                      <div className="text-xs text-zinc-400 mt-1 line-clamp-2">
                        {card.subtitle}
                      </div>
                      {card.metric && (
                        <div className="mt-2.5 pt-2 border-t border-white/5 font-mono text-[11px] text-zinc-300">
                          {card.metric}
                        </div>
                      )}
                    </motion.button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Responsive Grid for Mobile & Tablet */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={card.onClick}
                whileHover={shouldReduceMotion ? {} : { y: -3 }}
                className="text-left p-5 rounded-2xl bg-[#111113]/90 backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={cn(
                      "font-mono text-[10px] px-2.5 py-0.5 rounded-full border uppercase tracking-wider",
                      TONE_CLASSES[card.badgeTone || "cyan"]
                    )}
                  >
                    {card.badge}
                  </span>
                </div>
                <div className="font-sans font-semibold text-base text-[#FAFAFA]">
                  {card.title}
                </div>
                <div className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  {card.subtitle}
                </div>
                {card.metric && (
                  <div className="mt-3 pt-2 border-t border-white/5 font-mono text-[11px] text-zinc-300">
                    {card.metric}
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
