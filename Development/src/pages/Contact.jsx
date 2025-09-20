import React, { useState, useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import { AiOutlineMail, AiOutlinePhone, AiOutlineClockCircle, AiOutlineCheckCircle, AiOutlineSend, AiOutlineCheck } from 'react-icons/ai'
import { FiMapPin, FiAlertCircle, FiLoader, FiZap, FiTool, FiTarget } from 'react-icons/fi'
import LiquidEther from '../components/LiquidEther' // correct path

function LiquidEtherBackground() {
  const shouldReduceMotion = useReducedMotion()
  return (
    <div className="fixed inset-0 z-0">
      <div className="absolute inset-0 pointer-events-none sm:pointer-events-auto">
        <LiquidEther
          colors={['#5227FF', '#FF9FFC', '#B19EEF']}
          mouseForce={20}
          cursorSize={110}
          isViscous={false}
          resolution={0.5}
          isBounce={false}
          autoDemo
          autoSpeed={shouldReduceMotion ? 0.2 : 0.5}
          autoIntensity={shouldReduceMotion ? 0.8 : 2.2}
          hoverBloom // enable bloom
          hoverBloomColor="rgba(255,255,255,0.6)"
          hoverBloomOuter="rgba(255,255,255,0.0)"
          hoverBloomScale={1.4}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/20 to-background/40 pointer-events-none" />
    </div>
  )
}


export default function Contact() {
  const formRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, shouldReduceMotion ? 0 : 300], [0, shouldReduceMotion ? 0 : -50])

  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const e = {}
    if (!formData.name.trim()) e.name = 'Name is required'
    if (!formData.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = 'Email is invalid'
    if (!formData.phone.trim()) e.phone = 'Phone number is required'
    else if (!/^\+?[\d\s\-()]{10,}$/.test(formData.phone.replace(/\s/g, ''))) e.phone = 'Phone number is invalid'
    if (!formData.message.trim()) e.message = 'Message is required'
    else if (formData.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((p) => ({ ...p, [name]: value }))
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return
    setIsSubmitting(true)
    setSubmitStatus(null)
    try {
      const res = await emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current, 'YOUR_PUBLIC_KEY')
      if (res.text === 'OK') {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', phone: '', message: '' })
        formRef.current?.reset()
      } else {
        throw new Error('Email send failed')
      }
    } catch (err) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <LiquidEtherBackground />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden z-10 pt-16 sm:pt-20 md:pt-24 pb-28 sm:pb-24">
        <motion.div style={{ y: heroY, willChange: 'transform' }} className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center relative z-10">
          <motion.h1
            className="font-black drop-shadow-2xl
                       text-[clamp(1.75rem,6vw,3rem)]
                       sm:text-[clamp(2rem,5vw,3.5rem)]
                       md:text-[clamp(2.25rem,4vw,4rem)]
                       lg:text-[clamp(2.75rem,3.5vw,4.5rem)]
                       xl:text-[clamp(3rem,3vw,5rem)]
                       2xl:text-[clamp(3.5rem,2.5vw,5.5rem)] mb-4 sm:mb-6 md:mb-8"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="block text-gray-900 dark:text-white mb-2">Let's Build Something</span>
            <span className="block text-purple-600">Amazing Together</span>
          </motion.h1>

          <motion.p
            className="text-gray-700 dark:text-gray-300 font-medium leading-relaxed
                       text-sm sm:text-base md:text-lg lg:text-xl
                       max-w-xs sm:max-w-2xl md:max-w-3xl mx-auto mb-8 sm:mb-10 md:mb-12"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Share project goals and constraints, and get a responsive proposal optimized for all screen sizes.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-xs sm:max-w-2xl md:max-w-4xl mx-auto"
          >
            {[
              { value: '24h', label: 'Response Time', icon: FiZap, description: 'Quick Reply' },
              { value: '100%', label: 'Client Success', icon: AiOutlineCheck, description: 'Project Completion' },
              { value: '24/7', label: 'Support Available', icon: FiTool, description: 'Always Here' },
              { value: '5+', label: 'Years Experience', icon: FiTarget, description: 'Proven Track Record' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -4 }}
                className="text-center p-3 sm:p-4 md:p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-xl sm:rounded-2xl border border-purple-200/50 dark:border-purple-700/50 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex justify-center mb-1 sm:mb-2">
                  <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-purple-600" />
                </div>
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-purple-600 mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white mb-1">{stat.label}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">{stat.description}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Contact */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50 dark:bg-gray-900 relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
            <motion.div initial={shouldReduceMotion ? false : { opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-gray-900 dark:text-white">Send Us a Message</h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6 sm:mb-8">Fill out the form and expect a response within 24 hours.</p>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 sm:space-y-6" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-900 dark:text-white mb-1 sm:mb-2">Full Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-sm sm:text-base bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`} placeholder="Your full name" disabled={isSubmitting} required />
                    {errors.name && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-900 dark:text-white mb-1 sm:mb-2">Email Address *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-sm sm:text-base bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`} placeholder="your.email@example.com" disabled={isSubmitting} required />
                    {errors.email && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-900 dark:text-white mb-1 sm:mb-2">Phone Number *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-sm sm:text-base bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${errors.phone ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`} placeholder="+91 7678104587" disabled={isSubmitting} required />
                  {errors.phone && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-900 dark:text-white mb-1 sm:mb-2">Message *</label>
                  <textarea name="message" value={formData.message} onChange={handleInputChange} rows={4} className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-none text-sm sm:text-base bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${errors.message ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`} placeholder="Tell us about the project, goals, and any specific requirements..." disabled={isSubmitting} required />
                  {errors.message && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.message}</p>}
                </div>

                <motion.button type="submit" disabled={isSubmitting} whileHover={isSubmitting || shouldReduceMotion ? undefined : { scale: 1.02 }} whileTap={isSubmitting ? undefined : { scale: 0.98 }} className="w-full inline-flex items-center justify-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base">
                  {isSubmitting ? (<><FiLoader className="w-4 h-4 sm:w-5 sm:h-5 mr-2 animate-spin" />Sending Message...</>) : (<><AiOutlineSend className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />Send Message</>)}
                </motion.button>

                {submitStatus === 'success' && (
                  <motion.div initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center p-3 sm:p-4 bg-green-50 border border-green-200 rounded-lg">
                    <AiOutlineCheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 sm:mr-3" />
                    <div>
                      <p className="text-green-800 font-medium text-sm sm:text-base">Message sent successfully!</p>
                      <p className="text-green-600 text-xs sm:text-sm">Expect a reply within 24 hours.</p>
                    </div>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg">
                    <FiAlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mr-2 sm:mr-3" />
                    <div>
                      <p className="text-red-800 font-medium text-sm sm:text-base">Failed to send message</p>
                      <p className="text-red-600 text-xs sm:text-sm">Please try again or contact directly via email or phone.</p>
                    </div>
                  </motion.div>
                )}
              </form>
            </motion.div>

            {/* Contact info */}
            <motion.div initial={shouldReduceMotion ? false : { opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }}>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-gray-900 dark:text-white">Get In Touch</h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6 sm:mb-8">Prefer direct contact? Reach out via email, phone, or visit during business hours.</p>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AiOutlineMail className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-sm sm:text-base text-gray-900 dark:text-white">Email Us</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">tarunmehto71@gmail.com</p>
                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Response within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AiOutlinePhone className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-sm sm:text-base text-gray-900 dark:text-white">Call Us</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">+91 7678104587</p>
                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Mon–Fri, 9AM–6PM IST</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-sm sm:text-base text-gray-900 dark:text-white">Visit Us</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Dwarka</p>
                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">New Delhi - 110059</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AiOutlineClockCircle className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-sm sm:text-base text-gray-900 dark:text-white">Business Hours</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Mon–Fri: 9:00 AM – 6:00 PM</p>
                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Sat: 10:00 AM – 4:00 PM</p>
                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Sun: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 sm:mt-10 md:mt-12 p-4 sm:p-5 md:p-6 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                <h3 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-gray-900 dark:text-white">Quick Links</h3>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <Link to="/services" className="text-purple-600 hover:text-purple-700 transition-colors duration-200 text-xs sm:text-sm">Our Services</Link>
                  <Link to="/portfolio" className="text-purple-600 hover:text-purple-700 transition-colors duration-200 text-xs sm:text-sm">Portfolio</Link>
                  <Link to="/blog" className="text-purple-600 hover:text-purple-700 transition-colors duration-200 text-xs sm:text-sm">Blog</Link>
                  <Link to="/contact" className="text-purple-600 hover:text-purple-700 transition-colors duration-200 text-xs sm:text-sm">Contact</Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 md:py-20 bg-purple-600 text-white relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center">
          <motion.div initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">Ready to Start Your Project?</h2>
            <p className="text-sm sm:text-base md:text-lg opacity-90 mb-6 sm:mb-8 max-w-xs sm:max-w-2xl mx-auto">Schedule a free consultation and receive a tailored scope with timelines and milestones.</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link to="/blog" className="inline-flex items-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg text-sm sm:text-base w-full sm:w-auto justify-center">Read Blog</Link>
              <Link to="/services" className="inline-flex items-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors duration-200 text-sm sm:text-base w-full sm:w-auto justify-center">View Services</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
