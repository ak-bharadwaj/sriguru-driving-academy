import React from 'react'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  ClutchControlSimulation,
  ThreePointTurnSimulation,
  EmergencyBrakingSimulation,
  RoundaboutSimulation,
  NightDrivingSimulation,
} from '@/components/student/DynamicHTMLSimulations'
import * as AdvSims from '@/components/student/AdvancedDrivingSimulations'
import { LEARNING_CARDS } from '@/lib/data/learning-cards-data'

// Polyfill ResizeObserver for ScaledCanvas in jsdom
class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
global.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver

let mockLang: 'EN' | 'HI' | 'TE' = 'EN'
vi.mock('@/store/languageStore', () => ({
  useLanguageStore: () => ({ language: mockLang }),
}))

describe('Driving Simulations - Accuracy & Controls', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    mockLang = 'EN'
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('re-exports the updated simulations from AdvancedDrivingSimulations', () => {
    expect(AdvSims.ThreePointTurnSimulation).toBe(ThreePointTurnSimulation)
    expect(AdvSims.EmergencyBrakingSimulation).toBe(EmergencyBrakingSimulation)
    expect(AdvSims.RoundaboutSimulation).toBe(RoundaboutSimulation)
    expect(AdvSims.NightDrivingSimulation).toBe(NightDrivingSimulation)
  })

  it('ClutchControlSimulation uses manual gears, shows bite point, and climbs at ~2000 RPM (not 15)', () => {
    const onComplete = vi.fn()
    const { container } = render(<ClutchControlSimulation onComplete={onComplete} />)

    // Manual gearbox: R, N, 1, 2 (no Park 'P' gear button in gear strip)
    expect(screen.getByText('12° HILL INCLINE')).toBeInTheDocument()
    expect(screen.getByText(/BITE ZONE/i)).toBeInTheDocument()

    // Step 1: Handbrake Engaged
    fireEvent.click(screen.getByRole('button', { name: /begin/i }))
    act(() => { vi.advanceTimersByTime(2000) })
    expect(screen.getByText(/1\. Handbrake Engaged/i)).toBeInTheDocument()

    // Step 2: Set the Gas (~1500 RPM)
    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2000) })
    expect(screen.getByText(/2\. Set the Gas/i)).toBeInTheDocument()
    expect(screen.getByText('1500')).toBeInTheDocument()

    // Step 3: Find Bite Point (RPM dips to 1200, badge visible)
    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2000) })
    expect(screen.getByText(/⚡ BITE POINT ENGAGED/i)).toBeInTheDocument()
    expect(screen.getByText('1200')).toBeInTheDocument()

    // Step 4: Drop handbrake and climb at 2000 RPM
    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2500) })
    expect(screen.getByText('2000')).toBeInTheDocument()
    expect(screen.getByText(/✓ RELEASED/i)).toBeInTheDocument()
    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(container.textContent).not.toContain('15RPM')

    // Reset works cleanly
    fireEvent.click(screen.getByTitle('Reset'))
    expect(screen.getByText('Incline Setup')).toBeInTheDocument()
  })

  it('ThreePointTurnSimulation executes a 180-degree Indian Keep-Left turnaround', () => {
    const onComplete = vi.fn()
    const { container } = render(<ThreePointTurnSimulation onComplete={onComplete} />)

    expect(screen.getByText(/KEEP LEFT/i)).toBeInTheDocument()

    // Step 1 -> 2 -> 3 -> 4
    fireEvent.click(screen.getByRole('button', { name: /begin/i }))
    act(() => { vi.advanceTimersByTime(2500) })
    expect(screen.getByText(/1\. Pull Left & Signal Right/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2500) })
    expect(screen.getByText(/2\. Full Right Lock/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2500) })
    expect(screen.getByText(/3\. Full Left Lock — Reverse/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2500) })
    expect(screen.getByText(/4\. Drive Off Opposite Way/i)).toBeInTheDocument()
    expect(onComplete).toHaveBeenCalledTimes(1)

    // Verify car finishes rotated 180deg (facing opposite West direction)
    expect(container.innerHTML).toContain('rotate(180deg)')
  })

  it('EmergencyBrakingSimulation activates ABS and stops safely before pedestrian hazard', () => {
    const onComplete = vi.fn()
    render(<EmergencyBrakingSimulation onComplete={onComplete} />)

    fireEvent.click(screen.getByRole('button', { name: /begin/i }))
    act(() => { vi.advanceTimersByTime(2500) })
    expect(screen.getByText(/1\. Urban Cruise/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2500) })
    expect(screen.getByText(/⚠️ HAZARD AHEAD!/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2500) })
    expect(screen.getByText(/ABS ACTIVE — NO WHEEL LOCK/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2500) })
    expect(screen.getByText(/✓ STOPPED WITH SAFE MARGIN/i)).toBeInTheDocument()
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('RoundaboutSimulation follows Indian Clockwise + Give Way to Right rules', () => {
    const onComplete = vi.fn()
    render(<RoundaboutSimulation onComplete={onComplete} />)

    expect(screen.getByText(/CLOCKWISE ↻ • GIVE WAY TO RIGHT/i)).toBeInTheDocument()

    // Step 1: Yield to Right
    fireEvent.click(screen.getByRole('button', { name: /begin/i }))
    expect(screen.getByText(/LOOK RIGHT ➔ YIELD/i)).toBeInTheDocument()
    act(() => { vi.advanceTimersByTime(2000) })

    // Step 2 -> 3 -> 4
    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2000) })
    expect(screen.getByText(/2\. Right Clear — Enter Clockwise/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2000) })
    expect(screen.getByText(/3\. Navigate Clockwise/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    expect(screen.getByText(/← LEFT INDICATOR TO EXIT/i)).toBeInTheDocument()
    act(() => { vi.advanceTimersByTime(2000) })
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('NightDrivingSimulation demonstrates Low/High beam, dipping for oncoming right-lane traffic, and left-edge scan', () => {
    const onComplete = vi.fn()
    render(<NightDrivingSimulation onComplete={onComplete} />)

    expect(screen.getByText('LIGHTS OFF')).toBeInTheDocument()

    // Step 1: Low beam
    fireEvent.click(screen.getByRole('button', { name: /begin/i }))
    act(() => { vi.advanceTimersByTime(2000) })
    expect(screen.getByText('● LOW BEAM')).toBeInTheDocument()

    // Step 2: High beam
    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2500) })
    expect(screen.getByText('✦ HIGH BEAM')).toBeInTheDocument()

    // Step 3: Dip to low beam + scan left edge
    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2500) })
    expect(screen.getByText(/DIPPED TO LOW BEAM/i)).toBeInTheDocument()
    expect(screen.getByText(/◀ SCAN LEFT EDGE/i)).toBeInTheDocument()

    // Step 4: Passed safely, stays in D (not P)
    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    act(() => { vi.advanceTimersByTime(2500) })
    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(screen.getByText('D').className).toContain('bg-primary')
  })

  it('renders cleanly in Hindi (HI) and Telugu (TE)', () => {
    mockLang = 'HI'
    const { unmount } = render(<RoundaboutSimulation />)
    expect(screen.getByText(/दक्षिणावर्त ↻/i)).toBeInTheDocument()
    unmount()

    mockLang = 'TE'
    render(<ClutchControlSimulation />)
    expect(screen.getByText(/12° ఎత్తు రోడ్డు/i)).toBeInTheDocument()
  })

  it('learning-cards-data has unique id per card and night-driving quiz aligns with Indian left-hand traffic', () => {
    const ids = LEARNING_CARDS.map((c) => c.id)
    expect(ids.every(Boolean)).toBe(true)
    expect(new Set(ids).size).toBe(LEARNING_CARDS.length)
    const nightCard = LEARNING_CARDS.find((c) => c.slug === 'night-driving')
    expect(nightCard).toBeDefined()
    expect(nightCard?.quizAnswer).toBe('Look toward the left edge of your lane')
  })
})
