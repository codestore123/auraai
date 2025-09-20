import React from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

const StatsGrid = ({ 
  stats, 
  className = "",
  gridCols = "grid-cols-2 sm:grid-cols-2 md:grid-cols-4",
  cardClassName = "",
  iconClassName = "",
  valueClassName = "",
  labelClassName = ""
}) => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className={`grid ${gridCols} gap-4 sm:gap-6 md:gap-8 ${className}`}>
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title || stat.label}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: index * 0.08 }}
          viewport={{ once: true }}
          whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.04 }}
          className={`text-center ${cardClassName}`}
        >
          {stat.icon && (
            <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/20 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4 ${iconClassName}`}>
              <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
            </div>
          )}
          <div className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-1 sm:mb-2 ${valueClassName}`}>
            {stat.value || stat.number}
          </div>
          <div className={`text-foreground/70 text-xs sm:text-sm md:text-base ${labelClassName}`}>
            {stat.title || stat.label}
          </div>
          {stat.description && (
            <div className="text-xs text-muted-foreground mt-1">
              {stat.description}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  )
}

export default StatsGrid
