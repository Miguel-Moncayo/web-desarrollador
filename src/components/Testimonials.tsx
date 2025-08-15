'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  content: string
  avatar: string
  rating: number
  project: string
}

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading testimonials from API
    const loadTestimonials = async () => {
      try {
        // In a real app, this would be an API call
        const mockData: Testimonial[] = [
          {
            id: 1,
            name: 'Sarah Johnson',
            role: 'CEO',
            company: 'TechStart Inc.',
            content: 'Working with this developer was an absolute pleasure. They delivered a high-quality, responsive website that exceeded our expectations. Their attention to detail and technical expertise is impressive.',
            avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
            rating: 5,
            project: 'E-commerce Platform',
          },
          {
            id: 2,
            name: 'Michael Chen',
            role: 'Product Manager',
            company: 'InnovateCo',
            content: 'The developer\'s frontend skills are exceptional. They created a beautiful, intuitive user interface that our customers love. Their ability to translate our vision into a functional product is remarkable.',
            avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
            rating: 5,
            project: 'Task Management App',
          },
          {
            id: 3,
            name: 'Emily Rodriguez',
            role: 'Founder',
            company: 'Creative Solutions',
            content: 'I\'ve worked with many developers, but few have the combination of technical skill and creativity that this developer brings to every project. They\'re a true full-stack specialist who delivers results.',
            avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
            rating: 5,
            project: 'Real Estate Dashboard',
          },
          {
            id: 4,
            name: 'David Kim',
            role: 'CTO',
            company: 'DataFlow Analytics',
            content: 'Outstanding work on our analytics dashboard. The developer implemented complex data visualizations with D3.js and created a seamless user experience. Highly recommended for any frontend project.',
            avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
            rating: 5,
            project: 'Social Media Analytics',
          },
          {
            id: 5,
            name: 'Lisa Thompson',
            role: 'Marketing Director',
            company: 'FitLife Studios',
            content: 'The fitness tracking app they built for us is fantastic. Great attention to UX/UI design and smooth performance across all devices. The developer really understands mobile-first development.',
            avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
            rating: 5,
            project: 'Fitness Tracking App',
          },
          {
            id: 6,
            name: 'James Wilson',
            role: 'Head of Education',
            company: 'EduTech Academy',
            content: 'Our online learning platform has never been better. The developer implemented video streaming, user authentication, and a beautiful interface. Students and teachers love the new system.',
            avatar: 'https://randomuser.me/api/portraits/men/55.jpg',
            rating: 5,
            project: 'Online Learning Platform',
          },
        ]

        // Simulate API delay
        setTimeout(() => {
          setTestimonials(mockData)
          setLoading(false)
        }, 1000)
      } catch (error) {
        console.error('Error loading testimonials:', error)
        setLoading(false)
      }
    }

    loadTestimonials()
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  if (loading) {
    return (
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading testimonials...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Client Testimonials</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            What my clients say about working with me and the projects we've built together.
          </p>
        </motion.div>

        {/* Featured Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-12">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <Quote className="w-16 h-16 mb-6 opacity-50" />
                  <motion.blockquote
                    key={currentIndex}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                    className="text-2xl font-medium mb-8 leading-relaxed"
                  >
                    "{testimonials[currentIndex]?.content}"
                  </motion.blockquote>
                  
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="flex">
                      {renderStars(testimonials[currentIndex]?.rating)}
                    </div>
                    <span className="text-sm opacity-75">
                      {testimonials[currentIndex]?.project}
                    </span>
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center space-x-4">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={prevTestimonial}
                      className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={nextTestimonial}
                      className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="text-center">
                  <motion.img
                    key={currentIndex}
                    src={testimonials[currentIndex]?.avatar}
                    alt={testimonials[currentIndex]?.name}
                    className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-white/30"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <h3 className="text-2xl font-bold mb-2">
                      {testimonials[currentIndex]?.name}
                    </h3>
                    <p className="text-lg opacity-90 mb-1">
                      {testimonials[currentIndex]?.role}
                    </p>
                    <p className="text-base opacity-75">
                      {testimonials[currentIndex]?.company}
                    </p>
                  </motion.div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* All Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={testimonial.id} variants={cardVariants}>
              <Card 
                className={`group h-full bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer ${
                  index === currentIndex ? 'ring-2 ring-indigo-600' : ''
                }`}
                onClick={() => goToTestimonial(index)}
              >
                <CardContent className="p-8">
                  <Quote className="w-8 h-8 text-indigo-600 mb-4 opacity-50" />
                  
                  <div className="flex mb-4">
                    {renderStars(testimonial.rating)}
                  </div>

                  <blockquote className="text-gray-700 mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </blockquote>

                  <div className="flex items-center space-x-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors duration-300">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {testimonial.role} at {testimonial.company}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                      {testimonial.project}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gray-50 rounded-2xl p-8"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">30+</div>
              <div className="text-lg text-gray-600">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">5.0</div>
              <div className="text-lg text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">100%</div>
              <div className="text-lg text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials