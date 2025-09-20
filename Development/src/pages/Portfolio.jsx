// import { motion, useScroll, useTransform } from 'framer-motion'
// import { Link } from 'react-router-dom'
// import { AiOutlineArrowRight, AiOutlineGlobal, AiOutlineStar, AiOutlineFilter, AiOutlineProject, AiOutlineCheck, AiOutlineCustomerService } from 'react-icons/ai'
// import { FiSmartphone, FiCode, FiShoppingCart, FiLayers } from 'react-icons/fi'
// import { IoMdOpen, IoLogoGithub } from 'react-icons/io'
// import { MdFactory } from 'react-icons/md'
// import React, { useState, useEffect, useRef } from 'react'

// // Vanta.js Background Component
// function VantaWavesBackground() {
//   const vantaRef = useRef(null)
//   const vantaEffect = useRef(null)

//   useEffect(() => {
//     if (typeof window !== 'undefined' && window.VANTA && window.VANTA.WAVES) {
//       vantaEffect.current = window.VANTA.WAVES({
//         el: vantaRef.current,
//         color: 0x8B5CF6,
//         backgroundColor: "#F8FAFC",
//         shininess: 50,
//         waveHeight: 20,
//         waveSpeed: 1.5,
//         zoom: 0.8,
//         mouseEase: true
//       })
//     }

//     return () => {
//       if (vantaEffect.current) {
//         vantaEffect.current.destroy()
//       }
//     }
//   }, [])

//   return <div ref={vantaRef} className="fixed inset-0 w-full h-full z-0 opacity-50" style={{ minHeight: '100vh', minWidth: '100vw' }} />
// }

// function Portfolio() {
//   const [activeFilter, setActiveFilter] = useState('all')
//   const { scrollY } = useScroll()
//   const heroY = useTransform(scrollY, [0, 300], [0, -50])

//   const filters = [
//     { id: 'all', label: 'All Projects', icon: AiOutlineFilter },
//     { id: 'web', label: 'Web Development', icon: AiOutlineGlobal },
//     { id: 'ecommerce', label: 'E-commerce', icon: FiSmartphone },
//     { id: 'app', label: 'Web Apps', icon: FiCode }
//   ]

