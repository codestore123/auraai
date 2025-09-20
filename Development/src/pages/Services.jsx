
// // import React, { useEffect, useRef } from 'react'
// // import { motion, useScroll, useTransform } from 'framer-motion'
// // import { 
// //   FiCode, 
// //   FiSmartphone, 
// //   FiCloud, 
// //   FiUsers, 
// //   FiZap, 
// //   FiShield, 
// //   FiTrendingUp,
// //   FiCheckCircle,
// //   FiArrowRight,
// //   FiStar,
// //   FiClock,
// //   FiGlobe,
// //   FiHeadphones,
// //   FiTool,
// //   FiLayers,
// //   FiShoppingCart,
// //   FiMonitor,
// //   FiSettings,
// //   FiTarget,
// //   FiDatabase,
// //   FiAward,
// //   FiHeart,
// //   FiHome,
// //   FiDollarSign
// // } from 'react-icons/fi'
// // import { 
// //   AiOutlineProject, 
// //   AiOutlineCheck, 
// //   AiOutlineCustomerService,
// //   AiOutlineTrophy,
// //   AiOutlineHeart,
// //   AiOutlineTool
// // } from 'react-icons/ai'
// // import { 
// //   MdWeb, 
// //   MdSecurity, 
// //   MdSpeed, 
// //   MdSupport, 
// //   MdFactory, 
// //   MdSchool, 
// //   MdBusiness, 
// //   MdLocalHospital,
// //   MdShoppingBag,
// //   MdHome,
// //   MdWork,
// //   MdHandshake
// // } from 'react-icons/md'

// // // Vanta.js Background Component
// // function VantaWavesBackground() {
// //   const vantaRef = useRef(null)
// //   const vantaEffect = useRef(null)

// //   useEffect(() => {
// //     if (typeof window !== 'undefined' && window.VANTA && window.VANTA.WAVES) {
// //       vantaEffect.current = window.VANTA.WAVES({
// //         el: vantaRef.current,
// //         color: 0x8B5CF6,
// //         backgroundColor: "#F8FAFC",
// //         shininess: 50,
// //         waveHeight: 20,
// //         waveSpeed: 1.5,
// //         zoom: 0.8,
// //         mouseEase: true
// //       })
// //     }

// //     return () => {
// //       if (vantaEffect.current) {
// //         vantaEffect.current.destroy()
// //       }
// //     }
// //   }, [])

// //   return <div ref={vantaRef} className="fixed inset-0 w-full h-full z-0 opacity-50" style={{ minHeight: '100vh', minWidth: '100vw' }} />
// // }

// // function Services() {
// //   const { scrollY } = useScroll()
// //   const heroY = useTransform(scrollY, [0, 300], [0, -50])

// //   return (
// //     <div className="min-h-screen bg-background overflow-x-hidden w-full max-w-full relative">
// //       {/* Vanta.js Background */}
// //       <VantaWavesBackground />

// //       {/* Text Overlay for Better Contrast */}
// //       <div className="fixed inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/50 pointer-events-none z-1" />
      
// //       {/* Hero Section */}
// //       <section className="relative min-h-screen flex items-center justify-center overflow-hidden z-10 pt-16 sm:pt-20 md:pt-24">
// //         <motion.div
// //           style={{ y: heroY }}
// //           className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center"
// //         >
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             className="text-center mb-16"
// //           >
          
            
// //             <motion.h1 
// //               className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black mb-4 sm:mb-6 md:mb-8 drop-shadow-2xl"
// //               style={{ textShadow: '0 4px 8px rgba(0,0,0,0.3)' }}
// //               initial={{ opacity: 0, y: 50 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ delay: 0.3, duration: 0.8 }}
// //             >
// //               <motion.span 
// //                 className="block text-foreground mb-2"
// //                 whileHover={{ scale: 1.05 }}
// //                 transition={{ type: "spring", stiffness: 300 }}
// //               >
// //                 Our
// //               </motion.span>
// //               <motion.span 
// //                 className="block bg-gradient-to-r from-primary via-primary to-primary/80 bg-clip-text text-transparent"
// //                 whileHover={{ scale: 1.05 }}
// //                 transition={{ type: "spring", stiffness: 300 }}
// //               >
// //                 Services
// //               </motion.span>
// //             </motion.h1>
            
// //             <motion.p 
// //               className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-foreground/90 max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto leading-relaxed font-medium mb-8 sm:mb-10 md:mb-12"
// //               style={{ textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
// //               initial={{ opacity: 0, y: 30 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ delay: 0.5, duration: 0.8 }}
// //             >
// //               We provide comprehensive digital solutions to help your business grow and succeed in the modern world
// //             </motion.p>

// //             {/* Enhanced Service Stats Row */}
// //             <motion.div
// //               initial={{ opacity: 0, y: 30 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ delay: 0.7, duration: 0.8 }}
// //               className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-xs sm:max-w-2xl md:max-w-4xl mx-auto mb-8 sm:mb-10 md:mb-12"
// //             >
// //               {[
// //                 { number: "5+", label: "Service Life", icon: FiClock, description: "Years of Excellence" },
// //                 { number: "100+", label: "Web Development", icon: MdWeb, description: "Websites Built" },
// //                 { number: "50+", label: "App Development", icon: FiSmartphone, description: "Mobile Apps Created" },
// //                 { number: "24/7", label: "Support", icon: FiHeadphones, description: "Always Available" }
// //               ].map((stat, index) => (
// //                 <motion.div
// //                   key={stat.label}
// //               initial={{ opacity: 0, scale: 0.8 }}
// //               animate={{ opacity: 1, scale: 1 }}
// //                   transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
// //                   whileHover={{ y: -5, scale: 1.05 }}
// //                   className="bg-background/80 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 shadow-lg border border-primary/20 hover:shadow-xl transition-all duration-300 group"
// //                 >
// //                   <div className="flex justify-center mb-1 sm:mb-2 md:mb-3 group-hover:scale-110 transition-transform duration-300">
// //                     <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
// //                   </div>
// //                   <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-primary mb-1">{stat.number}</div>
// //                   <div className="text-xs sm:text-sm font-semibold text-foreground mb-1">{stat.label}</div>
// //                   <div className="text-xs text-muted-foreground">{stat.description}</div>
// //                 </motion.div>
// //               ))}
// //             </motion.div>

// //             {/* Enhanced CTA Buttons */}
// //             <motion.div
// //               initial={{ opacity: 0, y: 30 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ delay: 1, duration: 0.8 }}
// //               className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-2 sm:px-4 md:px-0"
// //             >
// //               <motion.button
// //                 whileHover={{ scale: 1.05, y: -2 }}
// //                 whileTap={{ scale: 0.95 }}
// //                 onClick={() => window.location.href = '/contact'}
// //                 className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-xl font-bold text-sm sm:text-base md:text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center group w-full sm:w-auto"
// //               >
// //                 <FiZap className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
// //                 Get Started Today
// //                 <motion.div
// //                   className="ml-2"
// //                   animate={{ x: [0, 5, 0] }}
// //                   transition={{ duration: 1.5, repeat: Infinity }}
// //                 >
// //                   →
// //                 </motion.div>
// //               </motion.button>
              
// //               <motion.button
// //                 whileHover={{ scale: 1.05, y: -2 }}
// //                 whileTap={{ scale: 0.95 }}
// //                 onClick={() => window.location.href = '/portfolio'}
// //                 className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-background/80 backdrop-blur-md text-foreground rounded-xl font-bold text-sm sm:text-base md:text-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-primary/30 flex items-center group w-full sm:w-auto"
// //               >
// //                 <FiUsers className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
// //                 View Our Work
// //               </motion.button>
// //             </motion.div>
            
// //             {/* Floating Elements */}
// //             <motion.div
// //               className="absolute top-20 right-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"
// //               animate={{ 
// //                 scale: [1, 1.2, 1],
// //                 opacity: [0.3, 0.6, 0.3]
// //               }}
// //               transition={{ duration: 4, repeat: Infinity }}
// //             />
// //             <motion.div
// //               className="absolute bottom-20 left-10 w-16 h-16 bg-secondary/10 rounded-full blur-xl"
// //               animate={{ 
// //                 scale: [1, 1.3, 1],
// //                 opacity: [0.2, 0.5, 0.2]
// //               }}
// //               transition={{ duration: 3, repeat: Infinity, delay: 1 }}
// //             />
// //           </motion.div>
// //         </motion.div>
// //       </section>

// //       {/* Service Categories Section - UNIQUE TO SERVICES */}
// //       <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             viewport={{ once: true }}
// //             className="text-center mb-8 sm:mb-12 md:mb-16"
// //           >
// //             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Service Categories</h2>
// //             <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xs sm:max-w-2xl mx-auto">
// //               Explore our specialized service categories designed to meet every aspect of your digital needs
// //             </p>
// //           </motion.div>

// //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
// //             {serviceCategories.map((category, index) => (
// //               <motion.div
// //                 key={category.name}
// //                 initial={{ opacity: 0, y: 30 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 transition={{ duration: 0.8, delay: index * 0.1 }}
// //                 viewport={{ once: true }}
// //                 whileHover={{ y: -10, scale: 1.02 }}
// //                 className="bg-card rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-border group cursor-pointer"
// //                 onClick={() => window.location.href = category.link}
// //               >
// //                 <div className="text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
// //                   {category.icon}
// //                 </div>
// //                 <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 group-hover:text-primary transition-colors duration-300">
// //                   {category.name}
// //                 </h3>
// //                 <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4 leading-relaxed">
// //                   {category.description}
// //                 </p>
// //                 <div className="space-y-1 sm:space-y-2 mb-4 sm:mb-6">
// //                   {category.services.map((service, i) => (
// //                     <div key={i} className="flex items-center text-xs sm:text-sm">
// //                       <FiCheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-primary mr-2 flex-shrink-0" />
// //                       <span className="text-muted-foreground">{service}</span>
// //                     </div>
// //                   ))}
// //                 </div>
// //                 <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform duration-300 text-sm sm:text-base">
// //                   Learn More
// //                   <FiArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2" />
// //                 </div>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Industry Solutions Section - UNIQUE TO SERVICES */}
// //       <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             viewport={{ once: true }}
// //             className="text-center mb-8 sm:mb-12 md:mb-16"
// //           >
// //             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Industry Solutions</h2>
// //             <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xs sm:max-w-2xl mx-auto">
// //               Tailored digital solutions for specific industries and business verticals
// //             </p>
// //           </motion.div>

// //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
// //             {industrySolutions.map((industry, index) => (
// //               <motion.div
// //                 key={industry.name}
// //                 initial={{ opacity: 0, y: 30 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 transition={{ duration: 0.8, delay: index * 0.1 }}
// //                 viewport={{ once: true }}
// //                 whileHover={{ y: -5, scale: 1.05 }}
// //                 className="bg-gradient-to-br from-primary/5 to-secondary/10 rounded-xl p-4 sm:p-5 md:p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 border border-primary/20 group"
// //               >
// //                 <div className="text-2xl sm:text-3xl mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300">
// //                   {industry.icon}
// //                 </div>
// //                 <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2 group-hover:text-primary transition-colors duration-300">
// //                   {industry.name}
// //                 </h3>
// //                 <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">
// //                   {industry.description}
// //                 </p>
// //                 <div className="text-xs text-primary font-semibold">
// //                   {industry.projects}+ Projects
// //                 </div>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Service Packages Section - UNIQUE TO SERVICES */}
// //       <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             viewport={{ once: true }}
// //             className="text-center mb-8 sm:mb-12 md:mb-16"
// //           >
// //             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Service Packages</h2>
// //             <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xs sm:max-w-2xl mx-auto">
// //               Choose from our pre-designed service packages or create a custom solution
// //             </p>
// //           </motion.div>

