
import { Link } from 'react-router-dom'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import {
  AiOutlineArrowRight,
  AiOutlineCheckCircle,
  AiOutlineTrophy,
  AiOutlineProject,
  AiOutlineHeart,
  AiOutlineCustomerService,
} from 'react-icons/ai'
import { FiCode, FiHeadphones, FiShoppingCart, FiLayers, FiUsers, FiMonitor } from 'react-icons/fi'
import { MdWeb, MdSecurity, MdDesignServices, MdPalette } from 'react-icons/md'
import React, { useEffect, useRef, useCallback } from 'react'
import UnifiedFAQ from '../components/UnifiedFAQ'
import TechStackCarousel from '../components/TechStackCarousel'
import SectionHeader from '../components/ui/SectionHeader'
import StatsGrid from '../components/ui/StatsGrid'
import ServiceCard from '../components/ui/ServiceCard'
import CTASection from '../components/ui/CTASection'

/**
 * Vanta.js Background (NET)
 * Requires global window.VANTA.NET (+ THREE) loaded before this component.
 */
function VantaNetworkBackground() {
  const vantaRef = useRef(null)
  const vantaEffect = useRef(null)

  const initVanta = useCallback(() => {
    if (typeof window !== 'undefined' && window.VANTA && window.VANTA.NET && !vantaEffect.current) {
      vantaEffect.current = window.VANTA.NET({
        el: vantaRef.current,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 0.75, // Reduced complexity on mobile
        color: 0x4c1d95,
        backgroundColor: '#ffffff',
        points: window.innerWidth < 768 ? 7.0 : 10.0, // Reduced points on mobile
        maxDistance: window.innerWidth < 768 ? 14.0 : 18.0, // Adjusted for mobile
        spacing: window.innerWidth < 768 ? 18.0 : 15.0, // Increased spacing on mobile
        showDots: true,
        backgroundAlpha: 0.2,
      })
    }
  }, [])

  useEffect(() => {
    let checkInterval
    let timeoutId

    if (typeof window !== 'undefined' && window.VANTA) {
      initVanta()
    } else {
      checkInterval = setInterval(() => {
        if (typeof window !== 'undefined' && window.VANTA) {
          initVanta()
          clearInterval(checkInterval)
        }
      }, 100)
      timeoutId = setTimeout(() => clearInterval(checkInterval), 5000)
    }

    const handleResize = () => {
      if (vantaEffect.current) {
        vantaEffect.current.resize()
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      if (vantaEffect.current) {
        vantaEffect.current.destroy()
        vantaEffect.current = null
      }
      if (checkInterval) clearInterval(checkInterval)
      if (timeoutId) clearTimeout(timeoutId)
      window.removeEventListener('resize', handleResize)
    }
  }, [initVanta])

  return (
    <div
      ref={vantaRef}
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
      style={{ minHeight: '100vh', minWidth: '100vw' }}
      aria-hidden="true"
    />
  )
}

function Home() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()

  // Optimized parallax for hero text
  const heroY = useTransform(
    scrollY,
    [0, shouldReduceMotion ? 0 : 800],
    [0, shouldReduceMotion ? 0 : 240],
    { clamp: true } // Prevent overscrolling effects
  )

  return (
    <div className="relative min-h-screen w-full max-w-full overflow-x-hidden">
      {/* Background layers */}
      <VantaNetworkBackground />
      <div 
        className="fixed inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/30 pointer-events-none z-[21]"
        aria-hidden="true"
      />

      {/* Hero */}
      <section 
        className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden z-10 pt-16 sm:pt-20 md:pt-24 pb-20 sm:pb-24 md:pb-28"
        aria-label="Hero Section"
      >
        <motion.div
          style={{ y: heroY, willChange: 'transform' }}
          className="relative z-20 mx-auto max-w-[90rem] w-full px-4 sm:px-6 md:px-8 lg:px-12 text-center"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            {/* Headline */}
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-bold leading-[1.1] sm:leading-[1.2] md:leading-[1.3]
                         text-[clamp(2rem,6vw,3rem)]
                         sm:text-[clamp(2.25rem,5vw,3.5rem)]
                         md:text-[clamp(2.5rem,4vw,4rem)]
                         lg:text-[clamp(3rem,3.5vw,4.5rem)]
                         xl:text-[clamp(3.5rem,3vw,5rem)]"
            >
              <span className="block text-foreground font-black drop-shadow-lg">
                We build websites that
              </span>
              <motion.span
                className="block bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent font-black drop-shadow-lg"
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }
                }
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 5, repeat: Infinity }}
              >
                grow your business
              </motion.span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mx-auto max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl
                         text-foreground/90 font-medium leading-relaxed
                         text-base sm:text-lg md:text-xl lg:text-2xl
                         px-2 sm:px-4 md:px-0"
              style={{ textShadow: '0 1px 2px rgba(0,0,0,0.1)' }}
            >
              We craft exceptional digital experiences that drive growth and deliver measurable results. 
              From concept to launch, our expert team transforms your vision into powerful, 
              user-friendly websites that your customers will love.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-2 sm:px-4 md:px-0"
            >
              <motion.div 
                whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto"
              >
                <Link
                  to="/contact"
                  className="relative inline-flex w-full sm:w-auto items-center justify-center
                             px-6 sm:px-8 md:px-10 py-4 sm:py-5
                             bg-primary text-primary-foreground rounded-xl font-bold
                             text-base sm:text-lg md:text-xl
                             hover:bg-primary/90 transition-all duration-200
                             shadow-xl hover:shadow-2xl border border-primary/50 overflow-hidden group"
                  aria-label="Get Free Quote"
                >
                  <AnimatePresence initial={false}>
                    {!shouldReduceMotion && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                        initial={{ x: '-100%' }}
                        whileInView={{ x: '100%' }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.6 }}
                        aria-hidden="true"
                      />
                    )}
                  </AnimatePresence>
                  <span className="relative z-10 font-bold">Get Free Quote</span>
                  <AiOutlineArrowRight className="relative z-10 ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="mt-8 sm:mt-12 md:mt-16 max-w-xs sm:max-w-2xl md:max-w-4xl mx-auto"
            >
              <StatsGrid
                stats={[
                  { value: '200+', label: 'Projects Completed', icon: AiOutlineProject, description: 'Successfully Delivered' },
                  { value: '98%', label: 'Client Satisfaction', icon: AiOutlineHeart, description: 'Happy Customers' },
                  { value: '4.9★', label: 'Average Rating', icon: AiOutlineTrophy, description: 'Outstanding Reviews' },
                  { value: '24/7', label: 'Project Support', icon: AiOutlineCustomerService, description: 'Ongoing Maintenance' },
                ]}
                cardClassName="p-4 sm:p-5 md:p-6 bg-background/80 backdrop-blur-md rounded-xl sm:rounded-2xl border border-primary/20 shadow-lg hover:shadow-xl transition-all duration-300"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 z-10 pointer-events-none hidden md:flex"
          aria-hidden="true"
        >
          {!shouldReduceMotion && (
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-primary rounded-full flex justify-center bg-background/20 backdrop-blur-sm"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-3 bg-primary rounded-full mt-2"
              />
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* About */}
      <section 
        className="relative z-10 bg-background border-t border-border/20 py-16 sm:py-20 md:py-24"
        aria-label="About Section"
      >
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 sm:gap-12 md:gap-16">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
            >
              <motion.h2
                className="text-foreground font-black mb-4 sm:mb-6 md:mb-8
                           text-[clamp(1.5rem,3.5vw,2rem)]
                           sm:text-[clamp(1.75rem,3vw,2.5rem)]
                           md:text-[clamp(2rem,2.5vw,3rem)]
                           lg:text-[clamp(2.25rem,2vw,3.5rem)]"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
              >
                About <span className="text-primary">AuraAI</span>
              </motion.h2>
              <p className="text-foreground/85 font-medium leading-relaxed
                            text-base sm:text-lg md:text-xl
                            mb-6 sm:mb-8 md:mb-10">
                We're a team of passionate developers, designers, and digital strategists 
                who believe great technology should solve real problems. With over 5 years 
                of experience, we've helped businesses of all sizes transform their digital 
                presence and achieve their goals through innovative web solutions.
              </p>
              <div className="space-y-3 sm:space-y-4 md:space-y-5">
                {[
                  'Custom solutions tailored to your business',
                  'Mobile-first responsive design',
                  'SEO-optimized for better visibility',
                  'Ongoing support and maintenance',
                ].map((item) => (
                  <motion.div
                    key={item}
                    className="flex items-center group"
                    whileHover={shouldReduceMotion ? undefined : { x: 10, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <AiOutlineCheckCircle 
                      className="w-5 h-5 sm:w-6 sm:h-6 text-primary mr-3 sm:mr-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" 
                      aria-hidden="true"
                    />
                    <span className="text-base sm:text-lg text-foreground/90 font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
              className="relative"
            >
              <motion.div
                className="bg-background/90 backdrop-blur-md rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 border border-border/30 shadow-xl"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                  {[
                    { icon: FiCode, value: '5+', label: 'Years Experience' },
                    { icon: FiCode, value: '1000+', label: 'Lines of Code' },
                    { icon: FiHeadphones, value: '24/7', label: 'Support' },
                    { icon: AiOutlineHeart, value: '98%', label: 'Satisfaction' },
                  ].map((item) => (
                    <motion.div
                      key={item.label}
                      className="text-center p-4 sm:p-5 md:p-6 bg-background/80 backdrop-blur-sm rounded-lg shadow-sm border border-border/30 group"
                      whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.05 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <item.icon 
                        className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-primary mx-auto mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-200" 
                        aria-hidden="true"
                      />
                      <div className="text-xl sm:text-2xl md:text-3xl font-black text-primary mb-1">{item.value}</div>
                      <div className="text-sm sm:text-base text-foreground/80 font-semibold">{item.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section 
        className="relative z-10 bg-background py-16 sm:py-20 md:py-24"
        aria-label="Services Section"
      >
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 md:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className="text-foreground drop-shadow-sm font-black
                           text-[clamp(1.5rem,3.5vw,2rem)]
                           sm:text-[clamp(1.75rem,3vw,2.5rem)]
                           md:text-[clamp(2rem,2.5vw,3rem)] mb-4 sm:mb-6">
              Our Services
            </h2>
            <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
                          text-base sm:text-lg md:text-xl">
              From concept to deployment, we provide end-to-end digital solutions 
              that help your business thrive in the digital landscape
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 md:gap-10">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                service={service}
                index={index}
                showButton={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <TechStackCarousel />

      {/* FAQ */}
      <div className="relative z-10 bg-background">
        <UnifiedFAQ variant="default" />
      </div>

      {/* CTA */}
      <CTASection
        title="Ready to Transform Your Digital Presence?"
        description="Let's turn your vision into reality. Schedule a free consultation and discover how we can help your business thrive online."
        primaryButton={{ text: "Get Free Consultation", link: "/contact" }}
        showSecondaryButton={false}
        titleClassName="text-[clamp(1.5rem,3.5vw,2rem)] sm:text-[clamp(1.75rem,3vw,2.5rem)] md:text-[clamp(2rem,2.5vw,3rem)]"
        descriptionClassName="text-base sm:text-lg md:text-xl"
      />
    </div>
  )
}

const services = [
  {
    title: 'Website Development',
    description: 'Transform your digital presence with custom websites that convert visitors into customers',
    icon: MdWeb,
    features: ['Mobile-First Design', 'SEO Optimization', 'Lightning Fast Speed', 'Modern UI/UX'],
  },
  {
    title: 'E-commerce Solutions',
    description: 'Build powerful online stores that drive sales and grow your business',
    icon: FiShoppingCart,
    features: ['Secure Payments', 'Inventory Management', 'Order Tracking', 'Mobile Commerce'],
  },
  {
    title: 'Custom Web Apps',
    description: 'Create tailored applications that solve your unique business challenges',
    icon: FiLayers,
    features: ['Custom Features', 'Database Integration', 'User Management', 'API Development'],
  },
  {
    title: 'CRM Development',
    description: 'Streamline customer relationships with powerful management systems',
    icon: FiUsers,
    features: ['Lead Tracking', 'Customer Database', 'Sales Pipeline', 'Analytics Dashboard'],
  },
  {
    title: 'Static Website Development',
    description: 'Lightning-fast, secure websites perfect for small businesses and portfolios',
    icon: FiMonitor,
    features: ['Ultra-Fast Loading', 'SEO Optimized', 'Secure Hosting', 'Easy Updates'],
  },
  {
    title: 'UI/UX Design',
    description: 'Create intuitive, beautiful interfaces that users love to interact with',
    icon: MdDesignServices,
    features: ['User Research', 'Wireframing', 'Interactive Prototypes', 'Design Systems'],
  },
  {
    title: 'Graphic Design',
    description: 'Build a strong brand identity with professional visual design',
    icon: MdPalette,
    features: ['Logo Design', 'Brand Guidelines', 'Marketing Materials', 'Social Media Graphics'],
  },
  {
    title: 'Website Maintenance',
    description: 'Keep your website running smoothly with ongoing support and updates',
    icon: MdSecurity,
    features: ['Security Updates', 'Performance Monitoring', 'Content Management', '24/7 Support'],
  },
]

export default Home
