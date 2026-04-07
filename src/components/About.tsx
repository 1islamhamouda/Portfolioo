'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code2, Database, Palette, Globe, Smartphone, Zap } from 'lucide-react'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skills = [
    { name: 'React', icon: Code2, level: 85 },
    { name: 'JavaScript', icon: Database, level: 80 },
    { name: 'Tailwind CSS', icon: Palette, level: 85 },
    { name: 'HTML/CSS', icon: Globe, level: 90 },
    { name: 'React Native', icon: Smartphone, level: 75 },
    { name: 'Git', icon: Zap, level: 80 },
  ]

  return (
    <section id="about" className="py-20 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/20 to-gray-800/20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-white">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-gray-600 mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-heavy rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">
                Junior Frontend Developer
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                I'm a passionate junior frontend developer focused on building modern, responsive web applications. I love creating clean user interfaces and solving problems through code.
              </p>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Through my projects, I've developed strong skills in React, state management, and API integration. I'm eager to contribute to real-world applications and continue growing as a developer.
              </p>
              <div className="flex flex-wrap gap-3">
                {['React', 'JavaScript', 'Tailwind CSS', 'React Native', 'Zustand', 'Git'].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 border border-gray-700 rounded-full text-sm font-medium text-white hover:bg-white hover:text-black transition-all duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="glass-heavy rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-8">Technical Skills</h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <skill.icon className="w-5 h-5 text-gray-400" />
                        <span className="text-white font-medium">{skill.name}</span>
                      </div>
                      <span className="text-gray-400 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                        className="h-2 bg-gray-400 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