// //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
// //             {servicePackages.map((pkg, index) => (
// //               <motion.div
// //                 key={pkg.name}
// //                 initial={{ opacity: 0, y: 30 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 transition={{ duration: 0.8, delay: index * 0.1 }}
// //                 viewport={{ once: true }}
// //                 whileHover={{ y: -10, scale: 1.02 }}
// //                 className={`bg-card rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border ${
// //                   pkg.popular ? 'border-primary ring-2 ring-primary/20' : 'border-border'
// //                 } relative`}
// //               >
// //                 {pkg.popular && (
// //                   <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2">
// //                     <span className="bg-primary text-primary-foreground px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-semibold">
// //                       Most Popular
// //                     </span>
// //                   </div>
// //                 )}
                
// //                 <div className="text-center mb-4 sm:mb-6">
// //                   <div className="text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3 md:mb-4">{pkg.icon}</div>
// //                   <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">{pkg.name}</h3>
// //                   <p className="text-muted-foreground text-xs sm:text-sm mb-2 sm:mb-3 md:mb-4">{pkg.description}</p>
// //                   <div className="text-xl sm:text-2xl md:text-3xl font-bold text-primary mb-1 sm:mb-2">
// //                     {pkg.price}
// //                     <span className="text-sm sm:text-base md:text-lg text-muted-foreground font-normal">/{pkg.period}</span>
// //                   </div>
// //                 </div>

// //                 <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
// //                   {pkg.features.map((feature, i) => (
// //                     <li key={i} className="flex items-center text-xs sm:text-sm">
// //                       <FiCheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-primary mr-2 sm:mr-3 flex-shrink-0" />
// //                       <span>{feature}</span>
// //                     </li>
// //                   ))}
// //                 </ul>

// //                 <motion.button
// //                   whileHover={{ scale: 1.05 }}
// //                   whileTap={{ scale: 0.95 }}
// //                   onClick={() => window.location.href = '/contact'}
// //                   className={`w-full py-2 sm:py-3 rounded-lg font-semibold transition-all duration-200 text-sm sm:text-base ${
// //                     pkg.popular
// //                       ? 'bg-primary text-primary-foreground hover:bg-primary/90'
// //                       : 'bg-card text-foreground border border-border hover:bg-accent'
// //                   }`}
// //                 >
// //                   {pkg.buttonText}
// //                 </motion.button>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Services Grid */}
// //       <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
// //           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-12">
// //             {services.map((service, index) => (
// //               <motion.div
// //                 key={index}
// //                 initial={{ opacity: 0, y: 30 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 transition={{ duration: 0.8, delay: index * 0.1 }}
// //                 viewport={{ once: true }}
// //                 whileHover={{ y: -5 }}
// //                 className="group relative bg-card rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-border shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
// //               >
// //                 {/* Background Gradient */}
// //                 <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
// //                 {/* Icon */}
// //                 <motion.div
// //                   initial={{ scale: 0 }}
// //                   whileInView={{ scale: 1 }}
// //                   transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
// //                   viewport={{ once: true }}
// //                   className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-primary to-secondary rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 md:mb-6 group-hover:scale-110 transition-transform duration-300"
// //                 >
// //                   <service.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary-foreground" />
// //                 </motion.div>

// //                 {/* Content */}
// //                 <div className="relative z-10">
// //                   <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
// //                     {service.title}
// //                   </h2>
                  
// //                   <p className="text-foreground/80 mb-4 sm:mb-5 md:mb-6 text-sm sm:text-base md:text-lg leading-relaxed">
// //                     {service.description}
// //                   </p>

// //                   {/* Features */}
// //                   <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
// //                     {service.features.map((feature, i) => (
// //                       <motion.div
// //                         key={i}
// //                         initial={{ opacity: 0, x: -20 }}
// //                         whileInView={{ opacity: 1, x: 0 }}
// //                         transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
// //                         viewport={{ once: true }}
// //                         className="flex items-center space-x-2 sm:space-x-3"
// //                       >
// //                         <FiCheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
// //                         <span className="text-foreground/70 text-xs sm:text-sm md:text-base">{feature}</span>
// //                       </motion.div>
// //                     ))}
// //                   </div>

// //                   {/* CTA Button */}
// //                   <motion.button
// //                     whileHover={{ scale: 1.05 }}
// //                     whileTap={{ scale: 0.95 }}
// //                     className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-primary/10 text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-200 group/btn text-sm sm:text-base"
// //                   >
// //                     Learn More
// //                     <FiArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
// //                   </motion.button>
// //                 </div>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Stats Section */}
// //       <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             viewport={{ once: true }}
// //             className="text-center mb-8 sm:mb-12 md:mb-16"
// //           >
// //             <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
// //               Why Choose <span className="text-primary">AuraAI</span>?
// //             </h2>
// //             <p className="text-foreground/80 text-sm sm:text-base md:text-lg max-w-xs sm:max-w-2xl mx-auto">
// //               We deliver exceptional results with cutting-edge technology and proven methodologies
// //             </p>
// //           </motion.div>

// //           <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
// //             {stats.map((stat, index) => (
// //               <motion.div
// //                 key={stat.title}
// //                 initial={{ opacity: 0, scale: 0.8 }}
// //                 whileInView={{ opacity: 1, scale: 1 }}
// //                 transition={{ duration: 0.6, delay: index * 0.1 }}
// //                 viewport={{ once: true }}
// //                 className="text-center"
// //               >
// //                 <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/20 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4">
// //                   <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
// //                 </div>
// //                 <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-1 sm:mb-2">{stat.value}</div>
// //                 <div className="text-foreground/70 text-xs sm:text-sm md:text-base">{stat.title}</div>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Technology Stack Section */}
// //       <section className="py-20 bg-background relative z-10">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             viewport={{ once: true }}
// //             className="text-center mb-16"
// //           >
// //             <h2 className="text-3xl sm:text-4xl font-bold mb-4">Technologies We Use</h2>
// //             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
// //               We leverage cutting-edge technologies to build modern, scalable, and high-performance solutions
// //             </p>
// //           </motion.div>

// //           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
// //             {techStack.map((tech, index) => (
// //               <motion.div
// //                 key={tech.name}
// //                 initial={{ opacity: 0, y: 30 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 transition={{ duration: 0.8, delay: index * 0.1 }}
// //                 viewport={{ once: true }}
// //                 whileHover={{ y: -5, scale: 1.05 }}
// //                 className="bg-card rounded-xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-300 border border-border group"
// //               >
// //                 <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
// //                   {tech.icon}
// //                 </div>
// //                 <h3 className="font-semibold text-sm mb-1">{tech.name}</h3>
// //                 <p className="text-xs text-muted-foreground">{tech.category}</p>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Process Section */}
// //       <section className="py-20 bg-background relative z-10">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             viewport={{ once: true }}
// //             className="text-center mb-16"
// //           >
// //             <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Development Process</h2>
// //             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
// //               A proven methodology that ensures your project is delivered on time, on budget, and exceeds expectations
// //             </p>
// //           </motion.div>

// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
// //             {processSteps.map((step, index) => (
// //               <motion.div
// //                 key={step.title}
// //                 initial={{ opacity: 0, y: 30 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 transition={{ duration: 0.8, delay: index * 0.1 }}
// //                 viewport={{ once: true }}
// //                 className="text-center relative"
// //               >
// //                 <div className="relative mb-6">
// //                   <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
// //                     <span className="text-2xl font-bold text-primary">{step.number}</span>
// //                   </div>
// //                   {index < processSteps.length - 1 && (
// //                     <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-border transform translate-x-1/2" />
// //                   )}
// //                 </div>
// //                 <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
// //                 <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Pricing Section */}
// //       <section className="py-20 bg-background relative z-10">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             viewport={{ once: true }}
// //             className="text-center mb-16"
// //           >
// //             <h2 className="text-3xl sm:text-4xl font-bold mb-4">Flexible Pricing Options</h2>
// //             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
// //               Choose the plan that best fits your needs and budget. All plans include our standard support and maintenance.
// //             </p>
// //           </motion.div>

// //           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
// //             {pricingPlans.map((plan, index) => (
// //               <motion.div
// //                 key={plan.name}
// //                 initial={{ opacity: 0, y: 30 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 transition={{ duration: 0.8, delay: index * 0.1 }}
// //                 viewport={{ once: true }}
// //                 whileHover={{ y: -10, scale: 1.02 }}
// //                 className={`bg-card rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border ${
// //                   plan.popular ? 'border-primary ring-2 ring-primary/20' : 'border-border'
// //                 } relative`}
// //               >
// //                 {plan.popular && (
// //                   <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
// //                     <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
// //                       Most Popular
// //                     </span>
// //                   </div>
// //                 )}
                
// //                 <div className="text-center mb-6">
// //                   <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
// //                   <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
// //                   <div className="text-4xl font-bold text-primary mb-2">
// //                     {plan.price}
// //                     <span className="text-lg text-muted-foreground font-normal">/{plan.period}</span>
// //                   </div>
// //                 </div>

// //                 <ul className="space-y-3 mb-8">
// //                   {plan.features.map((feature, i) => (
// //                     <li key={i} className="flex items-center text-sm">
// //                       <FiCheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
// //                       <span>{feature}</span>
// //                     </li>
// //                   ))}
// //                 </ul>

// //                 <motion.button
// //                   whileHover={{ scale: 1.05 }}
// //                   whileTap={{ scale: 0.95 }}
// //                   onClick={() => window.location.href = '/contact'}
// //                   className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
// //                     plan.popular
// //                       ? 'bg-primary text-primary-foreground hover:bg-primary/90'
// //                       : 'bg-card text-foreground border border-border hover:bg-accent'
// //                   }`}
// //                 >
// //                   {plan.buttonText}
// //                 </motion.button>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* FAQ Section */}
// //       <section className="py-20 bg-background relative z-10">
// //         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             viewport={{ once: true }}
// //             className="text-center mb-16"
// //           >
// //             <h2 className="text-3xl sm:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
// //             <p className="text-lg text-muted-foreground">
// //               Get answers to common questions about our services and process
// //             </p>
// //           </motion.div>

// //           <div className="space-y-6">
// //             {faqData.map((faq, index) => (
// //               <motion.div
// //                 key={faq.id}
// //                 initial={{ opacity: 0, y: 20 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 transition={{ duration: 0.6, delay: index * 0.1 }}
// //                 viewport={{ once: true }}
// //                 className="bg-card rounded-xl p-6 shadow-sm border border-border"
// //               >
// //                 <h3 className="text-lg font-semibold mb-3 text-primary">{faq.question}</h3>
// //                 <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* CTA Section */}
// //       <section className="py-20 bg-background relative z-10">
// //         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             viewport={{ once: true }}
// //             className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 rounded-3xl p-8 sm:p-12 border border-border"
// //           >
// //             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
// //               Ready to Transform Your Business?
// //             </h2>
// //             <p className="text-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
// //               Let's discuss your project and create something amazing together. Get a free consultation today.
// //             </p>
// //             <div className="flex flex-col sm:flex-row gap-4 justify-center">
// //               <motion.button
// //                 whileHover={{ scale: 1.05 }}
// //                 whileTap={{ scale: 0.95 }}
// //                 onClick={() => window.location.href = '/contact'}
// //                 className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
// //               >
// //                 Get Free Quote
// //               </motion.button>
// //               <motion.button
// //                 whileHover={{ scale: 1.05 }}
// //                 whileTap={{ scale: 0.95 }}
// //                 onClick={() => window.location.href = '/portfolio'}
// //                 className="px-8 py-4 bg-card text-foreground rounded-lg font-semibold text-lg hover:bg-accent transition-all duration-200 shadow-lg hover:shadow-xl border border-border"
// //               >
// //                 View Portfolio
// //               </motion.button>
// //             </div>
// //           </motion.div>
// //         </div>
// //       </section>
// //     </div>
// //   )
// // }

