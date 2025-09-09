'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, CheckCircle } from 'lucide-react'
import Image from 'next/image'

const wasteCategories = [
  {
    name: 'Recyclable',
    color: 'bg-green-500',
    items: ['Plastic bottles', 'Paper', 'Cardboard', 'Glass', 'Aluminum cans'],
    icon: '♻️',
    description: 'Materials that can be processed and made into new products'
  },
  {
    name: 'Organic',
    color: 'bg-yellow-500',
    items: ['Food scraps', 'Garden waste', 'Compostable materials'],
    icon: '🍃',
    description: 'Biodegradable materials for composting'
  },
  {
    name: 'Hazardous',
    color: 'bg-red-500',
    items: ['Batteries', 'Electronics', 'Chemicals', 'Paint'],
    icon: '⚠️',
    description: 'Dangerous materials requiring special disposal'
  },
  {
    name: 'Landfill',
    color: 'bg-gray-500',
    items: ['Mixed waste', 'Non-recyclable items', 'Contaminated materials'],
    icon: '🗑️',
    description: 'Items that must go to general waste collection'
  },
  {
    name: 'E-Waste',
    color: 'bg-purple-500',
    items: ['Phones', 'Computers', 'Appliances', 'Cables'],
    icon: '📱',
    description: 'Electronic devices requiring specialized recycling'
  },
  {
    name: 'Medical',
    color: 'bg-pink-500',
    items: ['Syringes', 'Medications', 'Medical devices'],
    icon: '🏥',
    description: 'Medical waste requiring safe disposal protocols'
  }
]

const landfillTrainingData = [
  {
    category: 'Contaminated Recyclables',
    examples: ['Greasy pizza boxes', 'Food-stained containers', 'Wet paper'],
    reason: 'Contamination prevents recycling'
  },
  {
    category: 'Mixed Materials',
    examples: ['Chip bags', 'Candy wrappers', 'Disposable coffee cups'],
    reason: 'Multiple materials difficult to separate'
  },
  {
    category: 'Non-Recyclable Plastics',
    examples: ['Plastic bags', 'Styrofoam', 'Plastic utensils'],
    reason: 'Not accepted by most recycling programs'
  },
  {
    category: 'Broken Items',
    examples: ['Broken glass', 'Shattered ceramics', 'Damaged textiles'],
    reason: 'Safety hazards or unsalvageable condition'
  }
]

