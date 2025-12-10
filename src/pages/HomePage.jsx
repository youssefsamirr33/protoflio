import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaUser, FaBriefcase, FaBuilding, FaVideo, FaMicrophone, FaPalette } from 'react-icons/fa'
import { profileData } from '../data/profile'

const HomePage = () => {
  const sections = [
    { path: '/profile', label: 'Profile', icon: FaUser, description: 'Personal information and contact details', color: 'from-purple to-purple-dark' },
    { path: '/experience', label: 'Experience', icon: FaBriefcase, description: 'Work experience and projects', color: 'from-purple-light to-purple' },
    { path: '/clients', label: 'Clients', icon: FaBuilding, description: 'Clients I have worked with', color: 'from-purple to-purple-dark' },
    { path: '/reels', label: 'Reels', icon: FaVideo, description: 'Video reels showcasing my work', color: 'from-purple-light to-purple' },
    { path: '/voiceover', label: 'Voice Over', icon: FaMicrophone, description: 'Voice samples and scripts', color: 'from-purple to-purple-dark' },
    { path: '/designs', label: 'Designs', icon: FaPalette, description: 'Portfolio of designs and creative work', color: 'from-purple-light to-purple' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige-light via-white to-purple-light/30 pt-20 sm:pt-24 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-purple-light/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-80 h-80 bg-purple/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="container-custom section-padding relative z-10">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 gradient-text"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {profileData.name}
          </motion.h1>
          <motion.h2
            className="text-2xl sm:text-3xl text-purple mb-6 font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {profileData.jobTitle}
          </motion.h2>
          <motion.p
            className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {profileData.description}
          </motion.p>
        </motion.div>

        {/* Sections Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <motion.div
                key={section.path}
                variants={itemVariants}
              >
                <Link
                  to={section.path}
                  className="group block"
                >
                  <motion.div
                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 card-shadow border border-purple-light/30"
                    whileHover={{ y: -12, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <motion.div
                      className={`w-16 h-16 rounded-full bg-gradient-to-br ${section.color} flex items-center justify-center mb-6 shadow-lg`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="text-3xl text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-purple-dark mb-3 group-hover:text-purple transition-colors">
                      {section.label}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {section.description}
                    </p>
                    <motion.div
                      className="text-purple font-medium flex items-center gap-2"
                      whileHover={{ x: 5 }}
                    >
                      Explore <span className="text-xl">→</span>
                    </motion.div>
                  </motion.div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}

export default HomePage