// // const services = [
// //   {
// //     title: "Web Development",
// //     description: "Create stunning, responsive websites and web applications that drive business growth and user engagement.",
// //     features: ["Custom Website Design", "E-commerce Solutions", "Web Applications", "API Development", "Performance Optimization"],
// //     icon: FiCode
// //   },
// //   {
// //     title: "Mobile Development",
// //     description: "Build powerful mobile applications for iOS and Android that deliver exceptional user experiences.",
// //     features: ["Native iOS Apps", "Android Applications", "Cross-platform Solutions", "App Store Optimization", "Push Notifications"],
// //     icon: FiSmartphone
// //   },
// //   {
// //     title: "Cloud Services",
// //     description: "Scalable cloud infrastructure and hosting solutions to keep your applications running smoothly.",
// //     features: ["AWS Cloud Services", "Azure Solutions", "Google Cloud Platform", "Server Management", "Auto-scaling"],
// //     icon: FiCloud
// //   },
// //   {
// //     title: "Digital Consulting",
// //     description: "Strategic technology consulting to help you make informed decisions and optimize your digital presence.",
// //     features: ["Technology Strategy", "Architecture Planning", "Tech Stack Selection", "Best Practices", "Digital Transformation"],
// //     icon: FiUsers
// //   }
// // ]

// // const stats = [
// //   {
// //     title: "Projects Completed",
// //     icon: FiTrendingUp
// //   },
// //   {
// //     title: "Years Experience",
// //     value: "5+",
// //     icon: FiZap
// //   },
// //   {
// //     title: "Success Rate",
// //     value: "98%",
// //     icon: FiShield
// //   }
// // ]

// // const techStack = [
// //   { name: "React", category: "Frontend", icon: "⚛️" },
// //   { name: "Next.js", category: "Framework", icon: "▲" },
// //   { name: "Node.js", category: "Backend", icon: "🟢" },
// //   { name: "TypeScript", category: "Language", icon: "🔷" },
// //   { name: "Tailwind CSS", category: "Styling", icon: "🎨" },
// //   { name: "MongoDB", category: "Database", icon: "🍃" },
// //   { name: "PostgreSQL", category: "Database", icon: "🐘" },
// //   { name: "AWS", category: "Cloud", icon: "☁️" },
// //   { name: "Docker", category: "DevOps", icon: "🐳" },
// //   { name: "Git", category: "Version Control", icon: "📦" },
// //   { name: "Figma", category: "Design", icon: "🎨" },
// //   { name: "Vercel", category: "Deployment", icon: "▲" }
// // ]

// // const processSteps = [
// //   {
// //     number: "01",
// //     title: "Discovery & Planning",
// //     description: "We start by understanding your business goals, target audience, and project requirements through detailed consultation and research."
// //   },
// //   {
// //     number: "02",
// //     title: "Design & Prototyping",
// //     description: "Our design team creates wireframes, mockups, and interactive prototypes to visualize your project before development begins."
// //   },
// //   {
// //     number: "03",
// //     title: "Development & Testing",
// //     description: "We build your solution using modern technologies, following best practices and conducting thorough testing at every stage."
// //   },
// //   {
// //     number: "04",
// //     title: "Launch & Support",
// //     description: "We deploy your project and provide ongoing support, maintenance, and updates to ensure long-term success."
// //   }
// // ]

// // const pricingPlans = [
// //   {
// //     name: "Starter",
// //     description: "Perfect for small businesses and startups",
// //     price: "$2,999",
// //     period: "project",
// //     popular: false,
// //     features: [
// //       "Up to 5 pages",
// //       "Responsive design",
// //       "Basic SEO optimization",
// //       "Contact form",
// //       "3 months support",
// //       "Mobile optimization"
// //     ],
// //     buttonText: "Get Started"
// //   },
// //   {
// //     name: "Professional",
// //     description: "Ideal for growing businesses",
// //     price: "$5,999",
// //     period: "project",
// //     popular: true,
// //     features: [
// //       "Up to 15 pages",
// //       "Custom design",
// //       "Advanced SEO",
// //       "CMS integration",
// //       "E-commerce functionality",
// //       "6 months support",
// //       "Performance optimization"
// //     ],
// //     buttonText: "Choose Plan"
// //   },
// //   {
// //     name: "Enterprise",
// //     description: "For large organizations",
// //     price: "Custom",
// //     period: "quote",
// //     popular: false,
// //     features: [
// //       "Unlimited pages",
// //       "Custom development",
// //       "Advanced integrations",
// //       "Scalable architecture",
// //       "Priority support",
// //       "12 months support",
// //       "Dedicated project manager"
// //     ],
// //     buttonText: "Contact Us"
// //   }
// // ]

// // const faqData = [
// //   {
// //     id: "faq-1",
// //     question: "How long does a typical project take?",
// //     answer: "Project timelines vary based on complexity. A simple website typically takes 2-4 weeks, while complex web applications can take 8-16 weeks. We provide detailed timelines during our initial consultation."
// //   },
// //   {
// //     id: "faq-2",
// //     question: "Do you provide ongoing maintenance and support?",
// //     answer: "Yes! We offer comprehensive maintenance packages including security updates, performance monitoring, content updates, and technical support. Our support plans range from basic to premium levels."
// //   },
// //   {
// //     id: "faq-3",
// //     question: "Can you work with our existing design or brand?",
// //     answer: "Absolutely! We can work with your existing brand guidelines, design assets, and style preferences. We also offer brand consultation services to help refine your visual identity."
// //   },
// //   {
// //     id: "faq-4",
// //     question: "What technologies do you specialize in?",
// //     answer: "We specialize in modern web technologies including React, Next.js, Node.js, TypeScript, and various databases. We also work with popular CMS platforms and e-commerce solutions."
// //   },
// //   {
// //     id: "faq-5",
// //     question: "Do you offer mobile app development?",
// //     answer: "Yes! We develop both native and cross-platform mobile applications using React Native and other modern frameworks. We can also create progressive web apps (PWAs) for mobile-optimized web experiences."
// //   },
// //   {
// //     id: "faq-6",
// //     question: "What's included in your pricing?",
// //     answer: "Our pricing includes design, development, testing, deployment, and initial support. Additional services like content creation, advanced integrations, or ongoing maintenance are quoted separately based on your needs."
// //   }
// // ]

// // // UNIQUE DATA FOR SERVICES PAGE
// // const serviceCategories = [
// //   {
// //     name: "Frontend Development",
// //     description: "Modern, responsive user interfaces that engage and convert visitors",
// //     icon: "🎨",
// //     services: ["React Development", "Vue.js Applications", "Angular Solutions", "Progressive Web Apps", "UI/UX Implementation"],
// //     link: "/portfolio"
// //   },
// //   {
// //     name: "Backend Development",
// //     description: "Robust server-side solutions that power your applications",
// //     icon: "⚙️",
// //     services: ["API Development", "Database Design", "Server Architecture", "Cloud Integration", "Performance Optimization"],
// //     link: "/portfolio"
// //   },
// //   {
// //     name: "E-commerce Solutions",
// //     description: "Complete online store solutions that drive sales and growth",
// //     icon: "🛒",
// //     services: ["Shopify Development", "WooCommerce", "Custom E-commerce", "Payment Integration", "Inventory Management"],
// //     link: "/portfolio"
// //   },
// //   {
// //     name: "Mobile Applications",
// //     description: "Native and cross-platform mobile apps for iOS and Android",
// //     icon: "📱",
// //     services: ["React Native", "Flutter Apps", "Native iOS", "Native Android", "App Store Optimization"],
// //     link: "/portfolio"
// //   },
// //   {
// //     name: "Cloud & DevOps",
// //     description: "Scalable cloud infrastructure and deployment solutions",
// //     icon: "☁️",
// //     services: ["AWS Services", "Docker Deployment", "CI/CD Pipelines", "Server Management", "Auto-scaling"],
// //     link: "/portfolio"
// //   },
// //   {
// //     name: "Digital Marketing",
// //     description: "Comprehensive digital marketing strategies to grow your business",
// //     icon: "📈",
// //     services: ["SEO Optimization", "Social Media", "Content Marketing", "PPC Campaigns", "Analytics Setup"],
// //     link: "/contact"
// //   }
// // ]

// // const industrySolutions = [
// //   {
// //     name: "Healthcare",
// //     icon: "🏥",
// //     description: "HIPAA-compliant solutions for medical practices",
// //     projects: 25
// //   },
// //   {
// //     name: "E-commerce",
// //     icon: "🛍️",
// //     description: "Online stores and marketplace solutions",
// //     projects: 45
// //   },
// //   {
// //     name: "Education",
// //     icon: "🎓",
// //     description: "Learning management systems and platforms",
// //     projects: 30
// //   },
// //   {
// //     name: "Finance",
// //     icon: "💳",
// //     description: "Secure financial applications and fintech solutions",
// //     projects: 20
// //   },
// //   {
// //     name: "Real Estate",
// //     icon: "🏠",
// //     description: "Property management and listing platforms",
// //     projects: 35
// //   },
// //   {
// //     name: "SaaS",
// //     icon: "💻",
// //     description: "Software as a Service applications",
// //     projects: 40
// //   },
// //   {
// //     name: "Non-Profit",
// //     icon: "🤝",
// //     description: "Mission-driven digital solutions",
// //     projects: 15
// //   },
// //   {
// //     name: "Manufacturing",
// //     icon: "🏭",
// //     description: "Industrial and supply chain solutions",
// //     projects: 18
// //   }
// // ]

// // const servicePackages = [
// //   {
// //     name: "Web Starter",
// //     description: "Perfect for small businesses and startups",
// //     icon: "🚀",
// //     price: "$1,999",
// //     period: "project",
// //     popular: false,
// //     features: [
// //       "Up to 3 pages",
// //       "Responsive design",
// //       "Basic SEO",
// //       "Contact form",
// //       "2 months support"
// //     ],
// //     buttonText: "Get Started"
// //   },
// //   {
// //     name: "Business Pro",
// //     description: "Ideal for growing businesses",
// //     icon: "💼",
// //     price: "$4,999",
// //     period: "project",
// //     popular: true,
// //     features: [
// //       "Up to 10 pages",
// //       "Custom design",
// //       "Advanced SEO",
// //       "CMS integration",
// //       "E-commerce ready",
// //       "6 months support"
// //     ],
// //     buttonText: "Choose Plan"
// //   },
// //   {
// //     name: "Enterprise Plus",
// //     description: "For large organizations",
// //     icon: "🏢",
// //     price: "Custom",
// //     period: "quote",
// //     popular: false,
// //     features: [
// //       "Unlimited pages",
// //       "Custom development",
// //       "Advanced integrations",
// //       "Scalable architecture",
// //       "Priority support",
// //       "12 months support"
// //     ],
// //     buttonText: "Contact Us"
// //   }
// // ]

// // export default Services



// import React, { useEffect, useRef } from 'react'
// import {
//   motion,
//   AnimatePresence,
//   useScroll,
//   useTransform,
//   useReducedMotion,
// } from 'framer-motion'
// import { 
//   FiCode, 
//   FiSmartphone, 
//   FiCloud, 
//   FiUsers, 
//   FiZap, 
//   FiShield, 
//   FiTrendingUp,
//   FiCheckCircle,
//   FiArrowRight,
//   FiClock,
//   FiHeadphones,
//   FiLayers,
//   FiShoppingCart,
// } from 'react-icons/fi'
// import { 
//   AiOutlineProject, 
//   AiOutlineTrophy,
//   AiOutlineHeart,
//   AiOutlineCustomerService,
//   AiOutlineArrowRight,
//   AiOutlineStar,
// } from 'react-icons/ai'
// import { MdWeb, MdSecurity, MdDesignServices, MdPalette } from 'react-icons/md'
// import { FiMonitor } from 'react-icons/fi'
// import UnifiedFAQ from '../components/UnifiedFAQ'
// import TechnologiesSection from '../components/TechnologiesSection'
// import SectionHeader from '../components/ui/SectionHeader'
// import StatsGrid from '../components/ui/StatsGrid'
// import ServiceCard from '../components/ui/ServiceCard'
// import BenefitCard from '../components/ui/BenefitCard'
// import TechStack from '../components/ui/TechStack'
// import ProcessSteps from '../components/ui/ProcessSteps'
// import CTASection from '../components/ui/CTASection'

