"use client"

import React, { useEffect, useId, useState } from 'react'
import { useLanguageStore } from '@/store/languageStore'
import {
  PavementChevron,
  RealisticCarSVG,
  RoadTrafficSign,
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
    completed: 'Exited Safely',
    clockwiseBadge: 'CLOCKWISE ↻ • GIVE WAY TO RIGHT',
    lookRight: 'LOOK RIGHT ➔ YIELD',
    exitSignal: '← LEFT INDICATOR TO EXIT',
    initialTitle: 'Roundabout Approach',
    initialDesc: 'Approach in the left lane. Slow down and yield to traffic from the right.',
    steps: [
      { t: '1. Slow & Yield to Right', d: 'Stop at the Give-Way line. Let clockwise traffic from your right pass.' },
      { t: '2. Right Clear — Enter Clockwise', d: 'Check right is clear, then steer smoothly into the clockwise circle.' },
      { t: '3. Navigate Clockwise', d: 'Follow the clockwise lane steadily around the central landscaped island.' },
      { t: '4. Signal Left & Exit', d: 'Indicate left before your exit and merge cleanly into the outgoing left lane.' },
    ],
  },
  HI: {
    telemetry: 'टेलीमेट्री स्थिति',
    begin: 'शुरू करें',
    next: 'अगला',
    kmh: 'किमी/घं',
    completed: 'सुरक्षित बाहर निकले',
    clockwiseBadge: 'दक्षिणावर्त ↻ • दाएँ से आने वालों को रास्ता दें',
    lookRight: 'दाएँ देखें ➔ रास्ता दें',
    exitSignal: '← बाहर निकलने के लिए बायां इंडिकेटर',
    initialTitle: 'गोलचक्कर के पास',
    initialDesc: 'बाईं लेन में धीमा करें। दाएँ से आने वाले यातायात को रास्ता दें।',
    steps: [
      { t: '1. धीमा करें व दाएँ रास्ता दें', d: 'गिव-वे लाइन पर रुकें। दाईं ओर से आ रहे ट्रैफिक को गुजरने दें।' },
      { t: '2. दायां साफ़ — दक्षिणावर्त प्रवेश', d: 'दायां साफ़ होने पर दक्षिणावर्त (Clockwise) गोलचक्कर में प्रवेश करें।' },
      { t: '3. गोलचक्कर में घूमें', d: 'केंद्रीय द्वीप के चारों ओर अपनी लेन में दक्षिणावर्त घूमें।' },
      { t: '4. बायां संकेत दें व बाहर निकलें', d: 'बाहर निकलने से पहले बायां इंडिकेटर दें और बाईं लेन में जाएँ।' },
    ],
  },
  TE: {
    telemetry: 'టెలిమెట్రీ స్థితి',
    begin: 'ప్రారంభించండి',
    next: 'తదుపరి',
    kmh: 'కిమీ/గం',
    completed: 'సురక్షితంగా బయటకు',
    clockwiseBadge: 'సవ్యదిశలో ↻ • కుడి వైపు ట్రాఫిక్‌కు దారివ్వండి',
    lookRight: 'కుడి వైపు చూడండి ➔ దారివ్వండి',
    exitSignal: '← బయటకు వెళ్లడానికి ఎడమ ఇండికేటర్',
    initialTitle: 'రౌండ్‌అబౌట్ వద్ద',
    initialDesc: 'ఎడమ లేన్‌లో నెమ్మదించండి. కుడి వైపు నుండి వచ్చే వాహనాలకు దారివ్వండి.',
    steps: [
      { t: '1. నెమ్మదించి కుడికి దారివ్వండి', d: 'గివ్-వే లైన్ వద్ద ఆగి, కుడి నుండి వచ్చే వాహనాలకు దారివ్వండి.' },
      { t: '2. కుడి ఖాళీ — సవ్యదిశలో ప్రవేశం', d: 'కుడి వైపు ఖాళీగా ఉన్నప్పుడు సవ్యదిశ (Clockwise) వలయంలోకి వెళ్లండి.' },
      { t: '3. వలయంలో తిరగండి', d: 'మధ్య దీవి చుట్టూ మీ లేన్‌లో సవ్యదిశలో ప్రయాణించండి.' },
      { t: '4. ఎడమ సిగ్నల్ వేసి బయటకు', d: 'ఎగ్జిట్ ముందు ఎడమ ఇండికేటర్ వేసి ఎడమ లేన్‌లోకి వెళ్లండి.' },
    ],
  },
} as const

