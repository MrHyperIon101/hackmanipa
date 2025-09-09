'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Leaf, Award, Target, BarChart3, Users } from 'lucide-react'

const impactData = {
  carbonSaved: 127.5,
  wasteRecycled: 85.2,
  treesEquivalent: 12,
  pointsEarned: 2840,
  streak: 14,
  communityRank: 23
}

const monthlyData = [
  { month: 'Jan', carbon: 45, waste: 32, points: 420 },
  { month: 'Feb', carbon: 52, waste: 38, points: 580 },
  { month: 'Mar', carbon: 48, waste: 35, points: 520 },
  { month: 'Apr', carbon: 61, waste: 42, points: 680 },
  { month: 'May', carbon: 58, waste: 45, points: 720 },
  { month: 'Jun', carbon: 67, waste: 48, points: 810 }
]

const achievements = [
  { 
    title: 'Recycling Champion', 
    description: 'Recycled 100+ items',
    icon: '🏆',
    color: 'bg-yellow-500',
    unlocked: true
  },
  { 
    title: 'Carbon Crusher', 
    description: 'Saved 100kg CO₂',
    icon: '🌱',
    color: 'bg-green-500',
    unlocked: true
  },
  { 
    title: 'Community Leader', 
    description: 'Top 50 in local rankings',
    icon: '👑',
    color: 'bg-purple-500',
    unlocked: true
  },
  { 
    title: 'Streak Master', 
    description: '30-day sorting streak',
    icon: '🔥',
    color: 'bg-orange-500',
    unlocked: false
  }
]

const goals = [
  { 
    title: 'Monthly Carbon Goal', 
    current: 67, 
    target: 80, 
    unit: 'kg CO₂',
    color: 'bg-green-500'
  },
  { 
    title: 'Waste Reduction', 
    current: 48, 
    target: 60, 
    unit: 'kg recycled',
    color: 'bg-blue-500'
  },
  { 
    title: 'Community Points', 
    current: 810, 
    target: 1000, 
    unit: 'points',
    color: 'bg-purple-500'
  }
]

export function ImpactDashboard() {
  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100)
  }

  return (
    <div className="space-y-8">
      {/* Impact Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Your Environmental Impact</h2>
            <p className="text-gray-600">Making a difference, one item at a time</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-green-400 to-green-600 rounded-xl p-6 text-white"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <Leaf className="w-6 h-6" />
              <span className="text-sm font-medium opacity-90">Carbon Saved</span>
            </div>
            <div className="text-2xl font-bold">{impactData.carbonSaved}</div>
            <div className="text-sm opacity-75">kg CO₂</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl p-6 text-white"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <BarChart3 className="w-6 h-6" />
              <span className="text-sm font-medium opacity-90">Recycled</span>
            </div>
            <div className="text-2xl font-bold">{impactData.wasteRecycled}</div>
            <div className="text-sm opacity-75">kg waste</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl p-6 text-white"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <Award className="w-6 h-6" />
              <span className="text-sm font-medium opacity-90">Points</span>
            </div>
            <div className="text-2xl font-bold">{impactData.pointsEarned}</div>
            <div className="text-sm opacity-75">total earned</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl p-6 text-white"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-6 h-6" />
              <span className="text-sm font-medium opacity-90">Streak</span>
            </div>
            <div className="text-2xl font-bold">{impactData.streak}</div>
            <div className="text-sm opacity-75">days</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl p-6 text-white"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <Leaf className="w-6 h-6" />
              <span className="text-sm font-medium opacity-90">Trees</span>
            </div>
            <div className="text-2xl font-bold">{impactData.treesEquivalent}</div>
            <div className="text-sm opacity-75">equivalent</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl p-6 text-white"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-6 h-6" />
              <span className="text-sm font-medium opacity-90">Rank</span>
            </div>
            <div className="text-2xl font-bold">#{impactData.communityRank}</div>
            <div className="text-sm opacity-75">local</div>
          </motion.div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Progress Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6">Monthly Progress</h3>
          <div className="space-y-6">
            {monthlyData.slice(-6).map((data, index) => (
              <div key={data.month} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-600">{data.month}</span>
                  <span className="text-sm text-gray-500">{data.carbon}kg CO₂</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(data.carbon / 70) * 100}%` }}
                    transition={{ delay: 0.1 * index, duration: 0.8 }}
                    className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Goals */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6">Monthly Goals</h3>
          <div className="space-y-6">
            {goals.map((goal, index) => (
              <motion.div
                key={goal.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="space-y-3"
              >
                <div className="flex justify-between items-center">
                  <h4 className="font-medium text-gray-800">{goal.title}</h4>
                  <span className="text-sm text-gray-600">
                    {goal.current}/{goal.target} {goal.unit}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${getProgressPercentage(goal.current, goal.target)}%` }}
                    transition={{ delay: 0.2 * index, duration: 1 }}
                    className={`${goal.color} h-3 rounded-full`}
                  />
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-gray-700">
                    {Math.round(getProgressPercentage(goal.current, goal.target))}% complete
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50"
      >
        <h3 className="text-xl font-bold text-gray-800 mb-6">Achievements</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
              className={`rounded-xl p-6 text-white relative overflow-hidden ${
                achievement.unlocked 
                  ? achievement.color
                  : 'bg-gray-400'
              }`}
              whileHover={{ scale: 1.05 }}
            >
              {!achievement.unlocked && (
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <div className="text-4xl">🔒</div>
                </div>
              )}
              <div className="text-center">
                <div className="text-3xl mb-3">{achievement.icon}</div>
                <h4 className="font-bold mb-2">{achievement.title}</h4>
                <p className="text-sm opacity-90">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
