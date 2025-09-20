import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { 
  AiOutlineSearch, 
  AiOutlineCalendar, 
  AiOutlineUser, 
  AiOutlineClockCircle, 
  AiOutlineTag, 
  AiOutlineArrowRight, 
  AiOutlineEye,
  AiOutlineLike,
  AiOutlineBook,
  AiOutlineFire,
  AiOutlineStar
} from 'react-icons/ai'
import { 
  FiCode, 
  FiMonitor, 
  FiZap,
  FiLayers
} from 'react-icons/fi'
import { 
  MdBusiness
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
      className="fixed inset-0 w-full h-full z-0 opacity-30 dark:opacity-20" 
      style={{ minHeight: '100vh', minWidth: '100vw' }}
    />
  )
}

function Blog() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 1000], [0, 300])

  const postsPerPage = 9

  // Simplified categories
  const categories = [
    { id: 'all', label: 'All', count: 12 },
    { id: 'web-development', label: 'Web Dev', icon: FiCode, count: 4 },
    { id: 'ui-ux', label: 'UI/UX', icon: FiMonitor, count: 3 },
    { id: 'business', label: 'Business', icon: MdBusiness, count: 3 },
    { id: 'technology', label: 'Tech', icon: FiZap, count: 2 }
  ]

  // Simplified blog posts data
  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Web Development: Trends to Watch in 2024',
      excerpt: 'Explore the latest trends shaping the web development landscape, from AI integration to performance optimization techniques.',
      author: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        role: 'Lead Developer'
      },
      category: 'web-development',
      readTime: '8 min read',
      publishDate: '2024-01-15',
      featured: true,
      views: 1250,
      likes: 89,
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop',
    },
    {
      id: 2,
      title: 'Building Scalable React Applications: Best Practices',
      excerpt: 'Learn how to structure and optimize your React applications for better performance and maintainability.',
      author: {
        name: 'Alex Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        role: 'Senior Developer'
      },
      category: 'web-development',
      readTime: '12 min read',
      publishDate: '2024-01-12',
      featured: true,
      views: 980,
      likes: 67,
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
    },
    {
      id: 3,
      title: 'UI/UX Design Principles for Modern Web Applications',
      excerpt: 'Discover essential design principles that create engaging and user-friendly web experiences.',
      author: {
        name: 'Mike Chen',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        role: 'UI/UX Designer'
      },
      category: 'ui-ux',
      readTime: '6 min read',
      publishDate: '2024-01-10',
      featured: false,
      views: 750,
      likes: 45,
      image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=400&fit=crop',
    },
    {
      id: 4,
      title: 'How to Start a Successful Tech Business in 2024',
      excerpt: 'A comprehensive guide to launching and growing your technology startup from idea to market.',
      author: {
        name: 'Emma Wilson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        role: 'Business Strategist'
      },
      category: 'business',
      readTime: '15 min read',
      publishDate: '2024-01-08',
      featured: false,
      views: 1100,
      likes: 78,
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=400&fit=crop',
    },
    {
      id: 5,
      title: 'JavaScript Performance Optimization Techniques',
      excerpt: 'Advanced techniques to improve your JavaScript code performance and user experience.',
      author: {
        name: 'David Kim',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
        role: 'Performance Engineer'
      },
      category: 'web-development',
      readTime: '10 min read',
      publishDate: '2024-01-05',
      featured: false,
      views: 890,
      likes: 56,
      image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop',
    },
    {
      id: 6,
      title: 'The Rise of AI in Web Development',
      excerpt: 'How artificial intelligence is transforming the way we build and maintain web applications.',
      author: {
        name: 'Lisa Zhang',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
        role: 'AI Specialist'
      },
      category: 'technology',
      readTime: '7 min read',
      publishDate: '2024-01-03',
      featured: false,
      views: 1200,
      likes: 92,
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
    },
    {
      id: 7,
      title: 'Creating Accessible Web Applications',
      excerpt: 'Best practices for building web applications that are accessible to all users.',
      author: {
        name: 'James Brown',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        role: 'Accessibility Expert'
      },
      category: 'ui-ux',
      readTime: '9 min read',
      publishDate: '2024-01-01',
      featured: false,
      views: 650,
      likes: 41,
      image: 'https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=800&h=400&fit=crop',
    },
    {
      id: 8,
      title: 'Modern CSS Techniques for Better Performance',
      excerpt: 'Learn advanced CSS techniques that improve both performance and maintainability.',
      author: {
        name: 'Maria Garcia',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        role: 'Frontend Developer'
      },
      category: 'web-development',
      readTime: '11 min read',
      publishDate: '2023-12-28',
      featured: false,
      views: 720,
      likes: 48,
      image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=400&fit=crop',
    },
    {
      id: 9,
      title: 'Building a Successful Remote Team',
      excerpt: 'Essential strategies for managing and growing a distributed development team effectively.',
      author: {
        name: 'Tom Wilson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        role: 'Team Lead'
      },
      category: 'business',
      readTime: '8 min read',
      publishDate: '2023-12-25',
      featured: false,
      views: 580,
      likes: 35,
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop',
    }
  ]

  // Filter and search logic
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  // Sort posts by date
  const sortedPosts = [...filteredPosts].sort((a, b) => 
    new Date(b.publishDate) - new Date(a.publishDate)
  )

  // Pagination
  const totalPages = Math.ceil(sortedPosts.length / postsPerPage)
  const startIndex = (currentPage - 1) * postsPerPage
  const paginatedPosts = sortedPosts.slice(startIndex, startIndex + postsPerPage)

  // Featured posts
  const featuredPosts = blogPosts.filter(post => post.featured)

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gray-50 dark:bg-gray-900">
      {/* Background */}
      <VantaWavesBackground />
      <div className="fixed inset-0 bg-gradient-to-b from-white/60 via-white/40 to-white/60 dark:from-gray-900/60 dark:via-gray-900/40 dark:to-gray-900/60 pointer-events-none z-1" />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden z-10 pt-16 sm:pt-20 md:pt-24">
        <motion.div 
          style={{ y: heroY }} 
          className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
            >
              <span className="block text-gray-900 dark:text-white font-black drop-shadow-lg">
                Knowledge &
              </span>
              <motion.span 
                className="block bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent font-black drop-shadow-lg"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                Insights
              </motion.span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed font-medium"
            >
              Stay updated with the latest trends, tutorials, and insights in web development, design, and technology.
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="max-w-2xl mx-auto"
            >
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-6 py-4 pl-12 pr-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 rounded-2xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 shadow-xl"
                />
                <AiOutlineSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-gray-200/30 dark:border-gray-700/30"
            >
              {[
                { value: '12+', label: 'Articles', icon: AiOutlineBook },
                { value: '8K+', label: 'Readers', icon: AiOutlineEye },
                { value: '4.8', label: 'Rating', icon: AiOutlineStar },
                { value: '100%', label: 'Free', icon: FiZap }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center cursor-pointer bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-xl p-4 sm:p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-300 group"
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="flex justify-center mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600" />
                  </div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-black text-purple-600 drop-shadow-sm mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-300">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Posts Section */}
      {featuredPosts.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 bg-white/50 dark:bg-gray-900/50 relative z-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12 sm:mb-16"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                <span className="text-purple-600">Featured</span> Articles
              </h2>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Handpicked articles that showcase the best of our content
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
              {featuredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200/50 dark:border-gray-700/50 group cursor-pointer"
                  onClick={() => navigate(`/blog/${post.id}`)}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden h-48 sm:h-56">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Featured Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-purple-600 text-white text-xs font-semibold rounded-full">
                        Featured
                      </span>
                    </div>
                    
                    {/* Meta Info */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center space-x-4 text-white text-sm">
                        <div className="flex items-center space-x-1">
                          <AiOutlineCalendar className="w-4 h-4" />
                          <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <AiOutlineClockCircle className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
 
                  {/* Content */}
                  <div className="p-6 sm:p-8">
                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-purple-600 transition-colors duration-300 line-clamp-2">
                      {post.title}
                    </h3>
 
                    {/* Excerpt */}
                    <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
 
                    {/* Author and Stats */}
                    <div className="flex items-center justify-between">
                      {/* Author */}
                      <div className="flex items-center space-x-3">
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          className="w-10 h-10 rounded-full object-cover border-2 border-purple-100 dark:border-purple-900"
                        />
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white text-sm">
                            {post.author.name}
                          </p>
                          <p className="text-gray-500 dark:text-gray-400 text-xs">
                            {post.author.role}
                          </p>
                        </div>
                      </div>
 
                      {/* Stats */}
                      <div className="flex items-center space-x-4 text-gray-500 dark:text-gray-400 text-sm">
                        <div className="flex items-center space-x-1">
                          <AiOutlineEye className="w-4 h-4" />
                          <span>{post.views}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <AiOutlineLike className="w-4 h-4" />
                          <span>{post.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-gray-50 dark:bg-gray-900 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div className="flex items-center space-x-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  All Articles
                </h2>
                <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm font-medium rounded-full">
                  {filteredPosts.length} posts
                </span>
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">
              {categories.map(category => (
                <motion.button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 border border-gray-200 dark:border-gray-700'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category.icon && <category.icon className="w-4 h-4" />}
                  <span>{category.label}</span>
                  <span className="px-2 py-0.5 bg-white/20 text-xs rounded-full">
                    {category.count}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Articles Grid */}
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <AnimatePresence>
              {paginatedPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200/50 dark:border-gray-700/50 group cursor-pointer"
                  onClick={() => navigate(`/blog/${post.id}`)}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-2 py-1 bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-white text-xs font-semibold rounded-full">
                        {categories.find(cat => cat.id === post.category)?.label}
                      </span>
                    </div>

                    {/* Meta Info */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center space-x-4 text-white text-sm">
                        <div className="flex items-center space-x-1">
                          <AiOutlineCalendar className="w-4 h-4" />
                          <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <AiOutlineClockCircle className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Title */}
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-purple-600 transition-colors duration-300 line-clamp-2">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Author and Stats */}
                    <div className="flex items-center justify-between">
                      {/* Author */}
                      <div className="flex items-center space-x-3">
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          className="w-8 h-8 rounded-full object-cover border border-purple-100 dark:border-purple-900"
                        />
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white text-sm">
                            {post.author.name}
                          </p>
                          <p className="text-gray-500 dark:text-gray-400 text-xs">
                            {post.author.role}
                          </p>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center space-x-3 text-gray-500 dark:text-gray-400 text-sm">
                        <div className="flex items-center space-x-1">
                          <AiOutlineEye className="w-4 h-4" />
                          <span>{post.views}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <AiOutlineLike className="w-4 h-4" />
                          <span>{post.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Pagination */}
          {totalPages > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-2 mt-12"
            >
              {/* Page Info */}
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-4 sm:mb-0 sm:mr-4">
                Showing {startIndex + 1} to {Math.min(startIndex + postsPerPage, sortedPosts.length)} of {sortedPosts.length} posts
              </div>
              
              {/* Pagination Controls */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors duration-200 border border-gray-200 dark:border-gray-700 flex items-center space-x-1"
                >
                  <AiOutlineArrowRight className="w-4 h-4 rotate-180" />
                  <span>Previous</span>
                </button>
                
                {/* Page Numbers */}
                <div className="flex items-center space-x-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`px-3 py-2 rounded-lg font-medium transition-colors duration-200 ${
                          currentPage === pageNum
                            ? 'bg-purple-600 text-white'
                            : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/20 border border-gray-200 dark:border-gray-700'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  
                  {totalPages > 5 && currentPage < totalPages - 2 && (
                    <>
                      <span className="px-2 text-gray-500">...</span>
                      <button
                        onClick={() => setCurrentPage(totalPages)}
                        className="px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/20 border border-gray-200 dark:border-gray-700 rounded-lg font-medium transition-colors duration-200"
                      >
                        {totalPages}
                      </button>
                    </>
                  )}
                </div>
                
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors duration-200 border border-gray-200 dark:border-gray-700 flex items-center space-x-1"
                >
                  <span>Next</span>
                  <AiOutlineArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-purple-600 text-white relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Let's discuss your ideas and create something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
                >
                  Get In Touch
                  <AiOutlineArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors duration-200"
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

export default Blog