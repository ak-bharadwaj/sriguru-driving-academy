"use client"

import React, { useEffect, useState } from 'react'
import { Key } from 'lucide-react'
import { useLanguageStore } from '@/store/languageStore'
import {
  PavementChevron,
  RealisticCarSVG,
  RealisticSideProfileSVG,
  ScaledCanvas,
  SimControlBar,
} from './sim-kit/AutomotivePrimitives'
import { ClutchControlSimulation } from './sim-kit/ClutchHillSimulation'
import { ThreePointTurnSimulation } from './sim-kit/ThreePointTurnSim'
import { EmergencyBrakingSimulation } from './sim-kit/EmergencyBrakingSim'
import { RoundaboutSimulation } from './sim-kit/RoundaboutSim'
import { NightDrivingSimulation } from './sim-kit/NightDrivingSim'

export {
  ScaledCanvas,
  RealisticCarSVG,
  RealisticSideProfileSVG,
  SimControlBar,
  ClutchControlSimulation,
  ThreePointTurnSimulation,
  EmergencyBrakingSimulation,
  RoundaboutSimulation,
  NightDrivingSimulation,
}

export interface SimulationProps {
  onComplete?: () => void
}

const SIM_T = {
  EN: {
    telemetry: 'Telemetry Status',
    begin: 'Begin',
    next: 'Next',
    kmh: 'km/h',
    rpm: 'RPM',
    startup: {
      initialTitle: 'Vehicle Pre-Flight',
      initialDesc: "Perform safety checks before ignition. Click 'Begin'.",
      engineOn: 'Engine Started',
      steps: [
        { t: '1. Seatbelt Fastened', d: 'Secure your seatbelt across your chest and lap.' },
        { t: '2. Gear to Neutral', d: 'Ensure the transmission is disengaged (Neutral).' },
        { t: '3. Depress Clutch', d: 'Press the clutch pedal fully to the floor.' },
        { t: '4. Ignition Crank', d: 'Turn the key. Observe the tachometer sweep.' },
      ],
    },
    steering: {
      initialTitle: 'Slalom Approach',
      initialDesc: "Prepare to weave smoothly around the cones. Click 'Begin'.",
      passed: 'Passed',
      steps: [
        { t: '1. Approach First Cone', d: 'Maintain steady 15 km/h approach with hands at 9 & 3 position.' },
        { t: '2. Steer Left (Evasive)', d: 'Turn wheel smoothly left to clear the first hazard cone.' },
        { t: '3. Steer Right (Recovery)', d: 'Counter-steer right smoothly around the second cone.' },
        { t: '4. Straighten & Halt', d: 'Center the steering wheel cleanly and stop within the lane.' },
      ],
    },
    merge: {
      initialTitle: 'Slip Road Entry',
      initialDesc: "Prepare to merge onto the expressway. Click 'Begin'.",
      merged: 'Merged Safely',
      steps: [
        { t: '1. Build Momentum', d: 'Accelerate on the slip road to match expressway traffic speed.' },
        { t: '2. Check Mirrors & Signal', d: 'Turn on your right indicator and check the right side mirror + blind spot.' },
        { t: '3. Merge Right Smoothly', d: 'Steer smoothly across the dashed merge line behind the red car.' },
        { t: '4. Establish Lane', d: 'Straighten your wheel and hold steady expressway cruising speed.' },
      ],
    },
  },
  HI: {
    telemetry: 'टेलीमेट्री स्थिति',
    begin: 'शुरू करें',
    next: 'अगला',
    kmh: 'किमी/घं',
    rpm: 'RPM',
    startup: {
      initialTitle: 'वाहन प्री-फ्लाइट',
      initialDesc: "इग्निशन से पहले सुरक्षा जांच करें। 'शुरू करें' पर क्लिक करें।",
      engineOn: 'इंजन चालू',
      steps: [
        { t: '1. सीटबेल्ट बंधा', d: 'अपनी छाती और गोद में सीटबेल्ट सुरक्षित करें।' },
        { t: '2. न्यूट्रल गियर', d: 'सुनिश्चित करें कि गियर न्यूट्रल में है।' },
        { t: '3. क्लच दबाएं', d: 'क्लच पेडल को पूरी तरह से फर्श तक दबाएं।' },
        { t: '4. इग्निशन क्रैंक', d: 'चाबी घुमाएं और टैकोमीटर सुई देखें।' },
      ],
    },
    steering: {
      initialTitle: 'स्लैलम एप्रोच',
      initialDesc: "शंकुओं के बीच से सुरक्षित निकलने के लिए तैयार हों। 'शुरू करें' दबाएँ।",
      passed: 'उत्तीर्ण',
      steps: [
        { t: '1. पहले शंकु के पास जाएं', d: '9 और 3 बजे की स्थिति में स्टीयरिंग पकड़ें और गति स्थिर रखें।' },
        { t: '2. बाएँ मुड़ें (बचाव)', d: 'पहले शंकु से बचने के लिए स्टीयरिंग व्हील बाएँ घुमाएँ।' },
        { t: '3. दाएँ मुड़ें (रिकवरी)', d: 'दूसरे शंकु के चारों ओर वापस आने के लिए दाएँ मोड़ें।' },
        { t: '4. सीधा करें और रुकें', d: 'स्टीयरिंग को सीधा करें और लेन में सुरक्षित रुकें।' },
      ],
    },
    merge: {
      initialTitle: 'स्लिप रोड एंट्री',
      initialDesc: "हाईवे में शामिल होने के लिए तैयार हों। 'शुरू करें' पर क्लिक करें।",
      merged: 'सुरक्षित मर्ज',
      steps: [
        { t: '1. गति बढ़ाएं', d: 'हाईवे यातायात के बराबर गति लाने के लिए स्लिप रोड पर गति बढ़ाएं।' },
        { t: '2. शीशे व सिग्नल जांचें', d: 'दायां इंडिकेटर चालू करें और ब्लाइंड स्पॉट की जांच करें।' },
        { t: '3. दाईं ओर मर्ज करें', d: 'हाईवे की बाईं लेन में सुरक्षित रूप से प्रवेश करें।' },
        { t: '4. लेन में स्थिर रहें', d: 'स्टीयरिंग सीधा करें और हाईवे गति बनाए रखें।' },
      ],
    },
  },
  TE: {
    telemetry: 'టెలిమెట్రీ',
    begin: 'ప్రారంభించండి',
    next: 'తదుపరి',
    kmh: 'కిమీ/గం',
    rpm: 'RPM',
    startup: {
      initialTitle: 'వాహనం ప్రీ-ఫ్లైట్',
      initialDesc: "ఇగ్నిషన్‌కు ముందు భద్రతా తనిఖీలు. 'ప్రారంభించండి' క్లిక్ చేయండి.",
      engineOn: 'ఇంజిన్ ప్రారంభమైంది',
      steps: [
        { t: '1. సీట్‌బెల్ట్', d: 'మీ సీట్‌బెల్ట్‌ను సురక్షితంగా కట్టుకోండి.' },
        { t: '2. గేర్ న్యూట్రల్', d: 'ట్రాన్స్‌మిషన్ న్యూట్రల్‌లో ఉందని నిర్ధారించుకోండి.' },
        { t: '3. క్లచ్ నొక్కండి', d: 'క్లచ్ పెడల్‌ను పూర్తిగా ఫ్లోర్‌కు నొక్కండి.' },
        { t: '4. ఇగ్నిషన్', d: 'కీని తిప్పండి. టాకోమీటర్ స్వీప్‌ను గమనించండి.' },
      ],
    },
    steering: {
      initialTitle: 'స్లాలమ్ అప్రోచ్',
      initialDesc: "కోన్‌ల మధ్య సురక్షితంగా తిరగడానికి 'ప్రారంభించండి' క్లిక్ చేయండి.",
      passed: 'పాస్ అయ్యారు',
      steps: [
        { t: '1. మొదటి కోన్ వైపు', d: 'స్టీరింగ్‌ను 9 & 3 స్థానంలో పట్టుకొని 15 కిమీ/గం వద్ద వెళ్లండి.' },
        { t: '2. ఎడమవైపు స్టీర్', d: 'మొదటి కోన్ తప్పించుకోవడానికి స్టీరింగ్ ఎడమవైపు తిప్పండి.' },
        { t: '3. కుడివైపు స్టీర్', d: 'రెండో కోన్ చుట్టూ మీ లేన్‌లోకి తిరిగి రావడానికి కుడివైపు తిప్పండి.' },
        { t: '4. నేరుగా చేసి ఆపండి', d: 'వీల్ నేరుగా చేసి లేన్‌లో ఆపండి.' },
      ],
    },
    merge: {
      initialTitle: 'స్లిప్ రోడ్ ఎంట్రీ',
      initialDesc: "హైవేలో విలీనం కావడానికి 'ప్రారంభించండి' క్లిక్ చేయండి.",
      merged: 'విలీనం అయింది',
      steps: [
        { t: '1. వేగం పెంచండి', d: 'హైవే ట్రాఫిక్ వేగానికి సరిపోయేలా స్లిప్ రోడ్‌లో వేగం పెంచండి.' },
        { t: '2. అద్దాలు & సిగ్నల్', d: 'కుడి ఇండికేటర్ ఆన్ చేసి సైడ్ అద్దం & బ్లైండ్ స్పాట్ చూడండి.' },
        { t: '3. కుడివైపు విలీనం', d: 'హైవే ఎడమ లేన్‌లోకి సున్నితంగా ప్రవేశించండి.' },
        { t: '4. లేన్ కొనసాగించండి', d: 'వీల్ నేరుగా చేసి స్థిర హైవే వేగాన్ని కొనసాగించండి.' },
      ],
    },
  },
} as const