//   const projects = [
//     {
//       id: 1,
//       title: "TechCorp Business Website",
//       category: "web",
//       description: "A modern, responsive website for a technology consulting firm with advanced animations and interactive elements.",
//       image: "/api/placeholder/600/400",
//       technologies: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
//       features: ["Responsive Design", "SEO Optimized", "Fast Loading", "Interactive Elements"],
//       liveUrl: "#",
//       githubUrl: "#",
//       testimonial: {
//         text: "AuraAI delivered exceptional results. Our new website has increased our leads by 40%.",
//         author: "Sarah Johnson",
//         role: "CEO, TechCorp"
//       }
//     },
//     {
//       id: 2,
//       title: "FashionHub E-commerce",
//       category: "ecommerce",
//       description: "Complete e-commerce solution with payment integration, inventory management, and customer portal.",
//       image: "/api/placeholder/600/400",
//       technologies: ["Shopify", "React", "Stripe", "Node.js"],
//       features: ["Payment Integration", "Inventory Management", "Customer Portal", "Mobile Commerce"],
//       liveUrl: "#",
//       githubUrl: "#",
//       testimonial: {
//         text: "Our online sales have doubled since launching with AuraAI's e-commerce platform.",
//         author: "Mike Chen",
//         role: "Founder, FashionHub"
//       }
//     },
//     {
//       id: 3,
//       title: "HealthTrack Dashboard",
//       category: "app",
//       description: "A comprehensive health monitoring web application with real-time data visualization and user management.",
//       image: "/api/placeholder/600/400",
//       technologies: ["React", "Node.js", "MongoDB", "Chart.js"],
//       features: ["Real-time Dashboard", "Data Visualization", "User Authentication", "API Integration"],
//       liveUrl: "#",
//       githubUrl: "#",
//       testimonial: {
//         text: "The dashboard is intuitive and powerful. Our users love the real-time features.",
//         author: "Dr. Emily Davis",
//         role: "CTO, HealthTrack"
//       }
//     },
//     {
//       id: 4,
//       title: "RestaurantFinder App",
//       category: "app",
//       description: "Location-based restaurant discovery app with reviews, ratings, and reservation system.",
//       image: "/api/placeholder/600/400",
//       technologies: ["React Native", "Node.js", "PostgreSQL", "Google Maps API"],
//       features: ["Location Services", "Reviews System", "Reservations", "Push Notifications"],
//       liveUrl: "#",
//       githubUrl: "#",
//       testimonial: {
//         text: "AuraAI built exactly what we envisioned. The app has been a game-changer for our business.",
//         author: "Carlos Rodriguez",
//         role: "CEO, RestaurantFinder"
//       }
//     },
//     {
//       id: 5,
//       title: "EduLearn Platform",
//       category: "web",
//       description: "Online learning platform with course management, video streaming, and progress tracking.",
//       image: "/api/placeholder/600/400",
//       technologies: ["Next.js", "Prisma", "PostgreSQL", "AWS"],
//       features: ["Video Streaming", "Progress Tracking", "Course Management", "User Dashboard"],
//       liveUrl: "#",
//       githubUrl: "#",
//       testimonial: {
//         text: "The platform is robust and user-friendly. Student engagement has increased significantly.",
//         author: "Prof. Lisa Wang",
//         role: "Director, EduLearn"
//       }
//     },
//     {
//       id: 6,
//       title: "GreenMarket Store",
//       category: "ecommerce",
//       description: "Eco-friendly products marketplace with sustainable shipping and carbon footprint tracking.",
//       image: "/api/placeholder/600/400",
//       technologies: ["WooCommerce", "WordPress", "React", "Carbon API"],
//       features: ["Sustainable Shipping", "Carbon Tracking", "Product Reviews", "Loyalty Program"],
//       liveUrl: "#",
//       githubUrl: "#",
//       testimonial: {
//         text: "The transparency and sustainability features have been well-received. Sales are up 60%.",
//         author: "Anna Green",
//         role: "Founder, GreenMarket"
//       }
//     }
//   ]

//   const filteredProjects = activeFilter === 'all'
//     ? projects
//     : projects.filter(project => project.category === activeFilter)

//   return (
//     <div className="min-h-screen pt-8 relative">
//       {/* Vanta.js Background */}
//       <VantaWavesBackground />
      
//       {/* Hero Section */}
//       <section className="relative min-h-screen flex items-center justify-center overflow-hidden z-10 pt-16 sm:pt-20 md:pt-24">
//         <motion.div
//           style={{ y: heroY }}
//           className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center relative z-10"
//         >
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
          

//             <motion.h1 
//               className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black mb-4 sm:mb-6 md:mb-8 drop-shadow-2xl"
//               style={{ textShadow: '0 4px 8px rgba(0,0,0,0.3)' }}
//               initial={{ opacity: 0, y: 50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.3, duration: 0.8 }}
//             >
//               <motion.span 
//                 className="block text-foreground mb-2"
//                 whileHover={{ scale: 1.05 }}
//                 transition={{ type: "spring", stiffness: 300 }}
//               >
//                 Featured
//               </motion.span>
//               <motion.span 
//                 className="block text-primary"
//                 whileHover={{ scale: 1.05 }}
//                 transition={{ type: "spring", stiffness: 300 }}
//               >
//                 Projects
//               </motion.span>
//             </motion.h1>

//             <motion.p 
//               className="text-sm sm:text-base md:text-lg lg:text-xl text-foreground/90 max-w-xs sm:max-w-2xl md:max-w-3xl mx-auto mb-8 sm:mb-10 md:mb-12 leading-relaxed font-medium"
//               style={{ textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.5, duration: 0.8 }}
//             >
//               Explore our collection of successful projects that showcase our expertise
//               in web development, e-commerce solutions, and custom applications.
//             </motion.p>