// /* ========= Vanta Waves Background (non-blocking) =========
//    Requires global window.VANTA.WAVES (and THREE) loaded before this component.
//    Kept at z-0 with pointer-events-none to avoid overlay issues on mobile. */
// function VantaWavesBackground() {
//   const vantaRef = useRef(null)
//   const vantaEffect = useRef(null)

//   useEffect(() => {
//     const init = () => {
//       if (typeof window !== 'undefined' && window.VANTA && window.VANTA.WAVES && !vantaEffect.current) {
//         vantaEffect.current = window.VANTA.WAVES({
//           el: vantaRef.current,
//           color: 0x8b5cf6,
//           backgroundColor: '#F8FAFC',
//           shininess: 50,
//           waveHeight: 20,
//           waveSpeed: 1.5,
//           zoom: 0.8,
//           mouseEase: true,
//         })
//       }
//     }

//     if (typeof window !== 'undefined' && window.VANTA) {
//       init()
//     } else {
//       const poll = setInterval(() => {
//         if (typeof window !== 'undefined' && window.VANTA) {
//           init()
//           clearInterval(poll)
//         }
//       }, 120)
//       const timeout = setTimeout(() => clearInterval(poll), 5000)
//       return () => {
//         clearInterval(poll)
//         clearTimeout(timeout)
//       }
//     }

//     return () => {
//       if (vantaEffect.current) {
//         vantaEffect.current.destroy()
//         vantaEffect.current = null
//       }
//     }
//   }, [])

//   return (
//     <div
//       ref={vantaRef}
//       className="fixed inset-0 w-full h-full z-0 pointer-events-none opacity-60"
//       style={{ minHeight: '100vh', minWidth: '100vw' }}
//       aria-hidden="true"
//     />
//   )
// }

// /* ========= Animated emoji icon helper ========= */
// const FloatEmoji = ({ children, delay = 0, reduce = false }) => {
//   if (reduce) return <span aria-hidden="true">{children}</span>
//   return (
//     <motion.span
//       aria-hidden="true"
//       animate={{ y: [0, -6, 0] }}
//       transition={{ duration: 2.4, repeat: Infinity, delay, ease: 'easeInOut' }}
//     >
//       {children}
//     </motion.span>
//   )
// }

// /* ========= Services Page ========= */
// function Services() {
//   const shouldReduceMotion = useReducedMotion()
//   const { scrollY } = useScroll()
//   const heroY = useTransform(scrollY, [0, shouldReduceMotion ? 0 : 300], [0, shouldReduceMotion ? 0 : -50])

//   return (
//     <div className="min-h-screen bg-background overflow-x-hidden w-full max-w-full relative">
//       {/* Background */}
//       <VantaWavesBackground />
//       <div className="fixed inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/50 pointer-events-none z-[1]" />

//       {/* Hero */}
//       <section className="relative min-h-screen flex items-center justify-center overflow-hidden z-10 pt-16 sm:pt-20 md:pt-24 pb-24 sm:pb-24">
//         <motion.div
//           style={{ y: heroY, willChange: 'transform' }}
//           className="relative z-20 max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center"
//         >
//           {/* Heading */}
//           <motion.h1
//             className="font-bold leading-tight
//                        text-[clamp(1.75rem,6vw,3rem)]
//                        sm:text-[clamp(2rem,5vw,3.5rem)]
//                        md:text-[clamp(2.25rem,4vw,4rem)]
//                        lg:text-[clamp(2.75rem,3.5vw,4.5rem)]
//                        xl:text-[clamp(3rem,3vw,5rem)]
//                        2xl:text-[clamp(3.5rem,2.5vw,5.5rem)]"
//             style={{ textShadow: '0 4px 8px rgba(0,0,0,0.3)' }}
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2, duration: 0.8 }}
//           >
//             <span className="block text-foreground font-black drop-shadow-lg">
//               Professional Digital Solutions
//             </span>
//             <motion.span
//               className="block bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent font-black drop-shadow-lg"
//               animate={shouldReduceMotion ? { opacity: 1 } : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
//               transition={shouldReduceMotion ? { duration: 0 } : { duration: 5, repeat: Infinity }}
//             >
//               That Drive Results
//             </motion.span>
//           </motion.h1>

//           <motion.p
//             className="mx-auto max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl
//                        text-foreground/90 font-medium leading-relaxed
//                        text-sm sm:text-base md:text-lg lg:text-xl
//                        px-2 sm:px-4 md:px-0 mb-8 sm:mb-10 md:mb-12"
//             style={{ textShadow: '0 1px 2px rgba(0,0,0,0.1)' }}
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.4, duration: 0.8 }}
//           >
//             Transform your business with our comprehensive suite of digital services. 
//             From custom web development to strategic digital marketing, we deliver 
//             enterprise-grade solutions that accelerate growth and maximize ROI.
//           </motion.p>

//           {/* Stats Row */}
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.6, duration: 0.8 }}
//             className="max-w-xs sm:max-w-2xl md:max-w-4xl mx-auto mb-8 sm:mb-10 md:mb-12"
//           >
//             <StatsGrid
//               stats={[
//                 { value: '200+', label: 'Projects Completed', icon: AiOutlineProject, description: 'Successfully Delivered' },
//                 { value: '98%', label: 'Client Satisfaction', icon: AiOutlineHeart, description: 'Happy Customers' },
//                 { value: '4.9★', label: 'Average Rating', icon: AiOutlineTrophy, description: 'Outstanding Reviews' },
//                 { value: '24/7', label: 'Project Support', icon: AiOutlineCustomerService, description: 'Ongoing Maintenance' },
//               ]}
//               cardClassName="p-3 sm:p-4 md:p-6 bg-background/80 backdrop-blur-md rounded-xl sm:rounded-2xl border border-primary/20 shadow-lg hover:shadow-xl"
//             />
//           </motion.div>

//           {/* CTA Buttons */}
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.8, duration: 0.8 }}
//             className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-2 sm:px-4 md:px-0"
//           >
//             <motion.div whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//               <a
//               href="/contact"
//                 className="relative inline-flex w-full sm:w-auto items-center
//                            px-4 sm:px-6 md:px-8 py-3 sm:py-4
//                            bg-primary text-primary-foreground rounded-lg font-bold
//                            text-sm sm:text-base md:text-lg
//                            hover:bg-primary/90 transition-all duration-200
//                            shadow-xl hover:shadow-2xl border border-primary/50 overflow-hidden group"
//               >
//                 <AnimatePresence initial={false}>
//                   {!shouldReduceMotion && (
//                     <motion.div
//                       className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
//                       initial={{ x: '-100%' }}
//                       whileInView={{ x: '100%' }}
//                       viewport={{ once: false }}
//                       transition={{ duration: 0.6 }}
//                     />
//                   )}
//                 </AnimatePresence>
//                 <span className="relative z-10 font-bold">Get Free Quote</span>
//                 <AiOutlineArrowRight className="relative z-10 ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
//               </a>
//             </motion.div>
//           </motion.div>

//           {/* Floating Accents (hidden on very small heights) */}
//           {!shouldReduceMotion && (
//             <>
//               <motion.div
//                 className="hidden sm:block absolute top-20 right-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"
//                 animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
//                 transition={{ duration: 4, repeat: Infinity }}
//               />
//               <motion.div
//                 className="hidden sm:block absolute bottom-20 left-10 w-16 h-16 bg-secondary/10 rounded-full blur-xl"
//                 animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
//                 transition={{ duration: 3, repeat: Infinity, delay: 1 }}
//               />
//             </>
//           )}
//         </motion.div>
//       </section>

//       {/* Services Overview */}
//       <section className="relative z-10 bg-background py-16 sm:py-20 md:py-24">
//         <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
//             className="text-center mb-12 sm:mb-16 md:mb-20"
//           >
//             <h2 className="text-foreground drop-shadow-sm font-black
//                            text-[clamp(1.5rem,4vw,2.5rem)]
//                            sm:text-[clamp(1.75rem,3.5vw,3rem)]
//                            md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
//               Our Services
//             </h2>
//             <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
//                           text-sm sm:text-base md:text-lg leading-relaxed">
//               Comprehensive digital solutions tailored to your business needs. 
//               From concept to deployment, we provide end-to-end services that drive growth.
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
//             {services.map((service, index) => (
//               <motion.div
//                 key={service.title}
//                 initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//               >
//                 <ServiceCard
//                   service={service}
//                   index={index}
//                   showButton={false}
//                 />
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Pricing Section */}
//       <section className="py-16 sm:py-20 md:py-24 bg-background relative z-10">
//         <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//               <motion.div
//                 initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
//             className="text-center mb-12 sm:mb-16 md:mb-20"
//           >
//             <h2 className="text-foreground drop-shadow-sm font-black
//                            text-[clamp(1.5rem,4vw,2.5rem)]
//                            sm:text-[clamp(1.75rem,3.5vw,3rem)]
//                            md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
//               Transparent Pricing
//             </h2>
//             <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
//                           text-sm sm:text-base md:text-lg">
//               Choose the perfect plan for your business needs. All plans include our standard support and maintenance.
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
//             {pricingPlans.map((plan, index) => (
//               <motion.div
//                 key={plan.name}
//                 initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }}
//                 className={`bg-card rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border ${plan.color} relative`}
//               >
//                 {plan.popular && (
//                   <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
//                     <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
//                       Most Popular
//                     </span>
//                 </div>
//                 )}
                
//                 <div className="text-center mb-6">
//                   <h3 className="text-xl sm:text-2xl font-bold mb-2">{plan.name}</h3>
//                   <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
//                   <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
//                     {plan.price}
//                     <span className="text-lg text-muted-foreground font-normal">/{plan.period}</span>
//                     </div>
//                 </div>

//                 <ul className="space-y-3 mb-8">
//                   {plan.features.map((feature, i) => (
//                     <li key={i} className="flex items-center text-sm">
//                       <FiCheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
//                       <span>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 <motion.button
//                   whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   onClick={() => window.location.href = '/contact'}
//                   className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 text-sm sm:text-base ${
//                     plan.popular
//                       ? 'bg-primary text-primary-foreground hover:bg-primary/90'
//                       : 'bg-card text-foreground border border-border hover:bg-accent'
//                   }`}
//                 >
//                   {plan.buttonText}
//                 </motion.button>
//               </motion.div>
//                   ))}
//                 </div>
//                 </div>
//       </section>

//       {/* Client Testimonials */}
//       <section className="py-16 sm:py-20 md:py-24 bg-background relative z-10">
//         <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
//             className="text-center mb-12 sm:mb-16 md:mb-20"
//           >
//             <h2 className="text-foreground drop-shadow-sm font-black
//                            text-[clamp(1.5rem,4vw,2.5rem)]
//                            sm:text-[clamp(1.75rem,3.5vw,3rem)]
//                            md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
//               What Our Clients Say
//             </h2>
//             <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
//                           text-sm sm:text-base md:text-lg">
//               Don't just take our word for it. Here's what our satisfied clients have to say about working with us.
//             </p>
//               </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
//             {testimonials.map((testimonial, index) => (
//               <motion.div
//                 key={testimonial.name}
//                 initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.02 }}
//                 className="bg-card rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-border/50"
//               >
//                 <div className="flex items-center mb-4">
//                   {[...Array(testimonial.rating)].map((_, i) => (
//                     <AiOutlineStar key={i} className="w-5 h-5 text-yellow-400 fill-current" />
//                   ))}
//                     </div>
                
