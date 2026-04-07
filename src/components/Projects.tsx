'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, Play } from 'lucide-react'
import Image from 'next/image'

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-featured e-commerce web application with product catalog, shopping cart, search functionality, and responsive design. Implemented state management with Zustand and clean component architecture.',
      tech: ['React', 'Zustand', 'Tailwind CSS', 'React Router', 'JavaScript'],
      image: '/project4.png',
      liveUrl: 'https://reliable-dango-1cba93.netlify.app/',
      githubUrl: 'https://github.com',
      featured: true,
    },
    {
      title: 'Admin Dashboard',
      description: 'Administrative dashboard with data visualization, user management interface, and API integration. Built with React and integrated charts for analytics display.',
      tech: ['React', 'Zustand', 'Tailwind CSS', 'API Integration', 'Charts'],
      image: '/project2.png',
      liveUrl: 'https://admindashborrd.netlify.app/',
      githubUrl: 'https://github.com',
      featured: true,
    },
    {
      title: 'Movies Mobile App',
      description: 'React Native mobile application for browsing movies with API integration. Features include movie search, detailed views, and smooth navigation patterns.',
      tech: ['React Native', 'Expo', 'TypeScript', 'API Integration', 'Navigation'],
      image: '/project1.jpg',
      liveUrl: 'https://www.facebook.com/share/v/1DM5U7TZJ8/',
      githubUrl: 'https://github.com',
      featured: false,
    },
    {
      title: 'Weather App',
      description: 'Clean and intuitive weather application with real-time data fetching from weather API. Features current conditions, forecasts, and responsive design.',
      tech: ['HTML', 'CSS', 'JavaScript', 'API Integration', 'Responsive Design'],
      image: '/project3.png',
      liveUrl: 'https://weathertodey.netlify.app/',
      githubUrl: 'https://github.com',
      featured: false,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section id="projects" className="py-20 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-l from-gray-900/20 to-gray-800/20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-white">Featured Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore my latest work and see how I bring ideas to life through code
          </p>
          <div className="w-24 h-1 bg-gray-600 mx-auto mt-4" />
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="glass-heavy rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-gray-500/10 transition-all duration-500">
                {/* Project image */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-700/20 to-gray-600/20 z-10" />
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                  {project.featured && (
                    <div className="absolute top-4 right-4 z-20">
                      <span className="px-3 py-1 bg-gray-700 text-white text-xs font-semibold rounded-full">
                        Featured
                      </span>
                    </div>
                  )}
                </div>

                {/* Project content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gray-300 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 border border-gray-700 rounded-full text-xs font-medium text-gray-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-3">
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white text-black rounded-lg font-medium hover:bg-gray-100 hover:shadow-lg hover:shadow-gray-500/10 transition-all duration-300"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </motion.a>
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center justify-center px-4 py-2 border border-gray-700 text-white rounded-lg font-medium hover:bg-white hover:text-black transition-all duration-300"
                    >
                      <Github className="w-4 h-4" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
