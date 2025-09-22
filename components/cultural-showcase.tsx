'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight, Palette, Music, Calendar, BookOpen } from 'lucide-react'
import Link from 'next/link'

const culturalItems = [
  {
    category: 'Traditional Art',
    title: 'Madhubani Painting',
    description: 'Intricate folk art from the Mithila region featuring vibrant colors and mythological themes.',
    icon: Palette,
    color: 'from-pink-500 to-rose-500',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    href: '/culture/madhubani',
  },
  {
    category: 'Music & Dance',
    title: 'Bidesia Folk Theatre',
    description: 'Social drama form created by Bhikhari Thakur addressing rural life and social issues.',
    icon: Music,
    color: 'from-blue-500 to-indigo-500',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    href: '/culture/bidesia',
  },
  {
    category: 'Festivals',
    title: 'Chhath Puja',
    description: 'Bihar\'s most distinctive festival dedicated to the Sun God, celebrated with great devotion.',
    icon: Calendar,
    color: 'from-orange-500 to-red-500',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    href: '/culture/chhath-puja',
  },
  {
    category: 'Literature',
    title: 'Maithili Literature',
    description: 'Rich literary tradition including works by Vidyapati and other renowned poets.',
    icon: BookOpen,
    color: 'from-green-500 to-emerald-500',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    href: '/culture/literature',
  },
]

export function CulturalShowcase() {
  return (
    <section className="py-20 bg-gradient-to-br from-heritage-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 font-playfair mb-4">
            Cultural Treasures
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the vibrant traditions, arts, and festivals that define Bihar's cultural identity
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {culturalItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Link href={item.href}>
                <Card className="group cursor-pointer h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="relative">
                    <motion.img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Icon overlay */}
                    <div className={`absolute top-4 right-4 w-12 h-12 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center shadow-lg`}>
                      <item.icon className="h-6 w-6 text-white" />
                    </div>
                    
                    {/* Category badge */}
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 bg-white/90 text-gray-800 text-sm font-medium rounded-full">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-saffron transition-colors duration-300">
                      {item.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Cultural stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {[
            { number: '20+', label: 'Art Forms' },
            { number: '50+', label: 'Festivals' },
            { number: '15+', label: 'Dance Styles' },
            { number: '100+', label: 'Folk Songs' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-saffron font-playfair mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Immerse Yourself in Bihar's Cultural Heritage
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              From ancient art forms to vibrant festivals, discover the traditions that have been 
              passed down through generations and continue to thrive today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/culture">
                <Button variant="heritage" size="lg">
                  Explore Culture
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/virtual-tours">
                <Button variant="outline" size="lg">
                  Take Virtual Tour
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}