"use client"

import React, { useEffect, useId, useRef, useState } from 'react'
import { ArrowRight, Check, ChevronLeft, Play, Pause, RotateCcw } from 'lucide-react'

/* ============================================================================
   ScaledCanvas: fits a fixed-width (and optionally fixed-height) inner canvas
   into any mobile (320px+) or desktop viewport cleanly with crisp vector scale.
   ============================================================================ */
export const ScaledCanvas = ({
  canvasWidth = 700,
  canvasHeight,
  children,
}: {
  canvasWidth?: number
  canvasHeight?: number
  children: React.ReactNode
}) => {
  const outerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    if (!outerRef.current) return
    const update = () => {
      const w = outerRef.current?.clientWidth ?? canvasWidth
      const h = outerRef.current?.clientHeight ?? (canvasHeight || 0)
      if (w > 0) {
        if (canvasHeight && h > 0) {
          setScale(Math.min(1.4, w / canvasWidth, h / canvasHeight))
        } else {
          setScale(Math.min(1.2, w / canvasWidth))
        }
      }
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(outerRef.current)
    return () => ro.disconnect()
  }, [canvasWidth, canvasHeight])

  if (canvasHeight) {
    return (
      <div ref={outerRef} className="w-full h-full overflow-hidden relative flex items-center justify-center">
        <div
          style={{
            width: `${canvasWidth}px`,
            height: `${canvasHeight}px`,
            transformOrigin: 'center center',
            transform: `scale(${scale})`,
            flexShrink: 0,
          }}
        >
          {children}
        </div>
      </div>
    )
  }

  return (
    <div ref={outerRef} className="w-full h-full overflow-hidden relative flex items-start justify-center">
      <div
        style={{
          width: `${canvasWidth}px`,
          transformOrigin: 'top center',
          transform: `scale(${scale})`,
          flexShrink: 0,
          height: `${100 / scale}%`,
        }}
      >
        {children}
      </div>
    </div>
  )
}

/* ============================================================================
   Vehicle Palette Helper
   ============================================================================ */
function resolveCarPalette(colorClass: string) {
  if (colorClass.includes('red')) {
    return {
      light: '#f87171',
      base: '#ef4444',
      deep: '#b91c1c',
      roof: '#dc2626',
      stroke: '#7f1d1d',
      accent: '#fca5a5',
    }
  }
  if (colorClass.includes('emerald')) {
    return {
      light: '#34d399',
      base: '#10b981',
      deep: '#047857',
      roof: '#059669',
      stroke: '#064e3b',
      accent: '#6ee7b7',
    }
  }
  if (colorClass.includes('amber')) {
    return {
      light: '#fbbf24',
      base: '#f59e0b',
      deep: '#b45309',
      roof: '#d97706',
      stroke: '#78350f',
      accent: '#fde68a',
    }
  }
  if (colorClass.includes('cobalt') || colorClass.includes('blue')) {
    return {
      light: '#60a5fa',
      base: '#2563eb',
      deep: '#1e40af',
      roof: '#1d4ed8',
      stroke: '#0f172a',
      accent: '#93c5fd',
    }
  }
  return {
    light: '#cbd5e1',
    base: '#64748b',
    deep: '#334155',
    roof: '#475569',
    stroke: '#0f172a',
    accent: '#e2e8f0',
  }
}

/* ============================================================================
   SculptedCarTopSVG (Backwards-compatible as RealisticCarSVG)
   Studio-grade overhead vehicle with metallic shading, glass reflections,
   articulated front tires (wheelSteerDeg), brake/reverse/ABS optics & beams.
   ============================================================================ */
export interface CarTopProps {
  colorClass: string
  showLights?: boolean
  activeGear?: string
  rightBlinker?: boolean
  leftBlinker?: boolean
  hazardLights?: boolean
  braking?: boolean
  absActive?: boolean
  wheelSteerDeg?: number
  beamMode?: 'off' | 'low' | 'high'
  step?: number
}

