// import React from 'react'
// import { motion } from 'framer-motion'
// import { useReducedMotion } from 'framer-motion'
// import { 
//   SiReact, 
//   SiNextdotjs, 
//   SiVuedotjs, 
//   SiAngular, 
//   SiNodedotjs, 
//   SiExpress, 
//   SiPython, 
//   SiDjango, 
//   SiMongodb, 
//   SiPostgresql, 
//   SiMysql, 
//   SiRedis, 
//   SiAmazonwebservices, 
//   SiDocker, 
//   SiKubernetes, 
//   SiGit, 
//   SiTypescript, 
//   SiJavascript, 
//   SiHtml5, 
//   SiCss3, 
//   SiSass, 
//   SiTailwindcss, 
//   SiFigma, 
//   SiAdobephotoshop, 
//   SiAdobeillustrator 
// } from 'react-icons/si'

// const TechStackCarousel = () => {
//   const shouldReduceMotion = useReducedMotion()

//   // Tech Stack data with proper SVG icons
//   const techStack = [
//     { name: 'React', icon: SiReact, color: 'text-blue-500', category: 'Frontend' },
//     { name: 'Next.js', icon: SiNextdotjs, color: 'text-gray-900', category: 'Framework' },
//     { name: 'Vue.js', icon: SiVuedotjs, color: 'text-green-500', category: 'Frontend' },
//     { name: 'Angular', icon: SiAngular, color: 'text-red-500', category: 'Frontend' },
//     { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-600', category: 'Backend' },
//     { name: 'Express', icon: SiExpress, color: 'text-gray-700', category: 'Backend' },
//     { name: 'Python', icon: SiPython, color: 'text-yellow-500', category: 'Backend' },
//     { name: 'Django', icon: SiDjango, color: 'text-green-700', category: 'Backend' },
//     { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600', category: 'Database' },
//     { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-blue-600', category: 'Database' },
//     { name: 'MySQL', icon: SiMysql, color: 'text-orange-500', category: 'Database' },
//     { name: 'Redis', icon: SiRedis, color: 'text-red-500', category: 'Database' },
//     { name: 'AWS', icon: SiAmazonwebservices, color: 'text-orange-500', category: 'Cloud' },
//     { name: 'Docker', icon: SiDocker, color: 'text-blue-500', category: 'DevOps' },
//     { name: 'Kubernetes', icon: SiKubernetes, color: 'text-blue-600', category: 'DevOps' },
//     { name: 'Git', icon: SiGit, color: 'text-orange-600', category: 'Version Control' },
//     { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600', category: 'Language' },
//     { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-500', category: 'Language' },
//     { name: 'HTML5', icon: SiHtml5, color: 'text-orange-500', category: 'Markup' },
//     { name: 'CSS3', icon: SiCss3, color: 'text-blue-500', category: 'Styling' },
//     { name: 'Sass', icon: SiSass, color: 'text-pink-500', category: 'Styling' },
//     { name: 'Tailwind', icon: SiTailwindcss, color: 'text-cyan-500', category: 'Styling' },
//     { name: 'Figma', icon: SiFigma, color: 'text-purple-500', category: 'Design' },
//     { name: 'Photoshop', icon: SiAdobephotoshop, color: 'text-blue-400', category: 'Design' },
//     { name: 'Illustrator', icon: SiAdobeillustrator, color: 'text-orange-500', category: 'Design' }
//   ]

//   // Split tech stack into two arrays for dual direction
//   const leftTechStack = techStack.slice(0, Math.ceil(techStack.length / 2))
//   const rightTechStack = techStack.slice(Math.ceil(techStack.length / 2))
  
//   // Create infinite scroll arrays with proper duplication
//   const createInfiniteArray = (arr) => [...arr, ...arr, ...arr, ...arr, ...arr]
//   const leftTechStackInfinite = createInfiniteArray(leftTechStack)
//   const rightTechStackInfinite = createInfiniteArray(rightTechStack)

//   // Fallback animation using Framer Motion if CSS animations don't work
//   const leftAnimation = shouldReduceMotion ? {} : { 
//     x: [0, -100 * leftTechStack.length],
//     transition: {
//       duration: 20,
//       repeat: Infinity,
//       ease: "linear"
//     }
//   }

//   const rightAnimation = shouldReduceMotion ? {} : { 
//     x: [0, 100 * rightTechStack.length],
//     transition: {
//       duration: 25,
//       repeat: Infinity,
//       ease: "linear"
//     }
//   }