export const RoundaboutSimulation: React.FC<SimulationProps> = ({ onComplete }) => {
  const uid = useId().replace(/:/g, '')
  const { language } = useLanguageStore()
  const lang = language === 'HI' || language === 'TE' ? language : 'EN'
  const t = DICT[lang]

  const [step, setStep] = useState(0)
  const [speed, setSpeed] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [autoPlay, setAutoPlay] = useState(false)

  // Center of roundabout = (320, 144), mid-lane radius = 66px, outer asphalt radius = 94px
  const CX = 320
  const CY = 144
  const R = 66

  const [playerPose, setPlayerPose] = useState({ x: 299, y: 274, deg: -90 })
  const [trafficTheta, setTrafficTheta] = useState(12)

  const stepsInfo = [
    { gear: 'D', wheelAngle: 0, tireSteer: 0, targetSpeed: 10 },
    { gear: 'D', wheelAngle: -35, tireSteer: -24, targetSpeed: 18 },
    { gear: 'D', wheelAngle: 75, tireSteer: 30, targetSpeed: 20 },
    { gear: 'D', wheelAngle: -35, tireSteer: -24, targetSpeed: 22 },
  ]

  useEffect(() => {
    if (step === 0) {
      setSpeed(0)
      setPlayerPose({ x: 299, y: 274, deg: -90 })
      setTrafficTheta(12)
      return
    }

    setIsAnimating(true)
    const targetSpeed = stepsInfo[step - 1].targetSpeed
    let curSpeed = speed
    const speedId = setInterval(() => {
      if (curSpeed < targetSpeed) {
        curSpeed += 2
        setSpeed(Math.min(targetSpeed, curSpeed))
      } else if (curSpeed > targetSpeed) {
        curSpeed -= 2
        setSpeed(Math.max(targetSpeed, curSpeed))
      }
    }, 60)

    const duration = 1400
    const startTime = performance.now()
    let rafId = 0

    const animate = (now: number) => {
      const p = Math.min(1, (now - startTime) / duration)
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2

      if (step === 1) {
        setPlayerPose({ x: 299, y: 274 - 11 * ease, deg: -90 })
        setTrafficTheta(12 + 125 * ease)
      } else if (step === 2) {
        if (ease < 0.45) {
          const k = ease / 0.45
          setPlayerPose({ x: 299 - 26 * k, y: 263 - 66 * k, deg: -90 - 40 * k })
        } else {
          const k = (ease - 0.45) / 0.55
          const theta = 152 + 43 * k
          const rad = (theta * Math.PI) / 180
          setPlayerPose({
            x: CX + R * Math.cos(rad),
            y: CY + R * Math.sin(rad),
            deg: theta + 90,
          })
        }
        setTrafficTheta(137 + 90 * ease)
      } else if (step === 3) {
        const theta = 195 + 108 * ease
        const rad = (theta * Math.PI) / 180
        setPlayerPose({
          x: CX + R * Math.cos(rad),
          y: CY + R * Math.sin(rad),
          deg: theta + 90,
        })
        setTrafficTheta(227 + 95 * ease)
      } else if (step === 4) {
        if (ease < 0.4) {
          const k = ease / 0.4
          const theta = 303 + 22 * k
          const rad = (theta * Math.PI) / 180
          setPlayerPose({
            x: CX + R * Math.cos(rad),
            y: CY + R * Math.sin(rad),
            deg: theta + 90,
          })
        } else {
          const k = (ease - 0.4) / 0.6
          const sx = CX + R * Math.cos((325 * Math.PI) / 180)
          const sy = CY + R * Math.sin((325 * Math.PI) / 180)
          setPlayerPose({
            x: sx + (515 - sx) * k,
            y: sy + (122 - sy) * k,
            deg: 0,
          })
        }
        setTrafficTheta(322 + 90 * ease)
      }

      if (p < 1) {
        rafId = requestAnimationFrame(animate)
      }
    }

    rafId = requestAnimationFrame(animate)
    const fallbackTimer = setTimeout(() => {
      cancelAnimationFrame(rafId)
      if (step === 1) {
        setPlayerPose({ x: 299, y: 263, deg: -90 })
        setTrafficTheta(137)
      } else if (step === 2) {
        const rad = (195 * Math.PI) / 180
        setPlayerPose({ x: CX + R * Math.cos(rad), y: CY + R * Math.sin(rad), deg: 285 })
        setTrafficTheta(227)
      } else if (step === 3) {
        const rad = (303 * Math.PI) / 180
        setPlayerPose({ x: CX + R * Math.cos(rad), y: CY + R * Math.sin(rad), deg: 393 })
        setTrafficTheta(322)
      } else if (step === 4) {
        setPlayerPose({ x: 515, y: 122, deg: 0 })
        setTrafficTheta(412)
      }
      clearInterval(speedId)
      setSpeed(targetSpeed)
      setIsAnimating(false)
      if (step === 4 && onComplete) onComplete()
    }, duration + 60)

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(fallbackTimer)
      clearInterval(speedId)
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
      setPlayerPose({ x: 299, y: 274, deg: -90 })
      setTrafficTheta(12)
    }
  }

  const activeGear = step === 0 ? 'P' : stepsInfo[step - 1].gear
  const activeWheelAngle = step === 0 ? 0 : stepsInfo[step - 1].wheelAngle
  const activeTireSteer = step === 0 ? 0 : stepsInfo[step - 1].tireSteer

  const trafficRad = (trafficTheta * Math.PI) / 180
  const trafficX = CX + R * Math.cos(trafficRad)
  const trafficY = CY + R * Math.sin(trafficRad)
  const trafficDeg = trafficTheta + 90

  return (
    <div className="w-full h-full flex flex-col justify-between bg-void relative overflow-hidden select-none">
      <div className="flex-1 relative w-full bg-[#114228] border-b border-border overflow-hidden">
        <ScaledCanvas canvasWidth={640} canvasHeight={308}>
          <div className="w-[640px] h-[308px] relative">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 640 308" fill="none">
              <defs>
                <linearGradient id={`rbGrass-${uid}`} x1="0" y1="0" x2="640" y2="308" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0f3d26" />
                  <stop offset="50%" stopColor="#166534" />
                  <stop offset="100%" stopColor="#0b2e1c" />
                </linearGradient>
                <radialGradient id={`rbRing-${uid}`} cx="50%" cy="50%" r="55%">
                  <stop offset="45%" stopColor="#1c222e" />
                  <stop offset="100%" stopColor="#262e3d" />
                </radialGradient>
              </defs>

              <rect width="640" height="308" fill={`url(#rbGrass-${uid})`} />

              {/* Decorative Tree Canopy Clusters in Outer Quadrants */}
              {[
                { x: 64, y: 48 },
                { x: 576, y: 48 },
                { x: 64, y: 262 },
                { x: 576, y: 262 },
              ].map((tree, i) => (
                <g key={i} opacity="0.72">
                  <circle cx={tree.x} cy={tree.y} r="24" fill="#0b2e1c" />
                  <circle cx={tree.x - 4} cy={tree.y - 3} r="17" fill="#15803d" />
                </g>
              ))}

              {/* Flared 4-Arm Asphalt Intersection Base */}
              <rect x="0" y={CY - 44} width="640" height="88" fill="#1e2430" stroke="#e2e8f0" strokeWidth="2.5" strokeOpacity="0.8" />
              <rect x={CX - 44} y="0" width="88" height="308" fill="#1e2430" stroke="#e2e8f0" strokeWidth="2.5" strokeOpacity="0.8" />
              {/* Outer Roundabout Asphalt Ring */}
              <circle cx={CX} cy={CY} r="94" fill={`url(#rbRing-${uid})`} stroke="#e2e8f0" strokeWidth="2.5" strokeOpacity="0.82" />

              {/* Center Solid Amber Approach Dividers (Before Splitter Islands) */}
              <line x1="0" y1={CY} x2={CX - 135} y2={CY} stroke="#fbbf24" strokeWidth="2" strokeDasharray="8 6" />
              <line x1={CX + 135} y1={CY} x2="640" y2={CY} stroke="#fbbf24" strokeWidth="2" strokeDasharray="8 6" />
              <line x1={CX} y1="0" x2={CX} y2={CY - 125} stroke="#fbbf24" strokeWidth="2" strokeDasharray="8 6" />
              <line x1={CX} y1={CY + 135} x2={CX} y2="308" stroke="#fbbf24" strokeWidth="2" strokeDasharray="8 6" />

              {/* 4 Raised Triangular Civil Splitter Islands (Separating Entry vs Exit Arms) */}
              <polygon points={`${CX - 16},${CY + 94} ${CX + 16},${CY + 94} ${CX},${CY + 135}`} fill="#334155" stroke="#f8fafc" strokeWidth="2" strokeLinejoin="round" />
              <polygon points={`${CX - 16},${CY - 94} ${CX + 16},${CY - 94} ${CX},${CY - 128}`} fill="#334155" stroke="#f8fafc" strokeWidth="2" strokeLinejoin="round" />
              <polygon points={`${CX - 94},${CY - 16} ${CX - 94},${CY + 16} ${CX - 135},${CY}`} fill="#334155" stroke="#f8fafc" strokeWidth="2" strokeLinejoin="round" />
              <polygon points={`${CX + 94},${CY - 16} ${CX + 94},${CY + 16} ${CX + 135},${CY}`} fill="#334155" stroke="#f8fafc" strokeWidth="2" strokeLinejoin="round" />

              {/* Circulating Lane Guide Circle */}
              <circle cx={CX} cy={CY} r={R} fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="9 8" opacity="0.5" />

              {/* Dotted Give-Way Shark-Teeth Yield Line (South Left Entry Lane) */}
              <line x1="278" y1="234" x2="318" y2="234" stroke="#ffffff" strokeWidth="4" strokeDasharray="7 5" />

              {/* Crisp Painted Clockwise Pavement Chevrons (zero Unicode arrows!) */}
              <PavementChevron x={CX} y={CY - 66} rotation={0} color="rgba(56, 189, 248, 0.85)" scale={0.95} />
              <PavementChevron x={CX + 66} y={CY} rotation={90} color="rgba(56, 189, 248, 0.85)" scale={0.95} />
              <PavementChevron x={CX} y={CY + 66} rotation={180} color="rgba(56, 189, 248, 0.85)" scale={0.95} />
              <PavementChevron x={CX - 66} y={CY} rotation={270} color="rgba(56, 189, 248, 0.85)" scale={0.95} />

              {/* Approach & Exit Lane Chevrons */}
              <PavementChevron x={298} y={292} rotation={-90} scale={0.85} />
              <PavementChevron x={545} y={122} rotation={0} color="#4ade80" scale={0.95} />
              <text x="580" y="125" textAnchor="middle" fill="#4ade80" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                EXIT
              </text>

              {/* Landscaped Curbed Central Island */}
              <circle cx={CX} cy={CY} r="40" fill="#14532d" stroke="#f8fafc" strokeWidth="3.2" />
              <circle cx={CX} cy={CY} r="28" fill="#166534" stroke="#4ade80" strokeWidth="1.4" strokeDasharray="5 4" />
              <circle cx={CX} cy={CY} r="13" fill="#15803d" />
              <path d={`M ${CX - 9} ${CY - 4} A 10 10 0 1 1 ${CX + 4} ${CY + 9}`} stroke="#bbf7d0" strokeWidth="2.4" strokeLinecap="round" fill="none" />
              <polygon points={`${CX + 4},${CY + 6} ${CX + 4},${CY + 12} ${CX - 1},${CY + 9}`} fill="#bbf7d0" />

              {/* Indian RTO Roadside Signs (South Approach Verge) */}
              <RoadTrafficSign kind="give-way" x={256} y={248} scale={1.1} />
              <RoadTrafficSign kind="roundabout" x={256} y={284} scale={1.05} />

              {/* Ghost Planned Route (South -> Clockwise -> East Exit) */}
              {step >= 2 && (
                <path
                  d={`M 299 263 L 274 186 A 66 66 0 1 1 362 96 L 515 122`}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  strokeDasharray="7 5"
                  opacity="0.72"
                />
              )}
            </svg>

            {/* Top HUD Pills */}
            <div className="absolute top-2.5 left-3 z-30 px-3 py-1 rounded-full bg-slate-950/90 border border-white/15 text-[9.5px] font-mono font-bold text-sky-300 shadow">
              {t.clockwiseBadge}
            </div>
            {step === 1 && (
              <div className="absolute top-2.5 right-14 z-30 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-mono font-extrabold shadow-lg animate-pulse">
                {t.lookRight}
              </div>
            )}
            {step === 4 && (
              <div className="absolute top-2.5 right-14 z-30 px-3 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-mono font-extrabold shadow-lg">
                {t.exitSignal}
              </div>
            )}

            {/* Circulating Red Traffic Sedan */}
            <div
              className="absolute z-20 top-0 left-0 pointer-events-none"
              style={{
                transform: `translate(${trafficX - 56}px, ${trafficY - 25}px) rotate(${trafficDeg}deg) scale(0.56)`,
                transformOrigin: '56px 25px',
              }}
            >
              <RealisticCarSVG colorClass="red" showLights={true} step={1} activeGear="D" wheelSteerDeg={16} />
            </div>

            {/* Player Cobalt Sedan */}
            <div
              className="absolute z-20 top-0 left-0 pointer-events-none"
              style={{
                transform: `translate(${playerPose.x - 56}px, ${playerPose.y - 25}px) rotate(${playerPose.deg}deg) scale(0.56)`,
                transformOrigin: '56px 25px',
              }}
            >
              <RealisticCarSVG
                colorClass="cobalt"
                showLights={true}
                step={step}
                activeGear={activeGear}
                wheelSteerDeg={activeTireSteer}
                braking={step === 1}
                leftBlinker={step === 4}
              />
            </div>
          </div>
        </ScaledCanvas>
      </div>

      <SimControlBar
        step={step}
        maxStep={4}
        speed={speed}
        gear={activeGear}
        wheelAngle={activeWheelAngle}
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
