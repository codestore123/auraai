import { Link, useLocation } from 'react-router-dom'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionTemplate,
} from 'framer-motion'
import {
  AiOutlineMenu,
  AiOutlineClose,
  AiOutlineHome,
  AiOutlineAppstore,
  AiOutlineFolderOpen,
  AiOutlineUser,
  AiOutlineMail,
} from 'react-icons/ai'
import React, { useState, useEffect, useRef, useCallback } from 'react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const mobileMenuRef = useRef(null)
  const lastScrollY = useRef(0)
  const [isVisible, setIsVisible] = useState(true)

  // Scroll-linked motion values with optimized ranges
  const { scrollY } = useScroll()
  const navbarY = useTransform(scrollY, [0, 100], [0, -4])
  const navbarOpacity = useTransform(scrollY, [0, 60], [0.95, 0.98])
  const navbarScale = useTransform(scrollY, [0, 100], [1, 0.99])
  const navbarBlur = useTransform(scrollY, [0, 100], [8, 16])
  const blurFilter = useMotionTemplate`blur(${navbarBlur}px)`

  // Optimized scroll handler with throttling
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY
    setIsVisible(lastScrollY.current > currentScrollY || currentScrollY < 50)
    setIsScrolled(currentScrollY > 20)
    lastScrollY.current = currentScrollY
  }, [])

  useEffect(() => {
    let timeoutId = null
    const onScroll = () => {
      if (timeoutId) return
      timeoutId = setTimeout(() => {
        handleScroll()
        timeoutId = null
      }, 150) // Throttle scroll events
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [handleScroll])

  // Reset mobile menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [location])

  // Enhanced click outside detection
  useEffect(() => {
    if (!isOpen) return
    
    const onMouseDown = (e) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  // Responsive breakpoint handler
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => e.matches && setIsOpen(false)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  const navItems = [
    { name: 'Home', path: '/', icon: AiOutlineHome },
    { name: 'Services', path: '/services', icon: AiOutlineAppstore },
    { name: 'Portfolio', path: '/portfolio', icon: AiOutlineFolderOpen },
    { name: 'Blog', path: '/blog', icon: AiOutlineUser },
    { name: 'Contact', path: '/contact', icon: AiOutlineMail },
  ]

  return (
    <motion.nav
      style={{
        y: navbarY,
        opacity: navbarOpacity,
        scale: navbarScale,
      }}
      className={`fixed inset-x-0 transition-all duration-300 z-50 ${
        isVisible ? (isScrolled ? 'top-0 sm:top-2' : 'top-0 sm:top-4') : '-top-24'
      }`}
      aria-label="Primary"
    >
      {/* Container with max-width constraint */}
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-4 lg:px-6">
        {/* Enhanced glassmorphism shell */}
        <motion.div
          className="relative rounded-none sm:rounded-2xl border-0 sm:border bg-background/90 border-border"
          style={{
            backdropFilter: blurFilter,
            WebkitBackdropFilter: blurFilter,
            boxShadow: '0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.08)',
          }}
        >
          {/* Responsive padding adjustments */}
          <div className="relative px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-4 lg:px-8 lg:py-5 xl:px-10 xl:py-6">
            <div className="flex items-center justify-between gap-4">
              {/* Enhanced Logo with better touch targets */}
              <Link 
                to="/" 
                className="flex items-center space-x-2 group py-2"
                aria-label="Home"
              >
                <motion.div 
                  whileHover={{ scale: 1.05, rotateY: 5 }} 
                  whileTap={{ scale: 0.95 }} 
                  className="relative"
                >
                  <div className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold text-primary group-hover:text-primary/90 transition-colors duration-300">
                    Aura<span className="text-primary/70 group-hover:text-primary/80 transition-colors duration-300">AI</span>
                  </div>
                  <motion.div
                    className="absolute -top-1 -right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    aria-hidden="true"
                  />
                </motion.div>
              </Link>

              {/* Optimized Tablet Navigation */}
              <div className="hidden md:flex lg:hidden items-center space-x-1 md:space-x-2">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path
                  const Icon = item.icon
                  return (
                    <motion.div 
                      key={item.name} 
                      whileHover={{ scale: 1.05, y: -2 }} 
                      whileTap={{ scale: 0.95 }} 
                      className="relative"
                    >
                      <Link
                        to={item.path}
                        className={`flex items-center space-x-1 text-xs md:text-sm font-medium transition-all duration-300 px-2 md:px-3 py-2 rounded-lg ${
                          isActive
                            ? 'text-primary bg-primary/10'
                            : 'text-foreground hover:text-primary hover:bg-white/5'
                        }`}
                      >
                        <Icon className="w-3 h-3 md:w-4 md:h-4" aria-hidden="true" />
                        <span className="hidden sm:inline">{item.name}</span>
                      </Link>
                      {isActive && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-0.5 w-8 bg-primary rounded-full"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                          aria-hidden="true"
                        />
                      )}
                    </motion.div>
                  )
                })}
              </div>

              {/* Enhanced Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-1 lg:space-x-2 xl:space-x-4">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path
                  const Icon = item.icon
                  return (
                    <motion.div 
                      key={item.name} 
                      whileHover={{ scale: 1.05, y: -2 }} 
                      whileTap={{ scale: 0.95 }} 
                      className="relative"
                    >
                      <Link
                        to={item.path}
                        className={`flex items-center space-x-1 lg:space-x-2 text-sm lg:text-base xl:text-lg font-medium transition-all duration-300 px-3 lg:px-4 xl:px-5 py-2 lg:py-2.5 rounded-lg group ${
                          isActive
                            ? 'text-primary bg-primary/10'
                            : 'text-foreground hover:text-primary hover:bg-white/5'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6 transition-colors duration-300 ${
                            isActive ? 'text-primary' : 'text-foreground/70 group-hover:text-primary'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item.name}</span>
                      </Link>
                      {isActive && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-0.5 w-10 bg-primary rounded-full"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                          aria-hidden="true"
                        />
                      )}
                    </motion.div>
                  )
                })}
              </div>

              {/* Optimized Mobile Menu Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen((v) => !v)}
                className="md:hidden p-2.5 rounded-lg hover:bg-white/10 transition-colors duration-200"
                aria-controls="mobile-menu"
                aria-expanded={isOpen}
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -180, opacity: 0, scale: 0.5 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 180, opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                      <AiOutlineClose className="h-5 w-5 text-foreground" aria-hidden="true" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 180, opacity: 0, scale: 0.5 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -180, opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                      <AiOutlineMenu className="h-5 w-5 text-foreground" aria-hidden="true" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Optimized Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm md:hidden"
              aria-hidden="true"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute left-0 right-0 top-full mt-2 px-3 sm:px-4 md:hidden"
            >
              <div
                ref={mobileMenuRef}
                id="mobile-menu"
                role="menu"
                aria-label="Mobile"
                className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl"
              >
                <div
                  className="absolute inset-0 bg-background border border-border"
                  style={{
                    boxShadow: '0 12px 36px rgba(0, 0, 0, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
                    backdropFilter: 'blur(14px)',
                    WebkitBackdropFilter: 'blur(14px)',
                  }}
                />
                <div className="relative px-2 py-2">
                  {navItems.map((item, index) => {
                    const isActive = location.pathname === item.path
                    const Icon = item.icon
                    return (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="px-1"
                      >
                        <Link
                          to={item.path}
                          onClick={() => setIsOpen(false)}
                          role="menuitem"
                          className={`relative flex items-center space-x-3 px-4 py-3.5 text-base font-medium rounded-lg transition-all duration-300 group ${
                            isActive
                              ? 'text-primary bg-primary/10'
                              : 'text-foreground hover:text-primary hover:bg-white/5'
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 transition-colors duration-300 ${
                              isActive ? 'text-primary' : 'text-foreground/70 group-hover:text-primary'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item.name}</span>
                          {isActive && (
                            <motion.div
                              layoutId="activeMobileTab"
                              className="absolute -bottom-1 left-4 right-4 h-0.5 bg-primary rounded-full"
                              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
