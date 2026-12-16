"use client"

import React, { useEffect, useId, useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguageStore } from '@/store/languageStore'
import {
  PavementChevron,
  RealisticCarSVG,
  ScaledCanvas,
  SimControlBar,
} from './AutomotivePrimitives'
import type { SimulationProps } from './ClutchHillSimulation'

const DICT = {
  EN: {
    telemetry: 'Telemetry Status',
    begin: 'Begin',
    next: 'Next',
    kmh: 'km/h',
    completed: 'Night Drive Safe',
    lightsOff: 'LIGHTS OFF',
    lowBeam: '● LOW BEAM',
    highBeam: '✦ HIGH BEAM',
    dipped: '⚠ DIPPED TO LOW BEAM',
    scanLeft: '◀ SCAN LEFT EDGE (AVOID GLARE)',
    initialTitle: 'Night Drive Prep',
    initialDesc: 'Switch on Low Beam headlights before driving in dark conditions.',
    steps: [
      { t: '1. Switch On Low Beam', d: 'Low beam illuminates your left lane and lights cat-eye road reflectors.' },
      { t: '2. High Beam on Empty Highway', d: 'Road ahead is clear with no oncoming traffic. Use High Beam safely.' },
      { t: '3. Dip Lights & Scan Left Edge', d: 'Oncoming brights in right lane! Dip to Low Beam and watch the left shoulder.' },
      { t: '4. Passed Safely — Cruise', d: 'Glare cleared safely. Hold steady speed in your left lane.' },
    ],
  },
  HI: {
    telemetry: 'टेलीमेट्री स्थिति',
    begin: 'शुरू करें',
    next: 'अगला',
    kmh: 'किमी/घं',
    completed: 'रात की ड्राइव सुरक्षित',
    lightsOff: 'लाइट्स बंद',
    lowBeam: '● लो बीम',
    highBeam: '✦ हाई बीम',
    dipped: '⚠ लो बीम पर डिम किया',
    scanLeft: '◀ बाएँ किनारे देखें (चमक से बचें)',
    initialTitle: 'रात की ड्राइव तैयारी',
    initialDesc: 'अंधेरे में चलने से पहले लो बीम हेडलाइट चालू करें।',
    steps: [
      { t: '1. लो बीम चालू करें', d: 'लो बीम से आपकी लेन और सड़क के कैट-आई रिफ्लेक्टर साफ दिखते हैं।' },
      { t: '2. खाली सड़क पर हाई बीम', d: 'सामने कोई गाड़ी नहीं है। दूर तक देखने के लिए हाई बीम उपयोग करें।' },
      { t: '3. लाइट डिम करें व बाएँ देखें', d: 'सामने से गाड़ी आ रही है! लो बीम करें और बाएँ किनारे पर नज़र रखें।' },
      { t: '4. सुरक्षित आगे बढ़ें', d: 'सामने वाली गाड़ी गुजर गई है। बाईं लेन में स्थिर गति बनाए रखें।' },
    ],
  },
  TE: {
    telemetry: 'టెలిమెట్రీ స్థితి',
    begin: 'ప్రారంభించండి',
    next: 'తదుపరి',
    kmh: 'కిమీ/గం',
    completed: 'రాత్రి డ్రైవ్ సురక్షితం',
    lightsOff: 'లైట్లు ఆఫ్',
    lowBeam: '● లో బీమ్',
    highBeam: '✦ హై బీమ్',
    dipped: '⚠ లో బీమ్‌కు తగ్గించారు',
    scanLeft: '◀ ఎడమ అంచు చూడండి (కాంతి తగ్గించండి)',
    initialTitle: 'రాత్రి డ్రైవింగ్ సిద్ధత',
    initialDesc: 'చీకటిలో వెళ్ళే ముందు లో బీమ్ హెడ్‌లైట్లు ఆన్ చేయండి.',
    steps: [
      { t: '1. లో బీమ్ ఆన్ చేయండి', d: 'లో బీమ్ మీ ఎడమ లేన్‌ను మరియు రోడ్ రిఫ్లెక్టర్లను వెలిగిస్తుంది.' },
      { t: '2. ఖాళీ రోడ్డులో హై బీమ్', d: 'ఎదురు వాహనాలు లేనప్పుడు దూరం చూడటానికి హై బీమ్ వేయండి.' },
      { t: '3. లో బీమ్ చేసి ఎడమ చూడండి', d: 'కుడి లేన్‌లో ఎదురు లైట్లు! లో బీమ్ చేసి ఎడమ అంచు చూడండి.' },
      { t: '4. సురక్షితంగా దాటారు', d: 'ఎదురు వాహనం వెళ్ళింది. ఎడమ లేన్‌లో స్థిర వేగంతో వెళ్లండి.' },
    ],
  },
} as const

