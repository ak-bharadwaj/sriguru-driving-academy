"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Car,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  Settings2,
  MoreVertical,
  Plus,
  Search,
  CalendarDays
} from 'lucide-react'
import { useLanguageStore } from '@/store/languageStore'

const MOCK_FLEET = [
  { id: 'V-001', model: 'Maruti Swift', plate: 'AP 21 AB 1234', type: 'Manual', status: 'Active', nextService: '2026-06-15', mileage: '45,200 km', assignedTo: 'Trainer Ramesh' },
  { id: 'V-002', model: 'Hyundai i20', plate: 'AP 21 CD 5678', type: 'Manual', status: 'Maintenance', nextService: '2026-05-25', mileage: '62,100 km', assignedTo: 'Unassigned' },
  { id: 'V-003', model: 'Tata Tiago', plate: 'AP 21 EF 9012', type: 'Automatic', status: 'Active', nextService: '2026-07-10', mileage: '12,400 km', assignedTo: 'Trainer Suresh' },
  { id: 'V-004', model: 'Toyota Glanza', plate: 'AP 21 GH 3456', type: 'Manual', status: 'Active', nextService: '2026-08-05', mileage: '28,900 km', assignedTo: 'Trainer Vijay' }
]

const FLEET_DICT = {
  EN: {
    eyebrow: 'Admin Portal',
    title: 'Fleet Management',
    sub: 'Track vehicle health, maintenance schedules, and active trainer assignments.',
    addBtn: 'Register Vehicle',
    totalFleet: 'Total Fleet',
    activeVehicles: 'Active Vehicles',
    inMaint: 'In Maintenance',
    searchPh: 'Search by model or plate number...',
    filters: { All: 'All', Manual: 'Manual', Automatic: 'Automatic' },
    colVehicle: 'Vehicle Details',
    colStatus: 'Status',
    colTrans: 'Transmission',
    colAssigned: 'Assigned To',
    colService: 'Next Service',
    colActions: 'Actions',
    unassigned: 'Unassigned',
    workshop: 'Currently at workshop',
    empty: 'No vehicles found matching your criteria.'
  },
  HI: {
    eyebrow: 'एडमिन पोर्टल',
    title: 'वाहन बेड़ा प्रबंधन',
    sub: 'प्रशिक्षण कारों की स्थिति, सर्विस शेड्यूल और प्रशिक्षक असाइनमेंट ट्रैक करें।',
    addBtn: 'वाहन जोड़ें',
    totalFleet: 'कुल वाहन',
    activeVehicles: 'सक्रिय वाहन',
    inMaint: 'सर्विस में',
    searchPh: 'मॉडल या नंबर प्लेट से खोजें...',
    filters: { All: 'सभी', Manual: 'मैनुअल', Automatic: 'ऑटोमैटिक' },
    colVehicle: 'वाहन विवरण',
    colStatus: 'स्थिति',
    colTrans: 'गियरबॉक्स',
    colAssigned: 'आवंटित',
    colService: 'अगली सर्विस',
    colActions: 'कार्रवाई',
    unassigned: 'आवंटित नहीं',
    workshop: 'वर्कशॉप में है',
    empty: 'कोई वाहन नहीं मिला।'
  },
  TE: {
    eyebrow: 'అడ్మిన్ పోర్టల్',
    title: 'వాహనాల నిర్వహణ',
    sub: 'శిక్షణ కార్ల స్థితి, సర్వీస్ తేదీలు మరియు శిక్షకుల కేటాయింపును ట్రాక్ చేయండి.',
    addBtn: 'వాహనం చేర్చండి',
    totalFleet: 'మొత్తం వాహనాలు',
    activeVehicles: 'యాక్టివ్ కార్లు',
    inMaint: 'సర్వీసింగ్‌లో',
    searchPh: 'మోడల్ లేదా నంబర్ ప్లేట్ ద్వారా వెతకండి...',
    filters: { All: 'అన్నీ', Manual: 'మాన్యువల్', Automatic: 'ఆటోమేటిక్' },
    colVehicle: 'వాహన వివరాలు',
    colStatus: 'స్థితి',
    colTrans: 'ట్రాన్స్‌మిషన్',
    colAssigned: 'కేటాయించిన వారు',
    colService: 'తదుపరి సర్వీస్',
    colActions: 'చర్యలు',
    unassigned: 'కేటాయించలేదు',
    workshop: 'ప్రస్తుతం వర్క్‌షాప్‌లో ఉంది',
    empty: 'సరిపోయే వాహనాలు కనుగొనబడలేదు.'
  }
} as const

