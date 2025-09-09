'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Heart, MessageCircle, Share2, Award, TrendingUp, Camera, Send } from 'lucide-react'

const communityPosts = [
  {
    id: 1,
    user: {
      name: 'Sarah Chen',
      avatar: '👩‍💼',
      level: 'Eco Champion',
      points: 4250
    },
    content: 'Just reached my 50th day streak of proper waste sorting! 🎉 The AI identification feature has been a game-changer for my family.',
    image: null,
    timestamp: '2 hours ago',
    likes: 24,
    comments: 8,
    category: 'milestone'
  },
  {
    id: 2,
    user: {
      name: 'Marcus Johnson',
      avatar: '👨‍🔬',
      level: 'Recycling Pro',
      points: 3180
    },
    content: 'Pro tip: Did you know you can recycle pizza boxes if you tear off the greasy parts? 🍕 Small changes make big impacts!',
    image: null,
    timestamp: '4 hours ago',
    likes: 45,
    comments: 12,
    category: 'tip'
  },
  {
    id: 3,
    user: {
      name: 'Green Valley Elementary',
      avatar: '🏫',
      level: 'Community Partner',
      points: 8920
    },
    content: 'Our students have collectively saved 234kg of CO₂ this month through our school recycling program! 🌱 #EcoEducation',
    image: null,
    timestamp: '6 hours ago',
    likes: 89,
    comments: 23,
    category: 'community'
  },
  {
    id: 4,
    user: {
      name: 'Alex Rivera',
      avatar: '👨‍💻',
      level: 'Sustainability Guru',
      points: 5670
    },
    content: 'Check out my DIY compost bin made from recycled materials! Tutorial in comments 👇',
    image: '🪴',
    timestamp: '1 day ago',
    likes: 67,
    comments: 15,
    category: 'diy'
  }
]

const leaderboard = [
  { rank: 1, name: 'Lisa Park', points: 9240, avatar: '👩‍🎨', badge: '👑' },
  { rank: 2, name: 'David Kim', points: 8890, avatar: '👨‍🏫', badge: '🥈' },
  { rank: 3, name: 'Green Valley Elementary', points: 8920, avatar: '🏫', badge: '🥉' },
  { rank: 4, name: 'Maria Santos', points: 7450, avatar: '👩‍⚕️', badge: '⭐' },
  { rank: 5, name: 'You', points: 2840, avatar: '👤', badge: '🔥' }
]

const challenges = [
  {
    title: 'Zero Waste Week',
    description: 'Reduce general waste to zero for 7 days',
    progress: 65,
    reward: 500,
    participants: 1247,
    timeLeft: '3 days left'
  },
  {
    title: 'Recycle Champion',
    description: 'Recycle 100 items this month',
    progress: 78,
    reward: 300,
    participants: 2156,
    timeLeft: '12 days left'
  },
  {
    title: 'Community Clean-up',
    description: 'Join local neighborhood cleanup event',
    progress: 0,
    reward: 750,
    participants: 89,
    timeLeft: 'This Saturday'
  }
]

export function CommunityFeed() {
  const [newPost, setNewPost] = useState('')
  const [activeTab, setActiveTab] = useState('feed')

  const handleLike = (postId: number) => {
    // Handle like functionality
    console.log('Liked post:', postId)
  }

  const handleShare = (postId: number) => {
    // Handle share functionality
    console.log('Shared post:', postId)
  }

  return (
    <div className="space-y-8">
      {/* Community Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Community Hub</h2>
            <p className="text-gray-600">Connect, learn, and grow together</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-6">
          {[
            { id: 'feed', label: 'Community Feed', icon: MessageCircle },
            { id: 'leaderboard', label: 'Leaderboard', icon: Award },
            { id: 'challenges', label: 'Challenges', icon: TrendingUp }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </motion.button>
            )
          })}
        </div>

        {/* New Post */}
        {activeTab === 'feed' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 mb-6"
          >
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-lg">👤</span>
              </div>
              <div className="flex-1">
                <textarea
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  placeholder="Share your eco-friendly tips and achievements..."
                  className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
                <div className="flex justify-between items-center mt-3">
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600 hover:bg-gray-200"
                    >
                      <Camera className="w-4 h-4" />
                      Photo
                    </motion.button>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    disabled={!newPost.trim()}
                  >
                    <Send className="w-4 h-4" />
                    Share
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Content Area */}
      {activeTab === 'feed' && (
        <div className="space-y-6">
          {communityPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/50"
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">{post.user.avatar}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-gray-800">{post.user.name}</h3>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      {post.user.level}
                    </span>
                    <span className="text-sm text-gray-500">{post.timestamp}</span>
                  </div>
                  
                  <p className="text-gray-700 mb-4">{post.content}</p>
                  
                  {post.image && (
                    <div className="w-full h-48 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-6xl">{post.image}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-6 pt-4 border-t border-gray-200">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleLike(post.id)}
                      className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                      <span>{post.likes}</span>
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{post.comments}</span>
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleShare(post.id)}
                      className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                      Share
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === 'leaderboard' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6">Community Leaderboard</h3>
          <div className="space-y-4">
            {leaderboard.map((user, index) => (
              <motion.div
                key={user.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className={`flex items-center gap-4 p-4 rounded-xl ${
                  user.name === 'You' 
                    ? 'bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-200' 
                    : 'bg-white border border-gray-200'
                } hover:shadow-lg transition-shadow`}
              >
                <div className="text-2xl font-bold text-gray-400 w-8">
                  #{user.rank}
                </div>
                <div className="text-2xl">{user.badge}</div>
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-lg">{user.avatar}</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800">{user.name}</h4>
                  <p className="text-sm text-gray-600">{user.points} points</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === 'challenges' && (
        <div className="space-y-6">
          {challenges.map((challenge, index) => (
            <motion.div
              key={challenge.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/50"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{challenge.title}</h3>
                  <p className="text-gray-600">{challenge.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-green-600">+{challenge.reward} pts</div>
                  <div className="text-sm text-gray-500">{challenge.timeLeft}</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Progress</span>
                  <span className="text-sm font-medium">{challenge.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${challenge.progress}%` }}
                    transition={{ delay: 0.2 * index, duration: 1 }}
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{challenge.participants} participants</span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {challenge.progress > 0 ? 'Continue' : 'Join Challenge'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
