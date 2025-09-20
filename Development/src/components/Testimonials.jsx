import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AiOutlineStar, AiOutlineLeft, AiOutlineRight, AiOutlineUser, AiOutlineProject, AiOutlineHeart, AiOutlineTrophy } from 'react-icons/ai'
import { FaQuoteLeft } from 'react-icons/fa'

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      )
    }, 5000) // Change testimonial every 5 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    )
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    )
  }

  const goToTestimonial = (index) => {
    setCurrentIndex(index)
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden w-full max-w-full relative z-10">
      {/* Solid background overlay */}
      <div className="absolute inset-0 bg-background z-0"></div>
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        {/* Testimonials Section */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6">
              What Our Clients Say
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl sm:max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
              Discover how we've helped businesses transform their digital presence and achieve remarkable results
            </p>
          </motion.div>

          {/* Testimonial Carousel */}
          <div className="relative max-w-5xl mx-auto">
            {/* Main Testimonial Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                transition={{
                  duration: 0.8,
                  type: "spring",
                  stiffness: 300,
                  damping: 30
                }}
                className="bg-card/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-border shadow-xl hover:shadow-2xl transition-all duration-300 mx-4 sm:mx-0"
                style={{
                  transformStyle: "preserve-3d",
                  perspective: "1000px"
                }}
              >
                <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 sm:space-y-8 lg:space-y-0 lg:space-x-8 xl:space-x-10">
                  {/* Client Avatar */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
                    className="flex-shrink-0"
                  >
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-xl border-4 border-primary/20">
                      <span className="text-2xl sm:text-3xl font-bold text-primary-foreground">
                        {testimonials[currentIndex].name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </motion.div>

                  {/* Testimonial Content */}
                  <div className="flex-1 text-center lg:text-left">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                    >
                      <FaQuoteLeft className="w-12 h-12 sm:w-16 sm:h-16 text-primary/40 mx-auto lg:mx-0 mb-4 sm:mb-6" />
                      <blockquote className="text-base sm:text-lg md:text-xl text-foreground leading-relaxed mb-6 sm:mb-8 italic">
                        "{testimonials[currentIndex].content}"
                      </blockquote>
                    </motion.div>

                    {/* Rating */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6, duration: 0.4 }}
                      className="flex justify-center lg:justify-start mb-4 sm:mb-6"
                    >
                      {[...Array(5)].map((_, i) => (
                        <AiOutlineStar
                          key={i}
                          className={`w-5 h-5 sm:w-6 sm:h-6 ${
                            i < testimonials[currentIndex].rating
                              ? 'text-yellow-400 fill-current'
                              : 'text-foreground/40'
                          }`}
                        />
                      ))}
                    </motion.div>

                    {/* Client Info */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7, duration: 0.5 }}
                    >
                      <h4 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-primary font-semibold text-base sm:text-lg mb-1">
                        {testimonials[currentIndex].role}
                      </p>
                      <p className="text-foreground/70 text-sm sm:text-base">
                        {testimonials[currentIndex].company}
                      </p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between mt-6 sm:mt-8 md:mt-10 px-4 sm:px-0">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm border border-primary/20 hover:border-primary/40"
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
              >
                <AiOutlineLeft className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-primary" />
              </motion.button>

              {/* Dots Indicator */}
              <div className="flex space-x-3">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => goToTestimonial(index)}
                    className={`w-4 h-4 rounded-full transition-all duration-200 ${
                      index === currentIndex
                        ? 'bg-primary shadow-lg shadow-primary/30'
                        : 'bg-foreground/20 hover:bg-foreground/30'
                    }`}
                    onMouseEnter={() => setIsAutoPlaying(false)}
                    onMouseLeave={() => setIsAutoPlaying(true)}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm border border-primary/20 hover:border-primary/40"
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
              >
                <AiOutlineRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-primary" />
              </motion.button>
            </div>

            {/* Auto-play Toggle */}
            <div className="flex justify-center mt-6 sm:mt-8 px-4 sm:px-0">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 backdrop-blur-sm border ${
                  isAutoPlaying
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30 border-primary'
                    : 'bg-primary/10 text-primary hover:bg-primary/20 border-primary/20'
                }`}
              >
                {isAutoPlaying ? 'Pause Auto-play' : 'Resume Auto-play'}
              </button>
            </div>
          </div>
        </div>

        {/* Success Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16 px-4 sm:px-0"
        >
          {successStats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-border hover:bg-card hover:border-primary/20 transition-all duration-300 text-center hover:shadow-lg"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/20 rounded-lg sm:rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-foreground mb-1 sm:mb-2">{stat.value}</div>
              <div className="text-foreground/70 text-xs sm:text-sm font-medium">{stat.title}</div>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  )
}

// Enhanced testimonial data
const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO",
    company: "TechCorp Solutions",
    content: "TarunDev transformed our online presence completely. Their attention to detail and technical expertise is unmatched. Our website traffic increased by 300% within the first month, and our conversion rates have never been better!",
    rating: 5
  },
  {
    name: "Mike Chen",
    role: "Founder",
    company: "FashionHub",
    content: "Working with TarunDev was a game-changer for our e-commerce business. They built a beautiful, fast, and user-friendly platform that our customers love. The mobile experience is exceptional, and our sales have grown exponentially.",
    rating: 5
  },
  {
    name: "Emily Davis",
    role: "CTO",
    company: "HealthTrack Pro",
    content: "The dashboard they created for our health monitoring app is simply outstanding. Clean design, powerful functionality, and excellent performance. Our users can't stop praising it, and we've seen a 250% increase in user engagement.",
    rating: 5
  },
  {
    name: "Carlos Rodriguez",
    role: "CEO",
    company: "RestaurantFinder",
    content: "TarunDev delivered exactly what we envisioned and more. The mobile app they built has revolutionized how our users discover restaurants. Outstanding work that exceeded all our expectations and delivered real business value.",
    rating: 5
  },
  {
    name: "Lisa Wang",
    role: "Director",
    company: "EduLearn Platform",
    content: "Our online learning platform is now a success story thanks to TarunDev. They understood our vision perfectly and delivered a robust, scalable solution that exceeded expectations. Our student enrollment has increased by 400%.",
    rating: 5
  },
  {
    name: "David Thompson",
    role: "Marketing Director",
    company: "GreenTech Solutions",
    content: "The website TarunDev created for us perfectly captures our brand identity. The design is stunning, the functionality is seamless, and the performance is exceptional. We've received countless compliments from our clients and partners.",
    rating: 5
  }
]

const successStats = [
  {
    title: "Happy Clients",
    value: "500+",
    icon: AiOutlineUser
  },
  {
    title: "Projects Completed",
    value: "200+",
    icon: AiOutlineProject
  },
  {
    title: "Client Satisfaction",
    value: "98%",
    icon: AiOutlineHeart
  },
  {
    title: "Average Rating",
    value: "4.9★",
    icon: AiOutlineTrophy
  }
]

export default Testimonials