/* ============================================================================
   1. VEHICLE STARTUP SIMULATION (Immersive Cockpit POV + SimControlBar)
   ============================================================================ */
export const VehicleStartupSimulation: React.FC<SimulationProps> = ({ onComplete }) => {
  const { language } = useLanguageStore()
  const lang = language === 'HI' || language === 'TE' ? language : 'EN'
  const t = SIM_T[lang]
  const tMod = t.startup

  const [step, setStep] = useState(0)
  const [rpm, setRpm] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleNext = () => {
    if (isAnimating || step >= 4) return
    setIsAnimating(true)

    if (step === 3) {
      let currentRpm = 0
      const upInterval = setInterval(() => {
        currentRpm += 400
        if (currentRpm >= 2000) {
          clearInterval(upInterval)
          const downInterval = setInterval(() => {
            currentRpm -= 200
            if (currentRpm <= 800) {
              clearInterval(downInterval)
              setRpm(800)
              setIsAnimating(false)
              if (onComplete) onComplete()
            } else {
              setRpm(currentRpm)
            }
          }, 50)
        } else {
          setRpm(currentRpm)
        }
      }, 50)
    } else {
      setTimeout(() => setIsAnimating(false), 700)
    }
    setStep((prev) => prev + 1)
  }

  const handleReset = () => {
    if (!isAnimating) {
      setStep(0)
      setRpm(0)
    }
  }

  return (
    <div className="w-full h-full flex flex-col justify-between bg-void relative overflow-hidden select-none">
      <div className="flex-1 relative w-full bg-[#1a2232] overflow-hidden flex flex-col">
        {/* Windshield View */}
        <div
          className={`absolute top-0 left-0 right-0 h-[126px] transition-colors duration-700 ${step >= 4 ? 'bg-slate-600' : 'bg-slate-800'}`}
          style={{ clipPath: 'polygon(0 0, 100% 0, 95% 100%, 5% 100%)' }}
        >
          <div className={`absolute top-2 left-1/4 right-1/4 h-7 bg-white/20 rounded-full transition-opacity duration-500 ${step >= 4 ? 'opacity-90' : 'opacity-30'}`} />
          <div className="absolute bottom-0 left-0 right-0 h-[26px] bg-[#151820]" />
        </div>

        {/* Dashboard Binnacle */}
        <div className="absolute top-[98px] left-[-12%] right-[-12%] h-[68px] bg-slate-800 rounded-t-[50%] shadow-[0_-8px_20px_rgba(0,0,0,0.6)] z-10 border-t border-slate-700" />

        <div className="absolute top-[128px] left-0 right-0 bottom-0 bg-slate-900 z-10 flex">
          {/* Left 55%: Cockpit Wheel + Dual Illuminated Dials */}
          <div className="relative w-[55%] h-full flex flex-col items-center">
            <div className={`absolute top-[-14px] left-1/2 -translate-x-1/2 w-[228px] h-[82px] bg-slate-950 rounded-t-[40px] rounded-b-xl border-[3px] flex justify-between items-center px-3 z-20 transition-all duration-700 ${step >= 4 ? 'border-sky-400/50 shadow-[0_0_24px_rgba(56,189,248,0.2)]' : 'border-slate-700'}`}>
              <div className={`w-[56px] h-[56px] rounded-full border-2 relative flex items-center justify-center ${step >= 4 ? 'border-sky-400/50 bg-blue-950/40' : 'border-slate-800 bg-slate-900'}`}>
                <span className={`text-[9px] font-bold font-mono ${step >= 4 ? 'text-white' : 'text-slate-600'}`}>{rpm}</span>
                <div
                  className="absolute bottom-1/2 left-1/2 w-[2.5px] h-[20px] origin-bottom rounded-full transition-all duration-75"
                  style={{
                    transform: `translateX(-50%) rotate(${-130 + (rpm / 8000) * 260}deg)`,
                    backgroundColor: step >= 4 ? '#38bdf8' : '#64748b',
                  }}
                />
              </div>
              <div className="flex flex-col items-center justify-center gap-1">
                <div className="flex gap-1">
                  <span className={`px-1.5 py-0.5 rounded text-[7px] font-mono font-bold ${step >= 1 ? 'bg-slate-800 text-emerald-400' : 'bg-red-600 text-white'}`}>SB</span>
                  <span className={`px-1.5 py-0.5 rounded text-[7px] font-mono font-bold ${step >= 4 ? 'bg-slate-800 text-emerald-400' : 'bg-amber-500 text-slate-950'}`}>ENG</span>
                </div>
                <span className="text-[8px] font-mono text-slate-400">0 {t.kmh}</span>
              </div>
              <div className={`w-[56px] h-[56px] rounded-full border-2 relative flex items-center justify-center ${step >= 4 ? 'border-sky-400/50 bg-blue-950/40' : 'border-slate-800 bg-slate-900'}`}>
                <span className={`text-[9px] font-bold font-mono ${step >= 4 ? 'text-white' : 'text-slate-600'}`}>0</span>
              </div>
            </div>

            {/* Pedals Floor */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[170px] h-[64px] bg-slate-950/90 rounded-t-2xl border-t-2 border-slate-700 flex items-end justify-center gap-5 pb-2 z-20">
              <div className="flex flex-col items-center">
                <div className={`w-[22px] bg-slate-500 rounded border-b-4 border-slate-900 transition-all duration-500 ${step >= 3 ? 'h-[18px] translate-y-2' : 'h-[32px]'}`} />
                <span className="text-[8px] font-mono font-bold text-slate-400 mt-1">C</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-[26px] h-[30px] bg-slate-500 rounded border-b-4 border-slate-900" />
                <span className="text-[8px] font-mono font-bold text-slate-400 mt-1">B</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-[16px] h-[38px] bg-slate-500 rounded border-b-4 border-slate-900" />
                <span className="text-[8px] font-mono font-bold text-slate-400 mt-1">G</span>
              </div>
            </div>
          </div>

          {/* Right 45%: Checklist Status Tiles */}
          <div className="w-[45%] h-full flex flex-col gap-1.5 py-2 pr-3 z-20">
            <div className={`flex-1 rounded-xl border flex items-center justify-between px-3 ${step >= 1 ? 'border-emerald-500/40 bg-emerald-500/10' : 'border-slate-700 bg-slate-950/70'}`}>
              <span className="text-[10px] font-mono font-bold text-slate-300">SEATBELT</span>
              <span className={`text-[10px] font-bold ${step >= 1 ? 'text-emerald-400' : 'text-slate-500'}`}>{step >= 1 ? '✓ Fastened' : 'Open'}</span>
            </div>
            <div className={`flex-1 rounded-xl border flex items-center justify-between px-3 ${step >= 2 ? 'border-emerald-500/40 bg-emerald-500/10' : 'border-slate-700 bg-slate-950/70'}`}>
              <span className="text-[10px] font-mono font-bold text-slate-300">GEAR</span>
              <span className={`text-[10px] font-bold ${step >= 2 ? 'text-emerald-400' : 'text-slate-500'}`}>{step >= 2 ? '✓ Neutral (N)' : 'Park (P)'}</span>
            </div>
            <div className={`flex-1 rounded-xl border flex items-center justify-between px-3 ${step >= 3 ? 'border-emerald-500/40 bg-emerald-500/10' : 'border-slate-700 bg-slate-950/70'}`}>
              <span className="text-[10px] font-mono font-bold text-slate-300">CLUTCH</span>
              <span className={`text-[10px] font-bold ${step >= 3 ? 'text-emerald-400' : 'text-slate-500'}`}>{step >= 3 ? '✓ Pressed' : 'Released'}</span>
            </div>
            <div className={`flex-1 rounded-xl border flex items-center justify-between px-3 ${step >= 4 ? 'border-sky-400/50 bg-sky-500/15' : 'border-slate-700 bg-slate-950/70'}`}>
              <span className="text-[10px] font-mono font-bold text-slate-300 flex items-center gap-1">
                <Key className="w-3.5 h-3.5 text-sky-400" /> IGNITION
              </span>
              <span className={`text-[10px] font-bold ${step >= 4 ? 'text-sky-400' : 'text-slate-500'}`}>{step >= 4 ? `✓ ${rpm} RPM` : 'Off'}</span>
            </div>
          </div>
        </div>
      </div>

      <SimControlBar
        step={step}
        maxStep={4}
        speed={0}
        gear={step >= 2 ? 'N' : 'P'}
        gears={['P', 'R', 'N', 'D']}
        wheelAngle={0}
        isAnimating={isAnimating}
        onSelectStep={(idx) => { if (!isAnimating) setStep(idx) }}
        onPrev={() => { if (!isAnimating && step > 0) setStep((s) => s - 1) }}
        onNext={handleNext}
        onReset={handleReset}
        title={step === 0 ? tMod.initialTitle : tMod.steps[step - 1].t}
        desc={step === 0 ? tMod.initialDesc : tMod.steps[step - 1].d}
        doneLabel={tMod.engineOn}
        beginLabel={t.begin}
        nextLabel={t.next}
        kmhLabel={t.rpm}
        telemetryLabel={t.telemetry}
      />
    </div>
  )
}

/* ============================================================================
   2. STEERING CONTROL SIMULATION (Slalom Drill — Aligned L/R & Vector Cones)
   ============================================================================ */
export const SteeringControlSimulation: React.FC<SimulationProps> = ({ onComplete }) => {
  const { language } = useLanguageStore()
  const lang = language === 'HI' || language === 'TE' ? language : 'EN'
  const t = SIM_T[lang]
  const tMod = t.steering

  const [step, setStep] = useState(0)
  const [speed, setSpeed] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const stepsInfo = [
    { gear: 'D', wheelAngle: 0, tireSteer: 0, targetSpeed: 15 },
    { gear: 'D', wheelAngle: -120, tireSteer: -24, targetSpeed: 15 },
    { gear: 'D', wheelAngle: 120, tireSteer: 24, targetSpeed: 15 },
    { gear: 'D', wheelAngle: 0, tireSteer: 0, targetSpeed: 0 },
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
        currentSpeed += 1
        setSpeed(currentSpeed)
      } else if (currentSpeed > targetSpeed) {
        currentSpeed -= 1
        setSpeed(currentSpeed)
      }
    }, 75)

    const timer = setTimeout(() => {
      clearInterval(interval)
      setSpeed(targetSpeed)
      setIsAnimating(false)
      if (step === 4 && onComplete) onComplete()
    }, 1250)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step])

  const handleNext = () => { if (!isAnimating && step < 4) setStep((prev) => prev + 1) }
  const handleReset = () => { if (!isAnimating) { setStep(0); setSpeed(0) } }

  const activeGear = step === 0 ? 'P' : stepsInfo[step - 1].gear
  const activeWheelAngle = step === 0 ? 0 : stepsInfo[step - 1].wheelAngle
  const activeTireSteer = step === 0 ? 0 : stepsInfo[step - 1].tireSteer

  // Steer Left (-120deg) weaves UP (driver's left when moving East +X), Steer Right (+120deg) recovers DOWN!
  const getCarTransform = () => {
    switch (step) {
      case 1: return 'translate(80px, 116px) rotate(0deg)'
      case 2: return 'translate(230px, 56px) rotate(-14deg)'
      case 3: return 'translate(415px, 174px) rotate(14deg)'
      case 4: return 'translate(545px, 116px) rotate(0deg)'
      case 0:
      default: return 'translate(18px, 116px) rotate(0deg)'
    }
  }

  return (
    <div className="w-full h-full flex flex-col justify-between bg-void relative overflow-hidden select-none">
      <div className="flex-1 relative w-full bg-[#114228] border-b border-border overflow-hidden">
        <ScaledCanvas canvasWidth={680} canvasHeight={280}>
          <div className="w-[680px] h-[280px] relative">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 680 280" fill="none">
              <rect width="680" height="280" fill="#14532d" />
              <rect x="0" y="34" width="680" height="212" fill="#1e2430" />
              <line x1="0" y1="36" x2="680" y2="36" stroke="#f8fafc" strokeWidth="3" />
              <line x1="0" y1="244" x2="680" y2="244" stroke="#f8fafc" strokeWidth="3" />
              <line x1="0" y1="140" x2="680" y2="140" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="16 12" opacity="0.8" />

              {/* Planned Slalom Trajectory Curve */}
              <path
                d="M 74 140 C 190 140, 210 80, 290 80 C 370 80, 390 200, 470 200 C 540 200, 565 140, 620 140"
                stroke="#38bdf8"
                strokeWidth="3"
                strokeDasharray="8 6"
                fill="none"
                opacity="0.45"
              />

              {/* Crisp SVG Overhead Traffic Cones */}
              {[
                { cx: 280, cy: 140 },
                { cx: 470, cy: 112 },
              ].map((cone, idx) => (
                <g key={idx} transform={`translate(${cone.cx}, ${cone.cy})`}>
                  <circle cx="0" cy="0" r="15" fill="rgba(249,115,22,0.22)" />
                  <rect x="-11" y="-11" width="22" height="22" rx="4" fill="#ea580c" stroke="#0f172a" strokeWidth="1.2" />
                  <circle cx="0" cy="0" r="8" fill="#f97316" stroke="#ffffff" strokeWidth="2" />
                  <circle cx="0" cy="0" r="3" fill="#fed7aa" />
                </g>
              ))}
            </svg>

            <div
              className="absolute z-20 transition-all duration-[1250ms] ease-in-out top-0 left-0"
              style={{ transform: getCarTransform() }}
            >
              <RealisticCarSVG
                colorClass="cobalt"
                showLights={true}
                step={step}
                activeGear={activeGear}
                wheelSteerDeg={activeTireSteer}
                leftBlinker={step === 2}
                rightBlinker={step === 3}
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
        onSelectStep={(idx) => { if (!isAnimating) setStep(idx) }}
        onPrev={() => { if (!isAnimating && step > 0) setStep((s) => s - 1) }}
        onNext={handleNext}
        onReset={handleReset}
        title={step === 0 ? tMod.initialTitle : tMod.steps[step - 1].t}
        desc={step === 0 ? tMod.initialDesc : tMod.steps[step - 1].d}
        doneLabel={tMod.passed}
        beginLabel={t.begin}
        nextLabel={t.next}
        kmhLabel={t.kmh}
        telemetryLabel={t.telemetry}
      />
    </div>
  )
}

