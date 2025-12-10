import React from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { FaUser, FaBriefcase, FaBuilding, FaVideo, FaMicrophone, FaPalette, FaHome } from 'react-icons/fa'

const Navigation = () => {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Home', icon: FaHome },
    { path: '/profile', label: 'Profile', icon: FaUser },
    { path: '/experience', label: 'Experience', icon: FaBriefcase },
    { path: '/clients', label: 'Clients', icon: FaBuilding },
    { path: '/reels', label: 'Reels', icon: FaVideo },
    { path: '/voiceover', label: 'Voice Over', icon: FaMicrophone },
    { path: '/designs', label: 'Designs', icon: FaPalette },
  ]

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-purple-light/30 card-shadow"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row items-center justify-between py-3 sm:py-4 gap-3 sm:gap-0">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/" className="text-xl sm:text-2xl font-bold gradient-text">
              Portfolio
            </Link>
          </motion.div>
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto w-full sm:w-auto justify-center sm:justify-end pb-2 sm:pb-0">
            {navItems.map((item, index) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link
                    to={item.path}
                    className={`relative flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-medium transition-all whitespace-nowrap text-xs sm:text-sm ${
                      isActive
                        ? 'text-white'
                        : 'text-gray-700 hover:text-purple-dark'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-purple to-purple-dark rounded-full"
                        layoutId="activeNav"
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                    <Icon className={`relative z-10 text-xs sm:text-sm ${isActive ? 'text-white' : 'text-purple'}`} />
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navigation
