import React, { useState, useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { reelsData } from '../data/reels'

const ReelsSection = () => {
  const [activeReel, setActiveReel] = useState(0)
  const videoRefs = useRef({})
  const reelRefs = useRef({})
  const containerRef = useRef(null)

  // Auto-play video when in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const reelId = parseInt(entry.target.dataset.reelId)
          const video = videoRefs.current[reelId]
          
          if (entry.isIntersecting) {
            setActiveReel(reelId)
            if (video) {
              video.play().catch(() => {})
            }
          } else {
            if (video) {
              video.pause()
            }
          }
        })
      },
      { threshold: 0.7 }
    )

    Object.values(reelRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative bg-gradient-to-br from-beige-light via-white to-purple-light/20 min-h-screen overflow-hidden snap-y snap-mandatory" style={{ scrollSnapType: 'y mandatory' }}>
      {/* Section Title - Fixed at top */}
      <motion.div
        className="fixed top-20 left-0 right-0 z-40 text-center pointer-events-none"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text">
          Reels
        </h2>
      </motion.div>

      {/* Reels Container */}
      <div ref={containerRef} className="relative">
        {reelsData.map((reel, index) => {
          const isActive = activeReel === reel.id
          
          return (
            <ReelItem
              key={reel.id}
              reel={reel}
              index={index}
              isActive={isActive}
              videoRef={(el) => (videoRefs.current[reel.id] = el)}
              reelRef={(el) => (reelRefs.current[reel.id] = el)}
            />
          )
        })}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-40 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-purple-dark rounded-full flex justify-center p-1"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.div
            className="w-1.5 h-1.5 bg-purple-dark rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        <span className="text-xs text-purple-dark font-medium">Scroll</span>
      </motion.div>
    </section>
  )
}

const ReelItem = ({ reel, index, isActive, videoRef, reelRef }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { amount: 0.7, once: false })
  
  useEffect(() => {
    if (ref.current) {
      reelRef(ref.current)
    }
  }, [reelRef])

  return (
    <div
      ref={ref}
      data-reel-id={reel.id}
      className="min-h-screen flex items-center justify-center relative px-4 py-20 snap-start"
      style={{ scrollSnapAlign: 'start' }}
    >
      <div className="w-full max-w-4xl mx-auto relative">
        {/* Animated Logo - Positioned in front */}
        <motion.div
          className="absolute -top-20 sm:-top-16 left-1/2 transform -translate-x-1/2 z-30"
          initial={{ opacity: 0, y: -50, scale: 0.5 }}
          animate={
            isInView
              ? {
                  opacity: 1,
                  y: [0, -10, 0],
                  scale: 1,
                  rotate: [0, 3, -3, 0],
                }
              : { opacity: 0, y: -50, scale: 0.5 }
          }
          transition={{
            duration: 0.8,
            delay: 0.3,
            y: {
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            },
            rotate: {
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
          whileHover={{ scale: 1.2, rotate: 360, y: -15 }}
        >
          <motion.div
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white/95 backdrop-blur-md shadow-2xl flex items-center justify-center p-3 border-4 border-purple-light"
            animate={
              isActive
                ? {
                    boxShadow: [
                      '0 0 0 0px rgba(200, 162, 200, 0.4)',
                      '0 0 0 15px rgba(200, 162, 200, 0)',
                      '0 0 0 0px rgba(200, 162, 200, 0)',
                    ],
                    borderColor: ['#E8D5E8', '#C8A2C8', '#E8D5E8'],
                  }
                : {}
            }
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          >
            <img
              src={reel.logo}
              alt={reel.brandName}
              className="w-full h-full object-contain"
              onError={(e) => {
                e.target.style.display = 'none'
                const fallback = e.target.parentElement.querySelector('.fallback')
                if (fallback) fallback.style.display = 'flex'
              }}
            />
            <div className="hidden fallback w-full h-full items-center justify-center">
              <span className="text-purple-dark font-bold text-lg">{reel.brandName.charAt(0)}</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Brand Name */}
        <motion.div
          className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-20 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-purple-dark">{reel.brandName}</h3>
        </motion.div>

        {/* iPhone 16 Frame */}
        <motion.div
          className="relative mx-auto"
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* iPhone Frame */}
          <div className="relative w-full max-w-sm mx-auto">
            {/* Phone Body */}
            <div className="relative bg-black rounded-[3rem] p-2 sm:p-3 shadow-2xl">
              {/* Dynamic Island */}
              <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-black rounded-full z-20"></div>
              
              {/* Screen */}
              <div className="relative bg-black rounded-[2.5rem] overflow-hidden aspect-[9/19.5]">
                {/* Video Content */}
                <video
                  ref={videoRef}
                  src={reel.video}
                  className="w-full h-full object-cover"
                  muted
                  loop
                  playsInline
                  onError={(e) => {
                    e.target.style.display = 'none'
                    const fallback = e.target.parentElement.querySelector('.video-fallback')
                    if (fallback) fallback.style.display = 'flex'
                  }}
                />
                
                {/* Fallback for video */}
                <div className="hidden video-fallback w-full h-full items-center justify-center bg-gradient-to-br from-purple-light to-purple">
                  <img
                    src={reel.thumbnail}
                    alt={reel.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x700?text=Reel+Video'
                    }}
                  />
                </div>

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>

                {/* Title Overlay */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/60 to-transparent"
                  initial={{ y: 50, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <h4 className="text-white font-bold text-xl mb-2">{reel.title}</h4>
                  <p className="text-white/80 text-sm">{reel.description}</p>
                </motion.div>

                {/* Play Indicator */}
                {!isActive && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center bg-black/20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.div
                      className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <svg
                        className="w-10 h-10 text-purple-dark ml-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </motion.div>
                  </motion.div>
                )}
              </div>

              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full"></div>
            </div>

            {/* Glow Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple/20 via-purple-light/20 to-purple/20 rounded-[3rem] blur-2xl -z-10"
              animate={
                isActive
                  ? {
                      opacity: [0.5, 0.8, 0.5],
                      scale: [1, 1.1, 1],
                    }
                  : { opacity: 0.3, scale: 1 }
              }
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-purple/10 rounded-full blur-3xl -z-10"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    </div>
  )
}

export default ReelsSection
