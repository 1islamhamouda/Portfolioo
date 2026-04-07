'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Code2, 
  Palette, 
  Globe, 
  Smartphone, 
  Database,
  GitBranch,
  Zap,
  Shield
} from 'lucide-react'

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skills = [
    {
      category: 'Frontend Development',
      icon: Code2,
      items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'React Native'],
      color: 'from-gray-600 to-gray-700'
    },
    {
      category: 'Styling & Design',
      icon: Palette,
      items: ['Tailwind CSS', 'Responsive Design', 'UI/UX', 'Framer Motion'],
      color: 'from-gray-700 to-gray-800'
    },
    {
      category: 'State Management',
      icon: Database,
      items: ['Zustand', 'React Hooks', 'Local Storage', 'API Integration'],
      color: 'from-gray-600 to-gray-700'
    },
    {
      category: 'Tools & Workflow',
      icon: GitBranch,
      items: ['Git', 'VS Code', 'Chrome DevTools', 'Netlify', 'Expo'],
      color: 'from-gray-700 to-gray-800'
    }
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
    <section id="skills" className="py-20 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/20 to-gray-800/20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-white">Technical Skills</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies and tools I work with to build modern applications
          </p>
          <div className="w-24 h-1 bg-gray-600 mx-auto mt-4" />
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="glass-heavy rounded-2xl p-6 hover:shadow-2xl hover:shadow-gray-500/10 transition-all duration-500"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${skill.color} flex items-center justify-center mb-4`}>
                <skill.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{skill.category}</h3>
              <div className="space-y-2">
                {skill.items.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full" />
                    <span className="text-sm text-gray-400">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
