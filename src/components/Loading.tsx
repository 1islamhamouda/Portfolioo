'use client'

import { motion } from 'framer-motion'

const Loading = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
      <div className="relative">
        {/* Loading spinner */}
        <motion.div
          className="w-20 h-20 border-4 border-gray-600/20 rounded-full border-t-gray-400"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Center dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-4 h-4 bg-gray-400 rounded-full"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </div>

        {/* Loading text */}
        <motion.p
          className="mt-8 text-white text-lg font-medium"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Loading amazing things...
        </motion.p>
      </div>
    </div>
  )
}

export default Loading