/* ============================================================================
   4. HIGHWAY MERGING SIMULATION (Seamless Vector Slip-Road Expressway Junction)
   ============================================================================ */
export const HighwayMergingSimulation: React.FC<SimulationProps> = ({ onComplete }) => {
  const { language } = useLanguageStore()
  const lang = language === 'HI' || language === 'TE' ? language : 'EN'
  const t = SIM_T[lang]
  const tMod = t.merge

  const [step, setStep] = useState(0)
  const [speed, setSpeed] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const stepsInfo = [
    { gear: 'D', wheelAngle: 0, tireSteer: 0, targetSpeed: 50 },
    { gear: 'D', wheelAngle: 0, tireSteer: 0, targetSpeed: 76 },
    { gear: 'D', wheelAngle: 35, tireSteer: 18, targetSpeed: 80 },
    { gear: 'D', wheelAngle: 0, tireSteer: 0, targetSpeed: 80 },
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
    }, 55)

    const timer = setTimeout(() => {
      clearInterval(interval)
      setSpeed(targetSpeed)
      setIsAnimating(false)
      if (step === 4 && onComplete) onComplete()
    }, 1250)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step])

  const handleNext = () => { if (!isAnimating && step < 4) setStep((prev) => prev + 1) }
  const handleReset = () => { if (!isAnimating) { setStep(0); setSpeed(0) } }

  const activeGear = step === 0 ? 'P' : stepsInfo[step - 1].gear
  const activeWheelAngle = step === 0 ? 0 : stepsInfo[step - 1].wheelAngle
  const activeTireSteer = step === 0 ? 0 : stepsInfo[step - 1].tireSteer

  const getCarTransform = () => {
    switch (step) {
      case 1: return 'translate(88px, 34px) rotate(8deg)'
      case 2: return 'translate(215px, 60px) rotate(11deg)'
      case 3: return 'translate(350px, 102px) rotate(6deg)'
      case 4: return 'translate(495px, 108px) rotate(0deg)'
      case 0:
      default: return 'translate(20px, 22px) rotate(8deg)'
    }
  }

  return (
    <div className="w-full h-full flex flex-col justify-between bg-void relative overflow-hidden select-none">
      <div className="flex-1 relative w-full bg-[#114228] border-b border-border overflow-hidden">
        <ScaledCanvas canvasWidth={680} canvasHeight={280}>
          <div className="w-[680px] h-[280px] relative">
            {/* Unified Seamless SVG Expressway & Curved Slip Road */}
            <svg className="absolute inset-0 w-full h-[280px]" viewBox="0 0 680 280" fill="none">
              <rect width="680" height="280" fill="#14532d" />
              {/* Main 2-Lane Expressway */}
              <rect x="0" y="92" width="680" height="168" fill="#1e2430" />
              {/* Seamless Flared Slip-Road Ramp Joining Main Carriageway */}
              <path d="M 0 12 L 185 40 Q 290 56 385 92 L 0 92 Z" fill="#1e2430" />
              {/* Painted Gore Hatching Triangle */}
              <polygon points="0,78 168,78 232,92 0,92" fill="#0f3d26" stroke="#f8fafc" strokeWidth="2.5" />

              {/* Highway Lines */}
              <line x1="0" y1="12" x2="185" y2="40" stroke="#f8fafc" strokeWidth="3" />
              <line x1="365" y1="92" x2="680" y2="92" stroke="#f8fafc" strokeWidth="3" />
              <line x1="0" y1="260" x2="680" y2="260" stroke="#f8fafc" strokeWidth="3" />
              <line x1="0" y1="176" x2="680" y2="176" stroke="#fbbf24" strokeWidth="3" strokeDasharray="18 14" opacity="0.85" />
              {/* Merge Zone Dashed Target Line */}
              <line x1="232" y1="92" x2="365" y2="92" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 6" />

              <PavementChevron x={125} y={50} rotation={8} scale={0.95} />
              <PavementChevron x={585} y={134} rotation={0} scale={1.1} />
              <PavementChevron x={585} y={218} rotation={0} scale={1.1} />
            </svg>

            {/* Expressway Traffic */}
            <div className="absolute transition-all duration-[4200ms] ease-linear z-10" style={{ left: step > 0 ? '690px' : '90px', top: '108px' }}>
              <RealisticCarSVG colorClass="red" showLights={true} step={1} activeGear="D" />
            </div>
            <div className="absolute transition-all duration-[4200ms] ease-linear z-10" style={{ left: step >= 2 ? '690px' : '-90px', top: '192px' }}>
              <RealisticCarSVG colorClass="emerald" showLights={true} step={1} activeGear="D" />
            </div>

            {/* Merging Cobalt Player Car */}
            <div
              className="absolute z-20 transition-all duration-[1250ms] ease-in-out top-0 left-0"
              style={{ transform: getCarTransform() }}
            >
              <RealisticCarSVG
                colorClass="cobalt"
                showLights={true}
                step={step}
                activeGear={activeGear}
                wheelSteerDeg={activeTireSteer}
                rightBlinker={step === 2 || step === 3}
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
        onSelectStep={(idx) => { if (!isAnimating) setStep(idx) }}
        onPrev={() => { if (!isAnimating && step > 0) setStep((s) => s - 1) }}
        onNext={handleNext}
        onReset={handleReset}
        title={step === 0 ? tMod.initialTitle : tMod.steps[step - 1].t}
        desc={step === 0 ? tMod.initialDesc : tMod.steps[step - 1].d}
        doneLabel={tMod.merged}
        beginLabel={t.begin}
        nextLabel={t.next}
        kmhLabel={t.kmh}
        telemetryLabel={t.telemetry}
      />
    </div>
  )
}