//   return (
//     <section className="relative z-10 bg-background py-16 sm:py-20 md:py-24 overflow-hidden">
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-5">
//         <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]" />
//       </div>

//       <div className="mx-auto max-w-[90rem] px-4 sm:px-6 md:px-8 lg:px-12 relative">
//         <motion.div
//           initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
//           className="text-center mb-12 sm:mb-16 md:mb-20"
//         >
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             viewport={{ once: true }}
//             className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 rounded-2xl mb-6"
//           >
//             <div className="text-3xl sm:text-4xl">⚡</div>
//           </motion.div>
          
//           <h2 className="text-foreground drop-shadow-sm font-black
//                          text-[clamp(1.5rem,4vw,2.5rem)]
//                          sm:text-[clamp(1.75rem,3.5vw,3rem)]
//                          md:text-[clamp(2rem,3vw,3.5rem)] mb-4 sm:mb-6">
//             Our Tech Stack
//           </h2>
//           <p className="mx-auto max-w-xs sm:max-w-2xl text-foreground/80 font-medium
//                         text-sm sm:text-base md:text-lg leading-relaxed">
//             We use cutting-edge technologies and modern frameworks 
//             to build fast, secure, and scalable web applications
//           </p>
//         </motion.div>

//         {/* Dual Direction Carousel */}
//         <div className="space-y-6 sm:space-y-8">
//           {/* Left moving row */}
//           <div className="relative overflow-hidden">
//             <motion.div 
//               className="flex gap-6 sm:gap-8 items-center"
//               animate={leftAnimation}
//               style={{
//                 width: 'max-content'
//               }}
//             >
//               {/* Infinite tech stack for seamless loop */}
//               {leftTechStackInfinite.map((tech, index) => (
//                 <motion.div
//                   key={`left-${tech.name}-${index}`}
//                   className="flex-shrink-0 flex flex-col items-center justify-center
//                              w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32
//                              bg-card/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl
//                              border border-border/50 shadow-lg hover:shadow-2xl
//                              transition-all duration-500 group cursor-pointer
//                              hover:border-primary/30 hover:bg-card/90"
//                   whileHover={shouldReduceMotion ? undefined : { 
//                     scale: 1.05, 
//                     y: -8,
//                     rotateY: 5,
//                     transition: { duration: 0.3 }
//                   }}
//                   whileTap={{ scale: 0.95 }}
//                 >
//                   <motion.div 
//                     className={`text-4xl sm:text-5xl md:text-6xl mb-2 group-hover:scale-110 transition-all duration-300 ${tech.color}`}
//                     whileHover={shouldReduceMotion ? undefined : { 
//                       rotate: [0, -10, 10, 0],
//                       transition: { duration: 0.6 }
//                     }}
//                   >
//                     <tech.icon />
//                   </motion.div>
//                   <span className="text-xs sm:text-sm font-semibold text-foreground/70 group-hover:text-foreground transition-colors duration-300">
//                     {tech.name}
//                   </span>
//                 </motion.div>
//               ))}
//             </motion.div>
            
//             {/* Enhanced gradient overlays */}
//             <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-32 bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
//             <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-32 bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />
//           </div>

//           {/* Right moving row */}
//           <div className="relative overflow-hidden">
//             <motion.div 
//               className="flex gap-6 sm:gap-8 items-center"
//               animate={rightAnimation}
//               style={{
//                 width: 'max-content'
//               }}
//             >
//               {/* Infinite tech stack for seamless loop */}
//               {rightTechStackInfinite.map((tech, index) => (
//                 <motion.div
//                   key={`right-${tech.name}-${index}`}
//                   className="flex-shrink-0 flex flex-col items-center justify-center
//                              w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32
//                              bg-card/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl
//                              border border-border/50 shadow-lg hover:shadow-2xl
//                              transition-all duration-500 group cursor-pointer
//                              hover:border-primary/30 hover:bg-card/90"
//                   whileHover={shouldReduceMotion ? undefined : { 
//                     scale: 1.05, 
//                     y: -8,
//                     rotateY: -5,
//                     transition: { duration: 0.3 }
//                   }}
//                   whileTap={{ scale: 0.95 }}
//                 >
//                   <motion.div 
//                     className={`text-4xl sm:text-5xl md:text-6xl mb-2 group-hover:scale-110 transition-all duration-300 ${tech.color}`}
//                     whileHover={shouldReduceMotion ? undefined : { 
//                       rotate: [0, 10, -10, 0],
//                       transition: { duration: 0.6 }
//                     }}
//                   >
//                     <tech.icon />
//                   </motion.div>
//                   <span className="text-xs sm:text-sm font-semibold text-foreground/70 group-hover:text-foreground transition-colors duration-300">
//                     {tech.name}
//                   </span>
//                 </motion.div>
//               ))}
//             </motion.div>
            
