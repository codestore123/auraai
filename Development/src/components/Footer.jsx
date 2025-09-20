import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AiOutlineMail, AiOutlinePhone, AiOutlineUp, AiOutlineHeart } from 'react-icons/ai'
import { FiMapPin } from 'react-icons/fi'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa'
import React, { useState, useEffect } from 'react'

function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaFacebook, href: '#', label: 'Facebook' },
    { icon: FaTwitter, href: '#', label: 'Twitter' },
    { icon: FaInstagram, href: '#', label: 'Instagram' },
    { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
    { icon: FaGithub, href: '#', label: 'GitHub' }
  ]

  const footerLinks = {
    company: [
      { name: 'About Us', path: '/blog' },
      { name: 'Our Team', path: '/blog' },
      { name: 'Careers', path: '/contact' },
      { name: 'News & Blog', path: '/blog' }
    ],
    services: [
      { name: 'Web Development', path: '/services' },
      { name: 'E-commerce Solutions', path: '/services' },
      { name: 'Custom Applications', path: '/services' },
      { name: 'Website Maintenance', path: '/services' }
    ],
    resources: [
      { name: 'Portfolio', path: '/portfolio' },
      { name: 'Case Studies', path: '/portfolio' },
      { name: 'FAQ', path: '/contact' },
      { name: 'Support', path: '/contact' }
    ],
    legal: [
      { name: 'Privacy Policy', path: '/contact' },
      { name: 'Terms of Service', path: '/contact' },
      { name: 'Cookie Policy', path: '/contact' },
      { name: 'GDPR', path: '/contact' }
    ]
  }

  return (
    <>
      <footer className="bg-gray-900 dark:bg-gray-950 text-white relative z-20">
        {/* Solid background overlay to ensure no background effects show through */}
        <div className="absolute inset-0 bg-gray-900 dark:bg-gray-950 z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Main Footer Content */}
          <div className="py-12 sm:py-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-6 lg:gap-8">
              {/* Company Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="col-span-1 sm:col-span-2 lg:col-span-2"
              >
                <div className="mb-8 sm:mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-purple-400 mb-3 sm:mb-4">AuraAI</h3>
                  <p className="text-gray-300 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                    We build websites that grow your business. Transform your digital presence
                    with cutting-edge web solutions that drive results and scale with your success.
                  </p>
                </div>

                {/* Contact Info */}
                <div className="space-y-3 sm:space-y-3 mb-6 sm:mb-6">
                  <div className="flex items-center space-x-3">
                    <AiOutlineMail className="w-5 h-5 text-purple-400" />
                    <span className="text-gray-300 text-sm sm:text-base">tarunmehto71@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <AiOutlinePhone className="w-5 h-5 text-purple-400" />
                    <span className="text-gray-300 text-sm sm:text-base">+91 7678104587</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <FiMapPin className="w-5 h-5 text-purple-400 mt-0.5" />
                    <span className="text-gray-300 text-sm sm:text-base">
                      Dwarka<br />
                      New Delhi - 110059
                    </span>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex space-x-4 sm:space-x-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-9 h-9 sm:w-10 sm:h-10 bg-purple-600/20 hover:bg-purple-600 hover:text-white rounded-lg flex items-center justify-center transition-all duration-200 border border-purple-600/30 hover:border-purple-600"
                      aria-label={social.label}
                    >
                      <social.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              {/* Quick Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-purple-400">Company</h4>
                <ul className="space-y-2 sm:space-y-3">
                  {footerLinks.company.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="text-gray-300 hover:text-purple-400 transition-colors duration-200 text-sm sm:text-base"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold mb-4 text-purple-400">Services</h4>
                <ul className="space-y-2 sm:space-y-3">
                  {footerLinks.services.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="text-gray-300 hover:text-purple-400 transition-colors duration-200 text-sm sm:text-base"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold mb-4 text-purple-400">Resources</h4>
                <ul className="space-y-2 sm:space-y-3">
                  {footerLinks.resources.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="text-gray-300 hover:text-purple-400 transition-colors duration-200 text-sm sm:text-base"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="py-8 border-t border-gray-700"
          >
            <div className="max-w-md mx-auto text-center">
              <h4 className="text-lg font-semibold mb-2 text-purple-400">Stay Updated</h4>
              <p className="text-gray-300 mb-4">
                Subscribe to our newsletter for the latest updates and insights.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors duration-200 w-full sm:w-auto"
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Bottom Footer */}
          <div className="py-6 border-t border-gray-700">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 text-xs sm:text-sm text-gray-300"
              >
                <span>© {currentYear} AuraAI. All rights reserved.</span>
                <span className="hidden sm:block">•</span>
                <span>Made with <AiOutlineHeart className="w-4 h-4 inline text-purple-400" /> by AuraAI</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-6"
              >
                {footerLinks.legal.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="text-xs sm:text-sm text-gray-300 hover:text-purple-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: showScrollTop ? 1 : 0,
          scale: showScrollTop ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50"
        aria-label="Scroll to top"
      >
        <AiOutlineUp className="w-6 h-6" />
      </motion.button>
    </>
  )
}

export default Footer