//                 <blockquote className="text-foreground/90 mb-6 text-sm sm:text-base leading-relaxed">
//                   "{testimonial.content}"
//                 </blockquote>
                
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <div className="font-semibold text-foreground text-sm sm:text-base">{testimonial.name}</div>
//                     <div className="text-muted-foreground text-xs sm:text-sm">{testimonial.role}</div>
//                     <div className="text-primary text-xs font-medium">{testimonial.project}</div>
//                   </div>
//                   <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
//                     <span className="text-primary font-bold text-lg">
//                       {testimonial.name.split(' ').map(n => n[0]).join('')}
//                     </span>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Technologies We Use */}
//       <TechnologiesSection />

//       {/* Industry Solutions */}
//       <section className="py-16 sm:py-20 md:py-24 bg-background relative z-10">
//         <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
//             className="text-center mb-12 sm:mb-16 md:mb-20"
//           >
//             <h2 className="text-foreground drop-shadow-sm font-black
//                            text-[clamp(1.5rem,4vw,2.5rem)]
//                            sm:text-[clamp(1.75rem,3.5vw,3rem)]
//                            md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
//               Industry Solutions
//             </h2>
//             <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
//                           text-sm sm:text-base md:text-lg leading-relaxed">
//               Industry-specific solutions crafted with deep understanding of your sector's 
//               unique challenges and opportunities.
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
//             {industrySolutions.map((industry, index) => (
//               <motion.div
//                 key={industry.name}
//                 initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: index * 0.08 }}
//                 viewport={{ once: true }}
//                 whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.04 }}
//                 className="bg-gradient-to-br from-primary/5 to-secondary/10 rounded-xl p-4 sm:p-5 md:p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 border border-primary/20"
//               >
//                 <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">
//                   <FloatEmoji delay={(index % 4) * 0.3} reduce={!!shouldReduceMotion}>
//                     {industry.icon}
//                   </FloatEmoji>
//                 </div>
//                 <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">{industry.name}</h3>
//                 <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">{industry.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>



//       {/* Why Choose Us */}
//       <section className="py-16 sm:py-20 md:py-24 bg-background relative z-10">
//         <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
//             className="text-center mb-12 sm:mb-16 md:mb-20"
//           >
//             <h2 className="text-foreground drop-shadow-sm font-black
//                            text-[clamp(1.5rem,4vw,2.5rem)]
//                            sm:text-[clamp(1.75rem,3.5vw,3rem)]
//                            md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
//               Why Choose <span className="text-primary">AuraAI</span>?
//             </h2>
//             <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
//                           text-sm sm:text-base md:text-lg leading-relaxed">
//               We combine technical expertise with creative vision to deliver solutions 
//               that not only meet your requirements but exceed your expectations.
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
//             {whyChooseUs.map((item, index) => (
//               <BenefitCard
//                 key={item.title}
//                 benefit={item}
//                 index={index}
//               />
//             ))}
//           </div>

//         </div>
//       </section>




//       {/* FAQ */}
//       <div className="relative z-10 bg-background">
//         <UnifiedFAQ variant="default" />
//       </div>

//       {/* CTA */}
//       <CTASection
//         title="Ready to Accelerate Your Business Growth?"
//         description="Join 200+ satisfied clients who trust AuraAI for their digital transformation. Get a free consultation and discover how we can help you achieve your business goals."
//         primaryButton={{ text: "Get Free Consultation", link: "/contact" }}
//         showSecondaryButton={true}
//         secondaryButton={{ text: "View Our Portfolio", link: "/portfolio" }}
//         titleClassName="text-[clamp(1.25rem,3.5vw,2rem)] sm:text-[clamp(1.5rem,3vw,2.5rem)] md:text-[clamp(1.75rem,2.5vw,3rem)]"
//         descriptionClassName="text-sm sm:text-base md:text-lg"
//       />

//     </div>
//   )
// }

// /* ======= Data ======= */

// const whyChooseUs = [
//   {
//     title: 'Expert Team of Specialists',
//     description: 'Our team consists of 25+ certified developers, designers, and strategists with 5+ years of experience. We stay ahead of technology trends and continuously invest in professional development to deliver cutting-edge solutions.',
//     icon: FiUsers,
//     stats: '25+ Experts, 5+ Years Experience'
//   },
//   {
//     title: 'Tailored Solutions for Your Business',
//     description: 'Every project is uniquely designed to solve your specific business challenges. We conduct thorough discovery sessions to understand your goals, target audience, and requirements before crafting a custom solution.',
//     icon: FiCode,
//     stats: '100% Custom Solutions, 0% Templates'
//   },
//   {
//     title: 'Cutting-Edge Technology Stack',
//     description: 'We use the latest technologies including React, Next.js, TypeScript, Node.js, and cloud platforms to build scalable, secure, and future-ready applications that perform exceptionally.',
//     icon: FiZap,
//     stats: 'Latest Technologies, Future-Proof Architecture'
//   },
//   {
//     title: 'Rigorous Quality Assurance',
//     description: 'Our comprehensive testing process includes unit testing, integration testing, performance testing, and security audits. We maintain 99.9% code quality standards and zero-bug delivery guarantee.',
//     icon: FiShield,
//     stats: '99.9% Quality Standard, Zero-Bug Delivery'
//   },
//   {
//     title: '24/7 Premium Support',
//     description: 'Get round-the-clock technical support with our dedicated support team. We provide proactive monitoring, regular updates, and immediate assistance to ensure your systems run smoothly.',
//     icon: AiOutlineCustomerService,
//     stats: '24/7 Support, <2hr Response Time'
//   },
//   {
//     title: 'Agile Development & Fast Delivery',
//     description: 'Our proven agile methodology ensures faster delivery without compromising quality. We provide regular updates, transparent communication, and deliver projects 30% faster than industry average.',
//     icon: FiClock,
//     stats: '30% Faster Delivery, Agile Methodology'
//   }
// ]


// const techStack = [
//   { name: 'React', category: 'Frontend', icon: '⚛️' },
//   { name: 'Next.js', category: 'Framework', icon: '▲' },
//   { name: 'Node.js', category: 'Backend', icon: '🟢' },
//   { name: 'TypeScript', category: 'Language', icon: '🔷' },
//   { name: 'Tailwind CSS', category: 'Styling', icon: '🎨' },
//   { name: 'MongoDB', category: 'Database', icon: '🍃' },
//   { name: 'PostgreSQL', category: 'Database', icon: '🐘' },
//   { name: 'AWS', category: 'Cloud', icon: '☁️' },
//   { name: 'Docker', category: 'DevOps', icon: '🐳' },
//   { name: 'Git', category: 'Version Control', icon: '📦' },
//   { name: 'Figma', category: 'Design', icon: '🎨' },
//   { name: 'Vercel', category: 'Deployment', icon: '▲' },
// ]



// const services = [
//   {
//     title: 'Custom Web Development',
//     description: 'Transform your digital presence with enterprise-grade websites and web applications. We build scalable, secure, and high-performance solutions using modern technologies like React, Next.js, and TypeScript.',
//     icon: MdWeb,
//     features: ['Modern React/Next.js Development', 'Mobile-First Responsive Design', 'Advanced SEO Optimization', 'Performance & Speed Optimization', 'Enterprise Security Implementation', 'Cross-Browser Compatibility'],
//     pricing: 'Starting at $3,999',
//     timeline: '3-10 weeks',
//     category: 'Development',
//     benefits: ['300% faster load times', 'Mobile-optimized experience', 'SEO-ready structure', 'Scalable architecture']
//   },
//   {
//     title: 'E-commerce Solutions',
//     description: 'Launch and scale your online business with powerful e-commerce platforms. We create high-converting online stores with advanced features, seamless payment processing, and comprehensive analytics.',
//     icon: FiShoppingCart,
//     features: ['Multi-Payment Gateway Integration', 'Advanced Inventory Management', 'Automated Order Processing', 'Customer Account Management', 'Real-time Analytics Dashboard', 'Mobile Commerce Optimization'],
//     pricing: 'Starting at $5,999',
//     timeline: '6-16 weeks',
//     category: 'E-commerce',
//     benefits: ['40% increase in conversions', 'Seamless checkout experience', 'Real-time inventory tracking', 'Mobile-optimized shopping']
//   },
//   {
//     title: 'Custom Web Applications',
//     description: 'Build tailored software solutions that solve your unique business challenges. From CRM systems to data management platforms, we create applications that streamline operations and boost productivity.',
//     icon: FiLayers,
//     features: ['Custom Business Logic Development', 'Advanced Database Architecture', 'RESTful API Development', 'Multi-User Authentication', 'Real-time Data Synchronization', 'Third-party Integrations'],
//     pricing: 'Starting at $7,999',
//     timeline: '8-20 weeks',
//     category: 'Development',
//     benefits: ['50% reduction in manual work', 'Centralized data management', 'Automated workflows', 'Scalable infrastructure']
//   },
//   {
//     title: 'UI/UX Design Services',
//     description: 'Create exceptional user experiences that drive engagement and conversions. Our design team combines user research, creative vision, and technical expertise to deliver interfaces that users love.',
//     icon: MdDesignServices,
//     features: ['Comprehensive User Research', 'Interactive Wireframing & Prototyping', 'Modern Visual Design', 'Design System Creation', 'Usability Testing & Optimization', 'Accessibility Compliance'],
//     pricing: 'Starting at $2,499',
//     timeline: '3-8 weeks',
//     category: 'Design',
//     benefits: ['60% improvement in user engagement', 'Intuitive user experience', 'Brand-consistent design', 'Accessibility compliant']
//   },
//   {
//     title: 'Digital Marketing Solutions',
//     description: 'Accelerate your business growth with data-driven digital marketing strategies. We combine SEO, social media, content marketing, and PPC to drive qualified traffic and maximize ROI.',
//     icon: FiTrendingUp,
//     features: ['Advanced SEO & Technical Optimization', 'Social Media Strategy & Management', 'Content Marketing & Creation', 'PPC Campaign Management', 'Conversion Rate Optimization', 'Analytics & Performance Reporting'],
//     pricing: 'Starting at $1,499/month',
//     timeline: 'Ongoing',
//     category: 'Marketing',
//     benefits: ['200% increase in organic traffic', 'Higher conversion rates', 'Brand awareness growth', 'Measurable ROI']
//   },
//   {
//     title: 'Cloud Infrastructure & DevOps',
//     description: 'Ensure your applications run smoothly with enterprise-grade cloud infrastructure. We provide scalable hosting, automated deployments, and 24/7 monitoring for optimal performance.',
//     icon: FiCloud,
//     features: ['AWS/Azure Cloud Architecture', 'CI/CD Pipeline Implementation', 'Server Management & Optimization', 'Performance Monitoring & Alerting', 'Security Hardening & Compliance', 'Disaster Recovery Planning'],
//     pricing: 'Starting at $1,999',
//     timeline: '2-6 weeks',
//     category: 'Infrastructure',
//     benefits: ['99.9% uptime guarantee', 'Faster deployment cycles', 'Enhanced security', 'Cost optimization']
//   },
//   {
//     title: 'Brand Identity & Design',
//     description: 'Build a memorable brand that resonates with your audience. We create cohesive visual identities, from logo design to complete brand guidelines that strengthen your market presence.',
//     icon: MdPalette,
//     features: ['Strategic Logo Design', 'Comprehensive Brand Guidelines', 'Marketing Material Design', 'Social Media Graphics', 'Print Design & Collateral', 'Brand Strategy Consultation'],
//     pricing: 'Starting at $1,799',
//     timeline: '3-6 weeks',
//     category: 'Design',
//     benefits: ['Professional brand image', 'Consistent visual identity', 'Increased brand recognition', 'Market differentiation']
//   },
//   {
//     title: '24/7 Support & Maintenance',
//     description: 'Keep your digital assets running smoothly with our comprehensive support services. We provide proactive monitoring, regular updates, and immediate technical assistance when you need it.',
//     icon: MdSecurity,
//     features: ['24/7 Technical Support', 'Proactive Security Updates', 'Performance Monitoring & Optimization', 'Content Management & Updates', 'Backup & Disaster Recovery', 'Priority Issue Resolution'],
//     pricing: 'Starting at $399/month',
//     timeline: 'Ongoing',
//     category: 'Support',
//     benefits: ['Zero downtime guarantee', 'Proactive issue prevention', 'Regular security updates', 'Expert technical support']
//   },
// ]

