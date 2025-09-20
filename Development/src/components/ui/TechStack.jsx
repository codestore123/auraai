import React from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

const TechStack = ({ 
  technologies, 
  className = "",
  gridCols = "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
  cardClassName = "",
  iconClassName = "",
  nameClassName = "",
  categoryClassName = ""
}) => {
  const shouldReduceMotion = useReducedMotion()

  const FloatEmoji = ({ children, delay = 0, reduce = false }) => {
    if (reduce) return <span aria-hidden="true">{children}</span>
    return (
      <motion.span
        aria-hidden="true"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, delay, ease: 'easeInOut' }}
      >
        {children}
      </motion.span>
    )
  }

  return (
    <div className={`grid ${gridCols} gap-6 ${className}`}>
      {technologies.map((tech, index) => (
        <motion.div
          key={tech.name}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.06 }}
          viewport={{ once: true }}
          whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.04 }}
          className={`bg-card rounded-xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-300 border border-border ${cardClassName}`}
        >
          <div className={`text-3xl mb-3 ${iconClassName}`}>
            <FloatEmoji delay={(index % 3) * 0.25} reduce={!!shouldReduceMotion}>
              {tech.icon}
            </FloatEmoji>
          </div>
          <h3 className={`font-semibold text-sm mb-1 ${nameClassName}`}>
            {tech.name}
          </h3>
          <p className={`text-xs text-muted-foreground ${categoryClassName}`}>
            {tech.category}
          </p>
        </motion.div>
      ))}
    </div>
  )
}

export default TechStack
