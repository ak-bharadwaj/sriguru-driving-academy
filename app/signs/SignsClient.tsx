"use client"

import React, { useState, useMemo } from 'react'
import { Search, ShieldAlert, TriangleAlert, Info, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export interface SignEntry {
  id: string
  src: string
  name: string
  category: 'MANDATORY' | 'WARNING' | 'INFORMATORY'
}

interface SignsClientProps {
  signs: SignEntry[]
}

const CATEGORY_INFO: Record<string, { label: string; hint: string }> = {
  ALL: {
    label: 'All Signs',
    hint: 'Showing every official sign'
  },
  MANDATORY: {
    label: 'Mandatory (Rules)',
    hint: 'Red circles — rules you must follow by law'
  },
  WARNING: {
    label: 'Warning (Caution)',
    hint: 'Red triangles — hazards ahead, slow down'
  },
  INFORMATORY: {
    label: 'Informatory (Helpful)',
    hint: 'Blue rectangles — directions, fuel, hospitals'
  }
}

export default function SignsClient({ signs }: SignsClientProps) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'ALL' | 'MANDATORY' | 'WARNING' | 'INFORMATORY'>('ALL')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return signs.filter((s) => {
      const matchesFilter = filter === 'ALL' || s.category === filter
      const matchesSearch = !q || s.name.toLowerCase().includes(q)
      return matchesFilter && matchesSearch
    })
  }, [signs, filter, search])

  return (
    <div className="min-h-screen bg-void text-text-1 pt-24 pb-16 px-4 sm:px-6 font-body">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link
            href="/study"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to RTO Study Portal</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-text-1 tracking-tight">
            Indian Road Signs Guide
          </h1>
          <p className="text-sm sm:text-base text-text-2 mt-2 max-w-2xl">
            Browse {signs.length} official RTO road signs. Use the search box or tap a category below to study.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-surface border border-border rounded-2xl p-4 sm:p-5 mb-6 flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 text-text-3 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Search road signs"
              placeholder="Search signs (e.g. stop, u-turn)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-void border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-text-1 placeholder:text-text-3 focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(['ALL', 'MANDATORY', 'WARNING', 'INFORMATORY'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                  filter === cat
                    ? 'bg-primary border-primary text-white'
                    : 'bg-void border-border text-text-2 hover:text-text-1'
                }`}
              >
                {CATEGORY_INFO[cat].label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Tip */}
        <div className="flex items-center justify-between text-xs sm:text-sm text-text-2 mb-6 px-1">
          <span>{CATEGORY_INFO[filter].hint}</span>
          <span className="font-mono font-semibold text-text-1">{filtered.length} signs</span>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-surface border border-border rounded-2xl p-12 text-center">
            <p className="text-base font-semibold text-text-1">No matching road signs found</p>
            <p className="text-sm text-text-2 mt-1">Try a simpler word like &ldquo;turn&rdquo;, &ldquo;parking&rdquo;, or &ldquo;crossing&rdquo;.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filtered.map((sign) => (
              <div
                key={sign.id}
                className="bg-surface border border-border rounded-2xl p-4 flex flex-col items-center text-center justify-between gap-3"
              >
                <div className="w-full flex justify-start">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                    sign.category === 'MANDATORY'
                      ? 'bg-danger/10 text-danger'
                      : sign.category === 'WARNING'
                      ? 'bg-accent/10 text-accent'
                      : 'bg-primary/10 text-primary'
                  }`}>
                    {sign.category === 'MANDATORY' && <ShieldAlert className="w-3 h-3" />}
                    {sign.category === 'WARNING' && <TriangleAlert className="w-3 h-3" />}
                    {sign.category === 'INFORMATORY' && <Info className="w-3 h-3" />}
                    {sign.category}
                  </span>
                </div>

                <div className="w-24 h-24 rounded-xl bg-white p-2 flex items-center justify-center border border-slate-200">
                  <img
                    src={sign.src}
                    alt={sign.name}
                    width={80}
                    height={80}
                    loading="lazy"
                    className="w-20 h-20 object-contain"
                  />
                </div>

                <p className="text-xs sm:text-sm font-semibold text-text-1 leading-snug line-clamp-2">
                  {sign.name}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
