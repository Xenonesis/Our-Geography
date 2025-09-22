'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Search, Filter, MapPin, Calendar, User, Palette } from 'lucide-react'

export function SearchFunctionality() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const filters = [
    { id: 'all', label: 'All', icon: Search },
    { id: 'sites', label: 'Heritage Sites', icon: MapPin },
    { id: 'history', label: 'History', icon: Calendar },
    { id: 'personalities', label: 'Personalities', icon: User },
    { id: 'culture', label: 'Culture', icon: Palette },
  ]

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 font-playfair mb-4">
            Explore Bihar's Heritage
          </h2>
          <p className="text-gray-600">
            Search through our comprehensive collection of historical sites, personalities, and cultural treasures
          </p>
        </motion.div>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            {/* Search input */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search for heritage sites, personalities, festivals, or historical events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 mb-6">
              {filters.map((filter) => (
                <Button
                  key={filter.id}
                  variant={selectedFilter === filter.id ? "heritage" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFilter(filter.id)}
                  className="flex items-center space-x-2"
                >
                  <filter.icon className="h-4 w-4" />
                  <span>{filter.label}</span>
                </Button>
              ))}
            </div>

            {/* Quick suggestions */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Popular Searches:</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'Mahabodhi Temple',
                  'Nalanda University',
                  'Buddha',
                  'Madhubani Painting',
                  'Chhath Puja',
                  'Ashoka',
                  'Rajgir'
                ].map((suggestion, index) => (
                  <motion.button
                    key={suggestion}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    onClick={() => setSearchQuery(suggestion)}
                    className="px-3 py-1 bg-heritage-100 text-heritage-800 text-sm rounded-full hover:bg-heritage-200 transition-colors duration-200"
                  >
                    {suggestion}
                  </motion.button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}