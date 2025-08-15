'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'

interface TechItem {
  name: string
  icon: string
  category: string
  proficiency: number
  color: string
}

const TechStack = () => {
  const techStack: TechItem[] = [
    // Frontend Technologies
    { name: 'HTML5', icon: '🌐', category: 'frontend', proficiency: 95, color: 'from-orange-500 to-red-500' },
    { name: 'CSS3', icon: '🎨', category: 'frontend', proficiency: 90, color: 'from-blue-500 to-cyan-500' },
    { name: 'JavaScript', icon: '⚡', category: 'frontend', proficiency: 92, color: 'from-yellow-500 to-orange-500' },
    { name: 'TypeScript', icon: '🔷', category: 'frontend', proficiency: 88, color: 'from-blue-600 to-indigo-600' },
    { name: 'React', icon: '⚛️', category: 'frontend', proficiency: 90, color: 'from-cyan-500 to-blue-500' },
    { name: 'Next.js', icon: '▲', category: 'frontend', proficiency: 85, color: 'from-gray-800 to-gray-900' },
    { name: 'Vue.js', icon: '💚', category: 'frontend', proficiency: 80, color: 'from-green-500 to-emerald-500' },
    { name: 'Angular', icon: '🅰️', category: 'frontend', proficiency: 75, color: 'from-red-600 to-pink-600' },
    
    // Backend Technologies
    { name: 'Node.js', icon: '🟢', category: 'backend', proficiency: 88, color: 'from-green-600 to-emerald-600' },
    { name: 'Express.js', icon: '🚂', category: 'backend', proficiency: 85, color: 'from-gray-700 to-gray-800' },
    { name: 'Python', icon: '🐍', category: 'backend', proficiency: 82, color: 'from-blue-500 to-indigo-500' },
    { name: 'FastAPI', icon: '⚡', category: 'backend', proficiency: 78, color: 'from-teal-500 to-cyan-500' },
    { name: 'NestJS', icon: '🪺', category: 'backend', proficiency: 80, color: 'from-red-500 to-pink-500' },
    
    // Database Technologies
    { name: 'MongoDB', icon: '🍃', category: 'database', proficiency: 85, color: 'from-green-500 to-emerald-500' },
    { name: 'PostgreSQL', icon: '🐘', category: 'database', proficiency: 82, color: 'from-blue-600 to-indigo-600' },
    { name: 'MySQL', icon: '🐬', category: 'database', proficiency: 80, color: 'from-orange-500 to-blue-500' },
    { name: 'Redis', icon: '🔴', category: 'database', proficiency: 75, color: 'from-red-600 to-red-700' },
    
    // DevOps & Tools
    { name: 'Git', icon: '📝', category: 'devops', proficiency: 90, color: 'from-orange-600 to-red-600' },
    { name: 'Docker', icon: '🐳', category: 'devops', proficiency: 78, color: 'from-blue-500 to-cyan-500' },
    { name: 'AWS', icon: '☁️', category: 'devops', proficiency: 75, color: 'from-orange-400 to-yellow-400' },
    { name: 'Vercel', icon: '▲', category: 'devops', proficiency: 88, color: 'from-gray-800 to-gray-900' },
    { name: 'Netlify', icon: '🌐', category: 'devops', proficiency: 85, color: 'from-teal-500 to-cyan-500' },
  ]

  const categories = [
    { id: 'all', label: 'All Technologies', color: 'from-indigo-500 to-purple-500' },
    { id: 'frontend', label: 'Frontend', color: 'from-blue-500 to-cyan-500' },
    { id: 'backend', label: 'Backend', color: 'from-green-500 to-emerald-500' },
    { id: 'database', label: 'Database', color: 'from-orange-500 to-red-500' },
    { id: 'devops', label: 'DevOps & Tools', color: 'from-purple-500 to-pink-500' },
  ]

  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredTech = selectedCategory === 'all' 
    ? techStack 
    : techStack.filter(tech => tech.category === selectedCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="tech-stack" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Tech Stack</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Technologies I specialize in and work with daily to create modern, scalable web applications.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Tech Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
        >
          {filteredTech.map((tech, index) => (
            <motion.div key={tech.name} variants={cardVariants}>
              <Card className="group h-full bg-white border-0 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                <CardContent className="p-6 text-center">
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${tech.color} flex items-center justify-center text-2xl`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {tech.icon}
                  </motion.div>

                  {/* Tech Name */}
                  <h3 className="font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors duration-300">
                    {tech.name}
                  </h3>

                  {/* Proficiency Bar */}
                  <div className="mb-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gray-500">Proficiency</span>
                      <span className="text-xs font-medium text-gray-700">{tech.proficiency}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r ${tech.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tech.proficiency}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="inline-block bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
                    {tech.category}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">20+</div>
              <div className="text-lg opacity-90">Technologies</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5+</div>
              <div className="text-lg opacity-90">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-lg opacity-90">Projects Completed</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TechStack