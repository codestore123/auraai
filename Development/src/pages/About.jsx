// import { motion, useScroll, useTransform } from 'framer-motion'
// import { Link } from 'react-router-dom'
// import { AiOutlineArrowRight, AiOutlineGlobal, AiOutlineStar, AiOutlineUser, AiOutlineTrophy, AiOutlineCheckCircle, AiOutlineClockCircle, AiOutlineTeam, AiOutlineProject, AiOutlineHeart, AiOutlineCustomerService, AiOutlineTool, AiOutlineCheck } from 'react-icons/ai'
// import { FiTrendingUp, FiShield, FiCode, FiZap, FiHeart, FiAward, FiTarget, FiUsers, FiLayers, FiGlobe, FiDatabase, FiMonitor, FiSettings, FiHeadphones } from 'react-icons/fi'
// import { MdTrackChanges, MdWork, MdSchool, MdBusiness, MdWeb, MdSecurity, MdSpeed, MdSupport, MdFactory, MdEngineering } from 'react-icons/md'
// import React, { useEffect, useState, useRef } from 'react'
// import Gallery from '../components/Gallery'

// // Vanta.js Background Component
// function VantaWavesBackground() {
//   const vantaRef = useRef(null)
//   const vantaEffect = useRef(null)

//   useEffect(() => {
//     const initVanta = () => {
//       if (window.VANTA && window.VANTA.WAVES && !vantaEffect.current) {
//         vantaEffect.current = window.VANTA.WAVES({
//           el: vantaRef.current,
//           mouseControls: true,
//           touchControls: true,
//           gyroControls: false,
//           minHeight: 200.0,
//           minWidth: 200.0,
//           scale: 1.0,
//           scaleMobile: 1.0,
//           color: 0x8B5CF6,
//           backgroundColor: "#F8FAFC",
//           shininess: 50,
//           waveHeight: 20,
//           waveSpeed: 1.5,
//           zoom: 0.8,
//           mouseEase: true
//         })
//       }
//     }

//     if (window.VANTA) {
//       initVanta()
//     } else {
//       const checkVanta = setInterval(() => {
//         if (window.VANTA) {
//           initVanta()
//           clearInterval(checkVanta)
//         }
//       }, 100)
      
//       setTimeout(() => clearInterval(checkVanta), 5000)
//     }

//     return () => {
//       if (vantaEffect.current) {
//         vantaEffect.current.destroy()
//         vantaEffect.current = null
//       }
//     }
//   }, [])

//   return <div ref={vantaRef} className="fixed inset-0 w-full h-full z-0 opacity-50" style={{ minHeight: '100vh', minWidth: '100vw' }} />
// }

// function About() {
//   const { scrollY } = useScroll()
//   const heroY = useTransform(scrollY, [0, 1000], [0, 300])

//   return (
//     <div className="min-h-screen overflow-x-hidden w-full max-w-full relative">
//       {/* Vanta Waves Background */}
//       <VantaWavesBackground />

//       {/* Text Overlay for Better Contrast */}
//       <div className="fixed inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/50 pointer-events-none z-1" />
//       {/* Hero Section */}
//       <section className="relative min-h-screen flex items-center justify-center overflow-hidden z-10 pt-16 sm:pt-20 md:pt-24">
//         <motion.div 
//           style={{ y: heroY }}
//           className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center"
//         >
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="space-y-8"
//           >
        

//             {/* Main Headline with Strong Contrast */}
//             <motion.h1
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.4, duration: 0.8 }}
//               className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold leading-tight"
//             >
//               <span className="block text-foreground font-black drop-shadow-2xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
//                 Crafting Digital
//               </span>
//               <motion.span 
//                 className="block bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent font-black drop-shadow-2xl"
//                 style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}
//                 animate={{
//                   backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
//                 }}
//                 transition={{ duration: 5, repeat: Infinity }}
//               >
//                 Experiences
//               </motion.span>
//             </motion.h1>

//             {/* Enhanced Subtext with Better Readability */}
//             <motion.p
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.6, duration: 0.8 }}
//               className="text-sm sm:text-base md:text-lg lg:text-xl text-foreground max-w-xs sm:max-w-2xl md:max-w-3xl mx-auto leading-relaxed px-4 sm:px-0 font-medium drop-shadow-lg"
//               style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.4)' }}
//             >
//               We're passionate about transforming ideas into powerful digital solutions.
//               With expertise in modern web technologies, we help businesses thrive in the digital age.
//             </motion.p>

