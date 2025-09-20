import React from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

const BenefitCard = ({ 
  benefit, 
  index = 0,
  className = "",
  cardClassName = "",
  iconClassName = "",
  titleClassName = "",
  descriptionClassName = "",
  gridCols = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
}) => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      key={benefit.title}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.02 }}
      className={`bg-card rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-border group ${cardClassName}`}
    >
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300 ${iconClassName}`}>
            <benefit.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
          </div>
        </div>
        <div className="flex-1">
          <h3 className={`text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-foreground group-hover:text-primary transition-colors duration-300 ${titleClassName}`}>
            {benefit.title}
          </h3>
          <p className={`text-muted-foreground text-sm sm:text-base leading-relaxed ${descriptionClassName}`}>
            {benefit.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default BenefitCard
