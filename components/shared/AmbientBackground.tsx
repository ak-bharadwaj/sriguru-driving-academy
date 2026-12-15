"use client"

import React from 'react'

/**
 * Lightweight, 60fps pure-CSS automotive atmospheric backdrop.
 * Avoids purple AI-slop blobs and per-frame React pointermove state updates.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Daylight subtle cobalt/porcelain sheen in light mode, Obsidian instrument glow in dark mode */}
      <div
        className="absolute inset-0 opacity-100 dark:opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(21, 94, 239, 0.06), transparent 70%), radial-gradient(circle at 90% 90%, rgba(217, 119, 6, 0.04), transparent 50%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(59, 130, 246, 0.12), transparent 70%), radial-gradient(circle at 85% 95%, rgba(245, 158, 11, 0.06), transparent 45%)',
        }}
      />
    </div>
  )
}
