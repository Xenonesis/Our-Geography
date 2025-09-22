'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, ArrowRight, Clock, Tag } from 'lucide-react'

const updates = [
  {
    type: 'Archaeological Discovery',
    title: 'New Buddhist Monastery Ruins Discovered Near Nalanda',
    excerpt: 'Recent excavations have revealed a previously unknown monastery complex dating back to the 8th century CE.',
    date: '2024-01-15',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop',
    href: '/news/nalanda-discovery-2024',
  },
  {
    type: 'Cultural Event',
    title: 'Bihar Heritage Festival 2024 Announced',
    excerpt: 'Annual celebration of Bihar\'s cultural heritage featuring traditional arts, music, and exhibitions.',
    date: '2024-01-10',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop',
    href: '/news/heritage-festival-2024',
  },
  {
    type: 'Conservation',
    title: 'Mahabodhi Temple Conservation Project Completed',
    excerpt: 'Major restoration work on the ancient temple structure ensures preservation for future generations.',
    date: '2024-01-05',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop',
    href: '/news/mahabodhi-conservation',
  },
]

export function LatestUpdates() {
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
            Latest Updates
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed about new discoveries, events, and conservation efforts in Bihar's heritage
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {updates.map((update, index) => (
            <motion.div
              key={update.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group cursor-pointer h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <Link href={update.href}>
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={update.image}
                      alt={update.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-saffron text-white text-xs font-medium rounded-full">
                        {update.type}
                      </span>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-saffron transition-colors duration-300 line-clamp-2">
                      {update.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                      {update.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(update.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{update.readTime}</span>
                      </div>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link href="/news">
            <Button variant="heritage" size="lg">
              View All Updates
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}