//             {/* Enhanced CTA Button */}
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.8, duration: 0.8 }}
//               className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-2 sm:px-4 md:px-0"
//             >
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <Link
//                   to="/contact"
//                   className="inline-flex items-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-lg font-bold text-sm sm:text-base md:text-lg hover:bg-primary/90 transition-all duration-200 shadow-xl hover:shadow-2xl group w-full sm:w-auto relative overflow-hidden border border-primary/50"
//                 >
//                   <motion.div
//                     className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
//                     initial={{ x: '-100%' }}
//                     whileHover={{ x: '100%' }}
//                     transition={{ duration: 0.6 }}
//                   />
//                   <span className="relative z-10 font-bold">Get Free Quote</span>
//                   <AiOutlineArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200 relative z-10" />
//                 </Link>
//               </motion.div>
//             </motion.div>

//             {/* Stats with Enhanced Contrast */}
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 1, duration: 0.8 }}
//               className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8 mt-8 sm:mt-12 md:mt-16 pt-4 sm:pt-6 md:pt-8 border-t border-border/30 px-2 sm:px-4 md:px-0 max-w-xs sm:max-w-2xl md:max-w-4xl mx-auto"
//             >
//               {[
//                 { value: "50+", label: "Projects Showcased", icon: AiOutlineProject, description: "Creative Solutions" },
//                 { value: "15+", label: "Industries Served", icon: MdFactory, description: "Diverse Sectors" },
//                 { value: "100%", label: "Client Success", icon: AiOutlineCheck, description: "Project Completion" },
//                 { value: "24/7", label: "Project Support", icon: AiOutlineCustomerService, description: "Ongoing Maintenance" }
//               ].map((stat, index) => (
//                 <motion.div
//                   key={stat.label}
//                   className="text-center cursor-pointer bg-background/80 backdrop-blur-md rounded-xl sm:rounded-lg p-3 sm:p-4 md:p-6 border border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300 group"
//                   whileHover={{ scale: 1.05, y: -5 }}
//                   transition={{ type: "spring", stiffness: 300 }}
//                 >
//                   <div className="flex justify-center mb-1 sm:mb-2 md:mb-3 group-hover:scale-110 transition-transform duration-300">
//                     <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
//                   </div>
//                   <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-primary drop-shadow-lg mb-1" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
//                     {stat.value}
//                   </div>
//                   <div className="text-xs sm:text-sm font-semibold text-foreground mb-1" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
//                     {stat.label}
//                   </div>
//                   <div className="text-xs text-muted-foreground">{stat.description}</div>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </motion.div>
//         </motion.div>

//         {/* Scroll Indicator */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1.5, duration: 1 }}
//           className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
//         >
//           <motion.div
//             animate={{ y: [0, 10, 0] }}
//             transition={{ duration: 2, repeat: Infinity }}
//             whileHover={{ scale: 1.2 }}
//             className="w-6 h-10 border-2 border-primary rounded-full flex justify-center cursor-pointer backdrop-blur-md bg-background/20"
//           >
//             <motion.div
//               animate={{ y: [0, 12, 0] }}
//               transition={{ duration: 2, repeat: Infinity }}
//               className="w-1 h-3 bg-primary rounded-full mt-2"
//             />
//           </motion.div>
//         </motion.div>
//       </section>

