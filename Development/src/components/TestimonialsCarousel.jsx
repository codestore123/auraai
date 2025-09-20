import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { AiOutlineStar } from 'react-icons/ai'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2'
import { BsPlayCircle, BsPauseCircle } from 'react-icons/bs'

const TestimonialsCarousel = ({ testimonials, autoMoveInterval = 4000 }) => {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = React.useState(true)
  const [isPaused, setIsPaused] = React.useState(false)
  const shouldReduceMotion = useReducedMotion()

  // Responsive cards per slide
  const [cardsPerSlide, setCardsPerSlide] = React.useState(4)
  
  React.useEffect(() => {
    const updateCardsPerSlide = () => {
      if (window.innerWidth < 640) {
        setCardsPerSlide(1)
      } else if (window.innerWidth < 768) {
        setCardsPerSlide(2)
      } else if (window.innerWidth < 1024) {
        setCardsPerSlide(3)
      } else {
        setCardsPerSlide(4)
      }
    }

    updateCardsPerSlide()
    window.addEventListener('resize', updateCardsPerSlide)
    return () => window.removeEventListener('resize', updateCardsPerSlide)
  }, [])

  const slidesCount = Math.ceil(testimonials.length / cardsPerSlide)
  const maxIndex = Math.max(0, slidesCount - 1)

  // Auto-move functionality
  React.useEffect(() => {
    if (!isAutoPlaying || isPaused || shouldReduceMotion || slidesCount <= 1) {
      return
    }

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex >= maxIndex ? 0 : prevIndex + 1
      )
    }, autoMoveInterval)

    return () => clearInterval(interval)
  }, [isAutoPlaying, isPaused, maxIndex, shouldReduceMotion, slidesCount, autoMoveInterval])

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex >= maxIndex ? 0 : prevIndex + 1
    )
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex <= 0 ? maxIndex : prevIndex - 1
    )
  }

  const handleMouseEnter = () => {
    setIsPaused(true)
  }

  const handleMouseLeave = () => {
    setIsPaused(false)
  }

  // Client avatars
  const clientImages = [
    'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face'
  ]

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header with Auto-play Control */}
      
      

      {/* Carousel Container */}
      <div 
        className="relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="overflow-hidden rounded-xl">
          <motion.div
            className="flex"
            animate={{ x: `-${currentIndex * 100}%` }}
            transition={{ 
              duration: shouldReduceMotion ? 0 : 0.6,
              ease: "easeInOut"
            }}
          >
            {Array.from({ length: slidesCount }, (_, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0">
                <div className={`grid gap-4 sm:gap-6 p-4 ${
                  cardsPerSlide === 1 ? 'grid-cols-1' :
                  cardsPerSlide === 2 ? 'grid-cols-2' :
                  cardsPerSlide === 3 ? 'grid-cols-3' :
                  'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                }`}>
                  {testimonials.slice(slideIndex * cardsPerSlide, (slideIndex + 1) * cardsPerSlide).map((testimonial, cardIndex) => {
                    const globalIndex = slideIndex * cardsPerSlide + cardIndex
                    return (
                      <div
                        key={`${testimonial.name}-${globalIndex}`}
                        className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg border border-gray-100 dark:border-gray-700 transition-all duration-300 overflow-hidden hover:scale-105"
                      >
                        {/* Large Image */}
                        <div className="relative h-32 sm:h-40 lg:h-48 overflow-hidden">
                          <img
                            src={clientImages[globalIndex % clientImages.length]}
                            alt={testimonial.name}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                          
                          {/* Floating Rating */}
                          <div className="absolute top-3 right-3 flex items-center space-x-1 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full px-2 py-1">
                            <AiOutlineStar className="w-3 h-3 text-yellow-400 fill-current" />
                            <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                              {testimonial.rating}.0
                            </span>
                          </div>
                        </div>

                        {/* Card Content */}
                        <div className="p-4 sm:p-5">
                          {/* Review Text */}
                          <blockquote className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                            "{testimonial.content}"
                          </blockquote>

                          {/* Client Info */}
                          <div className="space-y-1">
                            <h4 className="font-semibold text-gray-900 dark:text-white text-sm truncate">
                              {testimonial.name}
                            </h4>
                            <p className="text-gray-500 dark:text-gray-400 text-xs truncate">
                              {testimonial.role}
                            </p>
                            <p className="text-purple-600 dark:text-purple-400 font-medium text-xs truncate">
                              {testimonial.company}
                            </p>
                          </div>

                          {/* Industry Tag */}
                          {testimonial.industry && (
                            <div className="mt-3">
                              <span className="inline-block px-2 py-1 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 text-xs font-medium rounded-md">
                                {testimonial.industry}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Navigation with Chevron Icons */}
        {slidesCount > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 z-10 hover:bg-purple-50 dark:hover:bg-purple-900/20 group"
            >
              <HiChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 dark:text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 z-10 hover:bg-purple-50 dark:hover:bg-purple-900/20 group"
            >
              <HiChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 dark:text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
            </button>
          </>
        )}

        {/* Auto-play Progress Indicator */}
        {isAutoPlaying && !isPaused && slidesCount > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/30 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-purple-500 rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ 
                duration: autoMoveInterval / 1000,
                ease: "linear",
                repeat: Infinity
              }}
              key={currentIndex}
            />
          </div>
        )}
      </div>

      {/* Enhanced Dots Navigation */}
      {slidesCount > 1 && (
        <div className="flex justify-center items-center space-x-3 mt-6">
          {Array.from({ length: slidesCount }, (_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`relative transition-all duration-300 ${
                index === currentIndex 
                  ? 'w-8 h-3 bg-purple-600 rounded-full' 
                  : 'w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full hover:bg-purple-400'
              }`}
            >
              {index === currentIndex && (
                <motion.div
                  className="absolute inset-0 bg-purple-400 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </button>
          ))}
        </div>
      )}

  
    </div>
  )
}

export default TestimonialsCarousel
