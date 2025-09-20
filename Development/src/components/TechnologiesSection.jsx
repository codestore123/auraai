import React from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  Code2,
  Globe,
  Layout,
  Palette,
  Box,
  Server,
  Database,
  Cloud,
  Container,
  Boxes,
  Rocket,
  GitBranch,
  ShieldCheck,
  FlaskConical,
  CreditCard,
  Lock,
  Zap,
  BarChart3,
  Layers,
} from "lucide-react"

const TechnologiesSection = () => {
  const shouldReduceMotion = useReducedMotion()

  const technologyCategories = [
    {
      title: "Frontend Development",
      technologies: [
        { name: "React", icon: <Code2 />, category: "Frontend" },
        { name: "Next.js", icon: <Globe />, category: "Framework" },
        { name: "TypeScript", icon: <Layout />, category: "Language" },
        { name: "Tailwind", icon: <Palette />, category: "Styling" },
        { name: "Figma", icon: <Box />, category: "Design" },
        { name: "Webpack", icon: <Layers />, category: "Build Tool" },
      ],
    },
    {
      title: "Backend Development",
      technologies: [
        { name: "Node.js", icon: <Server />, category: "Runtime" },
        { name: "Firebase", icon: <Zap />, category: "Backend" },
        { name: "GraphQL", icon: <BarChart3 />, category: "API" },
        { name: "JWT", icon: <Lock />, category: "Auth" },
        { name: "Socket.io", icon: <Boxes />, category: "Real-time" },
        { name: "Prisma", icon: <Database />, category: "ORM" },
      ],
    },
    {
      title: "Database & Storage",
      technologies: [
        { name: "MongoDB", icon: <Database />, category: "NoSQL" },
        { name: "PostgreSQL", icon: <Database />, category: "SQL" },
        { name: "Redis", icon: <Zap />, category: "Cache" },
        { name: "AWS S3", icon: <Cloud />, category: "Storage" },
      ],
    },
    {
      title: "Cloud & DevOps",
      technologies: [
        { name: "AWS", icon: <Cloud />, category: "Cloud" },
        { name: "Docker", icon: <Container />, category: "Container" },
        { name: "Kubernetes", icon: <Boxes />, category: "Orchestration" },
        { name: "Vercel", icon: <Rocket />, category: "Deployment" },
        { name: "Nginx", icon: <Server />, category: "Server" },
        { name: "Git", icon: <GitBranch />, category: "Version Control" },
      ],
    },
    {
      title: "Testing & Quality",
      technologies: [
        { name: "Jest", icon: <FlaskConical />, category: "Testing" },
        { name: "ESLint", icon: <ShieldCheck />, category: "Code Quality" },
        { name: "Stripe", icon: <CreditCard />, category: "Payments" },
      ],
    },
  ]

  const stats = [
    { label: "Technologies", value: "25+", icon: <Zap /> },
    { label: "Years Experience", value: "5+", icon: <Rocket /> },
    { label: "Projects Built", value: "200+", icon: <Code2 /> },
    { label: "Client Satisfaction", value: "98%", icon: <ShieldCheck /> },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-background via-background/95 to-background relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-foreground font-extrabold text-3xl sm:text-4xl md:text-5xl mb-4">
            Technologies We Use
          </h2>
          <p className="mx-auto max-w-2xl text-foreground/70 text-base sm:text-lg">
            Powering scalable, secure, and modern applications with the best
            tools in the industry.
          </p>
        </motion.div>

        {/* Technology Categories */}
        <div className="space-y-16">
          {technologyCategories.map((category) => (
            <div key={category.title}>
              <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-8 text-center">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {category.technologies.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : {
                            y: -6,
                            scale: 1.05,
                            transition: { duration: 0.3 },
                          }
                    }
                    className="bg-card/70 backdrop-blur-md rounded-xl p-6 border border-border/40 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="text-primary w-8 h-8 sm:w-10 sm:h-10 mb-3">
                        {tech.icon}
                      </div>
                      <h4 className="font-semibold text-foreground text-sm sm:text-base">
                        {tech.name}
                      </h4>
                      <p className="text-muted-foreground text-xs sm:text-sm">
                        {tech.category}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -5, scale: 1.02, transition: { duration: 0.3 } }
                }
                className="p-6 bg-card/80 backdrop-blur-lg rounded-xl border border-border/40 shadow-lg text-center"
              >
                <div className="flex justify-center text-primary mb-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8">{stat.icon}</div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base text-foreground/70 font-medium">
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

export default TechnologiesSection
