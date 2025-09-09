'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Bell, CheckCircle, Truck } from 'lucide-react'

const scheduleData = [
  {
    type: 'Recyclables',
    day: 'Monday',
    time: '7:00 AM',
    nextPickup: '2025-09-11',
    color: 'bg-green-500',
    icon: '♻️',
    status: 'upcoming'
  },
  {
    type: 'Organic Waste',
    day: 'Wednesday',
    time: '7:00 AM', 
    nextPickup: '2025-09-13',
    color: 'bg-yellow-500',
    icon: '🍃',
    status: 'upcoming'
  },
  {
    type: 'General Waste',
    day: 'Friday',
    time: '7:00 AM',
    nextPickup: '2025-09-15',
    color: 'bg-gray-500',
    icon: '🗑️',
    status: 'upcoming'
  },
  {
    type: 'Hazardous Materials',
    day: 'First Saturday',
    time: '9:00 AM',
    nextPickup: '2025-10-05',
    color: 'bg-red-500',
    icon: '⚠️',
    status: 'monthly'
  }
]

const dropOffLocations = [
  {
    name: 'EcoCenter Recycling Hub',
    address: '123 Green St, Downtown',
    distance: '0.8 miles',
    types: ['Electronics', 'Batteries', 'Paint'],
    hours: '8AM - 6PM Mon-Sat',
    rating: 4.8
  },
  {
    name: 'Community Compost Center',
    address: '456 Earth Ave, Midtown',
    distance: '1.2 miles',
    types: ['Organic Waste', 'Garden Trimmings'],
    hours: '24/7 Drop-off',
    rating: 4.6
  },
  {
    name: 'Municipal Hazardous Waste',
    address: '789 Safety Blvd, Industrial',
    distance: '2.1 miles',
    types: ['Chemicals', 'Electronics', 'Automotive'],
    hours: '9AM - 4PM Weekends Only',
    rating: 4.9
  }
]

export function ScheduleTracker() {
  const [selectedLocation, setSelectedLocation] = useState<number | null>(null)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  const getDaysUntil = (dateString: string) => {
    const today = new Date()
    const targetDate = new Date(dateString)
    const diffTime = targetDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="space-y-8">
      {/* Pickup Schedule */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Pickup Schedule</h2>
            <p className="text-gray-600">Never miss a collection day</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {scheduleData.map((item, index) => {
            const daysUntil = getDaysUntil(item.nextPickup)
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center`}>
                      <span className="text-xl">{item.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{item.type}</h3>
                      <p className="text-sm text-gray-600">{item.day} at {item.time}</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                  >
                    <Bell className="w-4 h-4 text-gray-600" />
                  </motion.button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">
                      Next pickup: {formatDate(item.nextPickup)}
                    </span>
                  </div>
                  
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                    daysUntil <= 1 
                      ? 'bg-orange-100 text-orange-700' 
                      : daysUntil <= 3 
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-green-100 text-green-700'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${
                      daysUntil <= 1 
                        ? 'bg-orange-500' 
                        : daysUntil <= 3 
                        ? 'bg-yellow-500'
                        : 'bg-green-500'
                    }`} />
                    {daysUntil === 0 ? 'Today!' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Drop-off Locations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <MapPin className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Drop-off Locations</h2>
            <p className="text-gray-600">Find nearby recycling centers</p>
          </div>
        </div>

        <div className="space-y-4">
          {dropOffLocations.map((location, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className={`bg-white rounded-xl p-6 shadow-lg border transition-all cursor-pointer ${
                selectedLocation === index 
                  ? 'border-green-300 shadow-xl' 
                  : 'border-gray-100 hover:border-green-200 hover:shadow-xl'
              }`}
              onClick={() => setSelectedLocation(selectedLocation === index ? null : index)}
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-gray-800">{location.name}</h3>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="text-sm font-medium text-gray-600">{location.rating}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{location.address} • {location.distance}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{location.hours}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {location.types.map((type, typeIndex) => (
                      <span
                        key={typeIndex}
                        className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="ml-4 p-2 bg-green-100 rounded-full hover:bg-green-200 transition-colors"
                >
                  <Truck className="w-4 h-4 text-green-600" />
                </motion.button>
              </div>

              {selectedLocation === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 pt-4 border-t border-gray-200"
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <MapPin className="w-4 h-4" />
                      Get Directions
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Bell className="w-4 h-4" />
                      Set Reminder
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