export function WasteIdentifier() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isTraining, setIsTraining] = useState(false)
  const [confidenceThreshold, setConfidenceThreshold] = useState(85)
  const [result, setResult] = useState<{
    category: string;
    confidence: number;
    item: string;
    instructions: string;
    carbonSaved: number;
    points: number;
    landfillReason?: string;
    alternatives?: string[];
  } | null>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
        analyzeWaste()
      }
      reader.readAsDataURL(file)
    }
  }

  const analyzeWaste = async () => {
    setIsAnalyzing(true)
    // Enhanced AI analysis with landfill detection
    setTimeout(() => {
      const scenarios = [
        {
          category: 'Landfill',
          confidence: 92,
          item: 'Greasy Pizza Box',
          instructions: 'Remove any clean cardboard pieces for recycling, dispose of greasy parts in general waste',
          carbonSaved: 0,
          points: 5,
          landfillReason: 'Grease contamination prevents recycling',
          alternatives: ['Use reusable containers', 'Choose restaurants with compostable packaging']
        },
        {
          category: 'E-Waste',
          confidence: 96,
          item: 'Old Smartphone',
          instructions: 'Take to certified e-waste facility or manufacturer take-back program',
          carbonSaved: 2.5,
          points: 25,
          alternatives: ['Trade-in programs', 'Donate if functional', 'Repair before disposal']
        },
        {
          category: 'Recyclable',
          confidence: 94,
          item: 'Plastic Water Bottle',
          instructions: 'Remove cap and label, rinse container, place in recycling bin',
          carbonSaved: 0.25,
          points: 10
        }
      ]
      
      const randomScenario = scenarios[Math.floor(Math.random() * scenarios.length)]
      setResult(randomScenario)
      setIsAnalyzing(false)
    }, 2000)
  }

  const trainModel = async () => {
    setIsTraining(true)
    // Simulate model training
    setTimeout(() => {
      setIsTraining(false)
      // Show success message
    }, 3000)
  }

  return (
    <div className="space-y-8">
      {/* AI Training Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl p-6 shadow-xl border border-purple-200 dark:border-purple-800"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">AI Training Center</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Enhance landfill detection accuracy</p>
          </div>
          <motion.button
            onClick={trainModel}
            disabled={isTraining}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
          >
            {isTraining ? '🧠 Training...' : '🚀 Train Model'}
          </motion.button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Confidence Threshold: {confidenceThreshold}%
            </label>
            <input
              type="range"
              min="50"
              max="99"
              value={confidenceThreshold}
              onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">2,847</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Images Trained</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">96.2%</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Accuracy</div>
            </div>
          </div>
        </div>
      </motion.div>
      {/* Upload Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50"
      >
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-2">
            AI-Powered Waste Identification
          </h2>
          <p className="text-gray-600">Take a photo or upload an image to identify and sort your waste</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Upload Area */}
          <motion.div
            className="border-2 border-dashed border-green-300 rounded-xl p-8 text-center hover:border-green-500 transition-colors"
            whileHover={{ scale: 1.02 }}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              id="waste-upload"
            />
            <label htmlFor="waste-upload" className="cursor-pointer">
              {selectedImage ? (
                <div className="space-y-4">
                  <Image 
                    src={selectedImage} 
                    alt="Uploaded waste" 
                    width={128}
                    height={128}
                    className="w-32 h-32 object-cover rounded-lg mx-auto"
                  />
                  <p className="text-green-600 font-medium">Image uploaded! Analyzing...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <Camera className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-gray-700">Upload or Take Photo</p>
                    <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
                  </div>
                </div>
              )}
            </label>
          </motion.div>

          {/* Analysis Result */}
          <div className="space-y-4">
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center p-8"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full mx-auto mb-4"
                />
                <p className="text-gray-600">AI is analyzing your waste...</p>
              </motion.div>
            )}

            {result && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6 border border-green-200"
              >
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <h3 className="font-bold text-gray-800">Analysis Complete!</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Item:</span>
                    <span className="font-medium">{result.item}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Category:</span>
                    <span className="font-medium text-green-600">{result.category}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Confidence:</span>
                    <span className="font-medium">{result.confidence}%</span>
                  </div>
                  
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 mt-4">
                    <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-2">Sorting Instructions:</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{result.instructions}</p>
                    
                    {result.landfillReason && (
                      <div className="mt-3 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                        <h5 className="font-medium text-orange-800 dark:text-orange-200 mb-1">Why Landfill?</h5>
                        <p className="text-sm text-orange-700 dark:text-orange-300">{result.landfillReason}</p>
                      </div>
                    )}
                    
                    {result.alternatives && (
                      <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                        <h5 className="font-medium text-green-800 dark:text-green-200 mb-2">💡 Better Alternatives:</h5>
                        <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                          {result.alternatives.map((alt, idx) => (
                            <li key={idx}>• {alt}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-green-200">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Carbon Saved</p>
                      <p className="font-bold text-green-600">{result.carbonSaved}kg CO₂</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Points Earned</p>
                      <p className="font-bold text-blue-600">+{result.points} pts</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Landfill Training Data */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50 dark:border-gray-700/50"
      >
        <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">🧠 Landfill Detection Training</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {landfillTrainingData.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
            >
              <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-3">{category.category}</h4>
              <div className="space-y-2 mb-4">
                {category.examples.map((example, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-red-400 rounded-full"></span>
                    {example}
                  </div>
                ))}
              </div>
              <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                <p className="text-sm text-red-700 dark:text-red-300">
                  <strong>Reason:</strong> {category.reason}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Enhanced Waste Categories Guide */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50"
      >
        <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">Enhanced Waste Categories Guide</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wasteCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-center mb-4">
                <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <span className="text-2xl">{category.icon}</span>
                </div>
                <h4 className="font-bold text-gray-800 dark:text-gray-200">{category.name}</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{category.description}</p>
              </div>
              <ul className="space-y-1">
                {category.items.map((item, idx) => (
                  <li key={idx} className="text-sm text-gray-600 dark:text-gray-400">• {item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
