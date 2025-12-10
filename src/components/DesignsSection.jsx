import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaExpand } from 'react-icons/fa'
import { designsData } from '../data/designs'

const DesignsSection = () => {
  const [selectedDesign, setSelectedDesign] = useState(null)

  const openLightbox = (design) => {
    setSelectedDesign(design)
  }

  const closeLightbox = () => {
    setSelectedDesign(null)
  }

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
    hidden: { opacity: 0, scale: 0.8, y: 30 },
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
    <>
      <section className="section-padding bg-gradient-to-br from-white via-beige-light/50 to-white min-h-[calc(100vh-5rem)] relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-0 left-0 w-96 h-96 bg-purple/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              x: [0, 100, 0],
            }}
            transition={{
              duration: 20,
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
            Designs
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {designsData.map((design) => (
              <motion.div
                key={design.id}
                className="group relative rounded-2xl overflow-hidden card-shadow border border-purple-light/20 bg-white/80 backdrop-blur-sm"
                variants={itemVariants}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300 }}
                onClick={() => openLightbox(design)}
                style={{ boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)' }}
              >
                <div className="aspect-square bg-gray-100 relative overflow-hidden">
                  <motion.img
                    src={design.image}
                    alt={design.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/600x600?text=Design+Image'
                    }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    <motion.div
                      className="w-16 h-16 rounded-xl bg-white flex items-center justify-center"
                      whileHover={{ scale: 1.2, rotate: 90 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <FaExpand className="text-purple-dark text-2xl" />
                    </motion.div>
                  </motion.div>
                </div>
                <div className="p-5 bg-white">
                  <motion.span
                    className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-purple-light to-purple text-white text-xs font-medium mb-2"
                    whileHover={{ scale: 1.05 }}
                  >
                    {design.category}
                  </motion.span>
                  <h3 className="text-lg font-bold text-purple-dark mb-1 group-hover:text-purple transition-colors">
                    {design.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{design.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedDesign && (
          <motion.div
            className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-14 h-14 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white backdrop-blur-sm"
              aria-label="Close"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaTimes className="text-2xl" />
            </motion.button>
            <motion.div
              className="max-w-6xl w-full max-h-[90vh] relative"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <motion.img
                src={selectedDesign.image}
                alt={selectedDesign.title}
                className="w-full h-full object-contain max-h-[90vh] rounded-lg shadow-2xl"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4 }}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/1200x1200?text=Design+Image'
                }}
              />
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-6 rounded-b-lg backdrop-blur-sm"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <motion.span
                  className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-purple to-purple-dark text-white text-sm font-medium mb-3"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring' }}
                >
                  {selectedDesign.category}
                </motion.span>
                <h3 className="text-white font-bold text-2xl mb-2">{selectedDesign.title}</h3>
                <p className="text-white/90">{selectedDesign.description}</p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default DesignsSection