export const NightDrivingSimulation: React.FC<SimulationProps> = ({ onComplete }) => {
  const uid = useId().replace(/:/g, '')
  const { language } = useLanguageStore()
  const lang = language === 'HI' || language === 'TE' ? language : 'EN'
  const t = DICT[lang]

  const [step, setStep] = useState(0)
  const [speed, setSpeed] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [autoPlay, setAutoPlay] = useState(false)

  const stepsInfo = [
    { gear: 'D', targetSpeed: 30 },
    { gear: 'D', targetSpeed: 65 },
    { gear: 'D', targetSpeed: 42 },
    { gear: 'D', targetSpeed: 55 },
  ]

  useEffect(() => {
    if (step === 0) {
      setSpeed(0)
      return
    }
    const targetSpeed = stepsInfo[step - 1].targetSpeed
    setIsAnimating(true)

    let currentSpeed = speed
    const interval = setInterval(() => {
      if (currentSpeed < targetSpeed) {
        currentSpeed = Math.min(targetSpeed, currentSpeed + 3)
        setSpeed(currentSpeed)
      } else if (currentSpeed > targetSpeed) {
        currentSpeed = Math.max(targetSpeed, currentSpeed - 2)
        setSpeed(currentSpeed)
      }
    }, 60)

    const timer = setTimeout(() => {
      clearInterval(interval)
      setSpeed(targetSpeed)
      setIsAnimating(false)
      if (step === 4 && onComplete) onComplete()
    }, 1150)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step])

  useEffect(() => {
    if (!autoPlay || isAnimating) return
    if (step >= 4) {
      setAutoPlay(false)
      return
    }
    const id = setTimeout(() => setStep((s) => Math.min(4, s + 1)), 900)
    return () => clearTimeout(id)
  }, [autoPlay, isAnimating, step])

  const handleNext = () => { if (!isAnimating && step < 4) setStep((prev) => prev + 1) }
  const handlePrev = () => { if (!isAnimating && step > 0) setStep((prev) => prev - 1) }
  const handleSelectStep = (idx: number) => {
    if (!isAnimating) {
      setAutoPlay(false)
      setStep(idx)
    }
  }
  const handleReset = () => {
    if (!isAnimating) {
      setAutoPlay(false)
      setStep(0)
      setSpeed(0)
    }
  }

  const activeGear = step === 0 ? 'P' : stepsInfo[step - 1].gear
  const beamMode: 'off' | 'low' | 'high' = step === 0 ? 'off' : step === 2 ? 'high' : 'low'

  const carX = step === 0 ? 32 : step === 1 ? 95 : step === 2 ? 170 : step === 3 ? 235 : 375
  const carY = 82 // Top Left-Hand Indian Lane
  const beamOriginX = carX + 109
  const beamOriginY = carY + 25
  const oncomingX = step === 3 ? 415 : step === 4 ? -140 : 660

  return (
    <div className="w-full h-full flex flex-col justify-between bg-void relative overflow-hidden select-none">
      <div className="flex-1 relative w-full bg-[#030712] border-b border-border overflow-hidden">
        <ScaledCanvas canvasWidth={640} canvasHeight={280}>
          <div className="w-[640px] h-[280px] relative">
            {/* Cohesive 100% Overhead Night Highway + Wooded Shoulders */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 640 280" fill="none">
              <defs>
                <linearGradient id={`ndVerge-${uid}`} x1="0" y1="0" x2="0" y2="280" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#06120c" />
                  <stop offset="50%" stopColor="#0b1f15" />
                  <stop offset="100%" stopColor="#06120c" />
                </linearGradient>
                {/* True SVG Darkness Veil punched out dynamically by Headlight Optics */}
                <mask id={`ndDarknessMask-${uid}`}>
                  <rect width="640" height="280" fill="white" />
                  {/* Subtle cockpit ambient glow around player car */}
                  <ellipse cx={carX + 56} cy={carY + 25} rx="68" ry="38" fill="#525252" />
                  {/* Player Headlight Cutouts */}
                  {beamMode === 'low' && (
                    <polygon
                      points={`${beamOriginX},${beamOriginY - 12} ${beamOriginX + 185},${beamOriginY - 38} ${beamOriginX + 185},${beamOriginY + 24} ${beamOriginX},${beamOriginY + 12}`}
                      fill="black"
                    />
                  )}
                  {beamMode === 'high' && (
                    <polygon
                      points={`${beamOriginX},${beamOriginY - 14} ${beamOriginX + 340},${beamOriginY - 62} ${beamOriginX + 340},${beamOriginY + 68} ${beamOriginX},${beamOriginY + 14}`}
                      fill="black"
                    />
                  )}
                  {/* Oncoming Vehicle High-Beam Cutout */}
                  {step === 3 && (
                    <polygon
                      points={`${oncomingX},${192 - 14} ${oncomingX - 245},${192 - 58} ${oncomingX - 245},${192 + 54} ${oncomingX},${192 + 14}`}
                      fill="black"
                    />
                  )}
                </mask>
                <radialGradient id={`ndGlare-${uid}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.9" />
                  <stop offset="35%" stopColor="#fde047" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="640" height="280" fill={`url(#ndVerge-${uid})`} />

              {/* Overhead Roadside Tree Canopy Clusters */}
              {[42, 165, 290, 415, 545].map((tx) => (
                <g key={tx}>
                  <circle cx={tx} cy="22" r="20" fill="#0d2619" />
                  <circle cx={tx + 12} cy="258" r="20" fill="#0d2619" />
                </g>
              ))}

              {/* Highway Carriageway Asphalt */}
              <rect x="0" y="54" width="640" height="172" fill="#131926" />
              <line x1="0" y1="56" x2="640" y2="56" stroke="#cbd5e1" strokeWidth="2.5" strokeOpacity="0.85" />
              <line x1="0" y1="224" x2="640" y2="224" stroke="#cbd5e1" strokeWidth="2.5" strokeOpacity="0.85" />
              <line x1="0" y1="140" x2="640" y2="140" stroke="#fbbf24" strokeWidth="2" strokeDasharray="16 12" strokeOpacity="0.7" />

              {/* Pavement Chevrons & Illuminated Reflector Studs */}
              <PavementChevron x={120} y={107} rotation={0} color="rgba(226, 232, 240, 0.45)" scale={0.95} />
              <PavementChevron x={520} y={182} rotation={180} color="rgba(226, 232, 240, 0.45)" scale={0.95} />

              {[70, 150, 230, 310, 390, 470, 550].map((sx) => {
                const lit = step > 0 && sx > carX && sx < beamOriginX + (beamMode === 'high' ? 320 : 185)
                return (
                  <g key={sx}>
                    {/* Center Cat's Eye */}
                    <rect
                      x={sx}
                      y="138"
                      width="6"
                      height="4"
                      rx="1.5"
                      fill={lit ? '#fef08a' : '#475569'}
                      filter={lit ? 'drop-shadow(0 0 6px #fde047)' : undefined}
                    />
                    {/* Left Edge White Reflector Post */}
                    <rect
                      x={sx + 10}
                      y="49"
                      width="5"
                      height="5"
                      rx="1"
                      fill={lit ? '#e2e8f0' : '#334155'}
                      filter={lit ? 'drop-shadow(0 0 5px #f8fafc)' : undefined}
                    />
                  </g>
                )
              })}

              {/* Darkness Veil Overlay punched open cleanly by Beams */}
              <rect
                width="640"
                height="280"
                fill="#02050e"
                fillOpacity={beamMode === 'off' ? '0.84' : '0.72'}
                mask={`url(#ndDarknessMask-${uid})`}
                pointerEvents="none"
              />

              {/* Emerald Left-Edge Safe Gaze Highlight when Dipped for Oncoming Glare (Step 3) */}
              {step === 3 && (
                <g>
                  <line x1="20" y1="56" x2="620" y2="56" stroke="#34d399" strokeWidth="5" strokeOpacity="0.85" filter="drop-shadow(0 0 8px #10b981)" />
                  <line x1={carX + 86} y1={carY + 14} x2={carX + 205} y2="56" stroke="#34d399" strokeWidth="2.2" strokeDasharray="6 4" />
                  <circle cx={carX + 205} cy="56" r="5" fill="#34d399" />
                </g>
              )}

              {/* Starburst Glare Lens Flare on Oncoming High-Beam Car */}
              {step === 3 && (
                <g pointerEvents="none">
                  <circle cx={oncomingX - 2} cy="176" r="34" fill={`url(#ndGlare-${uid})`} />
                  <circle cx={oncomingX - 2} cy="204" r="34" fill={`url(#ndGlare-${uid})`} />
                </g>
              )}
            </svg>

            {/* Oncoming Red Car in Opposite (Bottom Right) Lane */}
            {step >= 3 && (
              <motion.div
                initial={{ x: 650, opacity: 0 }}
                animate={{ x: step === 3 ? 415 : -140, opacity: step === 3 ? 1 : 0.25 }}
                transition={{ duration: 1.25, ease: 'easeInOut' }}
                className="absolute top-[167px] z-20 pointer-events-none"
              >
                <div className="scale-x-[-1]">
                  <RealisticCarSVG colorClass="red" showLights={true} step={1} activeGear="D" beamMode="high" />
                </div>
              </motion.div>
            )}

            {/* Player Cobalt Car in Left-Hand Top Lane */}
            <div
              className="absolute z-20 transition-all duration-[1200ms] ease-in-out top-0 left-0 pointer-events-none"
              style={{ transform: `translate(${carX}px, ${carY}px)` }}
            >
              <RealisticCarSVG
                colorClass="cobalt"
                showLights={step > 0}
                step={step}
                activeGear={activeGear}
                beamMode={beamMode}
              />
            </div>

            {/* Headlight Beam Status Pill */}
            <div
              className={`absolute top-2.5 left-3 z-30 px-3 py-1 rounded-full border text-[10px] font-mono font-extrabold shadow ${
                beamMode === 'off'
                  ? 'bg-slate-900 border-slate-700 text-slate-300'
                  : beamMode === 'high'
                    ? 'bg-sky-500 border-sky-300 text-slate-950 shadow-[0_0_12px_rgba(56,189,248,0.6)]'
                    : 'bg-emerald-500 border-emerald-300 text-slate-950 shadow-[0_0_10px_rgba(16,185,129,0.5)]'
              }`}
            >
              {beamMode === 'off' ? t.lightsOff : beamMode === 'high' ? t.highBeam : t.lowBeam}
            </div>

            {/* Step 3 Dip & Left-Edge Alert */}
            {step === 3 && (
              <div className="absolute top-2.5 right-14 z-30 flex flex-col items-end gap-1">
                <div className="px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[9.5px] font-mono font-extrabold shadow-lg">
                  {t.dipped}
                </div>
                <div className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[9.5px] font-mono font-extrabold shadow">
                  {t.scanLeft}
                </div>
              </div>
            )}
          </div>
        </ScaledCanvas>
      </div>

      <SimControlBar
        step={step}
        maxStep={4}
        speed={speed}
        gear={activeGear}
        gears={['P', 'R', 'N', 'D']}
        wheelAngle={0}
        isAnimating={isAnimating}
        autoPlay={autoPlay}
        onToggleAutoPlay={() => setAutoPlay((v) => !v)}
        onSelectStep={handleSelectStep}
        onPrev={handlePrev}
        onNext={handleNext}
        onReset={handleReset}
        title={step === 0 ? t.initialTitle : t.steps[step - 1].t}
        desc={step === 0 ? t.initialDesc : t.steps[step - 1].d}
        doneLabel={t.completed}
        beginLabel={t.begin}
        nextLabel={t.next}
        kmhLabel={t.kmh}
        telemetryLabel={t.telemetry}
      />
    </div>
  )
}
