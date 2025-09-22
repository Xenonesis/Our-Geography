'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight, Calendar, MapPin, User } from 'lucide-react'

const featuredContent = [
  {
    type: 'Historical Site',
    title: 'Mahabodhi Temple Complex',
    description: 'The sacred site where Buddha attained enlightenment, featuring the holy Bodhi Tree and ancient temple architecture.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    date: 'Built: 3rd century BCE',
    location: 'Bodh Gaya, Bihar',
    href: '/heritage-sites/mahabodhi',
    featured: true,
  },
  {
    type: 'Ancient University',
    title: 'Nalanda Mahavihara',
    description: 'The world\'s oldest residential university that attracted scholars from across Asia for over 700 years.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    date: 'Established: 427 CE',
    location: 'Nalanda, Bihar',
    href: '/heritage-sites/nalanda',
    featured: true,
  },
  {
    type: 'Historical Figure',
    title: 'Emperor Ashoka',
    description: 'The great Mauryan emperor who embraced Buddhism and spread its message of peace across his vast empire.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    date: 'Reign: 268-232 BCE',
    location: 'Magadha Empire',
    href: '/personalities/ashoka',
    featured: false,
  },
  {
    type: 'Cultural Art',
    title: 'Madhubani Painting',
    description: 'Traditional Mithila art form known for its vibrant colors and intricate patterns depicting mythology.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    date: 'Origin: Ancient times',
    location: 'Mithila region, Bihar',
    href: '/culture/madhubani',
    featured: false,
  },
]

export function FeaturedContent() {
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
            Featured Highlights
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the most significant sites, personalities, and cultural treasures of Bihar
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Main featured items */}
          {featuredContent.filter(item => item.featured).map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <Link href={item.href}>
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                      whileHover={{ scale: 1.05 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-saffron text-white text-sm font-medium rounded-full">
                        {item.type}
                      </span>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-saffron transition-colors duration-300">
                      {item.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{item.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                    
                    <Button variant="ghost" className="group-hover:text-saffron transition-colors duration-300 p-0">
                      Explore Details
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Secondary featured items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredContent.filter(item => !item.featured).map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group cursor-pointer border-0 shadow-md hover:shadow-lg transition-all duration-300">
                <Link href={item.href}>
                  <div className="flex">
                    <div className="w-1/3">
                      <motion.img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="w-2/3 p-6">
                      <div className="mb-2">
                        <span className="px-2 py-1 bg-heritage-100 text-heritage-800 text-xs font-medium rounded">
                          {item.type}
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-saffron transition-colors duration-300">
                        {item.title}
                      </h3>
                      
                      <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                        {item.description}
                      </p>
                      
                      <div className="space-y-1 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{item.date}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link href="/heritage-sites">
            <Button variant="heritage" size="lg">
              Explore All Heritage Sites
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}