import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlay, FaPause, FaFilePdf } from 'react-icons/fa'
import { voiceoverData } from '../data/voiceover'

const AudioPlayer = ({ audio, title, duration, description, index }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }

  return (
    <motion.div
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 card-shadow border border-purple-light/30"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -4 }}
    >
      <div className="flex items-start gap-4">
        <motion.button
          onClick={togglePlay}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-purple to-purple-dark text-white flex items-center justify-center flex-shrink-0 shadow-lg"
          aria-label={isPlaying ? 'Pause' : 'Play'}
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 0.3 }}
        >
          {isPlaying ? <FaPause /> : <FaPlay className="ml-1" />}
        </motion.button>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-purple-dark mb-1">{title}</h3>
          <p className="text-gray-600 text-sm mb-2">{duration}</p>
          <p className="text-gray-700 text-sm">{description}</p>
        </div>
      </div>
      <audio
        ref={audioRef}
        src={audio}
        onEnded={() => setIsPlaying(false)}
        onError={(e) => {
          console.error('Audio error:', e)
        }}
      />
    </motion.div>
  )
}

const VoiceoverSection = () => {
  const [activeTab, setActiveTab] = useState('voiceover')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section className="section-padding bg-gradient-to-br from-beige-light via-white to-purple-light/20 min-h-[calc(100vh-5rem)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [-50, 50, -50],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <motion.h2
          className="section-title gradient-text"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Voice Over & Script
        </motion.h2>

        {/* Tabs */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex bg-white/80 backdrop-blur-sm rounded-full p-1 card-shadow border border-purple-light/30">
            <motion.button
              onClick={() => setActiveTab('voiceover')}
              className={`relative px-8 py-3 rounded-full font-medium transition-colors ${
                activeTab === 'voiceover'
                  ? 'text-white'
                  : 'text-gray-700 hover:text-purple'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeTab === 'voiceover' && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple to-purple-dark rounded-full"
                  layoutId="activeTab"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <span className="relative z-10">Voice Over</span>
            </motion.button>
            <motion.button
              onClick={() => setActiveTab('scripts')}
              className={`relative px-8 py-3 rounded-full font-medium transition-colors ${
                activeTab === 'scripts'
                  ? 'text-white'
                  : 'text-gray-700 hover:text-purple'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeTab === 'scripts' && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple to-purple-dark rounded-full"
                  layoutId="activeTab"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <span className="relative z-10">Scripts</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Tab Content */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'voiceover' && (
              <motion.div
                key="voiceover"
                className="space-y-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                {voiceoverData.samples.map((sample, index) => (
                  <AudioPlayer
                    key={sample.id}
                    audio={sample.audio}
                    title={sample.title}
                    duration={sample.duration}
                    description={sample.description}
                    index={index}
                  />
                ))}
              </motion.div>
            )}

            {activeTab === 'scripts' && (
              <motion.div
                key="scripts"
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                {voiceoverData.scripts.map((script, index) => (
                  <motion.a
                    key={script.id}
                    href={script.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 card-shadow border border-purple-light/30 group"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -8 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <div className="flex items-start gap-4">
                      <motion.div
                        className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-light to-purple flex items-center justify-center flex-shrink-0 shadow-lg"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <FaFilePdf className="text-white text-xl" />
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-purple-dark mb-2 group-hover:text-purple transition-colors">
                          {script.title}
                        </h3>
                        <p className="text-gray-600 text-sm">{script.description}</p>
                      </div>
                    </div>
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default VoiceoverSection
