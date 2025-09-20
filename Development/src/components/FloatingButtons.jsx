import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AiOutlineMail, AiOutlineClose, AiOutlineWhatsApp } from 'react-icons/ai'
import { FiMessageCircle } from 'react-icons/fi'

function FloatingButtons() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleButtons = () => {
    setIsOpen(!isOpen)
  }

  const buttons = [
    {
      icon: AiOutlineMail,
      label: 'Email Us',
      href: 'mailto:tarunmehto71@gmail.com?subject=Project Inquiry',
      bgColor: 'bg-blue-500 hover:bg-blue-600',
      textColor: 'text-white'
    },
    {
      icon: AiOutlineWhatsApp,
      label: 'WhatsApp',
      href: 'https://wa.me/917678104587?text=Hi! I would like to discuss a project with you.',
      bgColor: 'bg-green-500 hover:bg-green-600',
      textColor: 'text-white'
    }
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Main Toggle Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleButtons}
        className="w-14 h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-primary/30"
        aria-label="Contact options"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <AiOutlineClose className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="message"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FiMessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Floating Action Buttons */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 flex flex-col space-y-3"
          >
            {buttons.map((button, index) => (
              <motion.a
                key={button.label}
                href={button.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { delay: index * 0.1, duration: 0.2 }
                }}
                exit={{
                  opacity: 0,
                  y: 20,
                  scale: 0.8,
                  transition: { delay: (buttons.length - 1 - index) * 0.05, duration: 0.2 }
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`w-12 h-12 ${button.bgColor} ${button.textColor} rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group relative focus:outline-none focus:ring-4 focus:ring-primary/30`}
                aria-label={button.label}
              >
                <button.icon className="w-5 h-5" />

                {/* Tooltip */}
                <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-primary text-primary-foreground text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                  {button.label}
                  {/* Tooltip Arrow */}
                  <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-primary"></div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default FloatingButtons
