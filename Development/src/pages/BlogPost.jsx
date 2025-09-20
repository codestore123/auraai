import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Link, useParams, useNavigate } from 'react-router-dom'
import {
  AiOutlineCalendar, 
  AiOutlineUser, 
  AiOutlineClockCircle, 
  AiOutlineTag, 
  AiOutlineEye, 
  AiOutlineLike, 
  AiOutlineHeart, 
  AiOutlineComment, 
  AiOutlineShareAlt, 
  AiOutlineBook,
  AiOutlineTwitter, 
  AiOutlineLinkedin, 
  AiOutlineFacebook,
  AiOutlineArrowLeft
} from 'react-icons/ai'
import { 
  FiBookmark, 
  FiMapPin, 
  FiArrowUp, 
  FiGitBranch
} from 'react-icons/fi'
import { MdBusiness } from 'react-icons/md'

// Responsive header and footer components are omitted for brevity—use your own or Tailwind’s defaults

function BlogPost() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [likes, setLikes] = useState(0)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  // Blog posts data
  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Web Development: Trends to Watch in 2024',
      excerpt: 'Explore the latest trends shaping the future of web development, from AI integration to new frameworks and tools.',
      content: `
        <p class="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">Web development is evolving at an unprecedented pace, with new technologies and frameworks emerging constantly. As we move through 2024, several key trends are reshaping how we build and interact with web applications.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">1. Artificial Intelligence Integration</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">AI is becoming increasingly integrated into web development workflows. From code generation tools like GitHub Copilot to automated testing and deployment, AI is helping developers work more efficiently and create better applications.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">2. Edge Computing and Performance</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Edge computing is revolutionizing how we deliver content and applications. By processing data closer to users, we can achieve faster load times and better user experiences.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">3. Progressive Web Apps (PWAs)</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">PWAs continue to gain traction as they bridge the gap between web and mobile applications, offering native app-like experiences through web technologies.</p>
      `,
      author: {
        name: 'Sarah Johnson',
        role: 'Senior Developer',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        bio: 'Sarah is a senior developer with 8+ years of experience in web development, specializing in React and modern JavaScript frameworks.',
        social: {
          twitter: 'https://twitter.com/sarahjohnson',
          linkedin: 'https://linkedin.com/in/sarahjohnson'
        }
      },
      publishDate: '2024-01-15',
      readTime: '8 min read',
      category: 'Web Development',
      tags: ['Web Development', 'AI', 'Trends', 'Technology'],
      likes: 42,
      views: 1250,
      comments: 8,
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'Building Scalable React Applications: Best Practices',
      excerpt: 'Learn the essential patterns and practices for building maintainable and scalable React applications.',
      content: `
        <p class="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">Building scalable React applications requires careful planning and adherence to best practices. Here are the key strategies that will help you create maintainable and performant applications.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Component Architecture</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Proper component architecture is crucial for scalability. Use container and presentational components, implement proper state management, and keep components focused on single responsibilities.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">State Management</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Choose the right state management solution for your application. For simple apps, React's built-in state is sufficient, but for complex applications, consider Redux, Zustand, or Context API.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Performance Optimization</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Implement code splitting, lazy loading, and memoization to ensure your application performs well as it grows in complexity and user base.</p>
      `,
      author: {
        name: 'Mike Chen',
        role: 'Lead Developer',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        bio: 'Mike is a lead developer with expertise in React architecture and scalable application design. He has led multiple successful projects.',
        social: {
          twitter: 'https://twitter.com/mikechen',
          linkedin: 'https://linkedin.com/in/mikechen'
        }
      },
      publishDate: '2024-01-10',
      readTime: '12 min read',
      category: 'React',
      tags: ['React', 'JavaScript', 'Best Practices', 'Architecture'],
      likes: 38,
      views: 980,
      comments: 12,
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cce?w=800&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'The Complete Guide to Modern CSS Techniques',
      excerpt: 'Master modern CSS with Grid, Flexbox, custom properties, and advanced selectors for better styling.',
      content: `
        <p class="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">Modern CSS has evolved significantly, offering powerful new features that make styling more efficient and maintainable. This guide covers the essential techniques every developer should know.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">CSS Grid and Flexbox</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">CSS Grid and Flexbox have revolutionized layout design. Grid is perfect for two-dimensional layouts, while Flexbox excels at one-dimensional layouts and component alignment.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Custom Properties (CSS Variables)</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">CSS custom properties enable dynamic theming and make styles more maintainable. They can be updated with JavaScript and provide better performance than preprocessor variables.</p>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Advanced Selectors</h2>
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Modern CSS selectors like :is(), :where(), and :has() provide powerful ways to target elements and create more maintainable stylesheets.</p>
      `,
      author: {
        name: 'Emily Davis',
        role: 'Frontend Developer',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        bio: 'Emily is a frontend developer passionate about CSS and user experience design. She creates beautiful and accessible web interfaces.',
        social: {
          twitter: 'https://twitter.com/emilydavis',
          linkedin: 'https://linkedin.com/in/emilydavis'
        }
      },
      publishDate: '2024-01-05',
      readTime: '15 min read',
      category: 'CSS',
      tags: ['CSS', 'Frontend', 'Design', 'Layout'],
      likes: 55,
      views: 2100,
      comments: 15,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop'
    }
  ]

  // Find post by id
  const post = blogPosts.find(p => p.id === parseInt(id))

  // Redirect if not found
  useEffect(() => {
    if (!post) {
      navigate('/blog')
    }
  }, [post, navigate])

  // Initialize likes from post
  useEffect(() => {
    if (post) setLikes(post.likes)
  }, [post])

  // Scroll to top button
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 300)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Handle like toggle
  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikes(likes + (isLiked ? -1 : 1))
  }

  // Handle bookmark toggle
  const handleBookmark = () => setIsBookmarked(!isBookmarked)

  // Handle social share
  const handleShare = (platform) => {
    const url = window.location.href
    const title = post?.title || ""
    const text = post?.excerpt || ""
    if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, '_blank')
    } else if (platform === 'linkedin') {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank')
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank')
    } else if (navigator.share) {
      navigator.share({ title, text, url }).catch(console.warn)
    } else {
      navigator.clipboard.writeText(url)
      alert('Link copied to clipboard!')
    }
  }

  // Scroll to top helper
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Category icon
  const getCategoryIcon = (category) => {
    const icons = {
      'web-development': FiGitBranch,
      'ui-ux': AiOutlineTag,
      'business': MdBusiness,
      'technology': FiGitBranch
    }
    return icons[category] || AiOutlineTag
  }

  if (!post) return null

  const CategoryIcon = getCategoryIcon(post.category)

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      {/* Header/Nav */}
  

      {/* Hero/Title Section */}
      <section className="py-12 sm:py-16 md:py-20 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Category Badge */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 text-purple-600 dark:text-purple-400 font-medium rounded-full"
            >
              <CategoryIcon size={16} />
              <span>{post.category.replace('-', ' ')}</span>
            </motion.button>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            >
              {post.title}
            </motion.h1>

            {/* Excerptss */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8"
            >
              {post.excerpt}
            </motion.p>

            {/* Meta */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-wrap justify-center gap-6 text-sm text-gray-500 dark:text-gray-400 mb-8"
            >
              <div className="flex items-center gap-1">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-8 h-8 rounded-full border-2 border-purple-100 dark:border-purple-900"
                />
                <span className="font-medium text-gray-900 dark:text-white">{post.author.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <AiOutlineCalendar size={16} />
                <span>{new Date(post.publishDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <AiOutlineClockCircle size={16} />
                <span>{post.readTime}</span>
              </div>
              <div className="flex items-center gap-1">
                <AiOutlineEye size={16} />
                <span>{post.views} views</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="relative mb-12 lg:mb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="relative overflow-hidden rounded-xl shadow-xl"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-72 sm:h-80 md:h-96 object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-strong:text-gray-900 dark:prose-strong:text-white prose-pre:bg-gray-100 dark:prose-pre:bg-gray-800 prose-pre:text-gray-800 dark:prose-pre:text-gray-200"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700"
          >
            <div className="flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm font-medium rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium ${
                  isLiked
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 hover:bg-purple-100 dark:hover:bg-purple-900/20 text-gray-700 dark:text-gray-300'
                }`}
              >
                <AiOutlineHeart size={20} className={isLiked ? 'fill-current' : ''} />
                <span>{likes} {likes === 1 ? 'Like' : 'Likes'}</span>
              </button>
              <div className="flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg">
                <AiOutlineComment size={20} />
                <span>{post.comments} Comments</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => handleShare('twitter')}
                className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors"
              >
                <AiOutlineTwitter size={20} />
              </button>
              <button
                onClick={() => handleShare('linkedin')}
                className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
              >
                <AiOutlineLinkedin size={20} />
              </button>
              <button
                onClick={() => handleShare('facebook')}
                className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-700 transition-colors"
              >
                <AiOutlineFacebook size={20} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Author Card */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 border border-purple-100 dark:border-purple-800 rounded-2xl p-6"
        >
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <AiOutlineUser size={24} />
            About the Author
          </h3>
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-shrink-0">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-purple-200 dark:border-purple-900"
              />
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-1">
                {post.author.name}
              </h4>
              <p className="text-purple-600 dark:text-purple-400 mb-2">
                {post.author.role}
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                {post.author.bio}
              </p>
              <div className="flex gap-3">
                <a
                  href={post.author.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300"
                >
                  <AiOutlineTwitter size={20} />
                </a>
                <a
                  href={post.author.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300"
                >
                  <AiOutlineLinkedin size={20} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 bg-purple-600 text-white rounded-full p-3 shadow-lg z-50 focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            <FiArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

export default BlogPost
