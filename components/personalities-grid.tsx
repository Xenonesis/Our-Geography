'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { personalities } from '@/lib/data'
import { Calendar, MapPin, Star, ArrowRight } from 'lucide-react'

const categoryColors = {
  'Religious Leader': 'from-orange-500 to-red-500',
  'Political Philosopher': 'from-blue-500 to-indigo-500',
  'Political Leader': 'from-green-500 to-emerald-500',
  'Scholar': 'from-purple-500 to-violet-500',
}

export function PersonalitiesGrid() {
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
            Legendary Figures
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the remarkable individuals who left an indelible mark on history
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {personalities.map((person, index) => (
            <motion.div
              key={person.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="group cursor-pointer h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <Link href={`/personalities/${person.id}`}>
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={person.image}
                      alt={person.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    {/* Category badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full text-white bg-gradient-to-r ${categoryColors[person.category] || 'from-gray-500 to-gray-600'}`}>
                        {person.category}
                      </span>
                    </div>

                    {/* Rating/Significance */}
                    <div className="absolute top-4 right-4 flex items-center space-x-1 bg-black/30 backdrop-blur-sm rounded-full px-2 py-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-white text-xs">Legendary</span>
                    </div>

                    {/* Name overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold text-white mb-1">
                        {person.name}
                      </h3>
                      <p className="text-white/90 text-sm">
                        {person.period}
                      </p>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Significance</h4>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                        {person.significance}
                      </p>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-gray-600 text-sm">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>{person.period}</span>
                      </div>
                      <div className="flex items-center text-gray-600 text-sm">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{person.connectionToBihar}</span>
                      </div>
                    </div>

                    {/* Key achievements preview */}
                    <div className="mb-4">
                      <h5 className="font-medium text-gray-900 mb-2 text-sm">Key Achievements:</h5>
                      <ul className="space-y-1">
                        {person.achievements.slice(0, 2).map((achievement, i) => (
                          <li key={i} className="flex items-start text-xs text-gray-600">
                            <div className="w-1.5 h-1.5 bg-heritage-400 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                            <span className="line-clamp-1">{achievement}</span>
                          </li>
                        ))}
                        {person.achievements.length > 2 && (
                          <li className="text-xs text-heritage-600 font-medium">
                            +{person.achievements.length - 2} more achievements
                          </li>
                        )}
                      </ul>
                    </div>
                    
                    <Button variant="ghost" size="sm" className="group-hover:text-heritage-600 transition-colors duration-300 p-0 w-full justify-between">
                      <span>Learn More</span>
                      <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Load more */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Button variant="heritage" size="lg">
            Explore All Personalities
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}