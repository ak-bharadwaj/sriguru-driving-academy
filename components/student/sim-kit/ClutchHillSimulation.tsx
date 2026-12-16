"use client"

import React, { useEffect, useId, useState } from 'react'
import { useLanguageStore } from '@/store/languageStore'
import {
  RealisticSideProfileSVG,
  RoadTrafficSign,
  ScaledCanvas,
  SimControlBar,
} from './AutomotivePrimitives'

export interface SimulationProps {
  onComplete?: () => void
}

const DICT = {
  EN: {
    telemetry: 'Telemetry Status',
    begin: 'Begin',
    next: 'Next',
    kmh: 'km/h',
    rpm: 'RPM',
    initialTitle: 'Incline Setup',
    initialDesc: 'Prepare for a hill start. Click "Begin" or drag Clutch & Gas pedals.',
    success: 'Success',
    incline: '12° HILL INCLINE',
    biteBadge: '⚡ BITE POINT ENGAGED',
    climbBadge: '✓ SMOOTH HILL CLIMB',
    rollbackBadge: '⚠ ROLLING BACK — HOLD BITE POINT!',
    stallBadge: '⚠ ENGINE STALLED — ADD GENTLE GAS',
    clutchPedal: 'CLUTCH',
    gasPedal: 'GAS',
    biteZone: 'BITE ZONE',
    handbrake: 'HANDBRAKE',
    engaged: 'ENGAGED',
    released: 'RELEASED',
    pressed: 'PRESSED',
    halfBite: '50% BITE',
    up: 'RELEASED',
    interactiveHint: 'Try Pedals',
    steps: [
      { t: '1. Handbrake Engaged', d: 'Handbrake is pulled, 1st gear selected, clutch pressed to floor.' },
      { t: '2. Set the Gas', d: 'Press accelerator gently to build ~1500 RPM before lifting the clutch.' },
      { t: '3. Find the Bite Point', d: 'Lift clutch to the 50% Bite Zone — RPM dips to ~1200 as car holds steady.' },
      { t: '4. Release & Accelerate', d: 'Drop handbrake, smoothly release clutch & climb at 2000 RPM without rolling back.' },
    ],
  },
  HI: {
    telemetry: 'टेलीमेट्री स्थिति',
    begin: 'शुरू करें',
    next: 'अगला',
    kmh: 'किमी/घं',
    rpm: 'RPM',
    initialTitle: 'चढ़ाई की तैयारी',
    initialDesc: 'हिल स्टार्ट के लिए तैयार हों। "शुरू करें" दबाएँ या क्लच-एक्सीलेटर आज़माएँ।',
    success: 'सफल',
    incline: '12° चढ़ाई ढलान',
    biteBadge: '⚡ बाइट पॉइंट मिला',
    climbBadge: '✓ सुरक्षित चढ़ाई',
    rollbackBadge: '⚠ पीछे लुढ़क रही है — बाइट पॉइंट पकड़ें!',
    stallBadge: '⚠ इंजन बंद — हल्का एक्सीलेटर दें',
    clutchPedal: 'क्लच',
    gasPedal: 'एक्सीलेटर',
    biteZone: 'बाइट ज़ोन',
    handbrake: 'हैंडब्रेक',
    engaged: 'लगा है',
    released: 'छोड़ा',
    pressed: 'दबा',
    halfBite: '50% बाइट',
    up: 'छोड़ा',
    interactiveHint: 'आज़माएँ',
    steps: [
      { t: '1. हैंडब्रेक लगाएँ', d: 'गाड़ी को पीछे लुढ़कने से रोकने के लिए हैंडब्रेक खींचें और 1st गियर लगाएँ।' },
      { t: '2. हल्का एक्सीलेटर दें', d: 'क्लच छोड़ने से पहले इंजन को ~1500 RPM पर लाएँ।' },
      { t: '3. बाइट पॉइंट खोजें', d: 'क्लच को 50% बाइट ज़ोन पर लाएँ — RPM 1200 तक गिरेगा और गाड़ी रुकी रहेगी।' },
      { t: '4. हैंडब्रेक छोड़ें व चढ़ें', d: 'हैंडब्रेक नीचे करें और 2000 RPM पर सुगमता से ऊपर चढ़ें।' },
    ],
  },
  TE: {
    telemetry: 'టెలిమెట్రీ స్థితి',
    begin: 'ప్రారంభించండి',
    next: 'తదుపరి',
    kmh: 'కిమీ/గం',
    rpm: 'RPM',
    initialTitle: 'ఎత్తు ప్రదేశం సిద్ధత',
    initialDesc: 'హిల్ స్టార్ట్ కోసం "ప్రారంభించండి" క్లిక్ చేయండి లేదా పెడల్స్ ప్రయత్నించండి.',
    success: 'విజయం',
    incline: '12° ఎత్తు రోడ్డు',
    biteBadge: '⚡ బైట్ పాయింట్ దొరికింది',
    climbBadge: '✓ సురక్షిత ఎక్కడం',
    rollbackBadge: '⚠ వెనుకకు జారుతోంది — బైట్ పాయింట్ పట్టుకోండి!',
    stallBadge: '⚠ ఇంజిన్ ఆగిపోయింది — మెల్లగా యాక్సిలరేటర్ ఇవ్వండి',
    clutchPedal: 'క్లచ్',
    gasPedal: 'యాక్సిలరేటర్',
    biteZone: 'బైట్ జోన్',
    handbrake: 'హ్యాండ్‌బ्रेక్',
    engaged: 'వేసి ఉంది',
    released: 'వదిలారు',
    pressed: 'నొక్కింది',
    halfBite: '50% బైట్',
    up: 'వదిలారు',
    interactiveHint: 'ప్రయత్నించండి',
    steps: [
      { t: '1. హ్యాండ్‌బ्रेక్ వేయండి', d: 'కారు వెనుకకు జారకుండా హ్యాండ్‌బ्रेక్ వేసి 1వ గేర్‌లో ఉంచండి.' },
      { t: '2. యాక్సిలరేటర్ ఇవ్వండి', d: 'క్లచ్ వదిలే ముందు ఇంజిన్‌ను ~1500 RPM కు తీసుకురండి.' },
      { t: '3. బైట్ పాయింట్ గుర్తించండి', d: 'క్లచ్‌ను 50% బైట్ జోన్ వరకు వదలండి — RPM 1200 వద్ద నిలబడుతుంది.' },
      { t: '4. హ్యాండ్‌బ्रेక్ వదిలి ఎక్కండి', d: 'హ్యాండ్‌బ्रेక్ దించి 2000 RPM తో సురక్షితంగా పైకి వెళ్ళండి.' },
    ],
  },
} as const

