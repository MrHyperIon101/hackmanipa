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
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass border-b border-gray-700 sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <div className="p-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl">
                  <Recycle className="w-6 h-6 text-white" />
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-1 -right-1"
                >
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                </motion.div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                  EcoSort AI
                </h1>
                <p className="text-sm text-gray-300">Smart Waste Management Assistant</p>
              </div>
            </motion.div>

            <div className="flex items-center gap-4">
              <motion.div 
                className="flex items-center gap-2 bg-green-500/20 px-3 py-2 rounded-full border border-green-500/30"
                whileHover={{ scale: 1.05 }}
              >
                <Leaf className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium text-green-300">SDG-12</span>
              </motion.div>
              <motion.div 
                className="flex items-center gap-2 bg-blue-500/20 px-3 py-2 rounded-full border border-blue-500/30"
                whileHover={{ scale: 1.05 }}
              >
                <Award className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium text-blue-300">Level 5</span>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Navigation Tabs */}
      <div className="container mx-auto px-4 py-6">
        <motion.div 
          className="flex space-x-1 glass-light rounded-xl p-1 shadow-2xl"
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
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    className="w-2 h-2 bg-white rounded-full"
                    layoutId="activeIndicator"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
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

      {/* Footer */}
      <footer className="glass border-t border-gray-700 mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Recycle className="h-5 w-5 text-green-400" />
              <span className="text-gray-300">
                Contributing to UN SDG-12: Responsible Consumption and Production
              </span>
            </div>
            <div className="text-sm text-gray-500">
              © 2024 EcoSort AI - Making waste management smarter
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