export const RealisticCarSVG: React.FC<CarTopProps> = ({
  colorClass,
  showLights = false,
  activeGear = 'D',
  rightBlinker = false,
  leftBlinker = false,
  hazardLights = false,
  braking = false,
  absActive = false,
  wheelSteerDeg = 0,
  beamMode = 'low',
  step = 0,
}) => {
  const uid = useId().replace(/:/g, '')
  const pal = resolveCarPalette(colorClass)
  const isReverse = activeGear === 'R'
  const isStarted = step > 0
  const showBeam = showLights && isStarted && beamMode !== 'off'
  const isHighBeam = beamMode === 'high'
  const leftInd = leftBlinker || hazardLights
  const rightInd = rightBlinker || hazardLights
  const clampedSteer = Math.max(-38, Math.min(38, wheelSteerDeg))

  return (
    <div className="relative" style={{ width: '112px', height: '50px' }}>
      <svg
        width="112"
        height="50"
        viewBox="0 0 112 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_6px_12px_rgba(0,0,0,0.55)] absolute inset-0 overflow-visible"
      >
        <defs>
          <linearGradient id={`bodyGrad-${uid}`} x1="0" y1="4" x2="0" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={pal.light} />
            <stop offset="45%" stopColor={pal.base} />
            <stop offset="100%" stopColor={pal.deep} />
          </linearGradient>
          <linearGradient id={`glassGrad-${uid}`} x1="24" y1="6" x2="82" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
          <linearGradient id={`beamGlow-${uid}`} x1="108" y1="25" x2={isHighBeam ? '250' : '168'} y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isHighBeam ? '#fef9c3' : '#fde68a'} stopOpacity={isHighBeam ? '0.78' : '0.52'} />
            <stop offset="65%" stopColor="#fef08a" stopOpacity={isHighBeam ? '0.28' : '0.14'} />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ground Ambient Shadow */}
        <ellipse cx="56" cy="25" rx="55" ry="23" fill="rgba(2,6,23,0.45)" />

        {/* Rear Tires (Fixed) */}
        <rect x="17" y="1" width="18" height="4.5" rx="1.8" fill="#090d16" stroke="#334155" strokeWidth="0.6" />
        <rect x="17" y="44.5" width="18" height="4.5" rx="1.8" fill="#090d16" stroke="#334155" strokeWidth="0.6" />

        {/* Front Tires (Articulate with wheelSteerDeg!) */}
        <g transform={`rotate(${clampedSteer} 85 3)`}>
          <rect x="76" y="1" width="18" height="4.5" rx="1.8" fill="#090d16" stroke="#334155" strokeWidth="0.6" />
        </g>
        <g transform={`rotate(${clampedSteer} 85 47)`}>
          <rect x="76" y="44.5" width="18" height="4.5" rx="1.8" fill="#090d16" stroke="#334155" strokeWidth="0.6" />
        </g>

        {/* ABS Wheel-Lock Prevention Rings */}
        {absActive && (
          <g stroke="#38bdf8" strokeWidth="1.6" fill="none" strokeDasharray="3 2">
            <circle cx="26" cy="3.5" r="7" opacity="0.85" />
            <circle cx="26" cy="46.5" r="7" opacity="0.85" />
            <circle cx="85" cy="3.5" r="7" opacity="0.85" />
            <circle cx="85" cy="46.5" r="7" opacity="0.85" />
          </g>
        )}

        {/* Sculpted Chassis Silhouette */}
        <path
          d="M 10 5 C 18 3.5, 92 3.5, 102 6 C 107.5 7.5, 110 14, 110 25 C 110 36, 107.5 42.5, 102 44 C 92 46.5, 18 46.5, 10 45 C 5 44, 3 36, 3 25 C 3 14, 5 6, 10 5 Z"
          fill={`url(#bodyGrad-${uid})`}
          stroke={pal.stroke}
          strokeWidth="1.5"
        />

        {/* Hood Character Lines */}
        <path d="M 79 9 L 103 12.5" stroke={pal.accent} strokeWidth="0.9" strokeOpacity="0.45" strokeLinecap="round" />
        <path d="M 79 41 L 103 37.5" stroke={pal.accent} strokeWidth="0.9" strokeOpacity="0.45" strokeLinecap="round" />
        <path d="M 80 10 L 104 13 L 104 37 L 80 40 Z" fill="rgba(255,255,255,0.12)" />

        {/* Wrap-around Greenhouse + Pillars */}
        <path d="M 22 9 C 26 7, 74 7, 80 10 L 80 40 C 74 43, 26 43, 22 41 Z" fill={`url(#glassGrad-${uid})`} />
        {/* Sunlit Windshield Glint */}
        <path d="M 67 10.5 L 77 12.5 L 77 37.5 L 67 39.5 Z" fill="rgba(148,163,184,0.22)" />

        {/* Contoured Roof Panel */}
        <rect x="33" y="10.5" width="32" height="29" rx="6" fill={pal.roof} stroke="rgba(255,255,255,0.22)" strokeWidth="0.9" />
        {/* Panoramic Moonroof Accent */}
        <rect x="44" y="13.5" width="16" height="23" rx="3" fill="#090d16" fillOpacity="0.72" />

        {/* ORVM Side Mirrors */}
        <path d="M 71 4 L 74 0 L 79 1.5 L 76 5 Z" fill={pal.base} stroke={pal.stroke} strokeWidth="0.8" />
        <path d="M 71 46 L 74 50 L 79 48.5 L 76 45 Z" fill={pal.base} stroke={pal.stroke} strokeWidth="0.8" />

        {/* Projector Headlights */}
        <path d="M 105 8 C 108 9, 109.5 11.5, 109 15.5 L 104.5 15 Z" fill={showBeam ? '#fef9c3' : '#fde047'} />
        <path d="M 105 42 C 108 41, 109.5 38.5, 109 34.5 L 104.5 35 Z" fill={showBeam ? '#fef9c3' : '#fde047'} />

        {/* Feathered Light Cones */}
        {showBeam && (
          <g pointerEvents="none">
            <path
              d={isHighBeam ? 'M 108 11 L 250 -16 L 250 30 Z' : 'M 108 11 L 168 -4 L 168 25 Z'}
              fill={`url(#beamGlow-${uid})`}
            />
            <path
              d={isHighBeam ? 'M 108 39 L 250 20 L 250 66 Z' : 'M 108 39 L 168 25 L 168 54 Z'}
              fill={`url(#beamGlow-${uid})`}
            />
          </g>
        )}

        {/* Ruby C-Shape Tail / Brake Lamps */}
        <path
          d="M 4 8.5 C 3.5 11, 3.5 15, 4 17.5 L 7 17 L 7 9 Z"
          fill={braking ? '#ff2424' : showLights ? '#ef4444' : '#7f1d1d'}
          filter={braking ? 'drop-shadow(-4px 0px 8px #ef4444)' : undefined}
        />
        <path
          d="M 4 32.5 C 3.5 35, 3.5 39, 4 41.5 L 7 41 L 7 33 Z"
          fill={braking ? '#ff2424' : showLights ? '#ef4444' : '#7f1d1d'}
          filter={braking ? 'drop-shadow(-4px 0px 8px #ef4444)' : undefined}
        />
        {braking && (
          <g pointerEvents="none">
            <rect x="21" y="18" width="2.8" height="14" rx="1.4" fill="#ff3b3b" filter="drop-shadow(-2px 0px 5px #ef4444)" />
            <circle cx="1" cy="13" r="6" fill="#ef4444" opacity="0.42" />
            <circle cx="1" cy="37" r="6" fill="#ef4444" opacity="0.42" />
          </g>
        )}

        {/* Crisp White Reverse Lights */}
        {showLights && isReverse && (
          <g>
            <rect x="3.5" y="18" width="3" height="5" rx="1" fill="#ffffff" filter="drop-shadow(-3px 0px 5px #ffffff)" />
            <rect x="3.5" y="27" width="3" height="5" rx="1" fill="#ffffff" filter="drop-shadow(-3px 0px 5px #ffffff)" />
          </g>
        )}

        {/* Crisp Amber Corner + ORVM Turn Signals */}
        {leftInd && (
          <g className="animate-pulse">
            <circle cx="105" cy="7.5" r="3" fill="#fbbf24" filter="drop-shadow(0 0 6px #fbbf24)" />
            <circle cx="76" cy="2" r="2.2" fill="#fbbf24" />
            <circle cx="6" cy="7.5" r="2.4" fill="#fbbf24" />
          </g>
        )}
        {rightInd && (
          <g className="animate-pulse">
            <circle cx="105" cy="42.5" r="3" fill="#fbbf24" filter="drop-shadow(0 0 6px #fbbf24)" />
            <circle cx="76" cy="48" r="2.2" fill="#fbbf24" />
            <circle cx="6" cy="42.5" r="2.4" fill="#fbbf24" />
          </g>
        )}
      </svg>
    </div>
  )
}

