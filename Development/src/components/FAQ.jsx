import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { AiOutlineQuestionCircle, AiOutlineMessage, AiOutlineArrowRight } from 'react-icons/ai'

function FAQ() {
  return (
    <section className="py-20 bg-background relative z-10">
      {/* Solid background overlay */}
      <div className="absolute inset-0 bg-background z-0"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
          >
            <AiOutlineQuestionCircle className="w-4 h-4 mr-2" />
            Frequently Asked Questions
          </motion.div>

          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Got Questions? <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">We've Got Answers</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Find answers to the most common questions about our services, process, and pricing.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqData.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <AccordionItem
                    value={item.id}
                    className="bg-card rounded-xl border border-border px-6 shadow-sm hover:shadow-md transition-shadow duration-200"
                  >
                    <AccordionTrigger className="text-left hover:text-primary transition-colors duration-200 py-6">
                      <span className="text-lg font-semibold">{item.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">How We Work</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our streamlined process ensures smooth project delivery from start to finish
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-card rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200 border border-border"
              >
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {index + 1}
                </div>
                <h4 className="text-lg font-semibold mb-3">{step.title}</h4>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-xl sm:text-2xl font-bold mb-4">Still Have Questions?</h3>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            We're here to help! Reach out to us and we'll get back to you as soon as possible.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 shadow-lg"
            >
              Ask Us Anything
              <AiOutlineMessage className="ml-2 w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

const faqData = [
  {
    id: "item-1",
    question: "What services does TarunDev offer?",
    answer: "TarunDev offers comprehensive web development services including custom website development, e-commerce solutions, web applications, and website maintenance. We specialize in modern technologies like React, Next.js, Node.js, and cloud platforms to create scalable, high-performance digital solutions."
  },
  {
    id: "item-2",
    question: "How long does a typical project take?",
    answer: "Project timelines vary depending on complexity and scope. A simple website might take 2-4 weeks, while a complex e-commerce platform could take 8-12 weeks. During our initial consultation, we'll provide a detailed timeline based on your specific requirements."
  },
  {
    id: "item-3",
    question: "Do you provide ongoing support and maintenance?",
    answer: "Absolutely! We offer comprehensive maintenance and support packages to ensure your website stays secure, up-to-date, and performing optimally. Our support includes regular updates, security patches, performance monitoring, and technical assistance."
  },
  {
    id: "item-4",
    question: "What is your development process?",
    answer: "Our development process follows an agile methodology: 1) Discovery & Planning - We understand your requirements and create a detailed plan, 2) Design & Development - We build your solution using best practices, 3) Testing & Review - We thoroughly test and get your feedback, 4) Launch & Support - We deploy your project and provide ongoing support."
  },
  {
    id: "item-5",
    question: "Do you work with clients internationally?",
    answer: "Yes! We work with clients from around the world and have successfully delivered projects for businesses in multiple countries. Our team handles different time zones and international business requirements effectively."
  },
  {
    id: "item-6",
    question: "What technologies do you use?",
    answer: "We use modern, industry-standard technologies including React, Next.js, Node.js, Express, MongoDB, PostgreSQL, and cloud platforms like AWS and Vercel to ensure your project is built with future-proof, scalable technologies."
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

export default FAQ