//       {/* Story Section */}
//       <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.8 }}
//               viewport={{ once: true }}
//             >
//               <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
//                 Our <span className="text-primary">Story</span>
//               </h2>
//               <div className="space-y-4 sm:space-y-6">
//                 <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
//                   Founded in 2019, AuraAI began as a vision to bridge the gap between
//                   innovative technology and practical business solutions. What started as
//                   a solo endeavor has grown into a dedicated team of passionate developers,
//                   designers, and digital strategists.
//                 </p>
//                 <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
//                   We believe that great technology should be accessible, reliable, and
//                   transformative. Every project we undertake is an opportunity to push
//                   boundaries and deliver exceptional results that drive real business growth.
//                 </p>
//                 <div className="flex items-center space-x-4 sm:space-x-6 pt-2 sm:pt-4">
//                   <div className="text-center">
//                     <div className="text-xl sm:text-2xl md:text-3xl font-bold text-primary">5+</div>
//                     <div className="text-xs sm:text-sm text-muted-foreground">Years Experience</div>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.8, delay: 0.2 }}
//               viewport={{ once: true }}
//               className="relative"
//             >
//               <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8">
//                 <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6">
//                   <div className="text-center p-3 sm:p-4 md:p-6 bg-card rounded-lg sm:rounded-xl shadow-sm">
//                     <FiCode className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />
//                     <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary">1000+</div>
//                     <div className="text-xs sm:text-sm text-muted-foreground">Lines of Code</div>
//                   </div>
//                   <div className="text-center p-3 sm:p-4 md:p-6 bg-card rounded-lg sm:rounded-xl shadow-sm">
//                     <FiZap className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />
//                     <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary">24/7</div>
//                     <div className="text-xs sm:text-sm text-muted-foreground">Support</div>
//                   </div>
//                   <div className="text-center p-3 sm:p-4 md:p-6 bg-card rounded-lg sm:rounded-xl shadow-sm">
//                     <AiOutlineGlobal className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />
//                     <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary">50+</div>
//                     <div className="text-xs sm:text-sm text-muted-foreground">Countries Served</div>
//                   </div>
//                   <div className="text-center p-3 sm:p-4 md:p-6 bg-card rounded-lg sm:rounded-xl shadow-sm">
//                     <AiOutlineTrophy className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />
//                     <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary">15+</div>
//                     <div className="text-xs sm:text-sm text-muted-foreground">Awards Won</div>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Mission & Values */}
//       <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="text-center mb-8 sm:mb-12 md:mb-16"
//           >
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Our Mission & Values</h2>
//             <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xs sm:max-w-2xl mx-auto">
//               What drives us and guides everything we do
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
//             {missionValues.map((item, index) => (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 whileHover={{ y: -5 }}
//                 className="bg-card rounded-xl p-4 sm:p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-border"
//               >
//                 <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
//                   <item.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
//                 </div>
//                 <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">{item.title}</h3>
//                 <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{item.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Team Section */}
//       <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="text-center mb-8 sm:mb-12 md:mb-16"
//           >
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Meet Our Team</h2>
//             <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xs sm:max-w-2xl mx-auto">
//               The talented individuals behind AuraAI's success
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
//             {team.map((member, index) => (
//               <motion.div
//                 key={member.name}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 whileHover={{ y: -5 }}
//                 className="bg-card rounded-xl p-4 sm:p-5 md:p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-border text-center"
//               >
//                 <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full mx-auto mb-3 sm:mb-4 flex items-center justify-center">
//                   <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">
//                     {member.name.split(' ').map(n => n[0]).join('')}
//                   </span>
//                 </div>
//                 <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">{member.name}</h3>
//                 <p className="text-primary font-medium mb-2 sm:mb-3 text-sm sm:text-base">{member.role}</p>
//                 <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{member.bio}</p>
//                 <div className="flex justify-center space-x-2 sm:space-x-3 mt-3 sm:mt-4">
//                   {member.skills.map((skill, i) => (
//                     <span
//                       key={i}
//                       className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-primary/5 text-primary text-xs rounded border border-primary/10"
//                     >
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Why Choose Us Section */}
//       <section className="py-12 sm:py-16 md:py-20 bg-primary text-primary-foreground relative z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="text-center mb-8 sm:mb-12 md:mb-16"
//           >
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Why Choose AuraAI?</h2>
//             <p className="text-sm sm:text-base md:text-lg opacity-90 max-w-xs sm:max-w-2xl mx-auto">
//               What makes us the perfect partner for your digital transformation
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
//             {whyChooseUs.map((item, index) => (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 className="text-center"
//               >
//                 <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
//                   <item.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary-foreground" />
//                 </div>
//                 <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">{item.title}</h3>
//                 <p className="opacity-90 text-sm sm:text-base">{item.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Technology Stack Section */}
//       <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="text-center mb-8 sm:mb-12 md:mb-16"
//           >
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Our Technology Stack</h2>
//             <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xs sm:max-w-2xl mx-auto">
//               We use cutting-edge technologies to build modern, scalable, and performant applications
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 md:gap-8">
//             {techStack.map((tech, index) => (
//               <motion.div
//                 key={tech.name}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 whileHover={{ y: -5, scale: 1.05 }}
//                 className="text-center bg-card rounded-xl p-3 sm:p-4 md:p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-border"
//               >
//                 <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4">
//                   <tech.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
//                 </div>
//                 <h3 className="font-semibold text-xs sm:text-sm">{tech.name}</h3>
//                 <p className="text-xs text-muted-foreground mt-1">{tech.category}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>


//       {/* Process Section */}
//       <section className="py-12 sm:py-16 md:py-20 bg-primary text-primary-foreground relative z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="text-center mb-8 sm:mb-12 md:mb-16"
//           >
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Our Development Process</h2>
//             <p className="text-sm sm:text-base md:text-lg opacity-90 max-w-xs sm:max-w-2xl mx-auto">
//               A proven methodology that ensures successful project delivery
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
//             {processSteps.map((step, index) => (
//               <motion.div
//                 key={step.title}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 className="text-center"
//               >
//                 <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 text-lg sm:text-xl md:text-2xl font-bold">
//                   {index + 1}
//                 </div>
//                 <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">{step.title}</h3>
//                 <p className="opacity-90 text-xs sm:text-sm leading-relaxed">{step.description}</p>
//                 <div className="mt-3 sm:mt-4">
//                   <div className="text-xs opacity-70">{step.duration}</div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Awards & Recognition Section */}
//       <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="text-center mb-8 sm:mb-12 md:mb-16"
//           >
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Awards & Recognition</h2>
//             <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xs sm:max-w-2xl mx-auto">
//               Our commitment to excellence has been recognized by industry leaders
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
//             {awards.map((award, index) => (
//               <motion.div
//                 key={award.title}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 whileHover={{ y: -5 }}
//                 className="bg-card rounded-xl p-4 sm:p-5 md:p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-border text-center"
//               >
//                 <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
//                   <award.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
//                 </div>
//                 <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">{award.title}</h3>
//                 <p className="text-primary font-medium mb-1 sm:mb-2 text-sm sm:text-base">{award.organization}</p>
//                 <p className="text-muted-foreground text-xs sm:text-sm">{award.description}</p>
//                 <div className="mt-3 sm:mt-4 text-xs text-muted-foreground">{award.year}</div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Client Success Stories Section */}
//       <section className="py-20 bg-background relative z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="text-center mb-16"
//           >
//             <h2 className="text-3xl sm:text-4xl font-bold mb-4">Client Success Stories</h2>
//             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//               Real results from our digital transformation projects
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {successStories.map((story, index) => (
//               <motion.div
//                 key={story.client}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 whileHover={{ y: -5 }}
//                 className="bg-card rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-border"
//               >
//                 <div className="flex items-center mb-4">
//                   <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
//                     <span className="text-lg font-bold text-primary">
//                       {story.client.split(' ').map(n => n[0]).join('')}
//                     </span>
//                   </div>
//                   <div>
//                     <h3 className="font-bold">{story.client}</h3>
//                     <p className="text-sm text-muted-foreground">{story.industry}</p>
//                   </div>
//                 </div>
//                 <p className="text-muted-foreground text-sm mb-4">{story.description}</p>
//                 <div className="space-y-2">
//                   {story.results.map((result, i) => (
//                     <div key={i} className="flex items-center text-sm">
//                       <AiOutlineCheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
//                       <span className="text-muted-foreground">{result}</span>
//                     </div>
//                   ))}
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Gallery Section */}
//       <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-secondary/10 relative z-10">
//         <div className="w-full px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-primary">Our Work Gallery</h2>
//             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//               Explore our portfolio through an interactive 3D gallery showcasing our latest projects and achievements
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             viewport={{ once: true }}
//             className="w-full"
//           >
//             <Gallery />
//           </motion.div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 bg-background relative z-10">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-3xl sm:text-4xl font-bold mb-6">
//               Ready to Work With Us?
//             </h2>
//             <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
//               Let's discuss your project and see how we can help bring your vision to life.
//               We're excited to work with you!
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <Link
//                   to="/contact"
//                   className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-lg"
//                 >
//                   Get In Touch
//                   <AiOutlineArrowRight className="ml-2 w-5 h-5" />
//                 </Link>
//               </motion.div>
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <Link
//                   to="/portfolio"
//                   className="inline-flex items-center px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
//                 >
//                   View Our Work
//                 </Link>
//               </motion.div>
//             </div>
//           </motion.div>
//         </div>
//       </section>


      
//     </div>
//   )
// }

// const missionValues = [
//   {
//     title: "Innovation First",
//     description: "We stay ahead of technology trends to deliver cutting-edge solutions that provide a competitive advantage.",
//     icon: FiZap
//   },
//   {
//     title: "Client-Centric Approach",
//     description: "Your success is our success. We work closely with you throughout the entire development process to ensure satisfaction.",
//     icon: AiOutlineUser
//   },
//   {
//     title: "Quality Excellence",
//     description: "We never compromise on quality. Every line of code, every design element is crafted with precision and attention to detail.",
//     icon: AiOutlineTrophy
//   },
//   {
//     title: "Reliable Partnership",
//     description: "We're not just a vendor, we're your long-term technology partner committed to your continued success and growth.",
//     icon: FiShield
//   },
//   {
//     title: "Continuous Learning",
//     description: "Technology evolves rapidly, and so do we. We continuously learn and adapt to provide the best solutions possible.",
//     icon: FiTrendingUp
//   },
//   {
//     title: "Passionate Team",
//     description: "Our team is passionate about what we do. This passion translates into exceptional results and memorable experiences.",
//     icon: FiHeart
//   }
// ]

// const team = [
//   {
//     name: "Alex Chen",
//     role: "Founder & CEO",
//     bio: "Visionary leader with 5+ years of experience in web development and digital strategy. Passionate about creating innovative solutions.",
//     skills: ["Leadership", "Strategy", "React", "Node.js"]
//   },
//   {
//     name: "Sarah Johnson",
//     role: "Lead Developer",
//     bio: "Full-stack developer specializing in modern web technologies. Expert in React, Node.js, and cloud architecture.",
//     skills: ["React", "Node.js", "AWS", "TypeScript"]
//   },
//   {
//     name: "Mike Chen",
//     role: "UI/UX Designer",
//     bio: "Creative designer focused on user-centered design principles. Transforms complex ideas into beautiful, intuitive interfaces.",
//     skills: ["Figma", "Adobe XD", "Prototyping", "Design Systems"]
//   }
// ]

// const whyChooseUs = [
//   {
//     title: "Proven Track Record",
//     description: "Successful projects delivered with high satisfaction rates.",
//     icon: AiOutlineTrophy
//   },
//   {
//     title: "Modern Technology Stack",
//     description: "Latest technologies and frameworks for scalable, future-proof solutions.",
//     icon: FiCode
//   },
//   {
//     title: "Agile Development",
//     description: "Flexible, iterative approach ensuring transparency and timely delivery.",
//     icon: MdTrackChanges
//   },
//   {
//     title: "24/7 Support",
//     description: "Round-the-clock technical support and maintenance services.",
//     icon: FiShield
//   }
// ]

// const techStack = [
//   { name: "React", category: "Frontend", icon: FiCode },
//   { name: "Node.js", category: "Backend", icon: FiZap },
//   { name: "TypeScript", category: "Language", icon: FiLayers },
//   { name: "Next.js", category: "Framework", icon: FiGlobe },
//   { name: "MongoDB", category: "Database", icon: FiTarget },
//   { name: "AWS", category: "Cloud", icon: FiShield },
//   { name: "Docker", category: "DevOps", icon: FiCode },
//   { name: "GraphQL", category: "API", icon: FiLayers },
//   { name: "PostgreSQL", category: "Database", icon: FiTarget },
//   { name: "Redis", category: "Cache", icon: FiZap },
//   { name: "Kubernetes", category: "Orchestration", icon: FiShield },
//   { name: "Figma", category: "Design", icon: FiCode }
// ]

// const processSteps = [
//   {
//     title: "Discovery & Planning",
//     description: "We start by understanding your business goals, target audience, and technical requirements through detailed consultation and research.",
//     duration: "1-2 weeks"
//   },
//   {
//     title: "Design & Prototyping",
//     description: "Our design team creates wireframes, mockups, and interactive prototypes to visualize your project before development begins.",
//     duration: "2-3 weeks"
//   },
//   {
//     title: "Development & Testing",
//     description: "Our developers build your solution using agile methodology with regular testing, code reviews, and quality assurance.",
//     duration: "4-8 weeks"
//   },
//   {
//     title: "Launch & Support",
//     description: "We deploy your project, provide training, and offer ongoing support to ensure everything runs smoothly.",
//     duration: "Ongoing"
//   }
// ]

// const awards = [
//   {
//     title: "Best Web Development Agency",
//     organization: "TechCrunch Awards",
//     description: "Recognized for outstanding innovation in web development and client satisfaction.",
//     year: "2023",
//     icon: FiAward
//   },
//   {
//     title: "Excellence in Digital Solutions",
//     organization: "Webby Awards",
//     description: "Awarded for exceptional user experience design and technical implementation.",
//     year: "2023",
//     icon: AiOutlineTrophy
//   },
//   {
//     title: "Top Developer Team",
//     organization: "Clutch.co",
//     description: "Ranked among the top 1% of development agencies globally for quality and reliability.",
//     year: "2022",
//     icon: FiUsers
//   }
// ]

// const successStories = [
//   {
//     client: "TechCorp Solutions",
//     industry: "Technology Consulting",
//     description: "Complete digital transformation including website redesign, e-commerce platform, and mobile app development.",
//     results: [
//       "300% increase in website traffic",
//       "40% boost in lead generation",
//       "50% improvement in user engagement"
//     ]
//   },
//   {
//     client: "FashionHub",
//     industry: "E-commerce",
//     description: "Built a comprehensive e-commerce platform with advanced features like AR try-on and personalized recommendations.",
//     results: [
//       "200% increase in online sales",
//       "60% improvement in conversion rate",
//       "90% customer satisfaction score"
//     ]
//   },
//   {
//     client: "HealthTrack Pro",
//     industry: "Healthcare Technology",
//     description: "Developed a health monitoring dashboard with real-time data visualization and patient management system.",
//     results: [
//       "250% increase in user engagement",
//       "45% reduction in patient wait times",
//       "99.9% uptime achievement"
//     ]
//   }
// ]

// export default About



import React, { useEffect, useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  AiOutlineArrowRight,
  AiOutlineGlobal,
  AiOutlineUser,
  AiOutlineTrophy,
  AiOutlineCheckCircle,
  AiOutlineCustomerService,
  AiOutlineProject,
  AiOutlineCheck,
} from 'react-icons/ai'
import {
  FiTrendingUp,
  FiShield,
  FiCode,
  FiZap,
  FiHeart,
  FiAward,
  FiUsers,
  FiLayers,
  FiGlobe,
  FiTarget,
} from 'react-icons/fi'
import {
  MdTrackChanges,
  MdFactory,
} from 'react-icons/md'
import Gallery from '../components/Gallery'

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

function About() {
  const { scrollY } = useScroll()
  const shouldReduceMotion = useReducedMotion()

  // Subtle parallax for hero content; disabled when reduced motion is on
  const heroY = useTransform(
    scrollY,
    [0, shouldReduceMotion ? 0 : 800],
    [0, shouldReduceMotion ? 0 : 300]
  )

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Background layers */}
      <VantaWavesBackground />
      <div className="fixed inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/40 pointer-events-none z-[12]" />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden z-10 pt-16 sm:pt-20 md:pt-24 pb-28 sm:pb-24">
        <motion.div
          style={{ y: heroY, willChange: 'transform' }}
          className="relative z-20 max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Headline */}
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-bold leading-tight
                         text-[clamp(1.75rem,6vw,3rem)]
                         sm:text-[clamp(2rem,5vw,3.5rem)]
                         md:text-[clamp(2.25rem,4vw,4rem)]
                         lg:text-[clamp(2.75rem,3.5vw,4.5rem)]
                         xl:text-[clamp(3rem,3vw,5rem)]
                         2xl:text-[clamp(3.5rem,2.5vw,5.5rem)]"
            >
              <span
                className="block text-foreground font-black drop-shadow-2xl"
                style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}
              >
                Crafting Digital
              </span>
              <motion.span
                className="block bg-gradient-to-r from-primary via-primary/90 to-primary/80 bg-clip-text text-transparent font-black drop-shadow-2xl"
                style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }
                }
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 5, repeat: Infinity }}
              >
                Experiences
              </motion.span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-foreground max-w-xs sm:max-w-2xl md:max-w-3xl mx-auto leading-relaxed px-4 sm:px-0 font-medium drop-shadow-lg
                         text-sm sm:text-base md:text-lg lg:text-xl"
              style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.4)' }}
            >
              We're passionate about transforming ideas into powerful digital solutions with modern web technologies that scale beautifully across devices.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-2 sm:px-4 md:px-0"
            >
              <motion.div whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-lg font-bold
                             text-sm sm:text-base md:text-lg hover:bg-primary/90 transition-all duration-200 shadow-xl hover:shadow-2xl group w-full sm:w-auto relative overflow-hidden border border-primary/50"
                >
                  {!shouldReduceMotion && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 font-bold">Get Free Quote</span>
                  <AiOutlineArrowRight className="ml-2 w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8 mt-8 sm:mt-12 md:mt-16 pt-4 sm:pt-6 md:pt-8 border-t border-border/30 px-2 sm:px-4 md:px-0 max-w-xs sm:max-w-2xl md:max-w-4xl mx-auto"
            >
              {[
                { value: '50+', label: 'Projects Showcased', icon: AiOutlineProject, description: 'Creative Solutions' },
                { value: '15+', label: 'Industries Served', icon: MdFactory, description: 'Diverse Sectors' },
                { value: '100%', label: 'Client Success', icon: AiOutlineCheck, description: 'Project Completion' },
                { value: '24/7', label: 'Project Support', icon: AiOutlineCustomerService, description: 'Ongoing Maintenance' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center cursor-pointer bg-background/90 backdrop-blur-md rounded-xl sm:rounded-lg p-3 sm:p-4 md:p-6 border border-primary/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-primary/40"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="flex justify-center mb-1 sm:mb-2 md:mb-3">
                    <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
                  </div>
                  <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-primary drop-shadow-lg mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-foreground mb-1">
                    {stat.label}
                  </div>
                  <div className="text-xs text-muted-foreground">{stat.description}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator (hidden on mobile, non-blocking) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none hidden md:flex"
          aria-hidden="true"
        >
          {!shouldReduceMotion && (
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-primary rounded-full flex justify-center backdrop-blur-md bg-background/20"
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

      {/* Story */}
      <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
                Our <span className="text-primary font-black">Story</span>
              </h2>
              <div className="space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                  Founded in 2019, AuraAI grew from a solo vision into a multidisciplinary team delivering practical business outcomes with modern web technologies.
                </p>
                <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                  Our approach prioritizes reliability, accessibility, and measurable impact through iterative delivery and continuous feedback loops.
                </p>
                <div className="flex items-center space-x-4 sm:space-x-6 pt-2 sm:pt-4">
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl md:text-3xl font-bold text-primary">5+</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Years Experience</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-secondary/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-primary/20">
                <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                  <div className="text-center p-3 sm:p-4 md:p-6 bg-card/80 backdrop-blur-sm rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-primary/10">
                    <FiCode className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />
                    <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary">50+</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Projects Delivered</div>
                  </div>
                  <div className="text-center p-3 sm:p-4 md:p-6 bg-card/80 backdrop-blur-sm rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-primary/10">
                    <FiZap className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />
                    <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary">100%</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Client Satisfaction</div>
                  </div>
                  <div className="text-center p-3 sm:p-4 md:p-6 bg-card/80 backdrop-blur-sm rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-primary/10">
                    <AiOutlineGlobal className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />
                    <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary">15+</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Industries Served</div>
                  </div>
                  <div className="text-center p-3 sm:p-4 md:p-6 bg-card/80 backdrop-blur-sm rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-primary/10">
                    <AiOutlineTrophy className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-primary mx-auto mb-2 sm:mb-3 md:mb-4" />
                    <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary">5+</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Years Experience</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12 md:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              Our <span className="text-primary">Mission</span> & <span className="text-primary">Values</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xs sm:max-w-2xl mx-auto">
              Principles that guide decisions and execution at every stage of delivery.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {missionValues.map((item, index) => (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                className="bg-card/90 backdrop-blur-sm rounded-xl p-4 sm:p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-primary/20 hover:border-primary/40"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
                  <item.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-foreground">{item.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12 md:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              Meet Our <span className="text-primary">Team</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xs sm:max-w-2xl mx-auto">
              The people and skills enabling consistent delivery and support.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                className="bg-card/90 backdrop-blur-sm rounded-xl p-4 sm:p-5 md:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-primary/20 hover:border-primary/40 text-center"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-primary/30 to-primary/10 rounded-full mx-auto mb-3 sm:mb-4 flex items-center justify-center border border-primary/20">
                  <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">
                    {member.name.split(' ').map((n) => n).join('')}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2 text-foreground">{member.name}</h3>
                <p className="text-primary font-medium mb-2 sm:mb-3 text-sm sm:text-base">{member.role}</p>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{member.bio}</p>
                <div className="flex justify-center space-x-2 sm:space-x-3 mt-3 sm:mt-4">
                  {member.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-primary/5 text-primary text-xs rounded border border-primary/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 sm:py-16 md:py-20 bg-primary text-primary-foreground relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12 md:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Why Choose AuraAI?</h2>
            <p className="text-sm sm:text-base md:text-lg opacity-90 max-w-xs sm:max-w-2xl mx-auto">
              Differentiators focused on outcomes, transparency, and support.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <item.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary-foreground" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">{item.title}</h3>
                <p className="opacity-90 text-sm sm:text-base">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-12 sm:py-16 md:py-20 bg-background relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12 md:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Our Technology Stack</h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xs sm:max-w-2xl mx-auto">
              A modern stack ensures performance, scalability, and maintainability across screens.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 md:gap-8">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.05 }}
                className="text-center bg-card rounded-xl p-3 sm:p-4 md:p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-border"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4">
                  <tech.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-xs sm:text-sm">{tech.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{tech.category}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-12 sm:py-16 md:py-20 bg-primary text-primary-foreground relative z-10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12 md:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Our Development Process</h2>
            <p className="text-sm sm:text-base md:text-lg opacity-90 max-w-xs sm:max-w-2xl mx-auto">
              An iterative, transparent flow aligning scope, timing, and quality.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 text-lg sm:text-xl md:text-2xl font-bold">
                  {index + 1}
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">{step.title}</h3>
                <p className="opacity-90 text-xs sm:text-sm leading-relaxed">{step.description}</p>
                <div className="mt-3 sm:mt-4">
                  <div className="text-xs opacity-70">{step.duration}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Gallery */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-secondary/10 relative z-10">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-primary">Our Work Gallery</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore recent highlights in an interactive gallery experience.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-full"
          >
            <Gallery />
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to Work With Us?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss the roadmap and create something exceptional together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-lg"
                >
                  Get In Touch
                  <AiOutlineArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                >
                  View Our Work
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

/* ==== Data ==== */
const missionValues = [
  { title: 'Innovation First', description: 'We leverage cutting-edge technologies and modern frameworks to build solutions that give our clients a competitive edge in their markets.', icon: FiZap },
  { title: 'Client-Centric Approach', description: 'Every project is tailored to your specific needs. We maintain transparent communication and involve you in every decision throughout the development process.', icon: AiOutlineUser },
  { title: 'Quality Excellence', description: 'We follow industry best practices, conduct thorough testing, and maintain high code standards to ensure reliable, scalable, and maintainable solutions.', icon: AiOutlineTrophy },
  { title: 'Reliable Partnership', description: 'We build long-term relationships with our clients, providing ongoing support, maintenance, and evolution of their digital solutions.', icon: FiShield },
  { title: 'Continuous Learning', description: 'Our team stays current with the latest technologies and industry trends to deliver modern, future-proof solutions.', icon: FiTrendingUp },
  { title: 'Passionate Team', description: 'Our developers and designers are passionate about creating exceptional digital experiences that drive real business results.', icon: FiHeart },
]

const team = [
  { name: 'Alex Chen', role: 'Founder & CEO', bio: 'Strategic leader with 5+ years in digital transformation. Drives innovation and ensures client success through technical excellence and business acumen.', skills: ['Strategic Planning', 'Business Development', 'React', 'Node.js'] },
  { name: 'Sarah Johnson', role: 'Lead Developer', bio: 'Senior full-stack engineer specializing in scalable web applications. Expert in modern JavaScript frameworks, cloud architecture, and performance optimization.', skills: ['React', 'Node.js', 'AWS', 'TypeScript'] },
  { name: 'Mike Chen', role: 'UI/UX Designer', bio: 'Creative director focused on user experience design. Transforms complex business requirements into intuitive, accessible, and visually compelling interfaces.', skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'] },
]

const whyChooseUs = [
  { title: 'Proven Track Record', description: '50+ successful projects delivered with 100% client satisfaction and on-time delivery.', icon: AiOutlineTrophy },
  { title: 'Modern Technology Stack', description: 'We use cutting-edge technologies like React, Node.js, and cloud platforms to build scalable, future-proof solutions.', icon: FiCode },
  { title: 'Agile Development', description: 'Our iterative approach ensures transparency, regular updates, and the ability to adapt to changing requirements.', icon: MdTrackChanges },
  { title: 'Dedicated Support', description: 'Comprehensive post-launch support and maintenance to keep your digital solutions running smoothly.', icon: FiShield },
]

const techStack = [
  { name: 'React', category: 'Frontend', icon: FiCode },
  { name: 'Node.js', category: 'Backend', icon: FiZap },
  { name: 'TypeScript', category: 'Language', icon: FiLayers },
  { name: 'Next.js', category: 'Framework', icon: FiGlobe },
  { name: 'MongoDB', category: 'Database', icon: FiTarget },
  { name: 'AWS', category: 'Cloud', icon: FiShield },
  { name: 'Docker', category: 'DevOps', icon: FiCode },
  { name: 'GraphQL', category: 'API', icon: FiLayers },
  { name: 'PostgreSQL', category: 'Database', icon: FiTarget },
  { name: 'Redis', category: 'Cache', icon: FiZap },
  { name: 'Kubernetes', category: 'Orchestration', icon: FiShield },
  { name: 'Figma', category: 'Design', icon: FiCode },
]

const processSteps = [
  { title: 'Discovery & Planning', description: 'We analyze your business goals, target audience, and technical requirements through detailed consultations and market research.', duration: '1-2 weeks' },
  { title: 'Design & Prototyping', description: 'Our team creates user-centered designs and interactive prototypes to ensure optimal user experience before development begins.', duration: '2-3 weeks' },
  { title: 'Development & Testing', description: 'We build your solution using modern technologies, following best practices with continuous testing and quality assurance.', duration: '4-8 weeks' },
  { title: 'Launch & Support', description: 'We deploy your solution and provide ongoing maintenance, updates, and technical support to ensure long-term success.', duration: 'Ongoing' },
]


export default About
