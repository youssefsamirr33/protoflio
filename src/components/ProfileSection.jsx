import React from 'react'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa'
import { profileData } from '../data/profile'

const ProfileSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section className="section-padding bg-gradient-to-br from-beige-light via-white to-purple-light/30 min-h-[calc(100vh-5rem)] flex items-center relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-72 h-72 bg-purple-light/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-purple/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="container-custom w-full relative z-10">
        <motion.div
          className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Profile Image */}
          <motion.div
            className="flex-shrink-0"
            variants={imageVariants}
          >
            <div className="relative">
              <motion.div
                className="w-48 h-48 sm:w-56 sm:h-56 lg:w-72 lg:h-72 rounded-full bg-gradient-to-br from-purple-light via-purple to-purple-dark p-2"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-white shadow-2xl">
                  <img 
                    src={profileData.image} 
                    alt={profileData.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x400?text=Profile+Image'
                    }}
                  />
                </div>
              </motion.div>
              <motion.div
                className="absolute -bottom-2 -right-2 w-16 h-16 bg-purple rounded-full flex items-center justify-center text-white shadow-lg"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <FaEnvelope className="text-2xl" />
              </motion.div>
            </div>
          </motion.div>

          {/* Profile Info */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            variants={itemVariants}
          >
            <motion.h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-3 gradient-text"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {profileData.name}
            </motion.h1>
            <motion.h2
              className="text-2xl sm:text-3xl text-purple mb-6 font-medium"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {profileData.jobTitle}
            </motion.h2>
            <motion.p
              className="text-gray-700 mb-8 text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              {profileData.description}
            </motion.p>

            {/* Contact Details */}
            <motion.div
              className="mb-8 space-y-3"
              variants={containerVariants}
            >
              {[
                { icon: FaPhone, text: profileData.contact.phone, link: `tel:${profileData.contact.phone}` },
                { icon: FaEnvelope, text: profileData.contact.email, link: `mailto:${profileData.contact.email}` },
                { icon: FaMapMarkerAlt, text: profileData.contact.address },
                { icon: FaLinkedin, text: profileData.contact.linkedin, link: profileData.contact.linkedinUrl, external: true },
                { icon: FaCalendarAlt, text: profileData.contact.birthDate },
              ].map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={index}
                    className="flex items-center justify-center lg:justify-start gap-3 text-gray-700"
                    variants={itemVariants}
                    whileHover={{ x: 5, scale: 1.02 }}
                  >
                    <Icon className="text-purple text-lg" />
                    {item.link ? (
                      <a
                        href={item.link}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="hover:text-purple transition-colors"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span>{item.text}</span>
                    )}
                  </motion.div>
                )
              })}
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex items-center justify-center lg:justify-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              {[
                { icon: FaWhatsapp, href: `https://wa.me/${profileData.social.whatsapp.replace(/[^0-9]/g, '')}`, label: 'WhatsApp' },
                { icon: FaLinkedin, href: profileData.social.linkedin, label: 'LinkedIn' },
                { icon: FaEnvelope, href: `mailto:${profileData.social.email}`, label: 'Email' },
              ].map((social, index) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-purple to-purple-dark text-white flex items-center justify-center shadow-lg hover:shadow-xl"
                    aria-label={social.label}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    <Icon className="text-xl" />
                  </motion.a>
                )
              })}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProfileSection
