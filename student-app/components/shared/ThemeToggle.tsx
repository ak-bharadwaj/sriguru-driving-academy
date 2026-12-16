"use client"

import React, { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const root = document.documentElement
    setIsDark(root.classList.contains('dark'))
  }, [])

  const toggleTheme = () => {
    const root = document.documentElement
    const nextDark = !isDark
    if (nextDark) {
      root.classList.add('dark')
      localStorage.setItem('sgda_theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('sgda_theme', 'light')
    }
    setIsDark(nextDark)
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="h-10 w-10 rounded-full bg-surface border border-border hover:border-primary transition-colors duration-200 flex items-center justify-center text-text-2 hover:text-text-1 shrink-0"
      aria-label={mounted ? (isDark ? 'Switch to light mode' : 'Switch to dark mode') : 'Toggle color theme'}
      title={mounted ? (isDark ? 'Switch to light mode' : 'Switch to dark mode') : 'Toggle color theme'}
    >
      {mounted && isDark ? (
        <Sun className="w-4 h-4 text-accent" />
      ) : (
        <Moon className="w-4 h-4 text-primary" />
      )}
    </button>
  )
}
