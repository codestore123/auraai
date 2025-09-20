import React from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

const SectionHeader = ({ 
  title, 
  subtitle, 
  description, 
  className = "",
  titleClassName = "",
  subtitleClassName = "",
  descriptionClassName = "",
  centered = true,
  maxWidth = "max-w-2xl"
}) => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className={`${centered ? 'text-center' : ''} ${className}`}
    >
      {subtitle && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
          className={`inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 ${subtitleClassName}`}
        >
          {subtitle}
        </motion.div>
      )}
      
      <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 ${titleClassName}`}>
        {title}
      </h2>
      
      {description && (
        <p className={`text-foreground/80 font-medium text-sm sm:text-base md:text-lg ${maxWidth} ${centered ? 'mx-auto' : ''} ${descriptionClassName}`}>
          {description}
        </p>
      )}
    </motion.div>
  )
}

export default SectionHeader
