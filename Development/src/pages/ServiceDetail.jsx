import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { 
  AiOutlineArrowLeft,
  AiOutlineCheck,
  AiOutlineStar,
  AiOutlineUser,
  AiOutlinePhone,
  AiOutlineMail,
  AiOutlineCalendar,
  AiOutlineTool,
  AiOutlineRocket,
  AiOutlineHeart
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
  FiClock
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

function ServiceDetail() {
  const { serviceId } = useParams()
  const navigate = useNavigate()
  const [isLiked, setIsLiked] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 1000], [0, 150])

  // Detailed services data
  const services = [
    {
      id: 'custom-web-development',
      title: 'Custom Web Development',
      description: 'Transform your digital presence with enterprise-grade websites and web applications using modern technologies.',
      shortDescription: 'Enterprise-grade websites and web applications using modern technologies.',
      icon: MdWeb,
      category: 'Development',
      features: ['React/Next.js Development', 'Mobile-First Design', 'SEO Optimization', 'Performance Optimization'],
      detailedFeatures: [
        {
          title: 'Modern Framework Development',
          description: 'Build with cutting-edge technologies like React, Next.js, Vue.js, and Angular for optimal performance and user experience.',
          icon: FiCode
        },
        {
          title: 'Responsive Design',
          description: 'Mobile-first approach ensuring your website looks perfect on all devices and screen sizes.',
          icon: FiSmartphone
        },
        {
          title: 'SEO Optimization',
          description: 'Built-in SEO best practices to improve your search engine rankings and organic traffic.',
          icon: FiTrendingUp
        },
        {
          title: 'Performance Optimization',
          description: 'Lightning-fast loading times and optimized performance for better user experience and conversions.',
          icon: FiZap
        }
      ],
      process: [
        {
          step: 1,
          title: 'Discovery & Planning',
          description: 'We analyze your business requirements and create a detailed project roadmap.',
          duration: '1-2 weeks'
        },
        {
          step: 2,
          title: 'Design & Prototyping',
          description: 'Create wireframes and interactive prototypes to visualize your project.',
          duration: '2-3 weeks'
        },
        {
          step: 3,
          title: 'Development & Testing',
          description: 'Build your application with clean, maintainable code and rigorous testing.',
          duration: '4-8 weeks'
        },
        {
          step: 4,
          title: 'Launch & Support',
          description: 'Deploy your project and provide ongoing maintenance and support.',
          duration: 'Ongoing'
        }
      ],
      technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL', 'AWS', 'Vercel'],
      pricing: {
        starting: '$2,500',
        description: 'Starting price for basic web development projects'
      },
      timeline: '6-12 weeks',
      deliverables: [
        'Fully responsive website',
        'Content management system',
        'SEO optimization',
        'Performance optimization',
        'Documentation',
        'Training & support'
      ],
      benefits: [
        'Increased online visibility',
        'Better user experience',
        'Higher conversion rates',
        'Mobile-optimized design',
        'SEO-friendly structure',
        'Scalable architecture'
      ],
      caseStudy: {
        title: 'E-commerce Platform for Fashion Retailer',
        description: 'Developed a custom e-commerce platform that increased online sales by 300% and improved user experience.',
        results: [
          '300% increase in online sales',
          '50% improvement in page load speed',
          '40% increase in mobile conversions',
          '25% reduction in bounce rate'
        ]
      },
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop'
    },
    {
      id: 'ecommerce-solutions',
      title: 'E-commerce Solutions',
      description: 'Launch and scale your online business with powerful e-commerce platforms and seamless payment processing.',
      shortDescription: 'Powerful e-commerce platforms with seamless payment processing.',
      icon: FiShoppingCart,
      category: 'Development',
      features: ['Payment Gateway Integration', 'Inventory Management', 'Order Processing', 'Analytics Dashboard'],
      detailedFeatures: [
        {
          title: 'Payment Gateway Integration',
          description: 'Secure payment processing with multiple payment options including Stripe, PayPal, and more.',
          icon: FiShield
        },
        {
          title: 'Inventory Management',
          description: 'Real-time inventory tracking and automated stock management to prevent overselling.',
          icon: FiDatabase
        },
        {
          title: 'Order Processing',
          description: 'Streamlined order management with automated workflows and customer notifications.',
          icon: FiSettings
        },
        {
          title: 'Analytics Dashboard',
          description: 'Comprehensive analytics to track sales, customer behavior, and business performance.',
          icon: FiTrendingUp
        }
      ],
      process: [
        {
          step: 1,
          title: 'Business Analysis',
          description: 'Analyze your business model and e-commerce requirements.',
          duration: '1 week'
        },
        {
          step: 2,
          title: 'Platform Selection',
          description: 'Choose the best e-commerce platform for your needs.',
          duration: '1 week'
        },
        {
          step: 3,
          title: 'Custom Development',
          description: 'Build custom features and integrations.',
          duration: '6-10 weeks'
        },
        {
          step: 4,
          title: 'Testing & Launch',
          description: 'Thorough testing and smooth launch process.',
          duration: '2-3 weeks'
        }
      ],
      technologies: ['Shopify', 'WooCommerce', 'Magento', 'React', 'Node.js', 'Stripe', 'PayPal', 'AWS'],
      pricing: {
        starting: '$3,500',
        description: 'Starting price for e-commerce development'
      },
      timeline: '8-14 weeks',
      deliverables: [
        'E-commerce website',
        'Payment integration',
        'Inventory management',
        'Order processing system',
        'Admin dashboard',
        'Mobile app (optional)'
      ],
      benefits: [
        'Increased online sales',
        'Streamlined operations',
        'Better customer experience',
        'Real-time inventory tracking',
        'Multiple payment options',
        'Comprehensive analytics'
      ],
      caseStudy: {
        title: 'Multi-vendor Marketplace Platform',
        description: 'Created a comprehensive marketplace platform connecting buyers and sellers with advanced features.',
        results: [
          '500+ active vendors',
          '10,000+ products listed',
          '95% customer satisfaction',
          '200% increase in transactions'
        ]
      },
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop'
    },
    {
      id: 'ui-ux-design',
      title: 'UI/UX Design Services',
      description: 'Create exceptional user experiences that drive engagement and conversions with intuitive interfaces.',
      shortDescription: 'Exceptional user experiences that drive engagement and conversions.',
      icon: MdDesignServices,
      category: 'Design',
      features: ['User Research', 'Wireframing & Prototyping', 'Visual Design', 'Usability Testing'],
      detailedFeatures: [
        {
          title: 'User Research',
          description: 'In-depth user research to understand your target audience and their needs.',
          icon: FiUsers
        },
        {
          title: 'Wireframing & Prototyping',
          description: 'Create interactive wireframes and prototypes to visualize user flows.',
          icon: FiMonitor
        },
        {
          title: 'Visual Design',
          description: 'Beautiful, modern designs that align with your brand and business goals.',
          icon: MdPalette
        },
        {
          title: 'Usability Testing',
          description: 'Test designs with real users to ensure optimal user experience.',
          icon: FiTarget
        }
      ],
      process: [
        {
          step: 1,
          title: 'Research & Discovery',
          description: 'Understand your users, business goals, and competitive landscape.',
          duration: '1-2 weeks'
        },
        {
          step: 2,
          title: 'Information Architecture',
          description: 'Structure content and create user flows and sitemaps.',
          duration: '1 week'
        },
        {
          step: 3,
          title: 'Design & Prototyping',
          description: 'Create wireframes, mockups, and interactive prototypes.',
          duration: '3-4 weeks'
        },
        {
          step: 4,
          title: 'Testing & Refinement',
          description: 'Test designs with users and refine based on feedback.',
          duration: '1-2 weeks'
        }
      ],
      technologies: ['Figma', 'Sketch', 'Adobe XD', 'InVision', 'Principle', 'Framer', 'Zeplin'],
      pricing: {
        starting: '$1,500',
        description: 'Starting price for UI/UX design projects'
      },
      timeline: '4-8 weeks',
      deliverables: [
        'User research report',
        'Wireframes',
        'Interactive prototypes',
        'Visual design system',
        'Design specifications',
        'Usability testing report'
      ],
      benefits: [
        'Improved user experience',
        'Higher conversion rates',
        'Reduced development time',
        'Better user satisfaction',
        'Competitive advantage',
        'Data-driven design decisions'
      ],
      caseStudy: {
        title: 'Mobile App Redesign for FinTech',
        description: 'Redesigned a mobile banking app resulting in 60% increase in user engagement and 40% reduction in support tickets.',
        results: [
          '60% increase in user engagement',
          '40% reduction in support tickets',
          '85% user satisfaction score',
          '50% faster task completion'
        ]
      },
      image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=400&fit=crop'
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing Solutions',
      description: 'Accelerate your business growth with data-driven digital marketing strategies and measurable ROI.',
      shortDescription: 'Data-driven digital marketing strategies with measurable ROI.',
      icon: FiTrendingUp,
      category: 'Marketing',
      features: ['SEO Optimization', 'Social Media Strategy', 'Content Marketing', 'PPC Campaigns'],
      detailedFeatures: [
        {
          title: 'SEO Optimization',
          description: 'Comprehensive SEO strategy to improve your search engine rankings and organic traffic.',
          icon: FiTrendingUp
        },
        {
          title: 'Social Media Strategy',
          description: 'Engaging social media campaigns across all major platforms to build your brand.',
          icon: FiUsers
        },
        {
          title: 'Content Marketing',
          description: 'High-quality content creation and distribution to attract and engage your audience.',
          icon: FiCode
        },
        {
          title: 'PPC Campaigns',
          description: 'Targeted paid advertising campaigns for maximum ROI and lead generation.',
          icon: FiTarget
        }
      ],
      process: [
        {
          step: 1,
          title: 'Strategy Development',
          description: 'Create a comprehensive digital marketing strategy based on your business goals.',
          duration: '1-2 weeks'
        },
        {
          step: 2,
          title: 'Implementation',
          description: 'Execute marketing campaigns across all channels.',
          duration: 'Ongoing'
        },
        {
          step: 3,
          title: 'Monitoring & Optimization',
          description: 'Track performance and optimize campaigns for better results.',
          duration: 'Ongoing'
        },
        {
          step: 4,
          title: 'Reporting & Analysis',
          description: 'Regular reporting on campaign performance and ROI.',
          duration: 'Monthly'
        }
      ],
      technologies: ['Google Analytics', 'Google Ads', 'Facebook Ads', 'LinkedIn Ads', 'HubSpot', 'Mailchimp', 'Hootsuite'],
      pricing: {
        starting: '$1,200',
        description: 'Starting price for digital marketing services'
      },
      timeline: '3-6 months',
      deliverables: [
        'Marketing strategy document',
        'SEO audit report',
        'Content calendar',
        'Social media campaigns',
        'PPC campaigns',
        'Monthly performance reports'
      ],
      benefits: [
        'Increased brand awareness',
        'Higher website traffic',
        'More qualified leads',
        'Better conversion rates',
        'Improved ROI',
        'Competitive advantage'
      ],
      caseStudy: {
        title: 'B2B SaaS Marketing Campaign',
        description: 'Developed and executed a comprehensive marketing strategy that increased qualified leads by 250% and reduced cost per acquisition by 40%.',
        results: [
          '250% increase in qualified leads',
          '40% reduction in cost per acquisition',
          '180% increase in organic traffic',
          '300% increase in social media engagement'
        ]
      },
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=400&fit=crop'
    }
  ]

  // Find the current service
  const currentService = services.find(service => service.id === serviceId)

  // If service not found, redirect to services
  useEffect(() => {
    if (!currentService) {
      navigate('/services')
    }
  }, [currentService, navigate])

  if (!currentService) {
    return null
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
  }

  const scrollToContact = () => {
    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' })
  }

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
                <currentService.icon className="w-4 h-4" />
                <span>{currentService.category}</span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-gray-900 dark:text-white mb-6"
              >
                {currentService.title}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed"
              >
                {currentService.description}
              </motion.p>

              {/* Quick Info */}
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
                    <p className="text-sm text-gray-500 dark:text-gray-400">Timeline</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{currentService.timeline}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <AiOutlineRocket className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Starting From</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{currentService.pricing.starting}</p>
                  </div>
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button
                  onClick={scrollToContact}
                  className="px-8 py-4 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-200 shadow-lg"
                >
                  Get Started Today
                </button>
                <button className="px-8 py-4 border-2 border-purple-600 text-purple-600 rounded-lg font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors duration-200">
                  View Portfolio
                </button>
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
                  src={currentService.image}
                  alt={currentService.title}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-800 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What's Included
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive features and capabilities that make our {currentService.title.toLowerCase()} service stand out.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {currentService.detailedFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg border border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <feature.icon className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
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
              Our Process
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery and client satisfaction.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {currentService.process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  {index < currentService.process.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-300 dark:bg-gray-600 transform translate-x-8" />
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {step.description}
                </p>
                <div className="inline-flex items-center space-x-1 text-sm text-purple-600 dark:text-purple-400">
                  <FiClock className="w-4 h-4" />
                  <span>{step.duration}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-800 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Technologies We Use
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Cutting-edge technologies and tools to deliver exceptional results.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {currentService.technologies.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-900 rounded-lg p-4 text-center shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200/50 dark:border-gray-700/50"
              >
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {tech}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="py-16 sm:py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 sm:p-12 text-white"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  {currentService.caseStudy.title}
                </h2>
                <p className="text-lg opacity-90 mb-6">
                  {currentService.caseStudy.description}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {currentService.caseStudy.results.map((result, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <AiOutlineCheck className="w-5 h-5 text-green-300" />
                      <span className="text-sm">{result}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-center lg:text-right">
                <div className="inline-block bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                  <div className="text-4xl font-bold mb-2">95%</div>
                  <div className="text-sm opacity-90">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-section" className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-800 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Let's discuss your project requirements and create something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-4 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-200 shadow-lg"
              >
                <AiOutlinePhone className="w-5 h-5 mr-2" />
                Get Free Consultation
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center px-8 py-4 border-2 border-purple-600 text-purple-600 rounded-lg font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors duration-200"
              >
                <AiOutlineUser className="w-5 h-5 mr-2" />
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ServiceDetail
