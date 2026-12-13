import React, { useState, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Activity, Cpu, Scale, ShieldCheck, ArrowUpRight,
  RotateCcw, AlertTriangle, CheckCircle2, Stamp, Lock
} from "lucide-react";

interface HeroV3Props {
  onNavigate: (tab: string) => void;
}

interface WeightBlock {
  id: string;
  mass: number;
  label: string;
  classCode: string;
}

const STANDARD_WEIGHTS: WeightBlock[] = [
  { id: "w5", mass: 5, label: "5 kg", classCode: "M1" },
  { id: "w10", mass: 10, label: "10 kg", classCode: "M1" },
  { id: "w20", mass: 20, label: "20 kg", classCode: "M1" },
  { id: "w50", mass: 50, label: "50 kg", classCode: "F2" },
];

type FaultMode = "NOMINAL" | "DRIFT" | "TAMPER";

const EASE = [0.16, 1, 0.3, 1] as const;

export function HeroV3({ onNavigate }: HeroV3Props) {
  const shouldReduceMotion = useReducedMotion();

  // Interactive calibration bench state
  const [placedWeights, setPlacedWeights] = useState<
    { uid: string; mass: number; label: string; classCode: string }[]
  >([
    { uid: "init-20", mass: 20, label: "20 kg", classCode: "M1" },
    { uid: "init-50", mass: 50, label: "50 kg", classCode: "F2" },
  ]);
  const [faultMode, setFaultMode] = useState<FaultMode>("NOMINAL");
  const [stampedHash, setStampedHash] = useState<string | null>(null);

  const scaleE = 0.05; // Verification scale interval e = 0.05 kg (Class III)

  const totalLoad = useMemo(
    () => placedWeights.reduce((acc, w) => acc + w.mass, 0),
    [placedWeights]
  );

  // Statutory OIML R76 / Schedule VII Class III MPE tiers
  // Tier 1: 0 <= m <= 500e (25 kg) -> +/- 0.5e (0.025 kg)
  // Tier 2: 500e < m <= 2000e (100 kg) -> +/- 1.0e (0.050 kg)
  // Tier 3: m > 2000e -> +/- 1.5e (0.075 kg)
  const allowedMpe = useMemo(() => {
    if (totalLoad === 0) return 0.025;
    const nE = totalLoad / scaleE;
    if (nE <= 500) return 0.5 * scaleE;
    if (nE <= 2000) return 1.0 * scaleE;
    return 1.5 * scaleE;
  }, [totalLoad]);

  // Simulated sensor error
  const errorKg = useMemo(() => {
    if (totalLoad === 0) return 0;
    if (faultMode === "NOMINAL") return 0.015;
    if (faultMode === "DRIFT") return 0.04;
    return 0.185; // Potentiometer tamper
  }, [totalLoad, faultMode]);

  const indicatedLoad = totalLoad + errorKg;
  const isWithinMpe = totalLoad === 0 || Math.abs(errorKg) <= allowedMpe + 1e-9;

  // Needle angle mapped to [-45deg, +45deg] across [-0.20 kg, +0.20 kg] error
  const needleAngle = Math.max(-48, Math.min(48, (errorKg / 0.2) * 48));
  // Platform depression in px proportional to load (max 14px)
  const platformDrop = Math.min(14, (totalLoad / 150) * 14);

  const addWeight = (w: WeightBlock) => {
    if (placedWeights.length >= 6) return;
    setStampedHash(null);
    setPlacedWeights((prev) => [
      ...prev,
      { ...w, uid: `${w.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` },
    ]);
  };

  const removeWeight = (uid: string) => {
    setStampedHash(null);
    setPlacedWeights((prev) => prev.filter((item) => item.uid !== uid));
  };

  const clearWeights = () => {
    setStampedHash(null);
    setPlacedWeights([]);
  };

  const applySealStamp = () => {
    if (!isWithinMpe || totalLoad === 0) return;
    const raw = `${totalLoad}-${indicatedLoad.toFixed(3)}-${Date.now()}`;
    let hash = 0;
    for (let i = 0; i < raw.length; i++) {
      hash = (hash << 5) - hash + raw.charCodeAt(i);
      hash |= 0;
    }
    const hex = Math.abs(hash).toString(16).toUpperCase().padStart(8, "0");
    setStampedHash(`SHA256:9F4A·${hex}·MH26`);
  };

  const modules = [
    {
      id: "hub",
      code: "SYS-01",
      title: "Unified Command Hub",
      badge: "TRADER · LMO · GATC",
      desc: "Role-adaptive verification workflows, GATC workload dispatch, and Rule 27 1-click renewal.",
      icon: Scale,
    },
    {
      id: "telemetry",
      code: "IOT-02",
      title: "2 Hz Weighbridge Stream",
      badge: "LIVE LOAD CELLS",
      desc: "Continuous multi-cell vector monitoring catching corner imbalance and potentiometer fraud.",
      icon: Activity,
    },
    {
      id: "ai-assistant",
      code: "OCR-03",
      title: "Stamping Plate Vision",
      badge: "SCHEDULE VII",
      desc: "Automated extraction of manufacturer model approval marks, capacity, and verification class.",
      icon: Cpu,
    },
    {
      id: "ledger",
      code: "LGR-04",
      title: "Form VI Public Ledger",
      badge: "SHA-256 VERIFIED",
      desc: "Tamper-evident digital repository with instant QR verification for consumers and inspectors.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-[#f0ede8] overflow-hidden">
      {/* Hairline engineering grid & subtle warm brass radial */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 50% at 72% 38%, rgba(217,119,6,0.09) 0%, transparent 70%), linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 64px 64px, 64px 64px",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-14 pb-20">
        {/* Top Engineering Split: Editorial Left + Live Calibration Bench Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Editorial Authority */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#111111] border border-[#2a2a2a]">
              <span className="w-2 h-2 bg-amber-light animate-pulse" />
              <span className="font-mono text-[11px] tracking-[0.16em] text-silver uppercase">
                Legal Metrology Act, 2009 · General Rules, 2011
              </span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] tracking-tight text-[#f8f5f0]">
              Every gram accounted for.
              <span
                className="block italic font-normal text-amber-light mt-1.5"
                style={{ fontFamily: "'Newsreader', 'Playfair Display', Georgia, serif" }}
              >
                Every stamp sealed in code.
              </span>
            </h1>

            <p className="text-fog/80 text-base sm:text-lg leading-relaxed max-w-xl">
              A unified statutory platform for online verification applications, LMO &amp; GATC
              allocation, real-time MPE evaluation, and cryptographically signed Form VI
              certificates.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                onClick={() => onNavigate("hub")}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-amber hover:bg-amber-light text-black font-mono font-semibold text-xs uppercase tracking-[0.12em] transition-all shadow-[0_0_28px_rgba(217,119,6,0.25)]"
              >
                <span>Open Command Hub</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate("telemetry")}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#111111] hover:bg-[#1a1a1a] border border-[#2a2a2a] hover:border-amber/50 text-ivory font-mono text-xs uppercase tracking-[0.12em] transition-all"
              >
                <Activity className="w-4 h-4 text-amber-light" />
                <span>2 Hz Weighbridge Stream</span>
              </button>
            </div>

            {/* Statutory Spec Bar */}
            <div className="pt-4 border-t border-[#2a2a2a] grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-[11px]">
              <div>
                <span className="text-ash block uppercase">Standard</span>
                <span className="text-ivory">OIML R76 · Class III</span>
              </div>
              <div>
                <span className="text-ash block uppercase">Scale Interval</span>
                <span className="text-ivory">e = 0.05 kg</span>
              </div>
              <div>
                <span className="text-ash block uppercase">Division</span>
                <span className="text-ivory">MH · Pune-01</span>
              </div>
              <div>
                <span className="text-ash block uppercase">Ledger Hash</span>
                <span className="text-amber-light">SHA-256 Active</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Interactive Live Calibration & Stamping Bench */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="relative bg-[#111111] border border-[#2a2a2a] p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
              {/* Precision Corner Crosshairs */}
              <span className="absolute -top-1.5 -left-1.5 text-amber/70 font-mono text-xs select-none">+</span>
              <span className="absolute -top-1.5 -right-1.5 text-amber/70 font-mono text-xs select-none">+</span>
              <span className="absolute -bottom-1.5 -left-1.5 text-amber/70 font-mono text-xs select-none">+</span>
              <span className="absolute -bottom-1.5 -right-1.5 text-amber/70 font-mono text-xs select-none">+</span>

              {/* Instrument Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#2a2a2a]">
                <div>
                  <span className="font-mono text-[10px] text-amber-light uppercase tracking-[0.18em] block">
                    Interactive Field Bench · Try Adding Weights
                  </span>
                  <h2 className="font-display font-bold text-base text-ivory mt-0.5">
                    Class III Platform Balance &amp; MPE Gauge
                  </h2>
                </div>
                <div
                  className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider border flex items-center gap-1.5 ${
                    totalLoad === 0
                      ? "bg-[#1a1a1a] border-[#2a2a2a] text-silver"
                      : isWithinMpe
                      ? "bg-pass/10 border-pass/40 text-emerald-400"
                      : "bg-fail/15 border-fail/50 text-red-400"
                  }`}
                >
                  {totalLoad === 0 ? (
                    <span>ZEROED</span>
                  ) : isWithinMpe ? (
                    <>
                      <CheckCircle2 className="w-3 h-3" />
                      <span>MPE PASS</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3 h-3" />
                      <span>EXCEEDS MPE</span>
                    </>
                  )}
                </div>
              </div>

              {/* Dual Display: SVG Error Dial + Digital Readout */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 py-4 items-center">
                {/* SVG Precision Error Dial */}
                <div className="sm:col-span-5 bg-[#0a0a0a] border border-[#2a2a2a] p-3 flex flex-col items-center">
                  <svg viewBox="0 0 180 105" className="w-full max-w-[190px]">
                    {/* Background Arc */}
                    <path
                      d="M 20 90 A 70 70 0 0 1 160 90"
                      fill="none"
                      stroke="#2a2a2a"
                      strokeWidth="10"
                      strokeLinecap="butt"
                    />
                    {/* Compliant MPE Zone Arc (Green) */}
                    <path
                      d="M 65 25 A 70 70 0 0 1 115 25"
                      fill="none"
                      stroke="#16a34a"
                      strokeWidth="10"
                      strokeOpacity="0.45"
                    />
                    {/* Tick Marks */}
                    {[-40, -20, 0, 20, 40].map((deg) => (
                      <line
                        key={deg}
                        x1="90"
                        y1="20"
                        x2="90"
                        y2="28"
                        stroke="#666666"
                        strokeWidth="1.5"
                        transform={`rotate(${deg} 90 90)`}
                      />
                    ))}
                    {/* Animated Brass Needle */}
                    <motion.g
                      animate={{ rotate: needleAngle }}
                      transition={{ type: "spring", stiffness: 180, damping: 18 }}
                      style={{ transformOrigin: "90px 90px" }}
                    >
                      <line
                        x1="90"
                        y1="90"
                        x2="90"
                        y2="28"
                        stroke={isWithinMpe ? "#fbbf24" : "#dc2626"}
                        strokeWidth="2.5"
                      />
                      <circle cx="90" cy="90" r="5" fill="#d97706" />
                    </motion.g>
                    <text x="20" y="102" fill="#666666" fontSize="8" fontFamily="monospace">
                      -0.20
                    </text>
                    <text x="82" y="102" fill="#999999" fontSize="8" fontFamily="monospace">
                      0.00
                    </text>
                    <text x="142" y="102" fill="#666666" fontSize="8" fontFamily="monospace">
                      +0.20
                    </text>
                  </svg>
                  <span className="font-mono text-[10px] text-silver uppercase tracking-wider mt-1">
                    Deviation Needle (kg)
                  </span>
                </div>

                {/* Digital Telemetry Readout */}
                <div className="sm:col-span-7 bg-[#0a0a0a] border border-[#2a2a2a] p-3.5 space-y-2.5 font-mono">
                  <div className="flex items-baseline justify-between border-b border-[#2a2a2a] pb-2">
                    <span className="text-[10px] text-ash uppercase">Indicated (I)</span>
                    <span className="text-2xl sm:text-3xl font-bold text-amber-light tabular-nums tracking-tight">
                      {indicatedLoad.toFixed(3)} <span className="text-xs text-silver">kg</span>
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-[11px]">
                    <div>
                      <span className="text-[10px] text-ash block">Standard (L)</span>
                      <span className="text-ivory tabular-nums">{totalLoad.toFixed(2)} kg</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-ash block">Error (E)</span>
                      <span
                        className={`tabular-nums font-semibold ${
                          isWithinMpe ? "text-emerald-400" : "text-red-400"
                        }`}
                      >
                        {errorKg >= 0 ? "+" : ""}
                        {errorKg.toFixed(3)} kg
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-ash block">Max MPE</span>
                      <span className="text-ivory tabular-nums">±{allowedMpe.toFixed(3)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Animated Physical Weighbridge Pan */}
              <div className="bg-[#0a0a0a] border border-[#2a2a2a] p-3.5 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] text-silver uppercase tracking-wider">
                    Load Pan ({placedWeights.length}/6 weights · click weight to remove)
                  </span>
                  {placedWeights.length > 0 && (
                    <button
                      onClick={clearWeights}
                      className="inline-flex items-center gap-1 font-mono text-[10px] text-ash hover:text-amber-light uppercase"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>

                <div className="relative h-20 flex flex-col justify-end items-center overflow-hidden">
                  <motion.div
                    animate={{ y: platformDrop }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="w-full flex flex-col items-center"
                  >
                    {/* Placed Cast-Iron Weights */}
                    <div className="flex items-end justify-center gap-2 min-h-[40px] px-2">
                      <AnimatePresence>
                        {placedWeights.map((w) => (
                          <motion.button
                            key={w.uid}
                            type="button"
                            onClick={() => removeWeight(w.uid)}
                            initial={{ opacity: 0, y: -22, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -12, scale: 0.85 }}
                            transition={{ type: "spring", stiffness: 380, damping: 24 }}
                            title="Click to remove weight"
                            className="px-2.5 py-1.5 bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] border border-amber/50 hover:border-red-400 text-ivory font-mono text-[11px] font-bold shadow-md flex flex-col items-center cursor-pointer"
                            style={{
                              height: `${Math.min(42, 22 + w.mass * 0.38)}px`,
                            }}
                          >
                            <span>{w.label}</span>
                          </motion.button>
                        ))}
                      </AnimatePresence>
                    </div>
                    {/* Steel Weighing Platter */}
                    <div className="w-11/12 h-2.5 bg-gradient-to-r from-[#2a2a2a] via-[#4a4a4a] to-[#2a2a2a] border-t border-ivory/30" />
                  </motion.div>
                  {/* Hydraulic Load Cell Base */}
                  <div className="w-2/3 h-2 bg-[#1a1a1a] border-x border-t border-[#2a2a2a]" />
                </div>
              </div>

              {/* Weight Tray + Fault Simulation Controls */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-ash uppercase tracking-wider">
                    Add Reference Weight:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {STANDARD_WEIGHTS.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => addWeight(w)}
                        disabled={placedWeights.length >= 6}
                        className="px-2.5 py-1 bg-[#1a1a1a] hover:bg-amber hover:text-black border border-[#2a2a2a] hover:border-amber text-ivory font-mono text-[11px] transition-colors disabled:opacity-40"
                      >
                        + {w.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#2a2a2a]">
                  <span className="font-mono text-[10px] text-ash uppercase tracking-wider">
                    Sensor Condition:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: "NOMINAL", label: "Nominal" },
                        { id: "DRIFT", label: "Minor Drift" },
                        { id: "TAMPER", label: "Tamper (+0.185kg)" },
                      ] as const
                    ).map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => {
                          setFaultMode(mode.id);
                          setStampedHash(null);
                        }}
                        className={`px-2.5 py-1 font-mono text-[10px] uppercase border transition-colors ${
                          faultMode === mode.id
                            ? mode.id === "TAMPER"
                              ? "bg-fail/20 border-fail text-red-300"
                              : "bg-amber/20 border-amber text-amber-light"
                            : "bg-[#0a0a0a] border-[#2a2a2a] text-silver hover:text-ivory"
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Digital Brass Seal Stamp Action */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={applySealStamp}
                    disabled={!isWithinMpe || totalLoad === 0}
                    className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider font-semibold transition-all ${
                      isWithinMpe && totalLoad > 0
                        ? "bg-amber hover:bg-amber-light text-black cursor-pointer"
                        : "bg-[#1a1a1a] border border-[#2a2a2a] text-ash cursor-not-allowed"
                    }`}
                  >
                    {isWithinMpe && totalLoad > 0 ? (
                      <>
                        <Stamp className="w-4 h-4" />
                        <span>Apply Form VI Digital Stamp</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>Stamp Locked (Exceeds MPE)</span>
                      </>
                    )}
                  </button>

                  {stampedHash && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="px-3 py-2 bg-pass/10 border border-pass/40 font-mono text-[10px] text-emerald-300 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{stampedHash}</span>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom 4 Precision Instrument Module Plaques */}
        <div className="mt-16 pt-10 border-t border-[#2a2a2a]">
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono text-[11px] text-silver uppercase tracking-[0.18em]">
              Integrated Statutory Subsystems
            </span>
            <span className="font-mono text-[11px] text-amber-light uppercase">
              Click any module to launch →
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {modules.map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onNavigate(mod.id)}
                  className="group text-left p-5 bg-[#111111] border border-[#2a2a2a] hover:border-amber/60 transition-all relative"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 bg-[#1a1a1a] border border-[#2a2a2a] group-hover:border-amber/50 flex items-center justify-center text-amber-light transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[10px] text-ash group-hover:text-amber-light tracking-widest">
                      {mod.code}
                    </span>
                  </div>
                  <div className="font-mono text-[10px] text-amber uppercase tracking-wider mb-1">
                    {mod.badge}
                  </div>
                  <h3 className="font-display font-bold text-base text-ivory group-hover:text-amber-light transition-colors mb-1.5">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-silver leading-relaxed">{mod.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
