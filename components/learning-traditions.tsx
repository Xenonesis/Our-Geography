'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { BookOpen, Users, Globe, Lightbulb, Target, Heart } from 'lucide-react'

const learningTraditions = [
  {
    title: 'Residential Learning',
    description: 'Students lived on campus, creating a complete immersive educational environment',
    icon: Users,
    color: 'from-blue-500 to-indigo-500',
  },
  {
    title: 'Debate Culture',
    description: 'Scholarly debates and discussions were central to the learning process',
    icon: Lightbulb,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    title: 'International Exchange',
    description: 'Students and scholars from China, Tibet, Korea, and Southeast Asia',
    icon: Globe,
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Practical Application',
    description: 'Theory combined with practical application and real-world problem solving',
    icon: Target,
    color: 'from-red-500 to-pink-500',
  },
  {
    title: 'Holistic Development',
    description: 'Focus on intellectual, spiritual, and moral development of students',
    icon: Heart,
    color: 'from-purple-500 to-violet-500',
  },
  {
    title: 'Research & Innovation',
    description: 'Original research and innovative thinking were highly encouraged',
    icon: BookOpen,
    color: 'from-teal-500 to-cyan-500',
  },
]

const modernLegacy = [
  'Residential university model adopted globally',
  'International student exchange programs',
  'Research-based higher education',
  'Interdisciplinary studies approach',
  'Debate and discussion methodology',
  'Scholarly peer review systems'
]

export function LearningTraditions() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 font-playfair mb-4">
            Learning Traditions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the innovative educational methods that made Bihar's ancient universities legendary
          </p>
        </motion.div>

        {/* Learning traditions grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {learningTraditions.map((tradition, index) => (
            <motion.div
              key={tradition.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${tradition.color} flex items-center justify-center mx-auto mb-4`}>
                    <tradition.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {tradition.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {tradition.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Modern legacy section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 font-playfair mb-4">
                Modern Legacy
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                The educational innovations pioneered by Nalanda and Vikramshila continue to influence 
                modern higher education systems around the world. Their legacy lives on in contemporary 
                universities and educational practices.
              </p>
              
              <div className="space-y-3">
                {modernLegacy.map((legacy, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center"
                  >
                    <div className="w-2 h-2 bg-indigo-400 rounded-full mr-3" />
                    <span className="text-gray-700">{legacy}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <div className="text-center">
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">
                    Educational Impact
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-indigo-600 font-playfair">700+</div>
                      <div className="text-sm text-gray-600">Years of Operation</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-indigo-600 font-playfair">10,000+</div>
                      <div className="text-sm text-gray-600">Students Educated</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-indigo-600 font-playfair">20+</div>
                      <div className="text-sm text-gray-600">Countries Represented</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-indigo-600 font-playfair">50+</div>
                      <div className="text-sm text-gray-600">Subjects Taught</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}