'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { MapPin, Camera, Clock } from 'lucide-react'

export function HeritageSitesHero() {
  return (
    <section className="relative py-24 bg-gradient-to-br from-green-900 via-green-800 to-emerald-700 text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='m0 40 40-40V0H0v40ZM40 40V20L20 40h20Z'/%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-green-600 rounded-full mb-8"
          >
            <MapPin className="w-10 h-10 text-white" />
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-bold font-playfair mb-6">
            Heritage Sites
          </h1>
          
          <p className="text-xl md:text-2xl text-green-200 max-w-3xl mx-auto mb-12 leading-relaxed">
            Explore UNESCO World Heritage Sites and magnificent monuments that showcase 
            Bihar's architectural grandeur and spiritual significance.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: MapPin,
                number: '15+',
                title: 'Historic Sites',
                description: 'Ancient monuments and archaeological wonders',
              },
              {
                icon: Camera,
                number: '2',
                title: 'UNESCO Sites',
                description: 'World Heritage Sites of global significance',
              },
              {
                icon: Clock,
                number: '2500+',
                title: 'Years Old',
                description: 'Some of the oldest structures in India',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-green-300 font-playfair mb-2">
                  {item.number}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-green-200">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button 
              variant="heritage" 
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              Explore Sites
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-green-800"
            >
              Virtual Tours
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}