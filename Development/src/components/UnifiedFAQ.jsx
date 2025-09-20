import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { AiOutlineQuestionCircle, AiOutlineMessage, AiOutlinePlus, AiOutlineMinus, AiOutlineCheckCircle, AiOutlineArrowRight } from 'react-icons/ai'

const UnifiedFAQ = ({ 
  variant = 'default', // 'default' or 'compact'
  showProcessSteps = true,
  showStats = true,
  title = "Got Questions? We've Got Answers",
  subtitle = "Find answers to the most common questions about our services, process, and pricing.",
  ctaText = "Ask Us Anything",
  ctaLink = "/contact"
}) => {
  const [openItems, setOpenItems] = useState(new Set(['faq-1'])) // First item open by default

  const toggleItem = (id) => {
    setOpenItems(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  if (variant === 'compact') {
    return (
      <section className="py-12 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-3">
              <AiOutlineQuestionCircle className="w-3.5 h-3.5" />
              Frequently Asked Questions
            </div>
            
            <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] sm:text-[clamp(1.75rem,3.5vw,3rem)] md:text-[clamp(2rem,3vw,3.5rem)] font-bold mb-3">
              Got <span className="text-primary">Questions?</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-foreground/70 max-w-xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* FAQ List */}
            <div className="lg:col-span-2">
              <div className="space-y-2">
                {faqData.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.03 }}
                    viewport={{ once: true }}
                    className="group bg-card border border-border/50 rounded-lg overflow-hidden hover:border-primary/30 hover:shadow-md transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gradient-to-r hover:from-primary/5 hover:to-transparent transition-all duration-300 group"
                    >
                      <span className="text-sm sm:text-base font-medium text-foreground pr-3 group-hover:text-primary transition-colors duration-300">
                        {item.question}
                      </span>
                      <div className="flex-shrink-0">
                        <motion.div
                          animate={{ rotate: openItems.has(item.id) ? 45 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {openItems.has(item.id) ? (
                            <AiOutlineMinus className="w-4 h-4 text-primary" />
                          ) : (
                            <AiOutlinePlus className="w-4 h-4 text-foreground/50 group-hover:text-primary transition-colors duration-300" />
                          )}
                        </motion.div>
                      </div>
                    </button>
                    
                    <AnimatePresence>
                      {openItems.has(item.id) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-3 text-xs sm:text-sm text-foreground/70 leading-relaxed border-t border-border/30">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Quick Stats */}
              {showStats && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="group bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg p-4 border border-primary/20 hover:border-primary/40 transition-all duration-300"
                >
                  <h3 className="text-sm sm:text-base font-semibold text-foreground mb-3">
                    Why Choose Us
                  </h3>
                  <div className="space-y-2">
                    {[
                      "200+ Projects Completed",
                      "98% Client Satisfaction", 
                      "24/7 Support Available",
                      "Modern Technologies"
                    ].map((stat, index) => (
                      <motion.div 
                        key={index} 
                        className="flex items-center gap-2 group/stat hover:translate-x-1 transition-transform duration-200"
                        whileHover={{ scale: 1.02 }}
                      >
                        <AiOutlineCheckCircle className="w-3.5 h-3.5 text-primary flex-shrink-0 group-hover/stat:scale-110 transition-transform duration-200" />
                        <span className="text-xs sm:text-sm text-foreground/70 group-hover/stat:text-foreground transition-colors duration-200">{stat}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Contact CTA */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="group bg-card border border-border/50 rounded-lg p-4 hover:border-primary/30 hover:shadow-md transition-all duration-300"
              >
                <h3 className="text-sm sm:text-base font-semibold text-foreground mb-2">
                  Still Have Questions?
                </h3>
                <p className="text-xs sm:text-sm text-foreground/70 mb-3">
                  Get a free consultation and detailed project quote.
                </p>
                <Link
                  to={ctaLink}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-md text-xs sm:text-sm font-medium hover:bg-primary/90 transition-all duration-300 group/btn hover:scale-105 hover:shadow-lg"
                >
                  <AiOutlineMessage className="w-3.5 h-3.5 group-hover/btn:scale-110 transition-transform duration-200" />
                  {ctaText}
                  <AiOutlineArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform duration-200" />
                </Link>
              </motion.div>

              {/* Process Steps */}
              {showProcessSteps && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="group bg-card border border-border/50 rounded-lg p-4 hover:border-primary/30 hover:shadow-md transition-all duration-300"
                >
                  <h3 className="text-sm sm:text-base font-semibold text-foreground mb-3">
                    Our Process
                  </h3>
                  <div className="space-y-2">
                    {processSteps.map((step, index) => (
                      <motion.div 
                        key={index} 
                        className="flex items-center gap-2 text-xs sm:text-sm text-foreground/70 group-hover:text-foreground transition-colors duration-200"
                        whileHover={{ x: 4, scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <div className="w-4 h-4 bg-primary/10 text-primary rounded-full flex items-center justify-center text-xs font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200">
                          {index + 1}
                        </div>
                        <span>{step.title}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Default variant (original FAQ layout)
  return (
    <section className="py-16 bg-background relative z-10">
      {/* Solid background overlay */}
      <div className="absolute inset-0 bg-background z-0"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-4"
          >
            <AiOutlineQuestionCircle className="w-3.5 h-3.5 mr-2" />
            Frequently Asked Questions
          </motion.div>

          <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] sm:text-[clamp(1.75rem,3.5vw,3rem)] md:text-[clamp(2rem,3vw,3.5rem)] font-bold mb-4">
            {title}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-6 leading-relaxed">
            {subtitle}
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {faqData.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Accordion type="single" collapsible>
                    <AccordionItem
                      value={item.id}
                      className="bg-card rounded-lg border border-border/50 px-4 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 group"
                    >
                      <AccordionTrigger className="text-left hover:text-primary transition-colors duration-300 py-4 group no-underline hover:no-underline">
                        <span className="text-sm sm:text-base font-semibold group-hover:text-primary transition-colors duration-300">
                          {item.question}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed pb-4">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Process Section */}
        {showProcessSteps && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <div className="text-center mb-8">
              <h3 className="text-[clamp(1.25rem,3vw,1.75rem)] sm:text-[clamp(1.5rem,2.5vw,2rem)] md:text-[clamp(1.75rem,2vw,2.25rem)] font-bold mb-3">
                How We Work
              </h3>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
                Our streamlined process ensures smooth project delivery from start to finish
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group text-center bg-card rounded-lg p-4 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 border border-border/50"
                  whileHover={{ y: -4, scale: 1.02 }}
                >
                  <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-3 text-sm font-bold group-hover:scale-110 transition-transform duration-300">
                    {index + 1}
                  </div>
                  <h4 className="text-sm sm:text-base font-semibold mb-2 group-hover:text-primary transition-colors duration-300">{step.title}</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <h3 className="text-[clamp(1.125rem,2.5vw,1.5rem)] sm:text-[clamp(1.25rem,2vw,1.75rem)] md:text-[clamp(1.5rem,1.5vw,2rem)] font-bold mb-3">
            Still Have Questions?
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 max-w-lg mx-auto leading-relaxed">
            We're here to help! Reach out to us and we'll get back to you as soon as possible.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to={ctaLink}
              className="inline-flex items-center px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm sm:text-base font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl group/btn"
            >
              {ctaText}
              <AiOutlineMessage className="ml-2 w-4 h-4 group-hover/btn:scale-110 transition-transform duration-200" />
              <AiOutlineArrowRight className="ml-1 w-3 h-3 group-hover/btn:translate-x-1 transition-transform duration-200" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// Combined FAQ data from both components
const faqData = [
  {
    id: "faq-1",
    question: "What services does AuraAI offer?",
    answer: "AuraAI offers comprehensive web development services including custom website development, e-commerce solutions, web applications, CRM development, static website development, UI/UX design, graphic designing, and website maintenance. We specialize in modern technologies like React, Next.js, Node.js, and cloud platforms to create scalable, high-performance digital solutions."
  },
  {
    id: "faq-2",
    question: "How long does a typical project take?",
    answer: "Project timelines vary depending on complexity and scope. A simple static website might take 1-2 weeks, a custom website 2-4 weeks, while a complex e-commerce platform or CRM system could take 8-12 weeks. During our initial consultation, we'll provide a detailed timeline based on your specific requirements."
  },
  {
    id: "faq-3",
    question: "Do you provide ongoing support and maintenance?",
    answer: "Absolutely! We offer comprehensive maintenance and support packages to ensure your website stays secure, up-to-date, and performing optimally. Our support includes regular updates, security patches, performance monitoring, content updates, and 24/7 technical assistance."
  },
  {
    id: "faq-4",
    question: "What is your development process?",
    answer: "Our development process follows an agile methodology: 1) Discovery & Planning - We understand your requirements and create a detailed plan, 2) Design & Development - We build your solution using best practices, 3) Testing & Review - We thoroughly test and get your feedback, 4) Launch & Support - We deploy your project and provide ongoing support."
  },
  {
    id: "faq-5",
    question: "Do you work internationally?",
    answer: "Yes! We work with businesses from around the world and have successfully delivered projects in multiple countries. Our team handles different time zones and international business requirements effectively."
  },
  {
    id: "faq-6",
    question: "What technologies do you use?",
    answer: "We use modern, industry-standard technologies including React, Next.js, Node.js, Express, MongoDB, PostgreSQL, and cloud platforms like AWS and Vercel to ensure your project is built with future-proof, scalable technologies."
  },
  {
    id: "faq-7",
    question: "How much does a website cost?",
    answer: "Website costs vary based on complexity, features, and requirements. A simple static website starts from $500, custom websites range from $1,500-$5,000, e-commerce sites from $3,000-$10,000, and complex web applications from $5,000+. We provide detailed quotes after understanding your specific needs during our free consultation."
  },
  {
    id: "faq-8",
    question: "Do you offer SEO services?",
    answer: "Yes! All our websites are built with SEO best practices in mind. We also offer dedicated SEO services including keyword research, on-page optimization, technical SEO, content optimization, and ongoing SEO monitoring to help improve your search engine rankings."
  },
  {
    id: "faq-9",
    question: "Can you redesign my existing website?",
    answer: "Absolutely! We specialize in website redesigns and can modernize your existing site while preserving your content and improving functionality. We can work with any existing platform or migrate your site to a more modern technology stack."
  },
  {
    id: "faq-10",
    question: "Do you provide hosting services?",
    answer: "While we don't provide hosting directly, we help you choose the best hosting solution for your needs and can set up and configure your hosting environment. We work with reliable hosting providers like AWS, Vercel, Netlify, and others to ensure optimal performance."
  },
  {
    id: "faq-11",
    question: "What payment methods do you accept?",
    answer: "We accept various payment methods including bank transfers, PayPal, Stripe, and major credit cards. We typically require a 50% deposit to start the project, with the remaining balance due upon completion. We also offer flexible payment plans for larger projects."
  },
  {
    id: "faq-12",
    question: "Do you provide training after project completion?",
    answer: "Yes! We provide comprehensive training sessions to help you manage and update your website. This includes content management system training, basic maintenance tasks, and ongoing support documentation. We also offer video tutorials and written guides for your reference."
  },
  {
    id: "faq-13",
    question: "Can you integrate third-party services?",
    answer: "Absolutely! We can integrate various third-party services including payment gateways (Stripe, PayPal), email marketing tools (Mailchimp, ConvertKit), analytics (Google Analytics), CRM systems, social media APIs, and many other services to enhance your website's functionality."
  },
  {
    id: "faq-14",
    question: "What if I need changes after the project is complete?",
    answer: "We offer post-launch support and are happy to make changes and updates to your website. Minor changes are often included in our maintenance packages, while major updates or new features can be quoted separately. We maintain long-term relationships with our clients."
  },
  {
    id: "faq-15",
    question: "Do you work with startups and small businesses?",
    answer: "Yes! We work with businesses of all sizes, from startups to large enterprises. We offer flexible solutions and pricing options to accommodate different budgets and requirements. We understand the unique challenges startups face and can provide cost-effective solutions."
  },
  {
    id: "faq-16",
    question: "How do you ensure website security?",
    answer: "Security is a top priority. We implement SSL certificates, regular security updates, secure coding practices, data encryption, and follow industry security standards. We also provide security monitoring and can conduct security audits to identify and fix potential vulnerabilities."
  }
]

const processSteps = [
  {
    title: "Discovery",
    description: "We understand your requirements, goals, and target audience through detailed consultation."
  },
  {
    title: "Planning",
    description: "We create a detailed project plan, timeline, and technical specifications."
  },
  {
    title: "Development",
    description: "Our expert developers build your solution using the latest technologies."
  },
  {
    title: "Launch",
    description: "We deploy your project, provide training, and ensure everything runs smoothly."
  }
]

export default UnifiedFAQ