//             {/* Portfolio Stats Section */}
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.6, duration: 0.8 }}
//               className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8 max-w-xs sm:max-w-2xl md:max-w-4xl mx-auto mb-8 sm:mb-10 md:mb-12"
//             >
//               {[
//                 { value: "50+", label: "Projects Showcased", icon: AiOutlineProject, description: "Creative Solutions" },
//                 { value: "15+", label: "Industries Served", icon: MdFactory, description: "Diverse Sectors" },
//                 { value: "100%", label: "Client Success", icon: AiOutlineCheck, description: "Project Completion" },
//                 { value: "24/7", label: "Project Support", icon: AiOutlineCustomerService, description: "Ongoing Maintenance" }
//               ].map((stat, index) => (
//                 <motion.div
//                   key={stat.label}
//                   initial={{ opacity: 0, scale: 0.8 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
//                   whileHover={{ y: -5, scale: 1.05 }}
//                   className="text-center cursor-pointer bg-background/80 backdrop-blur-md rounded-xl sm:rounded-lg p-3 sm:p-4 md:p-6 border border-primary/20 shadow-lg hover:shadow-xl transition-all duration-300 group"
//                 >
//                   <div className="flex justify-center mb-1 sm:mb-2 md:mb-3 group-hover:scale-110 transition-transform duration-300">
//                     <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
//                   </div>
//                   <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-primary mb-1">{stat.value}</div>
//                   <div className="text-xs sm:text-sm font-semibold text-foreground mb-1">{stat.label}</div>
//                   <div className="text-xs text-muted-foreground">{stat.description}</div>
//                 </motion.div>
//               ))}
//             </motion.div>

//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <Link
//                 to="/contact"
//                 className="inline-flex items-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-sm sm:text-base md:text-lg hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl group"
//               >
//                 Start Your Project
//                 <AiOutlineArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
//               </Link>
//             </motion.div>
//           </motion.div>
//         </motion.div>
//       </section>

//       {/* Filter Section */}
//       <section className="py-8 sm:py-10 md:py-12 bg-card border-b border-border relative z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
//             {filters.map((filter) => (
//               <motion.button
//                 key={filter.id}
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={() => setActiveFilter(filter.id)}
//                 className={`inline-flex items-center px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-lg font-medium transition-all duration-200 text-xs sm:text-sm md:text-base ${
//                   activeFilter === filter.id
//                     ? 'bg-primary text-primary-foreground shadow-lg'
//                     : 'bg-primary/10 text-foreground/70 hover:bg-primary/20'
//                 }`}
//               >
//                 <filter.icon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
//                 {filter.label}
//               </motion.button>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Projects Grid */}
//       <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <motion.div
//             layout
//             className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
//           >
//             {projects.map((project, index) => (
//               <motion.div
//                 key={project.id}
//                 layout
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//                 whileHover={{ y: -5 }}
//                 className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border"
//               >
//                 {/* Project Image */}
//                 <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden group">
//                   <div className="absolute inset-0 flex items-center justify-center">
//                     <div className="text-center">
//                       {project.category === 'web' ? <AiOutlineGlobal className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" /> :
//                        project.category === 'ecommerce' ? <FiSmartphone className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" /> :
//                        <FiCode className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />}
//                       <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-primary px-2">{project.title}</h3>
//                     </div>
//                   </div>

