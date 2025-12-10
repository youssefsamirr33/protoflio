import React from 'react'
import { motion } from 'framer-motion'
import { experienceData } from '../data/experience'

const ExperienceSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section className="section-padding bg-gradient-to-br from-white via-beige-light/50 to-white min-h-[calc(100vh-5rem)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-purple/5 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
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
          Experience
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {experienceData.map((exp) => (
            <motion.div
              key={exp.id}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 card-shadow hover:card-shadow-lg border border-purple-light/30"
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="flex items-start gap-4 mb-4">
                <motion.div
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-light to-purple flex items-center justify-center flex-shrink-0 card-shadow"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <img
                    src={exp.logo}
                    alt={exp.company}
                    className="w-12 h-12 object-contain rounded-full"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      const fallback = e.target.nextElementSibling
                      if (fallback) fallback.style.display = 'block'
                    }}
                  />
                  <span className="hidden text-white font-bold text-lg">{exp.company.charAt(0)}</span>
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-purple-dark mb-1 group-hover:text-purple transition-colors">
                    {exp.company}
                  </h3>
                  <p className="text-purple font-medium mb-2">
                    {exp.position}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {exp.period}
                  </p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {exp.description}
              </p>
              <motion.div
                className="mt-4 h-1 bg-gradient-to-r from-purple-light via-purple to-purple-light rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ExperienceSection