export const ClutchControlSimulation: React.FC<SimulationProps> = ({ onComplete }) => {
  const uid = useId().replace(/:/g, '')
  const { language } = useLanguageStore()
  const lang = language === 'HI' || language === 'TE' ? language : 'EN'
  const t = DICT[lang]

  const [step, setStep] = useState(0)
  const [speed, setSpeed] = useState(0)
  const [rpm, setRpm] = useState(800)
  const [isAnimating, setIsAnimating] = useState(false)
  const [autoPlay, setAutoPlay] = useState(false)

  // Manual sandbox override states (when learner plays with live pedals directly)
  const [sandboxActive, setSandboxActive] = useState(false)
  const [manualClutch, setManualClutch] = useState(100) // 100 = floor pressed, 50 = bite, 0 = released
  const [manualGas, setManualGas] = useState(0)
  const [manualHandbrake, setManualHandbrake] = useState(true)

  const stepsInfo = [
    { gear: '1', targetRpm: 800, targetSpeed: 0, clutch: 100, gas: 0, hb: true, x: 118 },
    { gear: '1', targetRpm: 1500, targetSpeed: 0, clutch: 100, gas: 35, hb: true, x: 118 },
    { gear: '1', targetRpm: 1200, targetSpeed: 0, clutch: 50, gas: 40, hb: true, x: 126 },
    { gear: '1', targetRpm: 2000, targetSpeed: 18, clutch: 0, gas: 68, hb: false, x: 405 },
  ]

  useEffect(() => {
    if (sandboxActive) return
    if (step === 0) {
      setSpeed(0)
      setRpm(800)
      return
    }
    const preset = stepsInfo[step - 1]
    setIsAnimating(true)

    let currentRpm = rpm
    const rpmInterval = setInterval(() => {
      if (Math.abs(currentRpm - preset.targetRpm) <= 50) {
        currentRpm = preset.targetRpm
        setRpm(currentRpm)
        clearInterval(rpmInterval)
      } else {
        currentRpm += currentRpm < preset.targetRpm ? 50 : -50
        setRpm(currentRpm)
      }
    }, 45)

    let currentSpeed = speed
    const speedInterval = setInterval(() => {
      if (Math.abs(currentSpeed - preset.targetSpeed) <= 1) {
        currentSpeed = preset.targetSpeed
        setSpeed(currentSpeed)
        clearInterval(speedInterval)
      } else {
        currentSpeed += currentSpeed < preset.targetSpeed ? 1 : -1
        setSpeed(currentSpeed)
      }
    }, 80)

    const doneTimer = setTimeout(() => {
      clearInterval(rpmInterval)
      clearInterval(speedInterval)
      setRpm(preset.targetRpm)
      setSpeed(preset.targetSpeed)
      setIsAnimating(false)
      if (step === 4 && onComplete) onComplete()
    }, 1350)

    return () => {
      clearInterval(rpmInterval)
      clearInterval(speedInterval)
      clearTimeout(doneTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, sandboxActive])

  // Optional auto-demo mode
  useEffect(() => {
    if (!autoPlay || isAnimating) return
    if (step >= 4) {
      setAutoPlay(false)
      return
    }
    const tId = setTimeout(() => setStep((s) => Math.min(4, s + 1)), 900)
    return () => clearTimeout(tId)
  }, [autoPlay, isAnimating, step])

  const handleNext = () => {
    if (!isAnimating && step < 4) {
      setSandboxActive(false)
      setStep((prev) => prev + 1)
    }
  }
  const handlePrev = () => {
    if (!isAnimating && step > 0) {
      setSandboxActive(false)
      setStep((prev) => prev - 1)
    }
  }
  const handleSelectStep = (idx: number) => {
    if (!isAnimating) {
      setSandboxActive(false)
      setAutoPlay(false)
      setStep(idx)
    }
  }
  const handleReset = () => {
    if (!isAnimating) {
      setAutoPlay(false)
      setSandboxActive(false)
      setManualClutch(100)
      setManualGas(0)
      setManualHandbrake(true)
      setStep(0)
      setSpeed(0)
      setRpm(800)
    }
  }

  // Derive active telemetry (guided preset OR interactive pedal sandbox)
  const inBiteZone = manualClutch >= 40 && manualClutch <= 60
  const isStallRisk = sandboxActive && manualClutch < 30 && manualGas < 25
  const isRollback = sandboxActive && !manualHandbrake && !inBiteZone && manualClutch > 60
  const isSandboxClimbing = sandboxActive && !manualHandbrake && manualClutch <= 55 && manualGas >= 35 && !isStallRisk

  const activeGear = sandboxActive ? '1' : step === 0 ? 'N' : stepsInfo[step - 1].gear
  const clutchDepth = sandboxActive ? manualClutch : step === 0 ? 100 : stepsInfo[step - 1].clutch
  const gasDepth = sandboxActive ? manualGas : step === 0 ? 0 : stepsInfo[step - 1].gas
  const handbrakeEngaged = sandboxActive ? manualHandbrake : step === 0 ? true : stepsInfo[step - 1].hb

  const displayRpm = sandboxActive
    ? isStallRisk
      ? 200
      : Math.max(700, Math.round(800 + manualGas * 28 - (inBiteZone ? 300 : 0)))
    : rpm

  const displaySpeed = sandboxActive ? (isSandboxClimbing ? 16 : 0) : speed

  // Slope car X along the rotated tarmac coordinate group (zero vertical alignment error!)
  const carSlopeX = sandboxActive
    ? isSandboxClimbing
      ? 390
      : isRollback
        ? 58
        : inBiteZone
          ? 130
          : 118
    : step === 0
      ? 118
      : stepsInfo[step - 1].x

  const updateSandbox = (nextClutch: number, nextGas: number, nextHb: boolean) => {
    setAutoPlay(false)
    setSandboxActive(true)
    setManualClutch(nextClutch)
    setManualGas(nextGas)
    setManualHandbrake(nextHb)
  }

  return (
    <div className="w-full h-full flex flex-col justify-between bg-void relative overflow-hidden select-none">
      <div className="flex-1 relative w-full bg-[#0c1424] border-b border-border overflow-hidden">
        <ScaledCanvas canvasWidth={640} canvasHeight={315}>
          <div className="w-[640px] h-[315px] relative flex flex-col overflow-hidden">
            {/* Upper Hill & Asphalt Scene inside unified crisp SVG + Car layer */}
            <div className="relative h-[218px] w-full overflow-hidden">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 640 218" fill="none">
                <defs>
                  <linearGradient id={`hillSky-${uid}`} x1="0" y1="0" x2="0" y2="218" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0f172a" />
                    <stop offset="65%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#1e3a5f" />
                  </linearGradient>
                  <linearGradient id={`tarmac-${uid}`} x1="0" y1="0" x2="0" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#262e3d" />
                    <stop offset="100%" stopColor="#141822" />
                  </linearGradient>
                </defs>

                <rect width="640" height="218" fill={`url(#hillSky-${uid})`} />

                {/* Layered foothill silhouettes */}
                <path d="M0,152 Q160,92 340,126 T640,68 L640,218 L0,218 Z" fill="#14532d" opacity="0.45" />
                <path d="M0,168 Q210,122 420,138 T640,86 L640,218 L0,218 Z" fill="#166534" opacity="0.72" />

                {/* Guardrail posts along crest */}
                <g transform="translate(0, 198) rotate(-10)">
                  {[30, 110, 190, 270, 350, 430, 510, 590].map((px) => (
                    <g key={px}>
                      <rect x={px} y="-14" width="4" height="14" fill="#94a3b8" />
                      <rect x={px - 1} y="-11" width="84" height="4" fill="#cbd5e1" opacity="0.55" />
                    </g>
                  ))}

                  {/* Roadside Indian Steep Incline Sign */}
                  <g transform="translate(525, -42)">
                    <rect x="-1.5" y="6" width="3" height="36" fill="#94a3b8" />
                    <RoadTrafficSign kind="steep-hill" x={0} y={0} scale={1.15} />
                  </g>

                  {/* Continuous Paved 12-Degree Road Platform (Road surface y=0) */}
                  <rect x="-80" y="0" width="820" height="240" fill={`url(#tarmac-${uid})`} />
                  {/* Crisp Top Road Edge Shoulder */}
                  <rect x="-80" y="0" width="820" height="5" fill="#f8fafc" />
                  {/* Dashed Center Guide Line */}
                  <line x1="-60" y1="22" x2="720" y2="22" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="16 12" opacity="0.82" />
                </g>
              </svg>

              {/* Car placed in IDENTICAL rotated slope coordinates -> tires kiss y=0 flush! */}
              <div
                className="absolute left-0 top-[198px] origin-top-left pointer-events-none"
                style={{ transform: 'rotate(-10deg)' }}
              >
                <div
                  className="transition-all duration-[1350ms] ease-in-out"
                  style={{
                    transform: `translate(${carSlopeX}px, -53.5px) rotate(${
                      (step === 3 && !sandboxActive) || (sandboxActive && inBiteZone) ? -1.5 : 0
                    }deg)`,
                  }}
                >
                  <RealisticSideProfileSVG
                    step={sandboxActive ? 1 : step}
                    speed={displaySpeed}
                    braking={handbrakeEngaged || (step === 1 && !sandboxActive)}
                    color="#2563eb"
                  />
                </div>
              </div>

              {/* Crisp Corner Status Pills */}
              <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-slate-950/90 border border-white/15 text-[10px] font-mono font-bold text-amber-300 shadow">
                {t.incline}
              </div>

              {((step === 3 && !sandboxActive) || (sandboxActive && inBiteZone && !isStallRisk && !isSandboxClimbing)) && (
                <div className="absolute top-3 right-14 z-20 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-mono font-extrabold shadow-lg">
                  {t.biteBadge}
                </div>
              )}

              {((step === 4 && !sandboxActive) || isSandboxClimbing) && (
                <div className="absolute top-3 right-14 z-20 px-3 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-mono font-extrabold shadow-lg">
                  {t.climbBadge}
                </div>
              )}

              {isRollback && (
                <div className="absolute top-3 right-14 z-20 px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-mono font-extrabold shadow-lg animate-pulse">
                  {t.rollbackBadge}
                </div>
              )}

              {isStallRisk && (
                <div className="absolute top-3 right-14 z-20 px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-mono font-extrabold shadow-lg">
                  {t.stallBadge}
                </div>
              )}
            </div>

            {/* Bottom Interactive Cockpit Strip (Tachometer + Interactive Clutch/Gas Sliders + Handbrake Lever) */}
            <div className="h-[97px] bg-slate-950 border-t border-slate-800 flex items-center justify-between px-4 py-1.5 relative z-20 shrink-0 gap-3">
              {/* Precision SVG Tachometer */}
              <div className="relative w-[78px] h-[78px] shrink-0 flex items-center justify-center">
                <svg className="w-[78px] h-[78px]" viewBox="0 0 88 88" fill="none">
                  <circle cx="44" cy="44" r="39" fill="#090d16" stroke="#334155" strokeWidth="2.5" />
                  <path d="M 14 66 A 34 34 0 1 1 74 66" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
                  <path d="M 65 20 A 34 34 0 0 1 74 66" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" opacity="0.65" />
                  {[0, 1, 2, 3, 4, 5].map((num) => {
                    const angleDeg = -135 + (num / 5) * 270
                    const rad = ((angleDeg - 90) * Math.PI) / 180
                    const tx = 44 + Math.cos(rad) * 26
                    const ty = 44 + Math.sin(rad) * 26
                    return (
                      <text
                        key={num}
                        x={tx}
                        y={ty + 3}
                        textAnchor="middle"
                        fill={num >= 4 ? '#f87171' : '#94a3b8'}
                        fontSize="7"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {num}
                      </text>
                    )
                  })}
                  <text x="44" y="25" textAnchor="middle" fill="#64748b" fontSize="6" fontWeight="bold" fontFamily="monospace">
                    {t.rpm}
                  </text>
                  <g
                    style={{
                      transformOrigin: '44px 44px',
                      transform: `rotate(${-135 + Math.min(270, (displayRpm / 5000) * 270)}deg)`,
                      transition: 'transform 260ms ease-out',
                    }}
                  >
                    <line x1="44" y1="44" x2="44" y2="14" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
                  </g>
                  <circle cx="44" cy="44" r="4" fill="#e2e8f0" />
                </svg>
                <span
                  className={`absolute bottom-1 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] leading-none font-mono font-extrabold ${
                    displayRpm >= 1400 ? 'text-sky-400' : 'text-white'
                  }`}
                >
                  {displayRpm}
                </span>
              </div>

              {/* Interactive Clutch Bite Slider + Gas Throttle */}
              <div className="flex-1 flex items-center gap-4 bg-slate-900/95 border border-slate-800 rounded-xl px-3.5 py-2">
                {/* Clutch Pedal Interactive Slider */}
                <div className="flex-1 flex flex-col gap-1">
                  <div className="flex justify-between items-center text-[9px] font-mono font-bold">
                    <span className="text-slate-300">
                      {t.clutchPedal} <span className="text-sky-400/80 font-normal">({t.interactiveHint})</span>
                    </span>
                    <span className={inBiteZone || (step === 3 && !sandboxActive) ? 'text-amber-400' : clutchDepth === 100 ? 'text-sky-400' : 'text-emerald-400'}>
                      {clutchDepth >= 90 ? t.pressed : inBiteZone || clutchDepth === 50 ? t.halfBite : t.up}
                    </span>
                  </div>
                  <div className="relative h-5 w-full rounded-full bg-slate-800 border border-slate-700 overflow-hidden flex items-center">
                    <div
                      className={`absolute top-0 bottom-0 left-[40%] w-[20%] transition-colors ${
                        (step === 3 && !sandboxActive) || (sandboxActive && inBiteZone)
                          ? 'bg-amber-400/90 shadow-[0_0_10px_#fbbf24]'
                          : 'bg-amber-500/35'
                      }`}
                    />
                    <div
                      className="absolute top-0.5 bottom-0.5 w-3 rounded-full bg-white shadow pointer-events-none transition-all duration-150"
                      style={{ left: `clamp(2px, calc(${clutchDepth}% - 6px), calc(100% - 14px))` }}
                    />
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={clutchDepth}
                      aria-label="Clutch pedal depth"
                      onChange={(e) => updateSandbox(Number(e.target.value), gasDepth, handbrakeEngaged)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                    />
                  </div>
                  <span className="text-[8px] font-mono text-amber-400 text-center tracking-wider">▲ {t.biteZone} ▲</span>
                </div>

                {/* Gas Pedal Interactive Slider */}
                <div className="w-[105px] flex flex-col gap-1 shrink-0">
                  <div className="flex justify-between items-center text-[9px] font-mono font-bold">
                    <span className="text-slate-300">{t.gasPedal}</span>
                    <span className="text-emerald-400">{gasDepth}%</span>
                  </div>
                  <div className="relative h-5 w-full rounded-full bg-slate-800 border border-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-sky-400 transition-all duration-150 pointer-events-none"
                      style={{ width: `${gasDepth}%` }}
                    />
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={gasDepth}
                      aria-label="Gas throttle percentage"
                      onChange={(e) => updateSandbox(clutchDepth, Number(e.target.value), handbrakeEngaged)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                    />
                  </div>
                  <span className="text-[8px] font-mono text-slate-400 text-center">THROTTLE</span>
                </div>
              </div>

              {/* Interactive Handbrake Lever Toggle */}
              <div className="flex flex-col items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => updateSandbox(clutchDepth, gasDepth, !handbrakeEngaged)}
                  className={`px-3 py-2 min-h-[36px] rounded-xl border font-mono text-[10px] font-extrabold tracking-wider transition-all duration-300 active:scale-95 ${
                    handbrakeEngaged
                      ? 'bg-red-500/20 border-red-500 text-red-400 shadow-[0_0_12px_rgba(239,68,68,0.25)]'
                      : 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                  }`}
                >
                  {handbrakeEngaged ? `● ${t.engaged}` : `✓ ${t.released}`}
                </button>
                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-wider">{t.handbrake}</span>
              </div>
            </div>
          </div>
        </ScaledCanvas>
      </div>

      <SimControlBar
        step={step}
        maxStep={4}
        speed={displaySpeed}
        gear={activeGear}
        gears={['R', 'N', '1', '2']}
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
        doneLabel={t.success}
        beginLabel={t.begin}
        nextLabel={t.next}
        kmhLabel={t.kmh}
        telemetryLabel={t.telemetry}
      />
    </div>
  )
}