// const pricingPlans = [
//   {
//     name: 'Starter',
//     description: 'Perfect for small businesses and startups looking to establish their online presence',
//     price: '$3,999',
//     period: 'one-time',
//     popular: false,
//     features: [
//       'Up to 8 pages with custom design',
//       'Mobile-first responsive layout',
//       'Advanced SEO optimization',
//       'Contact forms & lead capture',
//       '6 months technical support',
//       'Performance optimization',
//       'Basic analytics & reporting',
//       'SSL certificate included',
//       'Content management system',
//       'Social media integration'
//     ],
//     buttonText: 'Get Started',
//     color: 'border-border',
//     bestFor: 'Small businesses, startups, personal brands'
//   },
//   {
//     name: 'Professional',
//     description: 'Ideal for growing businesses that need advanced features and scalability',
//     price: '$7,999',
//     period: 'one-time',
//     popular: true,
//     features: [
//       'Up to 20 pages with custom design',
//       'Advanced branding & visual identity',
//       'Comprehensive SEO & marketing tools',
//       'E-commerce functionality',
//       '12 months priority support',
//       'Performance & speed optimization',
//       'Advanced analytics & insights',
//       'Multi-language support',
//       'API integrations',
//       'Advanced security features',
//       'Monthly performance reports',
//       'Dedicated project manager'
//     ],
//     buttonText: 'Choose Plan',
//     color: 'border-primary ring-2 ring-primary/20',
//     bestFor: 'Growing businesses, e-commerce stores, service companies'
//   },
//   {
//     name: 'Enterprise',
//     description: 'For large organizations requiring custom solutions and enterprise-grade features',
//     price: 'Custom',
//     period: 'quote',
//     popular: false,
//     features: [
//       'Unlimited pages & custom development',
//       'Complete brand strategy & design',
//       'Advanced integrations & APIs',
//       'Scalable cloud architecture',
//       '24/7 priority support',
//       '18 months comprehensive support',
//       'Dedicated account manager',
//       'Custom training & documentation',
//       'Advanced security & compliance',
//       'Multi-site management',
//       'Custom analytics dashboard',
//       'White-label solutions',
//       'SLA guarantees'
//     ],
//     buttonText: 'Contact Us',
//     color: 'border-border',
//     bestFor: 'Large enterprises, agencies, complex projects'
//   }
// ]

// const testimonials = [
//   {
//     name: 'Sarah Johnson',
//     role: 'CEO & Founder',
//     company: 'TechStart Inc.',
//     content: 'AuraAI completely transformed our digital presence. Within 6 months, our website traffic increased by 300%, conversion rates improved by 150%, and we saw a 200% increase in qualified leads. Their team\'s expertise in modern web technologies and user experience design is exceptional.',
//     rating: 5,
//     project: 'E-commerce Platform & Digital Marketing',
//     results: '300% traffic increase, 150% conversion boost',
//     industry: 'Technology Startup'
//   },
//   {
//     name: 'Michael Chen',
//     role: 'Chief Technology Officer',
//     company: 'HealthCare Plus',
//     content: 'Working with AuraAI was a game-changer for our healthcare platform. They not only understood our complex compliance requirements but delivered a secure, HIPAA-compliant solution that our patients love. The user experience is intuitive, and the performance is outstanding.',
//     rating: 5,
//     project: 'Healthcare Portal & Patient Management System',
//     results: '99.9% uptime, 40% faster patient onboarding',
//     industry: 'Healthcare'
//   },
//   {
//     name: 'Emily Rodriguez',
//     role: 'Founder & Managing Director',
//     company: 'EcoFriendly Solutions',
//     content: 'The custom web application AuraAI built for us has revolutionized our operations. We\'ve reduced manual work by 60%, improved data accuracy by 95%, and our team productivity has increased by 80%. Their understanding of our business needs and attention to detail is remarkable.',
//     rating: 5,
//     project: 'Custom Business Management System',
//     results: '60% reduction in manual work, 95% data accuracy',
//     industry: 'Environmental Services'
//   },
//   {
//     name: 'David Thompson',
//     role: 'Head of Digital Operations',
//     company: 'RetailMax',
//     content: 'AuraAI helped us launch our online store in record time with zero downtime. The platform is robust, scalable, and has helped us increase online sales by 400% in the first year. Their ongoing support and maintenance services are top-notch.',
//     rating: 5,
//     project: 'E-commerce Platform & Inventory Management',
//     results: '400% sales increase, zero downtime',
//     industry: 'Retail & E-commerce'
//   },
//   {
//     name: 'Lisa Wang',
//     role: 'Marketing Director',
//     company: 'FinanceFlow',
//     content: 'AuraAI\'s digital marketing solutions have been instrumental in our growth. Our organic traffic increased by 250%, lead generation improved by 180%, and our brand awareness has grown significantly. Their data-driven approach and ROI focus is exactly what we needed.',
//     rating: 5,
//     project: 'Digital Marketing & SEO Strategy',
//     results: '250% organic traffic, 180% lead increase',
//     industry: 'Financial Services'
//   },
//   {
//     name: 'James Mitchell',
//     role: 'Operations Director',
//     company: 'ManufacturingPro',
//     content: 'The cloud infrastructure and DevOps solutions AuraAI implemented have transformed our operations. We\'ve achieved 99.9% uptime, reduced deployment time by 70%, and our development team\'s productivity has increased by 50%. Their expertise in enterprise solutions is impressive.',
//     rating: 5,
//     project: 'Cloud Infrastructure & DevOps',
//     results: '99.9% uptime, 70% faster deployments',
//     industry: 'Manufacturing'
//   }
// ]

// const industrySolutions = [
//   { name: 'Healthcare', icon: '🏥', description: 'HIPAA-compliant solutions that improve patient care and streamline operations.' },
//   { name: 'E‑commerce', icon: '🛍️', description: 'High-converting online stores with advanced analytics and inventory management.' },
//   { name: 'Education', icon: '🎓', description: 'Interactive learning platforms that enhance student engagement and outcomes.' },
//   { name: 'Finance', icon: '💳', description: 'Secure financial applications with built-in compliance and fraud protection.' },
//   { name: 'Real Estate', icon: '🏠', description: 'Property management platforms that streamline listings and client relationships.' },
//   { name: 'SaaS', icon: '💻', description: 'Scalable subscription platforms with usage-based billing and analytics.' },
//   { name: 'Non‑Profit', icon: '🤝', description: 'Mission-driven websites that inspire action and facilitate donations.' },
//   { name: 'Manufacturing', icon: '🏭', description: 'Industrial solutions that optimize supply chains and production processes.' },
// ]





// export default Services



import React, { useEffect, useRef, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import {
  FiCode,
  FiSmartphone,
  FiCloud,
  FiUsers,
  FiZap,
  FiShield,
  FiTrendingUp,
  FiCheckCircle,
  FiArrowRight,
  FiClock,
  FiHeadphones,
  FiLayers,
  FiShoppingCart,
  FiAward,
  FiTarget,
  FiStar,
} from 'react-icons/fi'
import {
  AiOutlineProject,
  AiOutlineTrophy,
  AiOutlineHeart,
  AiOutlineCustomerService,
  AiOutlineArrowRight,
  AiOutlineStar,
} from 'react-icons/ai'
import { MdWeb, MdSecurity, MdDesignServices, MdPalette, MdSpeed } from 'react-icons/md'
import UnifiedFAQ from '../components/UnifiedFAQ'
import TechnologiesSection from '../components/TechnologiesSection'
import SectionHeader from '../components/ui/SectionHeader'
import StatsGrid from '../components/ui/StatsGrid'
import TestimonialsCarousel from '../components/TestimonialsCarousel'
import ServiceCard from '../components/ui/ServiceCard'
import BenefitCard from '../components/ui/BenefitCard'
import ProcessSteps from '../components/ui/ProcessSteps'
import CTASection from '../components/ui/CTASection'

/* ========= Vanta Waves Background ========= */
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
      className="fixed inset-0 w-full h-full z-0 pointer-events-none opacity-60"
      style={{ minHeight: '100vh', minWidth: '100vw' }}
      aria-hidden="true"
    />
  )
}



