'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight, Award, Users, Globe } from 'lucide-react'
import { culturalElements } from '@/lib/data'

export function ArtFormsSection() {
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
            Traditional Art Forms
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the exquisite art forms that have been preserved and practiced for generations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Madhubani Painting Feature */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop"
                alt="Madhubani Painting"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Madhubani Painting</h3>
                <p className="text-sm opacity-90">UNESCO recognized folk art</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-3xl font-bold text-gray-900 font-playfair mb-4">
                Madhubani Art
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Also known as Mithila painting, this traditional art form originated in the Mithila region 
                of Bihar. Characterized by intricate patterns, vibrant colors, and mythological themes, 
                Madhubani paintings are created using natural dyes and pigments.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Award, label: 'UNESCO Recognition', value: '2020' },
                { icon: Users, label: 'Active Artists', value: '5000+' },
                { icon: Globe, label: 'Global Reach', value: '50+ Countries' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-4 bg-heritage-50 rounded-lg"
                >
                  <stat.icon className="w-8 h-8 text-heritage-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-heritage-700">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Key Characteristics:</h4>
              {[
                'Natural dyes and pigments',
                'Geometric patterns and motifs',
                'Mythological and religious themes',
                'Traditionally practiced by women',
                'Passed down through generations'
              ].map((characteristic, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center"
                >
                  <div className="w-2 h-2 bg-heritage-400 rounded-full mr-3" />
                  <span className="text-gray-600">{characteristic}</span>
                </motion.div>
              ))}
            </div>

            <Button variant="heritage" className="group">
              Learn More About Madhubani
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>

        {/* Other Art Forms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {culturalElements.filter(element => element.category === 'Art').slice(1).map((artForm, index) => (
            <motion.div
              key={artForm.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group cursor-pointer h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={artForm.image}
                    alt={artForm.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-heritage-600 transition-colors duration-300">
                    {artForm.name}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {artForm.description}
                  </p>
                  
                  <div className="text-xs text-gray-500">
                    <span className="font-medium">Origin:</span> {artForm.origin}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}