/* ============================================================================
   SculptedCarSideSVG (Backwards-compatible as RealisticSideProfileSVG)
   Side silhouette with 5-spoke rotating alloy rims (zero dashed CSS borders!)
   ============================================================================ */
export const RealisticSideProfileSVG = ({
  speed = 0,
  step = 0,
  braking = false,
  color = '#2563eb',
}: {
  speed?: number
  step?: number
  braking?: boolean
  color?: string
}) => {
  const uid = useId().replace(/:/g, '')
  const animDur = `${Math.max(0.16, 1.4 - speed * 0.05)}s`

  const renderAlloyWheel = (cx: number, cy: number) => (
    <g>
      {/* Tire sidewall */}
      <circle cx={cx} cy={cy} r="10.5" fill="#090d16" stroke="#334155" strokeWidth="1.4" />
      <circle cx={cx} cy={cy} r="7.2" fill="#1e293b" stroke="#64748b" strokeWidth="0.9" />
      {/* Brake Disc + Red Caliper */}
      <circle cx={cx} cy={cy} r="4.5" fill="#475569" />
      <path d={`M ${cx + 2} ${cy - 4} A 4.5 4.5 0 0 1 ${cx + 4.5} ${cy - 1}`} stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
      {/* 5-Spoke Alloy Rim */}
      <g
        style={{
          transformOrigin: `${cx}px ${cy}px`,
          animation: speed > 0 ? `wheelSpin ${animDur} linear infinite` : undefined,
        }}
      >
        {[0, 72, 144, 216, 288].map((deg) => (
          <line
            key={deg}
            x1={cx}
            y1={cy}
            x2={cx + Math.cos((deg * Math.PI) / 180) * 6.5}
            y2={cy + Math.sin((deg * Math.PI) / 180) * 6.5}
            stroke="#e2e8f0"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}
        <circle cx={cx} cy={cy} r="2" fill="#cbd5e1" stroke="#0f172a" strokeWidth="0.6" />
      </g>
    </g>
  )

  return (
    <div className="relative w-[152px] h-[56px]">
      <svg width="152" height="56" viewBox="0 0 152 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]">
        <defs>
          <linearGradient id={`sideGrad-${uid}`} x1="0" y1="6" x2="0" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="40%" stopColor={color} />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
        </defs>

        {/* Contact Shadow sitting flush under tire bottoms (y=53.5) */}
        <ellipse cx="76" cy="53" rx="64" ry="3.2" fill="rgba(2,6,23,0.48)" />

        {/* Wheel Well Arches Cutout */}
        <path
          d="M 10 38 L 20 38 A 13 13 0 0 1 46 38 L 106 38 A 13 13 0 0 1 132 38 L 142 38 C 147 38, 149 30, 145 24 L 124 18 L 102 6 L 56 6 L 29 18 L 12 24 C 7 26, 6 33, 10 38 Z"
          fill={`url(#sideGrad-${uid})`}
          stroke="#0f172a"
          strokeWidth="1.6"
        />

        {/* Lower Rocker Panel Trim */}
        <line x1="48" y1="36.5" x2="104" y2="36.5" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
        {/* Side Beltline Crease */}
        <path d="M 16 25 Q 76 22 136 25" stroke="rgba(255,255,255,0.32)" strokeWidth="1.2" fill="none" />

        {/* Tinted Side Windows + Chrome B-pillar */}
        <path d="M 35 19 L 58 8.5 L 99 8.5 L 118 19 Z" fill="#0f172a" stroke="#334155" strokeWidth="0.9" />
        <line x1="68" y1="8.5" x2="68" y2="19" stroke="#cbd5e1" strokeWidth="2.2" />
        <line x1="100" y1="8.5" x2="105" y2="19" stroke="#cbd5e1" strokeWidth="1.6" />

        {/* Side Mirror & Door Handles */}
        <rect x="97" y="18" width="7" height="4.5" rx="2" fill={color} stroke="#0f172a" strokeWidth="1" />
        <rect x="72" y="23.5" width="7" height="2" rx="1" fill="#e2e8f0" />
        <rect x="48" y="23.5" width="7" height="2" rx="1" fill="#e2e8f0" />

        {/* Projector Headlamp */}
        <path d="M 140 22 L 146 24 L 145 29 L 139 28 Z" fill="#fef08a" filter={step > 0 ? 'drop-shadow(4px 0 6px #fef08a)' : undefined} />
        {/* Ruby Taillight / Brake Flare */}
        <path d="M 8 24.5 L 14 24.5 L 14 31 L 8 31 Z" fill={braking ? '#ff2424' : '#dc2626'} filter={braking ? 'drop-shadow(-5px 0 8px #ef4444)' : undefined} />

        {/* Alloy Wheels sitting tangentially at y = 43 + 10.5 = 53.5 */}
        {renderAlloyWheel(33, 43)}
        {renderAlloyWheel(119, 43)}
      </svg>
      <style>{`@keyframes wheelSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

/* ============================================================================
   Crisp SVG Pavement Chevron & Miniature Indian RTO Roadside Signs
   (Replaces all amateur Unicode text arrows inside SVGs!)
   ============================================================================ */
export const PavementChevron = ({
  x,
  y,
  rotation = 0,
  color = 'rgba(248, 250, 252, 0.72)',
  scale = 1,
}: {
  x: number
  y: number
  rotation?: number
  color?: string
  scale?: number
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`} pointerEvents="none">
    <path
      d="M -10 2 L 2 2 L 2 6 L 12 0 L 2 -6 L 2 -2 L -10 -2 Z"
      fill={color}
    />
  </g>
)

export const RoadTrafficSign = ({
  kind,
  x,
  y,
  scale = 1,
}: {
  kind: 'give-way' | 'roundabout' | 'steep-hill' | 'pedestrian'
  x: number
  y: number
  scale?: number
}) => {
  if (kind === 'give-way') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
        <polygon points="0,12 -11,-8 11,-8" fill="#ffffff" stroke="#dc2626" strokeWidth="3.2" strokeLinejoin="round" />
      </g>
    )
  }
  if (kind === 'pedestrian') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
        <polygon points="0,-12 -11,8 11,8" fill="#ffffff" stroke="#dc2626" strokeWidth="2.8" strokeLinejoin="round" />
        <circle cx="0" cy="-2" r="1.6" fill="#0f172a" />
        <path d="M 0 0 L 0 4 M -2.5 2 L 2.5 2 M -1.5 6 L 0 4 L 2 6" stroke="#0f172a" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    )
  }
  if (kind === 'steep-hill') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
        <polygon points="0,-13 -12,9 12,9" fill="#ffffff" stroke="#dc2626" strokeWidth="2.8" strokeLinejoin="round" />
        <polygon points="-7,6 7,6 7,-1" fill="#0f172a" />
      </g>
    )
  }
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
      <polygon points="0,-12 -11,8 11,8" fill="#ffffff" stroke="#dc2626" strokeWidth="2.8" strokeLinejoin="round" />
      <circle cx="0" cy="2" r="4.5" fill="none" stroke="#0f172a" strokeWidth="1.6" strokeDasharray="5 2" />
    </g>
  )
}