//             {/* Enhanced gradient overlays */}
//             <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-32 bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
//             <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-32 bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />
//           </div>
//         </div>

//         {/* Stats Section */}
//         <motion.div
//           initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.4 }}
//           viewport={{ once: true }}
//           className="mt-16 sm:mt-20 text-center"
//         >
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
//             {[
//               { label: 'Technologies', value: '25+', icon: '⚡' },
//               { label: 'Years Experience', value: '5+', icon: '🚀' },
//               { label: 'Projects Built', value: '200+', icon: '💻' },
//               { label: 'Client Satisfaction', value: '98%', icon: '⭐' }
//             ].map((stat, index) => (
//               <motion.div
//                 key={stat.label}
//                 className="text-center p-4 sm:p-6 bg-card/60 backdrop-blur-sm rounded-xl border border-border/30"
//                 whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.02 }}
//                 transition={{ type: 'spring', stiffness: 300 }}
//               >
//                 <div className="text-2xl sm:text-3xl mb-2">{stat.icon}</div>
//                 <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">{stat.value}</div>
//                 <div className="text-xs sm:text-sm text-foreground/70 font-medium">{stat.label}</div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   )
// }

// export default TechStackCarousel
import React from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'
import { 
  SiReact, 
  SiNextdotjs, 
  SiVuedotjs, 
  SiAngular, 
  SiNodedotjs, 
  SiExpress, 
  SiPython, 
  SiDjango, 
  SiMongodb, 
  SiPostgresql, 
  SiMysql, 
  SiRedis, 
  SiAmazonwebservices, 
  SiDocker, 
  SiKubernetes, 
  SiGit, 
  SiTypescript, 
  SiJavascript, 
  SiHtml5, 
  SiCss3, 
  SiSass, 
  SiTailwindcss, 
  SiFigma, 
  SiAdobephotoshop, 
  SiAdobeillustrator 
} from 'react-icons/si'

