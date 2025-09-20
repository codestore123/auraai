import React from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { AiOutlineArrowRight } from 'react-icons/ai'

const CTASection = ({ 
  title,
  description,
  primaryButton = { text: "Get Free Quote", link: "/contact" },
  secondaryButton = { text: "View Portfolio", link: "/portfolio" },
  className = "",
  backgroundClassName = "",
  titleClassName = "",
  descriptionClassName = "",
  buttonClassName = "",
  showSecondaryButton = true
}) => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className={`py-12 sm:py-16 md:py-20 bg-primary text-primary-foreground relative z-10 overflow-hidden ${className}`}>
      <div className={`max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center relative z-20 ${backgroundClassName}`}>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className={`drop-shadow-lg font-black mb-4 sm:mb-6 ${titleClassName}`}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
          >
            {title}
          </motion.h2>
          
          <p className={`mx-auto max-w-xs sm:max-w-2xl font-medium drop-shadow-sm mb-6 sm:mb-8 ${descriptionClassName}`}>
            {description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <motion.div 
              whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to={primaryButton.link}
                className={`inline-flex items-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-card text-card-foreground rounded-lg font-bold hover:bg-card/90 transition-colors duration-200 shadow-xl relative overflow-hidden border-2 border-card text-sm sm:text-base ${buttonClassName}`}
              >
                <span className="relative z-10 font-bold">{primaryButton.text}</span>
                <AiOutlineArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 relative z-10" />
              </Link>
            </motion.div>
            
            {showSecondaryButton && secondaryButton && (
              <motion.div 
                whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={secondaryButton.link}
                  className={`inline-flex items-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-background/80 backdrop-blur-md text-foreground rounded-lg font-bold text-sm sm:text-base md:text-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-primary/30 ${buttonClassName}`}
                >
                  {secondaryButton.text}
                </Link>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTASection
