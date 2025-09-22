'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight, Crown, Sword, Flag } from 'lucide-react'

const periods = [
  {
    title: 'Ancient Period',
    timeRange: '6th century BCE - 6th century CE',
    description: 'The golden age of Bihar with the rise of Magadha Empire, birth of Buddhism and Jainism, and the reign of great emperors like Chandragupta Maurya and Ashoka.',
    icon: Crown,
    color: 'from-blue-600 to-blue-700',
    highlights: [
      'Birth of Gautama Buddha (563 BCE)',
      'Magadha Empire establishment',
      'Mauryan Empire under Chandragupta and Ashoka',
      'Gupta Empire golden age',
      'Nalanda University founded (427 CE)'
    ],
    keyFigures: ['Buddha', 'Mahavira', 'Chandragupta Maurya', 'Ashoka', 'Chanakya'],
    href: '/history/ancient'
  },
  {
    title: 'Medieval Period',
    timeRange: '6th century CE - 18th century CE',
    description: 'The era of Pala dynasty, Islamic invasions, and the establishment of various regional kingdoms that shaped Bihar\'s medieval landscape.',
    icon: Sword,
    color: 'from-purple-600 to-purple-700',
    highlights: [
      'Pala Dynasty rule (8th-12th century)',
      'Vikramshila University founded',
      'Islamic invasions and Delhi Sultanate',
      'Mughal Empire influence',
      'Sher Shah Suri\'s administrative reforms'
    ],
    keyFigures: ['Dharmapala', 'Sher Shah Suri', 'Akbar', 'Aurangzeb'],
    href: '/history/medieval'
  },
  {
    title: 'Modern Period',
    timeRange: '18th century CE - Present',
    description: 'The colonial era, India\'s independence movement, and Bihar\'s role in shaping modern India with contributions from great leaders and social reformers.',
    icon: Flag,
    color: 'from-green-600 to-green-700',
    highlights: [
      'British colonial rule',
      'Champaran Satyagraha (1917)',
      'Independence movement leadership',
      'Formation of modern Bihar',
      'Post-independence development'
    ],
    keyFigures: ['Rajendra Prasad', 'Jayaprakash Narayan', 'Mahatma Gandhi', 'Khan Abdul Ghaffar Khan'],
    href: '/history/modern'
  }
]

export function HistoryPeriods() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 font-playfair mb-4">
            Historical Periods
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore Bihar's history through three major periods that shaped its identity
          </p>
        </motion.div>

        <div className="space-y-8">
          {periods.map((period, index) => (
            <motion.div
              key={period.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className={`h-2 bg-gradient-to-r ${period.color}`} />
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
                  {/* Main content */}
                  <div className="lg:col-span-2">
                    <div className="flex items-center mb-4">
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${period.color} flex items-center justify-center mr-6`}>
                        <period.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 font-playfair">
                          {period.title}
                        </h3>
                        <p className="text-heritage-600 font-medium">
                          {period.timeRange}
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-6">
                      {period.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Key Highlights:</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {period.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start">
                            <div className="w-2 h-2 bg-saffron rounded-full mt-2 mr-3 flex-shrink-0" />
                            <span className="text-gray-600">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link href={period.href}>
                      <Button variant="heritage" className="group">
                        Explore {period.title}
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>

                  {/* Key figures sidebar */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Key Figures</h4>
                    <div className="space-y-3">
                      {period.keyFigures.map((figure, i) => (
                        <div key={i} className="flex items-center">
                          <div className="w-8 h-8 bg-heritage-200 rounded-full flex items-center justify-center mr-3">
                            <span className="text-heritage-800 text-sm font-medium">
                              {figure.charAt(0)}
                            </span>
                          </div>
                          <span className="text-gray-700">{figure}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}