const TechStackCarousel = () => {
  const shouldReduceMotion = useReducedMotion()

  // Tech Stack data with proper SVG icons
  const techStack = [
    { name: 'React', icon: SiReact, color: 'text-blue-500', category: 'Frontend' },
    { name: 'Next.js', icon: SiNextdotjs, color: 'text-gray-900', category: 'Framework' },
    { name: 'Vue.js', icon: SiVuedotjs, color: 'text-green-500', category: 'Frontend' },
    { name: 'Angular', icon: SiAngular, color: 'text-red-500', category: 'Frontend' },
    { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-600', category: 'Backend' },
    { name: 'Express', icon: SiExpress, color: 'text-gray-700', category: 'Backend' },
    { name: 'Python', icon: SiPython, color: 'text-yellow-500', category: 'Backend' },
    { name: 'Django', icon: SiDjango, color: 'text-green-700', category: 'Backend' },
    { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600', category: 'Database' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-blue-600', category: 'Database' },
    { name: 'MySQL', icon: SiMysql, color: 'text-orange-500', category: 'Database' },
    { name: 'Redis', icon: SiRedis, color: 'text-red-500', category: 'Database' },
    { name: 'AWS', icon: SiAmazonwebservices, color: 'text-orange-500', category: 'Cloud' },
    { name: 'Docker', icon: SiDocker, color: 'text-blue-500', category: 'DevOps' },
    { name: 'Kubernetes', icon: SiKubernetes, color: 'text-blue-600', category: 'DevOps' },
    { name: 'Git', icon: SiGit, color: 'text-orange-600', category: 'Version Control' },
    { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600', category: 'Language' },
    { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-500', category: 'Language' },
    { name: 'HTML5', icon: SiHtml5, color: 'text-orange-500', category: 'Markup' },
    { name: 'CSS3', icon: SiCss3, color: 'text-blue-500', category: 'Styling' },
    { name: 'Sass', icon: SiSass, color: 'text-pink-500', category: 'Styling' },
    { name: 'Tailwind', icon: SiTailwindcss, color: 'text-cyan-500', category: 'Styling' },
    { name: 'Figma', icon: SiFigma, color: 'text-purple-500', category: 'Design' },
    { name: 'Photoshop', icon: SiAdobephotoshop, color: 'text-blue-400', category: 'Design' },
    { name: 'Illustrator', icon: SiAdobeillustrator, color: 'text-orange-500', category: 'Design' }
  ]

  // Split tech stack into two rows
  const firstRow = techStack.slice(0, Math.ceil(techStack.length / 2))
  const secondRow = techStack.slice(Math.ceil(techStack.length / 2))

  // Card width calculation for different screen sizes
  const getCardWidth = () => {
    return {
      mobile: 80,    // xs: 64px + 16px gap = 80px per card
      sm: 96,        // sm: 80px + 16px gap = 96px per card
      md: 112,       // md: 96px + 16px gap = 112px per card
      lg: 128,       // lg: 112px + 16px gap = 128px per card
      xl: 144        // xl: 128px + 16px gap = 144px per card
    }
  }

  const cardWidths = getCardWidth()

  // Animation variants for infinite scroll
  const getInfiniteAnimation = (direction = 'left', row) => {
    if (shouldReduceMotion) return {}
    
    const cardCount = row.length
    const totalWidth = cardWidths.xl * cardCount // Use largest width for calculation
    
    return {
      x: direction === 'left' ? [-totalWidth, 0] : [0, -totalWidth],
      transition: {
        duration: direction === 'left' ? 25 : 30,
        repeat: Infinity,
        ease: "linear"
      }
    }
  }

  // TechCard component for individual items
  const TechCard = ({ tech, index }) => (
    <motion.div
      className="flex-shrink-0 flex flex-col items-center justify-center
                 // Mobile (xs): 16 (64px)
                 w-16 h-16
                 // Small: 20 (80px) 
                 sm:w-20 sm:h-20
                 // Medium: 24 (96px)
                 md:w-24 md:h-24
                 // Large: 28 (112px)
                 lg:w-28 lg:h-28
                 // Extra large: 32 (128px)
                 xl:w-32 xl:h-32
                 // 2xl: 36 (144px)
                 2xl:w-36 2xl:h-36
                 bg-card/80 backdrop-blur-sm 
                 rounded-lg sm:rounded-xl md:rounded-2xl lg:rounded-3xl
                 border border-border/50 shadow-lg hover:shadow-2xl
                 transition-all duration-500 group cursor-pointer
                 hover:border-primary/30 hover:bg-card/90"
      whileHover={shouldReduceMotion ? undefined : { 
        scale: 1.05, 
        y: -8,
        transition: { duration: 0.3 }
      }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div 
        className={`mb-1 group-hover:scale-110 transition-all duration-300 ${tech.color}
                   // Mobile: text-lg (18px)
                   text-lg
                   // Small: text-xl (20px)
                   sm:text-xl
                   // Medium: text-2xl (24px)
                   md:text-2xl
                   // Large: text-3xl (30px)
                   lg:text-3xl
                   // Extra large: text-4xl (36px)
                   xl:text-4xl
                   // 2xl: text-5xl (48px)
                   2xl:text-5xl`}
        whileHover={shouldReduceMotion ? undefined : { 
          rotate: [0, -5, 5, 0],
          transition: { duration: 0.6 }
        }}
      >
        <tech.icon />
      </motion.div>
      <span className="text-foreground/70 group-hover:text-foreground transition-colors duration-300
                     // Mobile: text-xs (10px)
                     text-xs
                     // Small: text-xs (12px) 
                     sm:text-xs
                     // Medium: text-sm (14px)
                     md:text-sm
                     // Large: text-sm (14px)
                     lg:text-sm
                     // Extra large: text-base (16px)
                     xl:text-base
                     // 2xl: text-lg (18px)
                     2xl:text-lg
                     font-semibold text-center px-1 leading-tight">
        {tech.name}
      </span>
    </motion.div>
  )

  return (
    <section className="relative z-10 bg-background overflow-hidden
                       // Mobile padding
                       py-8
                       // Small screens
                       sm:py-12
                       // Medium screens  
                       md:py-16
                       // Large screens
                       lg:py-20
                       // Extra large screens
                       xl:py-24
                       // 2xl screens
                       2xl:py-32">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(2,132,199,0.1),transparent_50%)]" />
      </div>

      <div className="mx-auto max-w-7xl relative
                     // Mobile padding
                     px-4
                     // Small screens
                     sm:px-6
                     // Medium screens
                     md:px-8
                     // Large screens
                     lg:px-10
                     // Extra large screens
                     xl:px-12
                     // 2xl screens
                     2xl:px-16">
        
        {/* Header Section */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
          className="text-center
                     // Mobile margin
                     mb-6
                     // Small screens
                     sm:mb-10
                     // Medium screens
                     md:mb-12
                     // Large screens
                     lg:mb-16
                     // Extra large screens
                     xl:mb-20
                     // 2xl screens
                     2xl:mb-24"
        >
          
          <h2 className="text-foreground drop-shadow-sm font-black mb-2 sm:mb-3 md:mb-4 lg:mb-6
                        // Mobile: text-xl (20px)
                        text-xl
                        // Small: text-2xl (24px)
                        sm:text-2xl
                        // Medium: text-3xl (30px)
                        md:text-3xl
                        // Large: text-4xl (36px)
                        lg:text-4xl
                        // Extra large: text-5xl (48px)
                        xl:text-5xl
                        // 2xl: text-6xl (60px)
                        2xl:text-6xl
                        // 3xl and beyond: text-7xl (72px)
                        3xl:text-7xl">
            Our Tech Stack
          </h2>
          <p className="mx-auto text-foreground/80 font-medium leading-relaxed
                        // Mobile: max-w-xs, text-xs (12px)
                        max-w-xs text-xs
                        // Small: max-w-sm, text-sm (14px)
                        sm:max-w-sm sm:text-sm
                        // Medium: max-w-lg, text-base (16px)
                        md:max-w-lg md:text-base
                        // Large: max-w-xl, text-lg (18px)
                        lg:max-w-xl lg:text-lg
                        // Extra large: max-w-2xl, text-xl (20px)
                        xl:max-w-2xl xl:text-xl
                        // 2xl: max-w-3xl, text-2xl (24px)
                        2xl:max-w-3xl 2xl:text-2xl">
            We use cutting-edge technologies and modern frameworks 
            to build fast, secure, and scalable web applications
          </p>
        </motion.div>

        {/* Dual Direction Carousel */}
        <div className="space-y-3 sm:space-y-4 md:space-y-6 lg:space-y-8 xl:space-y-10">
          {/* First Row - Moving Left */}
          <div className="relative overflow-hidden">
            <motion.div 
              className="flex items-center
                         // Mobile gap
                         gap-3
                         // Small gap  
                         sm:gap-4
                         // Medium gap
                         md:gap-4
                         // Large gap
                         lg:gap-5
                         // Extra large gap
                         xl:gap-6
                         // 2xl gap
                         2xl:gap-8"
              animate={getInfiniteAnimation('left', firstRow)}
              style={{ width: 'max-content' }}
            >
              {/* Duplicate the array for seamless infinite scroll */}
              {[...firstRow, ...firstRow, ...firstRow].map((tech, index) => (
                <TechCard key={`first-${tech.name}-${index}`} tech={tech} index={index} />
              ))}
            </motion.div>
            
            {/* Gradient overlays for fade effect */}
            <div className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none
                           // Mobile: w-12
                           w-12
                           // Small: w-16  
                           sm:w-16
                           // Medium: w-20
                           md:w-20
                           // Large: w-24
                           lg:w-24
                           // Extra large: w-28
                           xl:w-28
                           // 2xl: w-32
                           2xl:w-32
                           bg-gradient-to-r from-background via-background/80 to-transparent" />
            <div className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none
                           // Mobile: w-12
                           w-12
                           // Small: w-16
                           sm:w-16
                           // Medium: w-20  
                           md:w-20
                           // Large: w-24
                           lg:w-24
                           // Extra large: w-28
                           xl:w-28
                           // 2xl: w-32
                           2xl:w-32
                           bg-gradient-to-l from-background via-background/80 to-transparent" />
          </div>

          {/* Second Row - Moving Right */}
          <div className="relative overflow-hidden">
            <motion.div 
              className="flex items-center
                         // Mobile gap
                         gap-3
                         // Small gap
                         sm:gap-4
                         // Medium gap
                         md:gap-4
                         // Large gap
                         lg:gap-5
                         // Extra large gap
                         xl:gap-6
                         // 2xl gap
                         2xl:gap-8"
              animate={getInfiniteAnimation('right', secondRow)}
              style={{ width: 'max-content' }}
            >
              {/* Duplicate the array for seamless infinite scroll */}
              {[...secondRow, ...secondRow, ...secondRow].map((tech, index) => (
                <TechCard key={`second-${tech.name}-${index}`} tech={tech} index={index} />
              ))}
            </motion.div>
            
            {/* Gradient overlays for fade effect */}
            <div className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none
                           // Mobile: w-12
                           w-12
                           // Small: w-16
                           sm:w-16
                           // Medium: w-20
                           md:w-20
                           // Large: w-24
                           lg:w-24
                           // Extra large: w-28
                           xl:w-28
                           // 2xl: w-32
                           2xl:w-32
                           bg-gradient-to-r from-background via-background/80 to-transparent" />
            <div className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none
                           // Mobile: w-12  
                           w-12
                           // Small: w-16
                           sm:w-16
                           // Medium: w-20
                           md:w-20
                           // Large: w-24
                           lg:w-24
                           // Extra large: w-28
                           xl:w-28
                           // 2xl: w-32
                           2xl:w-32
                           bg-gradient-to-l from-background via-background/80 to-transparent" />
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center
                     // Mobile: mt-8
                     mt-8
                     // Small: mt-12
                     sm:mt-12
                     // Medium: mt-16
                     md:mt-16
                     // Large: mt-20
                     lg:mt-20
                     // Extra large: mt-24
                     xl:mt-24
                     // 2xl: mt-32
                     2xl:mt-32"
        >
          <div className="grid grid-cols-2 md:grid-cols-4
                         // Mobile gap
                         gap-3
                         // Small gap
                         sm:gap-4
                         // Medium gap  
                         md:gap-6
                         // Large gap
                         lg:gap-8
                         // Extra large gap
                         xl:gap-10
                         // 2xl gap
                         2xl:gap-12">
            {[
              { label: 'Technologies', value: '25+', icon: '💻' },
              { label: 'Years Experience', value: '5+', icon: '🚀' },
              { label: 'Projects Built', value: '200+', icon: '🏗️' },
              { label: 'Client Satisfaction', value: '98%', icon: '⭐' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center bg-card/60 backdrop-blur-sm rounded-lg sm:rounded-xl lg:rounded-2xl border border-border/30
                           // Mobile padding
                           p-2
                           // Small padding
                           sm:p-3
                           // Medium padding
                           md:p-4
                           // Large padding
                           lg:p-6
                           // Extra large padding
                           xl:p-8
                           // 2xl padding
                           2xl:p-10"
                whileHover={shouldReduceMotion ? undefined : { 
                  y: -5, 
                  scale: 1.02,
                  transition: { type: 'spring', stiffness: 300 }
                }}
              >
                <div className="mb-1 sm:mb-2
                               // Mobile: text-lg (18px)
                               text-lg
                               // Small: text-xl (20px)
                               sm:text-xl
                               // Medium: text-2xl (24px)
                               md:text-2xl
                               // Large: text-3xl (30px)
                               lg:text-3xl
                               // Extra large: text-4xl (36px)
                               xl:text-4xl
                               // 2xl: text-5xl (48px)
                               2xl:text-5xl">
                  {stat.icon}
                </div>
                <div className="text-primary font-bold mb-1
                               // Mobile: text-sm (14px)
                               text-sm
                               // Small: text-base (16px)
                               sm:text-base
                               // Medium: text-lg (18px)
                               md:text-lg
                               // Large: text-xl (20px)
                               lg:text-xl
                               // Extra large: text-2xl (24px)
                               xl:text-2xl
                               // 2xl: text-3xl (30px)
                               2xl:text-3xl">
                  {stat.value}
                </div>
                <div className="text-foreground/70 font-medium
                               // Mobile: text-xs (10px)
                               text-xs
                               // Small: text-xs (12px)
                               sm:text-xs
                               // Medium: text-sm (14px)
                               md:text-sm
                               // Large: text-base (16px)
                               lg:text-base
                               // Extra large: text-lg (18px)
                               xl:text-lg
                               // 2xl: text-xl (20px)
                               2xl:text-xl">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TechStackCarousel
