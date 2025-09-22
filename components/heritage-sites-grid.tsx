'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { heritageSites } from '@/lib/data'
import { MapPin, Clock, Camera, Star, ArrowRight } from 'lucide-react'

const siteCategories = [
  { id: 'all', label: 'All Sites' },
  { id: 'unesco', label: 'UNESCO Sites' },
  { id: 'religious', label: 'Religious Sites' },
  { id: 'archaeological', label: 'Archaeological Sites' },
]

export function HeritageSitesGrid() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredSites = selectedCategory === 'all' 
    ? heritageSites 
    : heritageSites.filter(site => {
        switch (selectedCategory) {
          case 'unesco':
            return site.type === 'UNESCO World Heritage Site'
          case 'religious':
            return ['Mahabodhi Temple Complex', 'Rajgir', 'Vaishali'].includes(site.name)
          case 'archaeological':
            return ['Nalanda Mahavihara'].includes(site.name)
          default:
            return true
        }
      })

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
            Explore Heritage Sites
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the magnificent monuments and archaeological wonders of Bihar
          </p>
        </motion.div>

        {/* Category filter */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-12">
          <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto">
            {siteCategories.map((category) => (
              <TabsTrigger 
                key={category.id} 
                value={category.id}
                className="data-[state=active]:bg-heritage-600 data-[state=active]:text-white"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Sites grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          {filteredSites.map((site, index) => (
            <motion.div
              key={site.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="group cursor-pointer h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <Link href={`/heritage-sites/${site.id}`}>
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={site.images[0]}
                      alt={site.name}
                      className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    
                    {/* Site type badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        site.type === 'UNESCO World Heritage Site' 
                          ? 'bg-red-600 text-white' 
                          : 'bg-heritage-600 text-white'
                      }`}>
                        {site.type === 'UNESCO World Heritage Site' ? 'UNESCO' : site.type}
                      </span>
                    </div>

                    {/* Rating */}
                    <div className="absolute top-4 right-4 flex items-center space-x-1 bg-black/30 backdrop-blur-sm rounded-full px-2 py-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-white text-xs">4.8</span>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-heritage-600 transition-colors duration-300">
                        {site.name}
                      </h3>
                    </div>
                    
                    <div className="flex items-center text-gray-600 mb-3">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="text-sm">{site.location}</span>
                    </div>
                    
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                      {site.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>Est. {site.established}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Camera className="w-3 h-3" />
                        <span>{site.images.length} photos</span>
                      </div>
                    </div>
                    
                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                          <span className="font-medium">Entry:</span> {site.entryFee}
                        </div>
                        <Button variant="ghost" size="sm" className="group-hover:text-heritage-600 transition-colors duration-300 p-0">
                          Explore
                          <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Load more button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Button variant="heritage" size="lg">
            View All Heritage Sites
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}