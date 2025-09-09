

}
  )
    </div>
      </motion.div>
        </div>
          ))}
            </motion.div>
              </div>
                </div>
                  <span className="text-sm font-medium">{prediction.confidence}%</span>
                  </div>
                    />
                      style={{ width: `${prediction.confidence}%` }}
                      className="bg-green-500 h-2 rounded-full"
                    <div 
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Confidence</span>
              <div className="flex items-center justify-between">
              <p className="text-gray-600 mb-4">{prediction.prediction}</p>
              <h4 className="font-bold text-gray-800 mb-2">{prediction.category}</h4>
            >
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
              transition={{ delay: 0.1 * index }}
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 10 }}
              key={prediction.category}
            <motion.div
          {analyticsData.predictions.map((prediction, index) => (
        <div className="grid md:grid-cols-3 gap-6">
        
        </div>
          </div>
            <p className="text-sm text-gray-600">Machine learning forecasts for the next quarter</p>
            <h3 className="text-xl font-bold text-gray-800">🔮 AI Predictions & Insights</h3>
          <div>
          </div>
            <Eye className="w-5 h-5 text-purple-600" />
          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
        <div className="flex items-center gap-3 mb-6">
      >
        className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 shadow-xl border border-purple-200"
        transition={{ delay: 0.7 }}
        animate={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 20 }}
      <motion.div
      {/* AI Predictions */}

      </div>
        </motion.div>
          </div>
            ))}
              </div>
                </div>
                  <span>{data.carbon}kg CO₂ saved</span>
                  <span>{data.items} items</span>
                <div className="flex justify-between text-xs text-gray-500">
                </div>
                  />
                    className="bg-gradient-to-r from-blue-400 to-purple-500 h-2 rounded-full"
                    transition={{ delay: 0.1 * index, duration: 0.8 }}
                    animate={{ width: `${data.accuracy}%` }}
                    initial={{ width: 0 }}
                  <motion.div
                <div className="w-full bg-gray-200 rounded-full h-2">
                </div>
                  <span className="text-sm text-gray-500">{data.accuracy}% accuracy</span>
                  <span className="text-sm font-medium text-gray-600">{data.month}</span>
                <div className="flex justify-between items-center">
              <div key={data.month} className="space-y-2">
            {analyticsData.monthlyData.slice(-6).map((data, index) => (
          <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Performance Trends</h3>
        >
          className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
          transition={{ delay: 0.6 }}
          animate={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 20 }}
        <motion.div
        {/* Performance Trends */}

        </motion.div>
          </div>
            ))}
              </div>
                </div>
                  </div>
                    />
                      }`}
                        index === 4 ? 'bg-red-500' : 'bg-pink-500'
                        index === 3 ? 'bg-purple-500' :
                        index === 2 ? 'bg-gray-500' :
                        index === 1 ? 'bg-yellow-500' :
                        index === 0 ? 'bg-green-500' :
                      className={`h-2 rounded-full ${
                      transition={{ delay: 0.1 * index, duration: 1 }}
                      animate={{ width: `${category.percentage}%` }}
                      initial={{ width: 0 }}
                    <motion.div
                  <div className="w-full bg-gray-200 rounded-full h-2">
                  </div>
                    </div>
                      <span className="text-sm text-green-600 font-medium">{category.trend}</span>
                      <span className="text-sm text-gray-600">{category.count} items</span>
                    <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-700">{category.name}</span>
                  <div className="flex items-center justify-between mb-2">
                <div className="flex-1">
              <div key={category.name} className="flex items-center justify-between">
            {analyticsData.categories.map((category, index) => (
          <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Waste Category Analysis</h3>
        >
          className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
          transition={{ delay: 0.5 }}
          animate={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -20 }}
        <motion.div
        {/* Category Breakdown */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">

      </div>
        </motion.div>
          <p className="text-gray-600">Efficiency Improvement</p>
          <h3 className="text-2xl font-bold text-gray-800">2.3x</h3>
          </div>
            <span className="text-sm text-green-600 font-medium">Growing</span>
            </div>
              <TrendingUp className="w-6 h-6 text-orange-600" />
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
          <div className="flex items-center justify-between mb-4">
        >
          className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100"
          transition={{ delay: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.9 }}
        <motion.div

        </motion.div>
          <p className="text-gray-600">Carbon Saved</p>
          <h3 className="text-2xl font-bold text-gray-800">{analyticsData.overview.carbonSaved}kg</h3>
          </div>
            <span className="text-sm text-green-600 font-medium">Excellent</span>
            </div>
              <Zap className="w-6 h-6 text-purple-600" />
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
          <div className="flex items-center justify-between mb-4">
        >
          className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100"
          transition={{ delay: 0.3 }}
          animate={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.9 }}
        <motion.div

        </motion.div>
          <p className="text-gray-600">AI Accuracy Rate</p>
          <h3 className="text-2xl font-bold text-gray-800">{analyticsData.overview.accuracy}%</h3>
          </div>
            <span className="text-sm text-green-600 font-medium">High</span>
            </div>
              <Target className="w-6 h-6 text-green-600" />
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
          <div className="flex items-center justify-between mb-4">
        >
          className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100"
          transition={{ delay: 0.2 }}
          animate={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.9 }}
        <motion.div

        </motion.div>
          <p className="text-gray-600">Total Items Processed</p>
          <h3 className="text-2xl font-bold text-gray-800">{analyticsData.overview.totalItems.toLocaleString()}</h3>
          </div>
            <span className="text-sm text-green-600 font-medium">+{analyticsData.overview.trendsUp}%</span>
            </div>
              <BarChart3 className="w-6 h-6 text-blue-600" />
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
          <div className="flex items-center justify-between mb-4">
        >
          className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100"
          transition={{ delay: 0.1 }}
          animate={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.9 }}
        <motion.div
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Overview Cards */}

      </motion.div>
        </div>
          </div>
            </motion.button>
              Export
              <Download className="w-4 h-4" />
            >
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            <motion.button
            
            </select>
              <option value="1year">Last Year</option>
              <option value="6months">Last 6 Months</option>
              <option value="3months">Last 3 Months</option>
              <option value="1month">Last Month</option>
            >
              className="px-4 py-2 bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
              onChange={(e) => setTimeRange(e.target.value)}
              value={timeRange}
            <select
          <div className="flex gap-4">
          
          </div>
            <p className="text-gray-600 mt-2">Deep insights into your waste management patterns</p>
            </h1>
              📊 Advanced Analytics
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          <div>
        <div className="flex items-center justify-between">
      >
        className="mb-8"
        animate={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -20 }}
      <motion.div
      {/* Header */}
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-8">
  return (

  const [selectedMetric, setSelectedMetric] = useState('all')
  const [timeRange, setTimeRange] = useState('6months')
export function AnalyticsDashboard() {

}
  ]
    { category: 'AI Accuracy', prediction: '98% accuracy achievable', confidence: 87 }
    { category: 'Recycling Rate', prediction: '15% increase likely', confidence: 94 },
    { category: 'Landfill Reduction', prediction: '32% decrease expected', confidence: 89 },
  predictions: [
  ],
    { month: 'Jun', accuracy: 97, items: 289, carbon: 98 }
    { month: 'May', accuracy: 96, items: 267, carbon: 89 },
    { month: 'Apr', accuracy: 94, items: 234, carbon: 73 },
    { month: 'Mar', accuracy: 93, items: 203, carbon: 61 },
    { month: 'Feb', accuracy: 91, items: 178, carbon: 52 },
    { month: 'Jan', accuracy: 89, items: 156, carbon: 45 },
  monthlyData: [
  ],
    { name: 'Medical', count: 34, percentage: 2.7, trend: '+18%' }
    { name: 'Hazardous', count: 78, percentage: 6.3, trend: '+5%' },
    { name: 'E-Waste', count: 156, percentage: 12.5, trend: '+25%' },
    { name: 'Landfill', count: 234, percentage: 18.8, trend: '-15%' },
    { name: 'Organic', count: 289, percentage: 23.2, trend: '+8%' },
    { name: 'Recyclable', count: 456, percentage: 36.6, trend: '+12%' },
  categories: [
  },
    trendsUp: 23.4
    carbonSaved: 342.5,
    accuracy: 96.8,
    totalItems: 1247,
  overview: {
const analyticsData = {

} from 'lucide-react'
  AlertTriangle
  Zap,
  Target,
  Eye,
  Share2,
  Download,
  Filter,
  Calendar, 
  TrendingUp, 
  BarChart3, 
import { 
import { motion } from 'framer-motion'
import { useState } from 'react'
'use client'