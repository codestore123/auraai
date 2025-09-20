import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { 
  AiOutlineArrowLeft,
  AiOutlineCalendar,
  AiOutlineUser,
  AiOutlineClockCircle,
  AiOutlineTag,
  AiOutlineEye,
  AiOutlineLike,
  AiOutlineComment,
  AiOutlineShareAlt,
  AiOutlineHeart,
  AiOutlineStar,
  AiOutlineCheck,
  AiOutlineGlobal,
  AiOutlineGithub
} from 'react-icons/ai'
import { 
  FiCode, 
  FiSmartphone, 
  FiCloud, 
  FiUsers, 
  FiZap, 
  FiShield, 
  FiTrendingUp,
  FiShoppingCart,
  FiMonitor,
  FiSettings,
  FiTarget,
  FiDatabase,
  FiAward,
  FiLayers,
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiExternalLink
} from 'react-icons/fi'
import { 
  MdWeb, 
  MdSecurity, 
  MdSpeed, 
  MdSupport, 
  MdDesignServices,
  MdPalette,
  MdWork,
  MdHandshake
} from 'react-icons/md'

// Vanta.js Background Component
function VantaWavesBackground() {
  const vantaRef = useRef(null)
  const vantaEffect = useRef(null)

  useEffect(() => {
    const initVanta = () => {
      if (window.VANTA && window.VANTA.WAVES && !vantaEffect.current) {
        vantaEffect.current = window.VANTA.WAVES({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0x8B5CF6,
          backgroundColor: 0xF8FAFC,
          shininess: 50,
          waveHeight: 20,
          waveSpeed: 1.5,
          zoom: 0.8,
          mouseEase: true
        })
      }
    }

    if (window.VANTA) {
      initVanta()
    } else {
      const checkVanta = setInterval(() => {
        if (window.VANTA) {
          initVanta()
          clearInterval(checkVanta)
        }
      }, 100)

      setTimeout(() => {
        clearInterval(checkVanta)
      }, 5000)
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
      className="fixed inset-0 w-full h-full z-0 opacity-10 dark:opacity-5" 
      style={{ minHeight: '100vh', minWidth: '100vw' }}
    />
  )
}

function ProjectDetail() {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const [isLiked, setIsLiked] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 1000], [0, 150])

  // Detailed projects data
  const projects = [
    {
      id: 1,
      title: 'TechCorp Business Website',
      category: 'web',
      shortDescription: 'A modern, responsive website for a technology consulting firm with advanced animations and interactive elements.',
      description: 'TechCorp needed a complete digital transformation to establish their presence in the competitive technology consulting market. We developed a cutting-edge website that showcases their expertise while providing an exceptional user experience.',
      longDescription: `
        <p class="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">TechCorp approached us with a vision to create a website that would not only represent their brand but also serve as a powerful lead generation tool. The challenge was to balance professional credibility with modern, engaging design elements that would appeal to their target audience of enterprise clients.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Project Overview</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">The project involved creating a comprehensive business website that would serve as the primary touchpoint for potential clients. We focused on creating a seamless user experience that would guide visitors through the company's services and ultimately convert them into leads.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Key Challenges</h2>
        <ul class="list-disc list-inside text-gray-700 dark:text-gray-300 mb-6 space-y-2">
          <li>Creating a professional yet modern design that appeals to enterprise clients</li>
          <li>Implementing complex animations without compromising performance</li>
          <li>Ensuring mobile responsiveness across all devices</li>
          <li>Optimizing for search engines to improve organic visibility</li>
          <li>Integrating lead generation forms and analytics</li>
        </ul>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Solution Approach</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">We utilized a modern tech stack with React and Next.js to create a performant, SEO-friendly website. The design process involved extensive user research and iterative prototyping to ensure the final product met both business objectives and user needs.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Results & Impact</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">The new website has been a tremendous success, resulting in a 40% increase in qualified leads and a 60% improvement in page load speed. The modern design and smooth animations have significantly enhanced user engagement and brand perception.</p>
      `,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop'
      ],
      technologies: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'TypeScript', 'Vercel'],
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Interactive Elements', 'Lead Generation Forms', 'Analytics Integration'],
      liveUrl: 'https://techcorp-demo.com',
      githubUrl: 'https://github.com/techcorp/website',
      testimonial: {
        text: 'AuraAI delivered exceptional results. Our new website has increased our leads by 40% and significantly improved our brand perception in the market.',
        author: 'Sarah Johnson',
        role: 'CEO, TechCorp',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
      },
      stats: {
        duration: '8 weeks',
        team: '4 developers',
        budget: '$15,000',
        launchDate: '2024-01-15'
      },
      challenges: [
        'Creating professional design for enterprise clients',
        'Implementing complex animations without performance issues',
        'Mobile responsiveness across all devices',
        'SEO optimization for better visibility'
      ],
      solutions: [
        'Extensive user research and iterative design process',
        'Optimized animations using Framer Motion and CSS transforms',
        'Mobile-first responsive design approach',
        'Comprehensive SEO strategy with technical optimization'
      ],
      results: [
        '40% increase in qualified leads',
        '60% improvement in page load speed',
        '85% improvement in mobile user experience',
        '300% increase in organic search traffic'
      ]
    },
    {
      id: 2,
      title: 'FashionHub E-commerce',
      category: 'ecommerce',
      shortDescription: 'Complete e-commerce solution with payment integration, inventory management, and customer portal.',
      description: 'FashionHub needed a comprehensive e-commerce platform that could handle their growing business and provide an exceptional shopping experience for their customers.',
      longDescription: `
        <p class="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">FashionHub was experiencing rapid growth and needed a scalable e-commerce solution that could handle increased traffic and sales volume. The existing platform was limiting their growth potential and providing a poor user experience.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Project Overview</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">We developed a complete e-commerce solution using Shopify Plus with custom React components for enhanced functionality. The platform includes advanced inventory management, customer portal, and seamless payment processing.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Key Features</h2>
        <ul class="list-disc list-inside text-gray-700 dark:text-gray-300 mb-6 space-y-2">
          <li>Advanced product catalog with filtering and search</li>
          <li>Secure payment processing with multiple payment methods</li>
          <li>Real-time inventory management and stock tracking</li>
          <li>Customer portal with order history and account management</li>
          <li>Mobile-optimized shopping experience</li>
          <li>Analytics and reporting dashboard</li>
        </ul>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Results & Impact</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">The new e-commerce platform has been a game-changer for FashionHub, resulting in doubled online sales and significantly improved customer satisfaction. The platform now handles 10x more traffic with better performance.</p>
      `,
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=800&h=400&fit=crop'
      ],
      technologies: ['Shopify', 'React', 'Stripe', 'Node.js', 'MongoDB', 'AWS'],
      features: ['Payment Integration', 'Inventory Management', 'Customer Portal', 'Mobile Commerce', 'Analytics Dashboard', 'Order Management'],
      liveUrl: 'https://fashionhub-demo.com',
      githubUrl: 'https://github.com/fashionhub/ecommerce',
      testimonial: {
        text: "Our online sales have doubled since launching with AuraAI's e-commerce platform. The customer experience is now seamless and our team can manage everything efficiently.",
        author: 'Mike Chen',
        role: 'Founder, FashionHub',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
      },
      stats: {
        duration: '12 weeks',
        team: '6 developers',
        budget: '$25,000',
        launchDate: '2024-02-20'
      },
      challenges: [
        'Handling high traffic and sales volume',
        'Integrating multiple payment methods',
        'Real-time inventory synchronization',
        'Mobile commerce optimization'
      ],
      solutions: [
        'Scalable Shopify Plus architecture',
        'Custom payment gateway integration',
        'Real-time inventory management system',
        'Mobile-first responsive design'
      ],
      results: [
        '100% increase in online sales',
        '50% improvement in conversion rate',
        '90% reduction in cart abandonment',
        '10x increase in traffic handling capacity'
      ]
    },
    {
      id: 3,
      title: 'HealthTrack Dashboard',
      category: 'app',
      shortDescription: 'A comprehensive health monitoring web application with real-time data visualization and user management.',
      description: 'HealthTrack needed a sophisticated dashboard to help users monitor their health metrics and provide healthcare professionals with comprehensive patient data.',
      longDescription: `
        <p class="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">HealthTrack required a comprehensive health monitoring platform that could handle sensitive medical data while providing an intuitive user experience for both patients and healthcare providers.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Project Overview</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">We developed a secure, HIPAA-compliant health monitoring dashboard with real-time data visualization, user management, and comprehensive reporting capabilities.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Key Features</h2>
        <ul class="list-disc list-inside text-gray-700 dark:text-gray-300 mb-6 space-y-2">
          <li>Real-time health metrics visualization</li>
          <li>Secure user authentication and data encryption</li>
          <li>Comprehensive patient management system</li>
          <li>API integration with medical devices</li>
          <li>Advanced reporting and analytics</li>
          <li>Mobile-responsive design for healthcare professionals</li>
        </ul>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Results & Impact</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">The HealthTrack dashboard has revolutionized how healthcare providers monitor patient data, resulting in improved patient outcomes and streamlined healthcare workflows.</p>
      `,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1559757148-5c350d0c3c56?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1559757148-5c350d0c3c56?w=800&h=400&fit=crop'
      ],
      technologies: ['React', 'Node.js', 'MongoDB', 'Chart.js', 'D3.js', 'AWS'],
      features: ['Real-time Dashboard', 'Data Visualization', 'User Authentication', 'API Integration', 'HIPAA Compliance', 'Mobile Responsive'],
      liveUrl: 'https://healthtrack-demo.com',
      githubUrl: 'https://github.com/healthtrack/dashboard',
      testimonial: {
        text: 'The dashboard is intuitive and powerful. Our users love the real-time features and the comprehensive data visualization capabilities.',
        author: 'Dr. Emily Davis',
        role: 'CTO, HealthTrack',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
      },
      stats: {
        duration: '16 weeks',
        team: '8 developers',
        budget: '$40,000',
        launchDate: '2024-03-10'
      },
      challenges: [
        'HIPAA compliance and data security',
        'Real-time data processing and visualization',
        'Complex user role management',
        'Integration with medical devices'
      ],
      solutions: [
        'End-to-end encryption and secure data handling',
        'Optimized real-time data processing pipeline',
        'Comprehensive role-based access control',
        'Robust API integration framework'
      ],
      results: [
        '95% user satisfaction rate',
        '60% improvement in data processing speed',
        '100% HIPAA compliance achievement',
        '50% reduction in administrative workload'
      ]
    }
  ]

  // Find the current project
  const currentProject = projects.find(project => project.id === parseInt(projectId))

  // If project not found, redirect to portfolio
  useEffect(() => {
    if (!currentProject) {
      navigate('/portfolio')
    }
  }, [currentProject, navigate])

  if (!currentProject) {
    return null
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
  }

  const handleShare = async (platform) => {
    const url = window.location.href
    const title = currentProject.title
    const text = currentProject.shortDescription

    if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, '_blank')
    } else if (platform === 'linkedin') {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank')
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank')
    } else if (navigator.share) {
      try {
        await navigator.share({ title, text, url })
      } catch (err) {
        console.log('Error sharing:', err)
      }
    } else {
      navigator.clipboard.writeText(url)
      alert('Link copied to clipboard!')
    }
  }

  const getCategoryIcon = (category) => {
    const icons = {
      'web': MdWeb,
      'ecommerce': FiShoppingCart,
      'app': FiCode,
      'mobile': FiSmartphone
    }
    return icons[category] || FiLayers
  }

  const CategoryIcon = getCategoryIcon(currentProject.category)

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-white dark:bg-gray-900">
      {/* Background */}
      <VantaWavesBackground />
      <div className="fixed inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white/80 dark:from-gray-900/80 dark:via-gray-900/60 dark:to-gray-900/80 pointer-events-none z-1" />

      {/* Navigation */}
   

      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 md:py-24 overflow-hidden z-10">
        <motion.div 
          style={{ y: heroY }} 
          className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Category Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium mb-6"
              >
                <CategoryIcon className="w-4 h-4" />
                <span>{currentProject.category.toUpperCase()}</span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-gray-900 dark:text-white mb-6"
              >
                {currentProject.title}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed"
              >
                {currentProject.description}
              </motion.p>

              {/* Project Stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="grid grid-cols-2 gap-6 mb-8"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <FiClock className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Duration</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{currentProject.stats.duration}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <FiUsers className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Team Size</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{currentProject.stats.team}</p>
                  </div>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a
                  href={currentProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-200 shadow-lg"
                >
                  <AiOutlineGlobal className="w-5 h-5 mr-2" />
                  View Live Site
                </a>
                <a
                  href={currentProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 border-2 border-purple-600 text-purple-600 rounded-lg font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors duration-200"
                >
                  <AiOutlineGithub className="w-5 h-5 mr-2" />
                  View Code
                </a>
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src={currentProject.images[currentImageIndex]}
                  alt={currentProject.title}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                
                {/* Image Navigation */}
                {currentProject.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {currentProject.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                          index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Project Details */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-800 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-strong:text-gray-900 dark:prose-strong:text-white"
                dangerouslySetInnerHTML={{ __html: currentProject.longDescription }}
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                {/* Technologies */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-gray-700/50">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <FiCode className="w-5 h-5 mr-2 text-purple-600" />
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {currentProject.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-gray-700/50">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <FiCheckCircle className="w-5 h-5 mr-2 text-purple-600" />
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {currentProject.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-700 dark:text-gray-300">
                        <AiOutlineCheck className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Project Stats */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-gray-700/50">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <FiTarget className="w-5 h-5 mr-2 text-purple-600" />
                    Project Stats
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Duration</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{currentProject.stats.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Team Size</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{currentProject.stats.team}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Budget</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{currentProject.stats.budget}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Launch Date</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {new Date(currentProject.stats.launchDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 sm:py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Project Results
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Measurable impact and success metrics achieved through this project.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {currentProject.results.map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-gray-700/50"
              >
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiTrendingUp className="w-8 h-8 text-purple-600" />
                </div>
                <p className="text-gray-700 dark:text-gray-300 font-medium">{result}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-purple-600 to-indigo-600 text-white relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="flex items-center justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <AiOutlineStar key={i} className="w-6 h-6 text-yellow-300 mx-1" />
              ))}
            </div>
            <blockquote className="text-xl sm:text-2xl font-medium mb-8 leading-relaxed">
              "{currentProject.testimonial.text}"
            </blockquote>
            <div className="flex items-center justify-center space-x-4">
              <img
                src={currentProject.testimonial.avatar}
                alt={currentProject.testimonial.author}
                className="w-16 h-16 rounded-full object-cover border-2 border-white/30"
              />
              <div className="text-left">
                <p className="font-semibold text-lg">{currentProject.testimonial.author}</p>
                <p className="text-white/80">{currentProject.testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-800 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Let's discuss your ideas and create something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-4 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-200 shadow-lg"
              >
                <AiOutlineUser className="w-5 h-5 mr-2" />
                Get Free Consultation
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center px-8 py-4 border-2 border-purple-600 text-purple-600 rounded-lg font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors duration-200"
              >
                <FiArrowRight className="w-5 h-5 mr-2" />
                View More Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ProjectDetail
