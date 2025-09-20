import React from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

const ProcessSteps = ({ 
  steps, 
  className = "",
  gridCols = "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  stepClassName = "",
  numberClassName = "",
  titleClassName = "",
  descriptionClassName = "",
  showConnector = true
}) => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className={`grid ${gridCols} gap-8 ${className}`}>
      {steps.map((step, index) => (
        <motion.div
          key={step.title}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.08 }}
          viewport={{ once: true }}
          className={`text-center relative ${stepClassName}`}
        >
          <div className="relative mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className={`text-2xl font-bold text-primary ${numberClassName}`}>
                {step.number}
              </span>
            </div>
            {showConnector && index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-border translate-x-1/2" />
            )}
          </div>
          <h3 className={`text-xl font-semibold mb-3 ${titleClassName}`}>
            {step.title}
          </h3>
          <p className={`text-muted-foreground text-sm leading-relaxed ${descriptionClassName}`}>
            {step.description}
          </p>
        </motion.div>
      ))}
    </div>
  )
}

export default ProcessSteps