/* ============================================================================
   Automotive Cockpit Instrument Dock (SimControlBar)
   Interactive step scrubber pills + Auto-Play + Back/Next/Reset + Precision Wheel
   ============================================================================ */
export const SimControlBar = ({
  step,
  maxStep = 4,
  speed,
  gear,
  gears = ['P', 'R', 'N', 'D'],
  wheelAngle,
  isAnimating,
  autoPlay = false,
  onToggleAutoPlay,
  onSelectStep,
  onPrev,
  onNext,
  onReset,
  title,
  desc,
  doneLabel,
  beginLabel,
  nextLabel,
  kmhLabel,
  telemetryLabel,
}: {
  step: number
  maxStep?: number
  speed: number
  gear: string
  gears?: string[]
  wheelAngle: number
  isAnimating: boolean
  autoPlay?: boolean
  onToggleAutoPlay?: () => void
  onSelectStep?: (stepIdx: number) => void
  onPrev?: () => void
  onNext: () => void
  onReset: () => void
  title: string
  desc: string
  doneLabel: string
  beginLabel: string
  nextLabel: string
  kmhLabel: string
  telemetryLabel: string
}) => (
  <div className="min-h-[96px] bg-surface border-t border-border px-3 sm:px-4 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-4 relative z-30">
    {/* Instruction & Interactive Step Scrubber */}
    <div className="sm:order-2 flex-1 min-w-0">
      <div className="flex items-center justify-between gap-2 mb-1">
        <h4 className="text-[11px] sm:text-xs font-bold text-primary font-display uppercase tracking-wider leading-tight">
          {title}
        </h4>
        {/* Clickable Step Progress Dots */}
        <div className="flex items-center gap-1 shrink-0" role="group" aria-label="Simulation steps">
          {Array.from({ length: maxStep }, (_, i) => i + 1).map((idx) => {
            const active = step === idx
            const passed = step > idx
            return (
              <button
                key={idx}
                type="button"
                disabled={!onSelectStep || isAnimating}
                onClick={() => onSelectStep?.(idx)}
                aria-label={`Jump to step ${idx}`}
                className={`h-2 rounded-full transition-all duration-200 ${
                  active
                    ? 'w-5 bg-primary'
                    : passed
                      ? 'w-2.5 bg-success'
                      : 'w-2 bg-border hover:bg-text-3'
                } disabled:cursor-default`}
              />
            )
          })}
        </div>
      </div>
      <p className="text-[11px] sm:text-xs text-text-2 font-body leading-snug line-clamp-2">
        {desc}
      </p>
    </div>

    {/* Telemetry Dial + Action Cluster */}
    <div className="sm:contents flex items-center justify-between gap-2">
      {/* Precision Cockpit Instrument Cluster */}
      <div className="sm:order-1 flex items-center gap-2.5 sm:gap-3 shrink-0">
        <div className="relative w-11 h-11 sm:w-12 sm:h-12 flex-shrink-0 bg-surface-2 border border-border rounded-full flex items-center justify-center shadow-inner">
          <svg
            className="w-8 h-8 sm:w-9 sm:h-9 text-text-1 transition-transform duration-[1100ms] ease-out"
            style={{ transform: `rotate(${wheelAngle}deg)` }}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="50" cy="50" r="39" stroke="currentColor" strokeWidth="8.5" />
            {/* 12-o'clock Center Stripe Marker */}
            <rect x="46" y="6" width="8" height="10" rx="2" fill="#f59e0b" />
            <line x1="18" y1="48" x2="43" y2="50" stroke="currentColor" strokeWidth="7.5" strokeLinecap="round" />
            <line x1="82" y1="48" x2="57" y2="50" stroke="currentColor" strokeWidth="7.5" strokeLinecap="round" />
            <line x1="50" y1="57" x2="50" y2="87" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
            <circle cx="50" cy="50" r="10" fill="currentColor" />
            <circle cx="50" cy="50" r="4" fill="#3b82f6" />
          </svg>
          <span className="absolute -bottom-1 right-[-5px] text-[9px] font-mono font-bold bg-surface border border-border px-1 rounded text-accent shadow-sm">
            {wheelAngle}°
          </span>
        </div>

        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-xs sm:text-sm font-bold font-mono text-text-1 tabular-nums whitespace-nowrap">
              {speed} <span className="text-[9px] text-text-3">{kmhLabel}</span>
            </span>
            <div className="flex gap-0.5 sm:gap-1 bg-surface-2 border border-border p-0.5 sm:p-1 rounded-lg text-[10px] font-mono font-bold">
              {gears.map((g) => (
                <span
                  key={g}
                  className={`w-4 h-4 rounded flex items-center justify-center transition-colors ${
                    gear === g ? 'bg-primary text-white shadow-sm' : 'text-text-3 opacity-50'
                  }`}
                >
                  {g}
                </span>
              ))}
            </div>
          </div>
          <span className="text-[9px] sm:text-[10px] font-mono text-text-3 uppercase tracking-wider mt-1 hidden sm:block">
            {telemetryLabel}
          </span>
        </div>
      </div>

      {/* Controls: Reset, Prev, Auto, Next/Begin */}
      <div className="sm:order-3 flex items-center gap-1.5 shrink-0">
        {step > 0 && (
          <button
            type="button"
            onClick={onReset}
            disabled={isAnimating}
            className="min-w-[38px] min-h-[38px] p-2 bg-surface-2 hover:bg-border/40 border border-border text-text-2 hover:text-text-1 rounded-xl transition-all active:scale-95 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center"
            title="Reset"
            aria-label="Reset simulation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
        {onPrev && step > 0 && (
          <button
            type="button"
            onClick={onPrev}
            disabled={isAnimating}
            className="min-w-[38px] min-h-[38px] p-2 bg-surface-2 hover:bg-border/40 border border-border text-text-2 hover:text-text-1 rounded-xl transition-all active:scale-95 disabled:opacity-30 disabled:pointer-events-none hidden sm:flex items-center justify-center"
            aria-label="Previous step"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
        {onToggleAutoPlay && step < maxStep && (
          <button
            type="button"
            onClick={onToggleAutoPlay}
            className={`min-h-[38px] px-2.5 py-2 rounded-xl border text-[10px] font-mono font-bold uppercase transition-all flex items-center gap-1 ${
              autoPlay
                ? 'bg-accent/15 border-accent text-accent'
                : 'bg-surface-2 border-border text-text-2 hover:text-text-1'
            }`}
            aria-label={autoPlay ? 'Pause auto demo' : 'Play auto demo'}
          >
            {autoPlay ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3" />}
            <span className="hidden md:inline">{autoPlay ? 'Pause' : 'Auto'}</span>
          </button>
        )}
        <button
          type="button"
          onClick={onNext}
          disabled={isAnimating || step === maxStep}
          className={`min-h-[38px] px-3 sm:px-4 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95 disabled:pointer-events-none ${
            step === maxStep
              ? 'bg-success/15 border border-success/40 text-success'
              : 'bg-primary hover:bg-primary/90 text-white disabled:opacity-40'
          }`}
        >
          {step === 0 ? (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{beginLabel}</span>
            </>
          ) : step === maxStep ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>{doneLabel}</span>
            </>
          ) : (
            <>
              <span>{nextLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </div>
  </div>
)
