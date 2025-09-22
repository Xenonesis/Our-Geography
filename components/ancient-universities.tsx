'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { educationalInstitutions } from '@/lib/data'
import { BookOpen, Users, Globe, Calendar, ArrowRight, Award } from 'lucide-react'

export function AncientUniversities() {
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
            Ancient Universities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore the legendary centers of learning that attracted scholars from across the ancient world
          </p>
        </motion.div>

        <div className="space-y-16">
          {educationalInstitutions.map((institution, index) => (
            <motion.div
              key={institution.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="overflow-hidden border-0 shadow-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={institution.image}
                      alt={institution.name}
                      className="w-full h-96 lg:h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-6 left-6 text-white">
                      <h3 className="text-3xl font-bold mb-2">{institution.name}</h3>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          <span>{institution.period}</span>
                        </div>
                        <div className="flex items-center">
                          <Award className="w-4 h-4 mr-1" />
                          <span>{institution.type}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 className="text-3xl font-bold text-gray-900 font-playfair mb-4">
                      {institution.name}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {institution.description}
                    </p>

                    {/* Key features */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {institution.features.map((feature, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="flex items-start"
                          >
                            <div className="w-2 h-2 bg-indigo-400 rounded-full mt-2 mr-3 flex-shrink-0" />
                            <span className="text-gray-600 text-sm">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Subjects taught */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Subjects Taught:</h4>
                      <div className="flex flex-wrap gap-2">
                        {institution.subjects.map((subject, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full"
                          >
                            {subject}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Notable scholars */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Notable Scholars:</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {institution.notableScholars.map((scholar, i) => (
                          <div key={i} className="flex items-center">
                            <div className="w-8 h-8 bg-indigo-200 rounded-full flex items-center justify-center mr-3">
                              <span className="text-indigo-800 text-sm font-medium">
                                {scholar.charAt(0)}
                              </span>
                            </div>
                            <span className="text-gray-700 text-sm">{scholar}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button variant="heritage" className="group">
                      Learn More About {institution.name.split(' ')[0]}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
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