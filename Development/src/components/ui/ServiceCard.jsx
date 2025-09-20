import React from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiCheckCircle, FiArrowRight } from 'react-icons/fi'

const ServiceCard = ({ 
  service, 
  index = 0,
  className = "",
  cardClassName = "",
  iconClassName = "",
  titleClassName = "",
  descriptionClassName = "",
  featuresClassName = "",
  showButton = true,
  buttonText = "Learn More",
  onButtonClick = () => {},
  gridCols = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
}) => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      key={service.title}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.08 }}
      viewport={{ once: true }}
      whileHover={shouldReduceMotion ? undefined : { y: -10, scale: 1.02 }}
      className={`bg-background/90 backdrop-blur-md rounded-xl p-4 sm:p-5 md:p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border border-border/30 relative group h-full flex flex-col ${cardClassName}`}
    >
      {/* Icon */}
      <motion.div
        className={`w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-3 sm:mb-4 border border-primary/30 ${iconClassName}`}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.08, rotate: 3 }}
      >
        <service.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
      </motion.div>
      
      {/* Title */}
      <h3 className={`text-foreground font-bold text-lg sm:text-xl mb-2 sm:mb-3 ${titleClassName}`}>
        {service.title}
      </h3>
      
      {/* Description */}
      <p className={`text-foreground/80 font-medium text-xs sm:text-sm mb-3 sm:mb-4 flex-grow leading-relaxed ${descriptionClassName}`}>
        {service.description}
      </p>
      
      {/* Features */}
      {service.features && (
        <ul className={`space-y-1.5 sm:space-y-2 mb-3 sm:mb-4 ${featuresClassName}`}>
          {service.features.map((feature, i) => (
            <motion.li
              key={i}
              className="flex items-center text-foreground/80 font-medium text-xs sm:text-sm"
              whileHover={shouldReduceMotion ? undefined : { x: 5 }}
            >
              <FiCheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-primary mr-2 flex-shrink-0" />
              {feature}
            </motion.li>
          ))}
        </ul>
      )}
      
      
      {/* Button */}
      {showButton && (
        <motion.div
          whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-auto"
        >
          <Link
            to={service.id ? `/service/${service.id}` : "/contact"}
            className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-primary/10 text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-200 text-xs sm:text-sm w-full"
            onClick={onButtonClick}
          >
            {buttonText}
            <FiArrowRight className="ml-1.5 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4" />
          </Link>
        </motion.div>
      )}
    </motion.div>
  )
}

export default ServiceCard
