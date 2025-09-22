'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Clock, MapPin, Users, GraduationCap, Palette, Calendar } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const quickNavItems = [
  {
    title: 'Historical Timeline',
    description: 'Explore 2500+ years of Bihar\'s rich history',
    icon: Clock,
    href: '/history',
    color: 'from-blue-500 to-blue-600',
  },
  {
    title: 'Heritage Sites',
    description: 'Visit UNESCO sites and ancient monuments',
    icon: MapPin,
    href: '/heritage-sites',
    color: 'from-green-500 to-green-600',
  },
  {
    title: 'Personalities',
    description: 'Meet the great figures who shaped history',
    icon: Users,
    href: '/personalities',
    color: 'from-purple-500 to-purple-600',
  },
  {
    title: 'Ancient Universities',
    description: 'Discover Nalanda and Vikramshila',
    icon: GraduationCap,
    href: '/education',
    color: 'from-red-500 to-red-600',
  },
  {
    title: 'Culture & Arts',
    description: 'Experience Madhubani, festivals, and traditions',
    icon: Palette,
    href: '/culture',
    color: 'from-orange-500 to-orange-600',
  },
  {
    title: 'Events & News',
    description: 'Latest discoveries and cultural events',
    icon: Calendar,
    href: '/news',
    color: 'from-teal-500 to-teal-600',
  },
]

export function QuickNavigation() {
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
            Explore Bihar's Heritage
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Navigate through different aspects of Bihar's rich cultural and historical legacy
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {quickNavItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Link href={item.href}>
                <Card className="h-full group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <CardContent className="p-6 relative">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className="h-8 w-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-saffron transition-colors duration-300">
                      {item.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Decorative element */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-r from-transparent to-heritage-100 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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