export default function FleetManagementPage() {
  const { language } = useLanguageStore()
  const lang = (language?.toUpperCase() as keyof typeof FLEET_DICT) || 'EN'
  const t = FLEET_DICT[lang] || FLEET_DICT.EN

  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<'All' | 'Manual' | 'Automatic'>('All')

  const filteredFleet = MOCK_FLEET.filter(vehicle => {
    const matchesSearch =
      vehicle.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.plate.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterType === 'All' || vehicle.type === filterType
    return matchesSearch && matchesFilter
  })

  const getStatusColor = (status: string) => {
    if (status === 'Active') return 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
    if (status === 'Maintenance') return 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20'
    return 'text-text-3 bg-surface-2 border-border'
  }

  const getStatusIcon = (status: string) => {
    if (status === 'Active') return <CheckCircle2 className="w-3.5 h-3.5" />
    if (status === 'Maintenance') return <AlertTriangle className="w-3.5 h-3.5" />
    return <Settings2 className="w-3.5 h-3.5" />
  }

  return (
    <div className="min-h-screen bg-void text-text-1 font-body p-6 lg:p-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 text-primary mb-2">
              <Car className="w-6 h-6" />
              <span className="text-xs font-mono uppercase tracking-widest font-bold">{t.eyebrow}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-1 font-display tracking-tight uppercase">
              {t.title}
            </h1>
            <p className="text-text-2 mt-2 text-sm max-w-xl">{t.sub}</p>
          </div>

          <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-flagship">
            <Plus className="w-5 h-5" />
            {t.addBtn}
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: t.totalFleet, value: '4', icon: Car, color: 'text-primary' },
            { label: t.activeVehicles, value: '3', icon: CheckCircle2, color: 'text-emerald-500' },
            { label: t.inMaint, value: '1', icon: Wrench, color: 'text-amber-500' }
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-surface border border-border p-6 rounded-2xl flex items-center justify-between shadow-sm"
            >
              <div>
                <span className="text-[10px] font-mono text-text-3 uppercase tracking-wider block mb-1">{stat.label}</span>
                <span className="text-4xl font-display font-bold text-text-1">{stat.value}</span>
              </div>
              <div className={`w-12 h-12 rounded-full bg-void flex items-center justify-center border border-border ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-3" />
            <input
              type="text"
              placeholder={t.searchPh}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface border border-border rounded-xl py-3 pl-12 pr-4 text-sm text-text-1 placeholder:text-text-3 focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>

          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            {(['All', 'Manual', 'Automatic'] as const).map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                  filterType === type
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-surface border border-border text-text-2 hover:text-text-1'
                }`}
              >
                {t.filters[type]}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-border rounded-3xl overflow-hidden shadow-flagship">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-2 border-b border-border text-[10px] font-mono text-text-3 uppercase tracking-wider">
                  <th className="p-5 font-medium">{t.colVehicle}</th>
                  <th className="p-5 font-medium">{t.colStatus}</th>
                  <th className="p-5 font-medium">{t.colTrans}</th>
                  <th className="p-5 font-medium">{t.colAssigned}</th>
                  <th className="p-5 font-medium">{t.colService}</th>
                  <th className="p-5 font-medium text-right">{t.colActions}</th>
                </tr>
              </thead>
              <tbody>
                {filteredFleet.map(vehicle => (
                  <motion.tr
                    key={vehicle.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-b border-border/50 hover:bg-surface-2 transition-colors group"
                  >
                    <td className="p-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-void border border-border flex items-center justify-center text-text-2 group-hover:text-primary transition-colors">
                          <Car className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-text-1">{vehicle.model}</div>
                          <div className="text-[11px] font-mono text-text-3 mt-0.5 flex items-center gap-2">
                            <span className="bg-surface-2 border border-border px-1.5 py-0.5 rounded text-text-1">{vehicle.plate}</span>
                            <span>{vehicle.mileage}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-5">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${getStatusColor(vehicle.status)}`}>
                        {getStatusIcon(vehicle.status)}
                        {vehicle.status}
                      </span>
                    </td>
                    <td className="p-5">
                      <span className="text-sm text-text-2 flex items-center gap-2">
                        <Settings2 className="w-4 h-4 text-text-3" />
                        {vehicle.type}
                      </span>
                    </td>
                    <td className="p-5">
                      <div className="flex items-center gap-2 text-sm text-text-2">
                        {vehicle.assignedTo !== 'Unassigned' ? (
                          <>
                            <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-bold">
                              {vehicle.assignedTo.charAt(0)}
                            </div>
                            {vehicle.assignedTo}
                          </>
                        ) : (
                          <span className="text-text-3 italic">{t.unassigned}</span>
                        )}
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="flex flex-col">
                        <span className="text-sm text-text-2 flex items-center gap-1.5">
                          <CalendarDays className="w-4 h-4 text-text-3" />
                          {vehicle.nextService}
                        </span>
                        {vehicle.status === 'Maintenance' && (
                          <span className="text-[10px] text-amber-500 mt-0.5">{t.workshop}</span>
                        )}
                      </div>
                    </td>
                    <td className="p-5 text-right">
                      <button className="p-2 hover:bg-surface-2 rounded-lg text-text-3 hover:text-text-1 transition-colors" aria-label="Vehicle options">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>

            {filteredFleet.length === 0 && (
              <div className="p-12 text-center text-text-3">
                <Car className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>{t.empty}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
