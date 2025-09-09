'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Recycle, 
  Leaf, 
  Calendar, 
  Camera, 
  Sparkles,
  TrendingUp,
  Users,
  Award,
  Moon,
  Sun,
  Settings,
  BarChart3
} from 'lucide-react'
import { WasteIdentifier } from './WasteIdentifier'
import { ScheduleTracker } from './ScheduleTracker'
import { ImpactDashboard } from './ImpactDashboard'
import { CommunityFeed } from './CommunityFeed'

const tabs = [
  { id: 'sort', label: 'Smart Sort', icon: Camera },
  { id: 'schedule', label: 'Schedule', icon: Calendar },
  { id: 'impact', label: 'Impact', icon: TrendingUp },
  { id: 'community', label: 'Community', icon: Users }
]

export function WasteSortingDashboard() {
  const [activeTab, setActiveTab] = useState('sort')

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50">
      {/* Hero Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-sm border-b border-green-100 sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <Recycle className="w-8 h-8 text-green-600" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0"
                >
                  <Sparkles className="w-3 h-3 text-yellow-500 absolute -top-1 -right-1" />
                </motion.div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-blue-600 bg-clip-text text-transparent">
                  EcoSort AI
                </h1>
                <p className="text-sm text-gray-600">Smart Waste Management Assistant</p>
              </div>
            </motion.div>

            <div className="flex items-center gap-4">
              <motion.div 
                className="flex items-center gap-2 bg-green-100 px-3 py-2 rounded-full"
                whileHover={{ scale: 1.05 }}
              >
                <Leaf className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-800">SDG-12</span>
              </motion.div>
              <motion.div 
                className="flex items-center gap-2 bg-blue-100 px-3 py-2 rounded-full"
                whileHover={{ scale: 1.05 }}
              >
                <Award className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">Level 5</span>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Navigation Tabs */}
      <div className="container mx-auto px-4 py-6">
        <motion.div 
          className="flex space-x-1 bg-white/50 backdrop-blur-sm rounded-xl p-1 shadow-lg"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-green-700 shadow-md'
                    : 'text-gray-600 hover:text-green-600 hover:bg-white/50'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </motion.button>
            )
          })}
        </motion.div>

        {/* Content Area */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-8"
        >
          {activeTab === 'sort' && <WasteIdentifier />}
          {activeTab === 'schedule' && <ScheduleTracker />}
          {activeTab === 'impact' && <ImpactDashboard />}
          {activeTab === 'community' && <CommunityFeed />}
        </motion.div>
      </div>
    </div>
  )
}