//                   {/* Hover Overlay */}
//                   <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
//                     <div className="flex space-x-2 sm:space-x-3 md:space-x-4">
//                       <motion.a
//                         whileHover={{ scale: 1.1 }}
//                         whileTap={{ scale: 0.9 }}
//                         href={project.liveUrl}
//                         className="p-2 sm:p-2.5 md:p-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors duration-200"
//                       >
//                         <IoMdOpen className="w-4 h-4 sm:w-5 sm:h-5" />
//                       </motion.a>
//                       <motion.a
//                         whileHover={{ scale: 1.1 }}
//                         whileTap={{ scale: 0.9 }}
//                         href={project.githubUrl}
//                         className="p-2 sm:p-2.5 md:p-3 bg-card text-primary rounded-full hover:bg-primary/10 transition-colors duration-200"
//                       >
//                         <IoLogoGithub className="w-4 h-4 sm:w-5 sm:h-5" />
//                       </motion.a>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Project Info */}
//                 <div className="p-4 sm:p-5 md:p-6">
//                   <div className="flex items-center justify-between mb-2 sm:mb-3">
//                     <h3 className="text-lg sm:text-xl font-semibold">{project.title}</h3>
//                     <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${
//                       project.category === 'web' ? 'bg-blue-100 text-blue-800' :
//                       project.category === 'ecommerce' ? 'bg-green-100 text-green-800' :
//                       'bg-purple-100 text-purple-800'
//                     }`}>
//                       {project.category}
//                     </span>
//                   </div>

//                   <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">{project.description}</p>

//                   {/* Technologies */}
//                   <div className="mb-3 sm:mb-4">
//                     <h4 className="font-medium text-xs sm:text-sm text-primary mb-1 sm:mb-2">Technologies:</h4>
//                     <div className="flex flex-wrap gap-1 sm:gap-2">
//                       {project.technologies.map((tech, i) => (
//                         <span
//                           key={i}
//                           className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-primary/5 text-primary text-xs rounded border border-primary/10"
//                         >
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Features */}
//                   <div className="mb-3 sm:mb-4">
//                     <h4 className="font-medium text-xs sm:text-sm text-primary mb-1 sm:mb-2">Key Features:</h4>
//                     <div className="flex flex-wrap gap-1">
//                       {project.features.slice(0, 3).map((feature, i) => (
//                         <span key={i} className="text-xs text-muted-foreground">
//                           {feature}{i < 2 ? ' • ' : ''}
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Testimonial */}
//                   <div className="bg-primary/5 rounded-lg p-3 sm:p-4">
//                     <div className="flex items-start space-x-2 sm:space-x-3">
//                       <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
//                         <span className="text-xs font-semibold text-primary">
//                           {project.testimonial.author.split(' ').map(n => n[0]).join('')}
//                         </span>
//                       </div>
//                       <div>
//                         <p className="text-xs sm:text-sm text-muted-foreground italic mb-1 sm:mb-2">
//                           "{project.testimonial.text}"
//                         </p>
//                         <div className="text-xs">
//                           <span className="font-medium text-primary">{project.testimonial.author}</span>
//                           <span className="text-muted-foreground"> • {project.testimonial.role}</span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>

//           {filteredProjects.length === 0 && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               className="text-center py-16"
//             >
//               <h3 className="text-xl font-semibold text-muted-foreground mb-2">No projects found</h3>
//               <p className="text-muted-foreground">Try selecting a different filter.</p>
//             </motion.div>
//           )}
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="py-12 sm:py-16 md:py-20 bg-primary text-primary-foreground relative z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 text-center">
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//               viewport={{ once: true }}
//             >
//               <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">50+</div>
//               <div className="text-xs sm:text-sm text-primary-foreground/80">Projects Completed</div>
//             </motion.div>
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.1 }}
//               viewport={{ once: true }}
//             >
//               <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">98%</div>
//               <div className="text-xs sm:text-sm text-primary-foreground/80">Client Satisfaction</div>
//             </motion.div>
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.2 }}
//               viewport={{ once: true }}
//             >
//               <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">24/7</div>
//               <div className="text-xs sm:text-sm text-primary-foreground/80">Support</div>
//             </motion.div>
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.3 }}
//               viewport={{ once: true }}
//             >
//               <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">5+</div>
//               <div className="text-xs sm:text-sm text-primary-foreground/80">Years Experience</div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
//               Ready to Create Something Amazing?
//             </h2>
//             <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-xs sm:max-w-2xl mx-auto">
//               Let's discuss your project and bring your vision to life with our expertise
//               in modern web development and design.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <Link
//                   to="/contact"
//                   className="inline-flex items-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-lg text-sm sm:text-base w-full sm:w-auto justify-center"
//                 >
//                   Get Free Consultation
//                   <AiOutlineArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
//                 </Link>
//               </motion.div>
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <Link
//                   to="/services"
//                   className="inline-flex items-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors duration-200 text-sm sm:text-base w-full sm:w-auto justify-center"
//                 >
//                   View Our Services
//                 </Link>
//               </motion.div>
//             </div>
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   )
// }