/* ========= Service Filters ========= */
const ServiceFilters = ({ activeFilter, setActiveFilter }) => {
  const categories = [
    { name: 'All', icon: '🌟', count: 8 },
    { name: 'Development', icon: '💻', count: 3 },
    { name: 'Design', icon: '🎨', count: 2 },
    { name: 'Marketing', icon: '📈', count: 1 },
    { name: 'Infrastructure', icon: '☁️', count: 1 },
    { name: 'Support', icon: '🛠️', count: 1 }
  ]
  const shouldReduceMotion = useReducedMotion()
  
  return (
    <div className="mb-8 sm:mb-12 md:mb-16">
      {/* Mobile: Horizontal scroll */}
      <div className="block sm:hidden">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map(category => (
            <motion.button
              key={category.name}
              onClick={() => setActiveFilter(category.name)}
              whileTap={{ scale: 0.95 }}
              className={`group relative flex-shrink-0 px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-300 border ${
                activeFilter === category.name 
                  ? 'bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-lg border-primary/50' 
                  : 'bg-card/80 backdrop-blur-sm text-foreground hover:bg-card border-border/50 hover:border-primary/30'
              }`}
            >
              <div className="flex items-center space-x-1.5">
                <span className="text-sm">{category.icon}</span>
                <span className="whitespace-nowrap">{category.name}</span>
                <span className={`px-1.5 py-0.5 rounded-full text-xs font-bold ${
                  activeFilter === category.name 
                    ? 'bg-primary-foreground/20 text-primary-foreground' 
                    : 'bg-primary/10 text-primary'
                }`}>
                  {category.count}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Tablet and Desktop: Grid layout */}
      <div className="hidden sm:block">
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
          {categories.map(category => (
            <motion.button
              key={category.name}
              onClick={() => setActiveFilter(category.name)}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`group relative px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 rounded-xl text-xs sm:text-sm md:text-base font-semibold transition-all duration-300 border-2 ${
                activeFilter === category.name 
                  ? 'bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-xl border-primary/50' 
                  : 'bg-card/80 backdrop-blur-sm text-foreground hover:bg-card border-border/50 hover:border-primary/30 hover:shadow-lg'
              }`}
            >
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <span className="text-sm sm:text-base md:text-lg">{category.icon}</span>
                <span className="whitespace-nowrap">{category.name}</span>
                <span className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-xs font-bold ${
                  activeFilter === category.name 
                    ? 'bg-primary-foreground/20 text-primary-foreground' 
                    : 'bg-primary/10 text-primary'
                }`}>
                  {category.count}
                </span>
              </div>
              {activeFilter === category.name && !shouldReduceMotion && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 rounded-xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ========= Portfolio Preview ========= */
const PortfolioPreview = () => {
  const shouldReduceMotion = useReducedMotion()
  
  const portfolioItems = [
    {
      title: "E-commerce Platform",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      description: "Modern online store with advanced features",
      tech: ["React", "Node.js", "MongoDB"]
    },
    {
      title: "Healthcare Dashboard",
      category: "Web Application",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      description: "HIPAA-compliant patient management system",
      tech: ["Next.js", "TypeScript", "PostgreSQL"]
    },
    {
      title: "Mobile Banking App",
      category: "Mobile Development",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop",
      description: "Secure financial mobile application",
      tech: ["React Native", "Node.js", "AWS"]
    }
  ]

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-background relative z-10">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <h2 className="text-foreground drop-shadow-sm font-black
                         text-[clamp(1.5rem,4vw,2.5rem)]
                         sm:text-[clamp(1.75rem,3.5vw,3rem)]
                         md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
            Recent Work
          </h2>
          <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
                        text-sm sm:text-base md:text-lg leading-relaxed">
            Explore some of our recent projects and see the quality of work we deliver
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div 
              key={index}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.02 }}
              className="group cursor-pointer bg-card rounded-xl border border-border shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative overflow-hidden rounded-t-xl">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4">
                  <span className="bg-primary/20 backdrop-blur-sm text-primary px-2 py-1 rounded-full text-xs font-medium">
                    {item.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.tech.map(tech => (
                    <span 
                      key={tech}
                      className="bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center text-primary font-medium text-sm group-hover:translate-x-2 transition-transform duration-300">
                  View Project
                  <FiArrowRight className="ml-2 w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <motion.a
            href="/portfolio"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            View All Projects
            <FiArrowRight className="ml-2 w-4 h-4" />
          </motion.a>
        </div>
      </div>
    </section>
  )
}


/* ========= Animated emoji icon helper ========= */
const FloatEmoji = ({ children, delay = 0, reduce = false }) => {
  if (reduce) return <span aria-hidden="true">{children}</span>
  return (
    <motion.span
      aria-hidden="true"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, delay, ease: 'easeInOut' }}
    >
      {children}
    </motion.span>
  )
}

/* ========= Main Services Component ========= */
function Services() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, shouldReduceMotion ? 0 : 300], [0, shouldReduceMotion ? 0 : -50])
  const [activeFilter, setActiveFilter] = useState('All')

  // Filter services based on active filter
  const filteredServices = activeFilter === 'All' 
    ? services 
    : services.filter(service => service.category === activeFilter)

  return (
    <div className="min-h-screen bg-background overflow-x-hidden w-full max-w-full relative">
      {/* Background */}
      <VantaWavesBackground />
      <div className="fixed inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/50 pointer-events-none z-[1]" />


      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden z-10 pt-16 sm:pt-20 md:pt-24 pb-24">
        <motion.div
          style={{ y: heroY, willChange: 'transform' }}
          className="relative z-20 max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center"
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
              Professional Digital Solutions
            </span>
            <motion.span
              className="block bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent font-black drop-shadow-lg"
              animate={shouldReduceMotion ? { opacity: 1 } : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 5, repeat: Infinity }}
            >
              That Drive Results
            </motion.span>
          </motion.h1>

          <motion.p
            className="mx-auto max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl
                       text-foreground/90 font-medium leading-relaxed
                       text-sm sm:text-base md:text-lg lg:text-xl
                       px-2 sm:px-4 md:px-0 mb-8 sm:mb-10 md:mb-12"
            style={{ textShadow: '0 1px 2px rgba(0,0,0,0.1)' }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Transform your business with our comprehensive suite of digital services. 
            From custom web development to strategic digital marketing, we deliver 
            enterprise-grade solutions that accelerate growth and maximize ROI.
          </motion.p>

          {/* Stats Row */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="max-w-xs sm:max-w-2xl md:max-w-4xl mx-auto mb-8 sm:mb-10 md:mb-12"
          >
            <StatsGrid
              stats={[
                { value: '200+', label: 'Projects Completed', icon: AiOutlineProject, description: 'Successfully Delivered' },
                { value: '98%', label: 'Client Satisfaction', icon: AiOutlineHeart, description: 'Happy Customers' },
                { value: '4.9★', label: 'Average Rating', icon: AiOutlineTrophy, description: 'Outstanding Reviews' },
                { value: '24/7', label: 'Project Support', icon: AiOutlineCustomerService, description: 'Ongoing Maintenance' },
              ]}
              cardClassName="p-3 sm:p-4 md:p-6 bg-background/80 backdrop-blur-md rounded-xl sm:rounded-2xl border border-primary/20 shadow-lg hover:shadow-xl"
            />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-2 sm:px-4 md:px-0"
          >
            <motion.div whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <a
              href="/contact"
                className="relative inline-flex w-full sm:w-auto items-center
                           px-4 sm:px-6 md:px-8 py-3 sm:py-4
                           bg-primary text-primary-foreground rounded-lg font-bold
                           text-sm sm:text-base md:text-lg
                           hover:bg-primary/90 transition-all duration-200
                           shadow-xl hover:shadow-2xl border border-primary/50 overflow-hidden group"
              >
                <AnimatePresence initial={false}>
                  {!shouldReduceMotion && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                      initial={{ x: '-100%' }}
                      whileInView={{ x: '100%' }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.6 }}
                    />
                  )}
                </AnimatePresence>
                <span className="relative z-10 font-bold">Get Free Quote</span>
                <AiOutlineArrowRight className="relative z-10 ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
            </motion.div>

            <motion.div whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <a
              href="/portfolio"
                className="inline-flex w-full sm:w-auto items-center
                           px-4 sm:px-6 md:px-8 py-3 sm:py-4
                           bg-background/80 backdrop-blur-md text-foreground rounded-lg font-bold
                           text-sm sm:text-base md:text-lg
                           hover:bg-accent transition-all duration-200
                           shadow-lg hover:shadow-xl border border-primary/30"
              >
                <FiUsers className="w-5 h-5 mr-2" />
              View Our Work
              </a>
            </motion.div>
          </motion.div>

          {/* Floating Accents */}
          {!shouldReduceMotion && (
            <>
              <motion.div
                className="hidden sm:block absolute top-20 right-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="hidden sm:block absolute bottom-20 left-10 w-16 h-16 bg-secondary/10 rounded-full blur-xl"
                animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              />
            </>
          )}
        </motion.div>
      </section>


      {/* Services Overview */}
      <section className="relative z-10 bg-gradient-to-b from-background via-background/95 to-background py-16 sm:py-20 md:py-24">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6">
              <span className="text-primary font-semibold text-sm">Our Services</span>
          </div>
            <h2 className="text-foreground drop-shadow-sm font-black
                           text-[clamp(1.5rem,4vw,2.5rem)]
                           sm:text-[clamp(1.75rem,3.5vw,3rem)]
                           md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
              Comprehensive <span className="text-primary">Digital Solutions</span>
            </h2>
            <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
                          text-sm sm:text-base md:text-lg leading-relaxed">
              Tailored digital services that transform your business. From concept to deployment, 
              we provide end-to-end solutions that drive growth and maximize ROI.
            </p>
          </motion.div>

          {/* Service Filters */}
          <ServiceFilters activeFilter={activeFilter} setActiveFilter={setActiveFilter} />

          {/* Services Grid with Enhanced Layout */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 rounded-3xl -m-4" />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 relative z-10">
              {filteredServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  layout
                  whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                  className="group"
                >
                  <ServiceCard
                    service={service}
                    index={index}
                    showButton={true}
                  />
                </motion.div>
              ))}
          </div>

            {/* Decorative Elements */}
            {!shouldReduceMotion && (
              <>
              <motion.div
                  className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-xl"
                  animate={{ 
                    scale: [1, 1.2, 1], 
                    opacity: [0.3, 0.6, 0.3] 
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute -bottom-4 -right-4 w-32 h-32 bg-secondary/10 rounded-full blur-xl"
                  animate={{ 
                    scale: [1, 1.3, 1], 
                    opacity: [0.2, 0.5, 0.2] 
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                />
              </>
            )}
          </motion.div>
          
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 md:py-24 bg-background relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className="text-foreground drop-shadow-sm font-black
                           text-[clamp(1.5rem,4vw,2.5rem)]
                           sm:text-[clamp(1.75rem,3.5vw,3rem)]
                           md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
              Why Choose <span className="text-primary">AuraAI</span>?
            </h2>
            <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
                          text-sm sm:text-base md:text-lg leading-relaxed">
              We combine technical expertise with creative vision to deliver solutions 
              that not only meet your requirements but exceed your expectations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {whyChooseUs.map((item, index) => (
              <BenefitCard
                key={item.title}
                benefit={item}
                index={index}
              />
            ))}
                    </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-16 sm:py-20 md:py-24 bg-background relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className="text-foreground drop-shadow-sm font-black
                           text-[clamp(1.5rem,4vw,2.5rem)]
                           sm:text-[clamp(1.75rem,3.5vw,3rem)]
                           md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
              What Our Clients Say
            </h2>
            <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
                          text-sm sm:text-base md:text-lg">
              Don't just take our word for it. Here's what our satisfied clients have to say about working with us.
            </p>
          </motion.div>

          <TestimonialsCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* Our Development Process */}
      <section className="py-16 sm:py-20 md:py-24 bg-background relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className="text-foreground drop-shadow-sm font-black
                           text-[clamp(1.5rem,4vw,2.5rem)]
                           sm:text-[clamp(1.75rem,3.5vw,3rem)]
                           md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
              Our Development Process
            </h2>
            <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
                          text-sm sm:text-base md:text-lg leading-relaxed">
              Our streamlined development process ensures your project is delivered 
              on time, within budget, and exceeds your expectations.
            </p>
          </motion.div>

          <ProcessSteps steps={processSteps} />
        </div>
      </section>

      {/* Technologies We Use */}
      <TechnologiesSection />

      {/* Industry Solutions */}
      <section className="py-16 sm:py-20 md:py-24 bg-background relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className="text-foreground drop-shadow-sm font-black
                           text-[clamp(1.5rem,4vw,2.5rem)]
                           sm:text-[clamp(1.75rem,3.5vw,3rem)]
                           md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
              Industry Solutions
            </h2>
            <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
                          text-sm sm:text-base md:text-lg leading-relaxed">
              Industry-specific solutions crafted with deep understanding of your sector's 
              unique challenges and opportunities.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {industrySolutions.map((industry, index) => (
              <motion.div
                key={industry.name}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.04 }}
                className="bg-gradient-to-br from-primary/5 to-secondary/10 rounded-xl p-4 sm:p-5 md:p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 border border-primary/20"
              >
                <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">
                  <FloatEmoji delay={(index % 4) * 0.3} reduce={!!shouldReduceMotion}>
                    {industry.icon}
                  </FloatEmoji>
                </div>
                <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">{industry.name}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">{industry.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <PortfolioPreview />


      {/* Pricing Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-background relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className="text-foreground drop-shadow-sm font-black
                           text-[clamp(1.5rem,4vw,2.5rem)]
                           sm:text-[clamp(1.75rem,3.5vw,3rem)]
                           md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
              Transparent Pricing
            </h2>
            <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
                          text-sm sm:text-base md:text-lg">
              Choose the perfect plan for your business needs. All plans include our standard support and maintenance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }}
                className={`bg-card rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border ${plan.color} relative`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
          </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                  <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                    {plan.price}
                    <span className="text-lg text-muted-foreground font-normal">/{plan.period}</span>
        </div>
          </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-sm">
                      <FiCheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                      <span dangerouslySetInnerHTML={{ __html: feature }} />
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.href = '/contact'}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 text-sm sm:text-base ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-card text-foreground border border-border hover:bg-accent'
                  }`}
                >
                  {plan.buttonText}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <div className="relative z-10 bg-background">
        <UnifiedFAQ variant="default" />
          </div>

      {/* CTA */}
      <CTASection
        title="Ready to Accelerate Your Business Growth?"
        description="Join 200+ satisfied clients who trust AuraAI for their digital transformation. Get a free consultation and discover how we can help you achieve your business goals."
        primaryButton={{ text: "Get Free Consultation", link: "/contact" }}
        showSecondaryButton={true}
        secondaryButton={{ text: "View Our Portfolio", link: "/portfolio" }}
        titleClassName="text-[clamp(1.25rem,3.5vw,2rem)] sm:text-[clamp(1.5rem,3vw,2.5rem)] md:text-[clamp(1.75rem,2.5vw,3rem)]"
        descriptionClassName="text-sm sm:text-base md:text-lg"
      />
    </div>
  )
}

/* ======= Data ======= */

const whyChooseUs = [
  {
    title: 'Expert Team of Specialists',
    description: 'Our team consists of 25+ certified developers, designers, and strategists with 5+ years of experience. We stay ahead of technology trends and continuously invest in professional development to deliver cutting-edge solutions.',
    icon: FiUsers,
    stats: '25+ Experts, 5+ Years Experience'
  },
  {
    title: 'Tailored Solutions for Your Business',
    description: 'Every project is uniquely designed to solve your specific business challenges. We conduct thorough discovery sessions to understand your goals, target audience, and requirements before crafting a custom solution.',
    icon: FiCode,
    stats: '100% Custom Solutions, 0% Templates'
  },
  {
    title: 'Cutting-Edge Technology Stack',
    description: 'We use the latest technologies including React, Next.js, TypeScript, Node.js, and cloud platforms to build scalable, secure, and future-ready applications that perform exceptionally.',
    icon: FiZap,
    stats: 'Latest Technologies, Future-Proof Architecture'
  },
  {
    title: 'Rigorous Quality Assurance',
    description: 'Our comprehensive testing process includes unit testing, integration testing, performance testing, and security audits. We maintain 99.9% code quality standards and zero-bug delivery guarantee.',
    icon: FiShield,
    stats: '99.9% Quality Standard, Zero-Bug Delivery'
  },
  {
    title: '24/7 Premium Support',
    description: 'Get round-the-clock technical support with our dedicated support team. We provide proactive monitoring, regular updates, and immediate assistance to ensure your systems run smoothly.',
    icon: AiOutlineCustomerService,
    stats: '24/7 Support, <2hr Response Time'
  },
  {
    title: 'Agile Development & Fast Delivery',
    description: 'Our proven agile methodology ensures faster delivery without compromising quality. We provide regular updates, transparent communication, and deliver projects 30% faster than industry average.',
    icon: FiClock,
    stats: '30% Faster Delivery, Agile Methodology'
  }
]

const processSteps = [
  {
    number: '01',
    title: 'Discovery & Strategic Planning',
    description:
      'We conduct comprehensive discovery sessions including stakeholder interviews, market research, and technical analysis. Our team creates detailed project roadmaps, user personas, and technical specifications to ensure your project aligns with business objectives.',
    deliverables: ['Project Roadmap', 'Technical Specifications', 'User Personas', 'Competitive Analysis'],
    duration: '1-2 weeks'
  },
  {
    number: '02',
    title: 'Design & User Experience',
    description:
      'Our design team creates wireframes, user flows, and interactive prototypes. We focus on user-centered design principles, accessibility, and creating intuitive experiences that drive engagement and conversions.',
    deliverables: ['Wireframes & User Flows', 'Interactive Prototypes', 'Design System', 'Usability Testing'],
    duration: '2-4 weeks'
  },
  {
    number: '03',
    title: 'Development & Quality Assurance',
    description:
      'We build your solution using modern technologies and best practices. Our development process includes continuous testing, code reviews, and performance optimization to ensure high-quality, scalable code.',
    deliverables: ['MVP Development', 'Quality Testing', 'Performance Optimization', 'Security Implementation'],
    duration: '4-12 weeks'
  },
  {
    number: '04',
    title: 'Launch & Ongoing Support',
    description:
      'We deploy your project with zero downtime and provide comprehensive training. Our ongoing support includes monitoring, maintenance, updates, and feature enhancements to ensure long-term success.',
    deliverables: ['Zero-Downtime Launch', 'User Training', 'Documentation', 'Ongoing Support'],
    duration: 'Ongoing'
  },
]

const services = [
  {
    id: 'custom-web-development',
    title: 'Custom Web Development',
    description: 'Transform your digital presence with enterprise-grade websites and web applications using modern technologies.',
    icon: MdWeb,
    features: ['React/Next.js Development', 'Mobile-First Design', 'SEO Optimization', 'Performance Optimization'],
    category: 'Development'
  },
  {
    id: 'ecommerce-solutions',
    title: 'E-commerce Solutions',
    description: 'Launch and scale your online business with powerful e-commerce platforms and seamless payment processing.',
    icon: FiShoppingCart,
    features: ['Payment Gateway Integration', 'Inventory Management', 'Order Processing', 'Analytics Dashboard'],
    category: 'Development'
  },
  {
    id: 'custom-web-applications',
    title: 'Custom Web Applications',
    description: 'Build tailored software solutions that solve your unique business challenges and boost productivity.',
    icon: FiLayers,
    features: ['Custom Business Logic', 'Database Architecture', 'API Development', 'User Authentication'],
    category: 'Development'
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design Services',
    description: 'Create exceptional user experiences that drive engagement and conversions with intuitive interfaces.',
    icon: MdDesignServices,
    features: ['User Research', 'Wireframing & Prototyping', 'Visual Design', 'Usability Testing'],
    category: 'Design'
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing Solutions',
    description: 'Accelerate your business growth with data-driven digital marketing strategies and measurable ROI.',
    icon: FiTrendingUp,
    features: ['SEO Optimization', 'Social Media Strategy', 'Content Marketing', 'PPC Campaigns'],
    category: 'Marketing'
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud Infrastructure & DevOps',
    description: 'Ensure your applications run smoothly with enterprise-grade cloud infrastructure and monitoring.',
    icon: FiCloud,
    features: ['Cloud Architecture', 'CI/CD Pipelines', 'Server Management', 'Performance Monitoring'],
    category: 'Infrastructure'
  },
  {
    id: 'brand-identity',
    title: 'Brand Identity & Design',
    description: 'Build a memorable brand that resonates with your audience through cohesive visual identities.',
    icon: MdPalette,
    features: ['Logo Design', 'Brand Guidelines', 'Marketing Materials', 'Social Media Graphics'],
    category: 'Design'
  },
  {
    id: 'support-maintenance',
    title: '24/7 Support & Maintenance',
    description: 'Keep your digital assets running smoothly with comprehensive support and proactive monitoring.',
    icon: MdSecurity,
    features: ['24/7 Technical Support', 'Security Updates', 'Performance Monitoring', 'Backup & Recovery'],
    category: 'Support'
  },
]

const pricingPlans = [
  {
    name: 'Starter',
    description: 'Perfect for small businesses and startups looking to establish their online presence',
    price: '$599',
    period: 'one-time',
    popular: false,
    features: [
      'Up to 8 pages with custom design',
      'Mobile-first responsive layout',
      'Advanced SEO optimization',
      'Contact forms & lead capture',
      '6 months technical support',
      'Performance optimization',
      'Basic analytics & reporting',
      'SSL certificate included',
      'Content management system',
      'Social media integration'
    ],
    buttonText: 'Get Started',
    color: 'border-border',
    bestFor: 'Small businesses, startups, personal brands'
  },
  {
    name: 'Professional',
    description: 'Ideal for growing businesses that need advanced features and scalability',
    price: '$1000',
    period: 'one-time',
    popular: true,
    features: [
      'Up to 20 pages with custom design',
      'Advanced branding & visual identity',
      'Comprehensive SEO & marketing tools',
      'E-commerce functionality',
      '12 months priority support',
      'Performance & speed optimization',
      'Advanced analytics & insights',
      'Multi-language support',
      'API integrations',
      'Advanced security features',
      'Monthly performance reports',
      'Dedicated project manager'
    ],
    buttonText: 'Choose Plan',
    color: 'border-primary ring-2 ring-primary/20',
    bestFor: 'Growing businesses, e-commerce stores, service companies'
  },
  {
    name: 'Enterprise',
    description: 'For large organizations requiring custom solutions and enterprise-grade features',
    price: 'Custom',
    period: 'quote',
    popular: false,
    features: [
      'Unlimited pages & custom development',
      'Complete brand strategy & design',
      'Advanced integrations & APIs',
      'Scalable cloud architecture',
      '24/7 priority support',
      '18 months comprehensive support',
      'Dedicated account manager',
      'Custom training & documentation',
      'Advanced security & compliance',
      'Multi-site management',
      'Custom analytics dashboard',
      'White-label solutions',
      'SLA guarantees'
    ],
    buttonText: 'Contact Us',
    color: 'border-border',
    bestFor: 'Large enterprises, agencies, complex projects'
  }
]


const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    company: 'TechStart Inc.',
    content: 'AuraAI completely transformed our digital presence. Within 6 months, our website traffic increased by 300%, conversion rates improved by 150%, and we saw a 200% increase in qualified leads. Their team\'s expertise in modern web technologies and user experience design is exceptional.',
    rating: 5,
    project: 'E-commerce Platform & Digital Marketing',
    results: '300% traffic increase, 150% conversion boost',
    industry: 'Technology Startup'
  },
  {
    name: 'Michael Chen',
    role: 'Chief Technology Officer',
    company: 'HealthCare Plus',
    content: 'Working with AuraAI was a game-changer for our healthcare platform. They not only understood our complex compliance requirements but delivered a secure, HIPAA-compliant solution that our patients love. The user experience is intuitive, and the performance is outstanding.',
    rating: 5,
    project: 'Healthcare Portal & Patient Management System',
    results: '99.9% uptime, 40% faster patient onboarding',
    industry: 'Healthcare'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Founder & Managing Director',
    company: 'EcoFriendly Solutions',
    content: 'The custom web application AuraAI built for us has revolutionized our operations. We\'ve reduced manual work by 60%, improved data accuracy by 95%, and our team productivity has increased by 80%. Their understanding of our business needs and attention to detail is remarkable.',
    rating: 5,
    project: 'Custom Business Management System',
    results: '60% reduction in manual work, 95% data accuracy',
    industry: 'Environmental Services'
  },
  {
    name: 'David Thompson',
    role: 'Head of Digital Operations',
    company: 'RetailMax',
    content: 'AuraAI helped us launch our online store in record time with zero downtime. The platform is robust, scalable, and has helped us increase online sales by 400% in the first year. Their ongoing support and maintenance services are top-notch.',
    rating: 5,
    project: 'E-commerce Platform & Inventory Management',
    results: '400% sales increase, zero downtime',
    industry: 'Retail & E-commerce'
  },
  {
    name: 'Lisa Wang',
    role: 'Marketing Director',
    company: 'FinanceFlow',
    content: 'AuraAI\'s digital marketing solutions have been instrumental in our growth. Our organic traffic increased by 250%, lead generation improved by 180%, and our brand awareness has grown significantly. Their data-driven approach and ROI focus is exactly what we needed.',
    rating: 5,
    project: 'Digital Marketing & SEO Strategy',
    results: '250% organic traffic, 180% lead increase',
    industry: 'Financial Services'
  },
  {
    name: 'James Mitchell',
    role: 'Operations Director',
    company: 'ManufacturingPro',
    content: 'The cloud infrastructure and DevOps solutions AuraAI implemented have transformed our operations. We\'ve achieved 99.9% uptime, reduced deployment time by 70%, and our development team\'s productivity has increased by 50%. Their expertise in enterprise solutions is impressive.',
    rating: 5,
    project: 'Cloud Infrastructure & DevOps',
    results: '99.9% uptime, 70% faster deployments',
    industry: 'Manufacturing'
  }
]

const industrySolutions = [
  { name: 'Healthcare', icon: '🏥', description: 'HIPAA-compliant solutions that improve patient care and streamline operations.' },
  { name: 'E‑commerce', icon: '🛍️', description: 'High-converting online stores with advanced analytics and inventory management.' },
  { name: 'Education', icon: '🎓', description: 'Interactive learning platforms that enhance student engagement and outcomes.' },
  { name: 'Finance', icon: '💳', description: 'Secure financial applications with built-in compliance and fraud protection.' },
  { name: 'Real Estate', icon: '🏠', description: 'Property management platforms that streamline listings and client relationships.' },
  { name: 'SaaS', icon: '💻', description: 'Scalable subscription platforms with usage-based billing and analytics.' },
  { name: 'Non‑Profit', icon: '🤝', description: 'Mission-driven websites that inspire action and facilitate donations.' },
  { name: 'Manufacturing', icon: '🏭', description: 'Industrial solutions that optimize supply chains and production processes.' },
]

export default Services
