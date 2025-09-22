'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Palette, Music, Calendar, BookOpen, Utensils, Shirt } from 'lucide-react'

const categories = [
  {
    title: 'Traditional Arts',
    description: 'Madhubani painting, Patna Qalam, and other folk art forms',
    icon: Palette,
    color: 'from-pink-500 to-rose-500',
    items: ['Madhubani Painting', 'Patna Qalam', 'Tikuli Art', 'Sujani Embroidery'],
    href: '/culture/arts'
  },
  {
    title: 'Music & Dance',
    description: 'Classical and folk music traditions, dance forms',
    icon: Music,
    color: 'from-blue-500 to-indigo-500',
    items: ['Bidesia Theatre', 'Jat Jatin', 'Darbhanga Gharana', 'Folk Songs'],
    href: '/culture/music-dance'
  },
  {
    title: 'Festivals',
    description: 'Vibrant celebrations and religious observances',
    icon: Calendar,
    color: 'from-orange-500 to-red-500',
    items: ['Chhath Puja', 'Durga Puja', 'Saraswati Puja', 'Kali Puja'],
    href: '/culture/festivals'
  },
  {
    title: 'Literature',
    description: 'Rich literary traditions in Maithili, Hindi, and Sanskrit',
    icon: BookOpen,
    color: 'from-green-500 to-emerald-500',
    items: ['Vidyapati\'s Works', 'Maithili Literature', 'Modern Poetry', 'Folk Tales'],
    href: '/culture/literature'
  },
  {
    title: 'Cuisine',
    description: 'Traditional Bihari flavors and culinary heritage',
    icon: Utensils,
    color: 'from-yellow-500 to-orange-500',
    items: ['Litti Chokha', 'Sattu Paratha', 'Thekua', 'Khaja'],
    href: '/culture/cuisine'
  },
  {
    title: 'Crafts & Textiles',
    description: 'Handloom, handicrafts, and traditional clothing',
    icon: Shirt,
    color: 'from-purple-500 to-violet-500',
    items: ['Khadi Weaving', 'Bamboo Crafts', 'Leather Goods', 'Traditional Attire'],
    href: '/culture/crafts'
  }
]

export function CultureCategories() {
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
            Cultural Categories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore the diverse aspects of Bihar's rich cultural heritage
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Link href={category.href}>
                <Card className="group cursor-pointer h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <CardContent className="p-6">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <category.icon className="h-8 w-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-heritage-600 transition-colors duration-300">
                      {category.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {category.description}
                    </p>
                    
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Featured Items:</h4>
                      {category.items.map((item, i) => (
                        <div key={i} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-heritage-400 rounded-full mr-3" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}