import React from "react";
import { Activity, Cpu, Scale, ShieldCheck } from "lucide-react";
import { OrbitHero, type OrbitCardItem } from "@/components/ui/orbit-cards-hero";

interface HeroV3Props {
  onNavigate: (tab: string) => void;
}

export function HeroV3({ onNavigate }: HeroV3Props) {
  const metroCards: OrbitCardItem[] = [
    {
      id: "command-hub",
      title: "Unified Command Hub",
      subtitle: "Role-adaptive verification workflows for Traders, LMOs, GATCs, and State Admins.",
      badge: "MH-PUNE-WB-402 • Pass",
      badgeTone: "emerald",
      metric: "MPE ±0.05 kg · Class III",
      icon: Scale,
      onClick: () => onNavigate("hub"),
    },
    {
      id: "telemetry",
      title: "Live Weighbridge Stream",
      subtitle: "Continuous load-cell vector monitoring detecting corner imbalance and zero drift.",
      badge: "2 Hz Telemetry",
      badgeTone: "cyan",
      metric: "0.02% Drift · Active",
      icon: Activity,
      onClick: () => onNavigate("telemetry"),
    },
    {
      id: "ai-ocr",
      title: "AI Stamping Plate OCR",
      subtitle: "Instant vision parsing of manufacturer stamping plates and model approval marks.",
      badge: "Schedule VII OCR",
      badgeTone: "cyan",
      metric: "99.1% Confidence",
      icon: Cpu,
      onClick: () => onNavigate("ai-assistant"),
    },
    {
      id: "ledger",
      title: "Public QR & Rule 27 Radar",
      subtitle: "Cryptographic Form VI certificates, universal search, and 1-click renewal alerts.",
      badge: "FORM-VI • 14d Due",
      badgeTone: "amber",
      metric: "SHA-256 Chain Verified",
      icon: ShieldCheck,
      onClick: () => onNavigate("ledger"),
    },
  ];

  return (
    <OrbitHero
      brand="Legal Metrology Act, 2009 · Statutory Verification Platform"
      titleLine1="Verify every instrument"
      titleLine2="before it enters trade."
      subtitle="Statutory MPE tolerance determinations, live weighbridge sensor telemetry, GATC allocation, and QR-authenticated Form VI certification in one unified platform."
      primaryCta="Open Command Hub"
      secondaryCta="Launch IoT Telemetry"
      ringSeconds={46}
      cards={metroCards}
      onPrimaryClick={() => onNavigate("hub")}
      onSecondaryClick={() => onNavigate("telemetry")}
    />
  );
}