// export default Portfolio


import React, { useState, useEffect, useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import {
  AiOutlineArrowRight,
  AiOutlineGlobal,
  AiOutlineCheck,
  AiOutlineProject,
  AiOutlineCustomerService,
} from 'react-icons/ai'
import { FiSmartphone, FiCode, FiShoppingCart, FiLayers } from 'react-icons/fi'
import { MdFactory } from 'react-icons/md'

/* Vanta Waves Background
   Requires global window.VANTA.WAVES (+ THREE) loaded before mount.
   Kept under content (z-0) and non-interactive to avoid mobile overlap. */
function VantaWavesBackground() {
  const vantaRef = useRef(null)
  const vantaEffect = useRef(null)

  useEffect(() => {
    const init = () => {
      if (typeof window !== 'undefined' && window.VANTA && window.VANTA.WAVES && !vantaEffect.current) {
        vantaEffect.current = window.VANTA.WAVES({
          el: vantaRef.current,
          color: 0x8b5cf6,
          backgroundColor: '#F8FAFC',
          shininess: 50,
          waveHeight: 20,
          waveSpeed: 1.5,
          zoom: 0.8,
          mouseEase: true,
        })
      }
    }

    if (typeof window !== 'undefined' && window.VANTA) {
      init()
    } else {
      const poll = setInterval(() => {
        if (typeof window !== 'undefined' && window.VANTA) {
          init()
          clearInterval(poll)
        }
      }, 120)
      const timeout = setTimeout(() => clearInterval(poll), 5000)
      return () => {
        clearInterval(poll)
        clearTimeout(timeout)
      }
    }

    return () => {
      if (vantaEffect.current) {
        vantaEffect.current.destroy()
        vantaEffect.current = null
      }
    }
  }, [])

  return (
    <div
      ref={vantaRef}
      className="fixed inset-0 w-full h-full z-0 opacity-60 pointer-events-none"
      style={{ minHeight: '100vh', minWidth: '100vw' }}
      aria-hidden="true"
    />
  )
}

function Portfolio() {
  const navigate = useNavigate()
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, shouldReduceMotion ? 0 : 300], [0, shouldReduceMotion ? 0 : -50])

  const projects = [
    {
      id: 1,
      title: 'TechCorp Business Website',
      category: 'web',
      description:
        'A modern, responsive website for a technology consulting firm with advanced animations and interactive elements.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Interactive Elements'],
      liveUrl: '#',
      githubUrl: '#',
      testimonial: {
        text: 'AuraAI delivered exceptional results. Our new website has increased our leads by 40%.',
        author: 'Sarah Johnson',
        role: 'CEO, TechCorp',
      },
    },
    {
      id: 2,
      title: 'FashionHub E-commerce',
      category: 'ecommerce',
      description:
        'Complete e-commerce solution with payment integration, inventory management, and customer portal.',
      image: '/api/placeholder/600/400',
      technologies: ['Shopify', 'React', 'Stripe', 'Node.js'],
      features: ['Payment Integration', 'Inventory Management', 'Customer Portal', 'Mobile Commerce'],
      liveUrl: '#',
      githubUrl: '#',
      testimonial: {
        text: "Our online sales have doubled since launching with AuraAI's e-commerce platform.",
        author: 'Mike Chen',
        role: 'Founder, FashionHub',
      },
    },
    {
      id: 3,
      title: 'HealthTrack Dashboard',
      category: 'app',
      description:
        'A comprehensive health monitoring web application with real-time data visualization and user management.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
      features: ['Real-time Dashboard', 'Data Visualization', 'User Authentication', 'API Integration'],
      liveUrl: '#',
      githubUrl: '#',
      testimonial: {
        text: 'The dashboard is intuitive and powerful. Our users love the real-time features.',
        author: 'Dr. Emily Davis',
        role: 'CTO, HealthTrack',
      },
    },
    {
      id: 4,
      title: 'RestaurantFinder App',
      category: 'app',
      description:
        'Location-based restaurant discovery app with reviews, ratings, and reservation system.',
      image: '/api/placeholder/600/400',
      technologies: ['React Native', 'Node.js', 'PostgreSQL', 'Google Maps API'],
      features: ['Location Services', 'Reviews System', 'Reservations', 'Push Notifications'],
      liveUrl: '#',
      githubUrl: '#',
      testimonial: {
        text:
          'AuraAI built exactly what we envisioned. The app has been a game-changer for our business.',
        author: 'Carlos Rodriguez',
        role: 'CEO, RestaurantFinder',
      },
    },
    {
      id: 5,
      title: 'EduLearn Platform',
      category: 'web',
      description:
        'Online learning platform with course management, video streaming, and progress tracking.',
      image: '/api/placeholder/600/400',
      technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'AWS'],
      features: ['Video Streaming', 'Progress Tracking', 'Course Management', 'User Dashboard'],
      liveUrl: '#',
      githubUrl: '#',
      testimonial: {
        text:
          'The platform is robust and user-friendly. Student engagement has increased significantly.',
        author: 'Prof. Lisa Wang',
        role: 'Director, EduLearn',
      },
    },
    {
      id: 6,
      title: 'GreenMarket Store',
      category: 'ecommerce',
      description:
        'Eco-friendly products marketplace with sustainable shipping and carbon footprint tracking.',
      image: '/api/placeholder/600/400',
      technologies: ['WooCommerce', 'WordPress', 'React', 'Carbon API'],
      features: ['Sustainable Shipping', 'Carbon Tracking', 'Product Reviews', 'Loyalty Program'],
      liveUrl: '#',
      githubUrl: '#',
      testimonial: {
        text:
          'The transparency and sustainability features have been well-received. Sales are up 60%.',
        author: 'Anna Green',
        role: 'Founder, GreenMarket',
      },
    },
  ]


  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Background layers */}
      <VantaWavesBackground />
      <div className="fixed inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/40 pointer-events-none z-[12]" />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden z-10 pt-16 sm:pt-20 md:pt-24 pb-24 sm:pb-24">
        <motion.div
          style={{ y: heroY, willChange: 'transform' }}
          className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center relative z-10"
        >
          <motion.h1
            className="font-bold leading-tight
                       text-[clamp(1.75rem,6vw,3rem)]
                       sm:text-[clamp(2rem,5vw,3.5rem)]
                       md:text-[clamp(2.25rem,4vw,4rem)]
                       lg:text-[clamp(2.75rem,3.5vw,4.5rem)]
                       xl:text-[clamp(3rem,3vw,5rem)]
                       2xl:text-[clamp(3.5rem,2.5vw,5.5rem)]"
            style={{ textShadow: '0 4px 8px rgba(0,0,0,0.3)' }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="block text-foreground font-black drop-shadow-lg">
              Our Portfolio
            </span>
            <motion.span
              className="block bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent font-black drop-shadow-lg"
              animate={shouldReduceMotion ? { opacity: 1 } : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 5, repeat: Infinity }}
            >
              Showcases Excellence
            </motion.span>
          </motion.h1>

          <motion.p
            className="mx-auto max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl
                       text-foreground/90 font-medium leading-relaxed
                       text-sm sm:text-base md:text-lg lg:text-xl
                       px-2 sm:px-4 md:px-0 mb-8 sm:mb-10 md:mb-12"
            style={{ textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Discover our collection of successful projects that demonstrate our expertise in creating 
            exceptional digital experiences across various industries and technologies.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8 max-w-xs sm:max-w-2xl md:max-w-4xl mx-auto mb-8 sm:mb-10 md:mb-12"
          >
            {[
              { value: '50+', label: 'Projects Showcased', icon: AiOutlineProject, description: 'Creative Solutions' },
              { value: '15+', label: 'Industries Served', icon: MdFactory, description: 'Diverse Sectors' },
              { value: '100%', label: 'Client Success', icon: AiOutlineCheck, description: 'Project Completion' },
              { value: '24/7', label: 'Project Support', icon: AiOutlineCustomerService, description: 'Ongoing Maintenance' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.05 }}
                className="text-center bg-background/80 backdrop-blur-md rounded-xl p-3 sm:p-4 md:p-6 border border-primary/20 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex justify-center mb-1 sm:mb-2 md:mb-3">
                  <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
                </div>
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm font-semibold text-foreground mb-1">{stat.label}</div>
                <div className="text-xs text-muted-foreground">{stat.description}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-2 sm:px-4 md:px-0"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <motion.div whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="relative inline-flex w-full sm:w-auto items-center
                           px-4 sm:px-6 md:px-8 py-3 sm:py-4
                           bg-primary text-primary-foreground rounded-lg font-bold
                           text-sm sm:text-base md:text-lg
                           hover:bg-primary/90 transition-all duration-200
                           shadow-xl hover:shadow-2xl border border-primary/50 overflow-hidden group"
              >
                <span className="relative z-10 flex items-center">
                  Start Your Project
                  <AiOutlineArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </span>
              </Link>
            </motion.div>
            
            <motion.div whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/services"
                className="relative inline-flex w-full sm:w-auto items-center
                           px-4 sm:px-6 md:px-8 py-3 sm:py-4
                           bg-background/80 backdrop-blur-sm text-foreground rounded-lg font-bold
                           text-sm sm:text-base md:text-lg
                           hover:bg-background/90 transition-all duration-200
                           shadow-xl hover:shadow-2xl border border-border/50 overflow-hidden group"
              >
                <span className="relative z-10 flex items-center">
                  View Our Services
                  <AiOutlineArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>


      {/* Projects Grid */}
      <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-foreground drop-shadow-sm font-black
                           text-[clamp(1.5rem,4vw,2.5rem)]
                           sm:text-[clamp(1.75rem,3.5vw,3rem)]
                           md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
              Featured Projects
            </h2>
            <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
                          text-sm sm:text-base md:text-lg leading-relaxed">
              Each project represents our commitment to excellence and innovation
            </p>
          </motion.div>
          
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border cursor-pointer"
                onClick={() => navigate(`/project/${project.id}`)}
              >
                {/* Project Visual Area */}
                <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden group">
                  {/* Animated background pattern */}
                  <div className="absolute inset-0 opacity-30">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"
                      animate={{
                        background: [
                          "linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(192, 132, 252, 0.05) 50%, rgba(99, 102, 241, 0.1) 100%)",
                          "linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(124, 58, 237, 0.05) 50%, rgba(192, 132, 252, 0.1) 100%)",
                          "linear-gradient(135deg, rgba(192, 132, 252, 0.1) 0%, rgba(99, 102, 241, 0.05) 50%, rgba(124, 58, 237, 0.1) 100%)"
                        ]
                      }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                  
                  {/* Floating particles */}
                  <div className="absolute inset-0 overflow-hidden">
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-primary/30 rounded-full"
                        animate={{
                          x: [0, 100, 0],
                          y: [0, -50, 0],
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0]
                        }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          delay: i * 2,
                          ease: "easeInOut"
                        }}
                        style={{
                          left: `${20 + i * 30}%`,
                          top: `${30 + i * 20}%`
                        }}
                      />
                    ))}
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center relative z-10">
                      {/* Random project icons based on project ID for variety */}
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        transition={{ 
                          duration: 0.8, 
                          delay: index * 0.1,
                          type: "spring",
                          stiffness: 200
                        }}
                        viewport={{ once: true }}
                        whileHover={{ 
                          scale: 1.1, 
                          rotate: 5,
                          transition: { duration: 0.3 }
                        }}
                      >
                        {(() => {
                          const iconMap = {
                            web: [
                              <AiOutlineGlobal className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />,
                              <FiCode className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />,
                              <AiOutlineProject className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />
                            ],
                            ecommerce: [
                              <FiSmartphone className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />,
                              <FiShoppingCart className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />,
                              <FiLayers className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />
                            ],
                            app: [
                              <FiCode className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />,
                              <AiOutlineProject className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />,
                              <FiLayers className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />
                            ]
                          }
                          const categoryIcons = iconMap[project.category] || iconMap.web
                          return categoryIcons[project.id % categoryIcons.length]
                        })()}
                      </motion.div>
                      
                      <motion.h3 
                        className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-primary px-2"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ 
                          duration: 0.6, 
                          delay: index * 0.1 + 0.3
                        }}
                        viewport={{ once: true }}
                      >
                        {project.title}
                      </motion.h3>
                    </div>
                  </div>

                </div>

                {/* Project Info */}
                <div className="p-4 sm:p-5 md:p-6">
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <h3 className="text-lg sm:text-xl font-semibold">{project.title}</h3>
                    <span
                      className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${
                        project.category === 'web'
                          ? 'bg-blue-100 text-blue-800'
                          : project.category === 'ecommerce'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-purple-100 text-purple-800'
                      }`}
                    >
                      {project.category}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-3 sm:mb-4">
                    <h4 className="font-medium text-xs sm:text-sm text-primary mb-1 sm:mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-primary/5 text-primary text-xs rounded border border-primary/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-3 sm:mb-4">
                    <h4 className="font-medium text-xs sm:text-sm text-primary mb-1 sm:mb-2">Key Features:</h4>
                    <div className="flex flex-wrap gap-1">
                      {project.features.slice(0, 3).map((feature, i) => (
                        <span key={i} className="text-xs text-muted-foreground">
                          {feature}
                          {i < 2 ? ' • ' : ''}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial */}
                  <div className="bg-primary/5 rounded-lg p-3 sm:p-4">
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-semibold text-primary">
                          {project.testimonial.author
                            .split(' ')
                            .map((n) => n)
                            .join('')}
                        </span>
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm text-muted-foreground italic mb-1 sm:mb-2">
                          "{project.testimonial.text}"
                        </p>
                        <div className="text-xs">
                          <span className="font-medium text-primary">{project.testimonial.author}</span>
                          <span className="text-muted-foreground"> • {project.testimonial.role}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Stats band */}
      <section className="py-12 sm:py-16 md:py-20 bg-primary text-primary-foreground relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 text-center">
            {[
              { v: '50+', l: 'Projects Completed' },
              { v: '98%', l: 'Client Satisfaction' },
              { v: '24/7', l: 'Support' },
              { v: '5+', l: 'Years Experience' },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">{s.v}</div>
                <div className="text-xs sm:text-sm text-primary-foreground/80">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Ready to Create Something Amazing?
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-xs sm:max-w-2xl mx-auto">
              Let’s plan the roadmap and bring the next release to life with a reliable delivery cadence. 
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <motion.div whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-lg text-sm sm:text-base w-full sm:w-auto justify-center"
                >
                  Get Free Consultation
                  <AiOutlineArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/services"
                  className="inline-flex items-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors duration-200 text-sm sm:text-base w-full sm:w-auto justify-center"
                >
                  View Our Services
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Portfolio
