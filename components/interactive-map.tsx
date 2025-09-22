'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, Navigation, Phone, Clock, Car, Train, Plane } from 'lucide-react'
import { heritageSites } from '@/lib/data'

interface MapMarker {
  id: string
  name: string
  lat: number
  lng: number
  type: string
  image: string
}

const biharMap: MapMarker[] = [
  { id: 'bodh-gaya', name: 'Mahabodhi Temple', lat: 24.6959, lng: 84.9910, type: 'UNESCO Site', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400' },
  { id: 'nalanda', name: 'Nalanda University', lat: 25.1358, lng: 85.4477, type: 'UNESCO Site', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400' },
  { id: 'rajgir', name: 'Rajgir', lat: 25.0259, lng: 85.4211, type: 'Ancient Capital', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400' },
  { id: 'vaishali', name: 'Vaishali', lat: 25.9918, lng: 85.1318, type: 'Ancient Republic', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400' },
  { id: 'pawapuri', name: 'Pawapuri', lat: 25.0851, lng: 85.4539, type: 'Jain Site', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400' },
  { id: 'patna', name: 'Patna', lat: 25.5941, lng: 85.1376, type: 'State Capital', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400' },
]

export function InteractiveMap() {
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null)
  const [hoveredMarker, setHoveredMarker] = useState<string | null>(null)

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
            Interactive Heritage Map
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore Bihar's heritage sites on our interactive map and plan your cultural journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Container */}
          <div className="lg:col-span-2">
            <Card className="h-96 border-0 shadow-lg overflow-hidden">
              <div className="relative h-full bg-gradient-to-br from-green-100 via-blue-100 to-green-200">
                {/* SVG Map of Bihar */}
                <svg
                  viewBox="0 0 400 300"
                  className="w-full h-full"
                  style={{ filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))' }}
                >
                  {/* Bihar state outline */}
                  <path
                    d="M50 80 L350 80 L350 220 L50 220 Z"
                    fill="rgba(193, 153, 102, 0.2)"
                    stroke="rgba(193, 153, 102, 0.5)"
                    strokeWidth="2"
                  />
                  
                  {/* Heritage site markers */}
                  {biharMap.map((marker, index) => {
                    const x = 50 + ((marker.lng - 84) * 75)
                    const y = 80 + ((25.5 - marker.lat) * 100)
                    
                    return (
                      <motion.g
                        key={marker.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: index * 0.2, duration: 0.5 }}
                      >
                        <motion.circle
                          cx={x}
                          cy={y}
                          r={hoveredMarker === marker.id ? 12 : 8}
                          fill={selectedMarker?.id === marker.id ? "#FF9933" : "#C19966"}
                          stroke="white"
                          strokeWidth="2"
                          className="cursor-pointer drop-shadow-md"
                          whileHover={{ scale: 1.2 }}
                          onClick={() => setSelectedMarker(marker)}
                          onMouseEnter={() => setHoveredMarker(marker.id)}
                          onMouseLeave={() => setHoveredMarker(null)}
                        />
                        
                        {/* Marker label */}
                        <text
                          x={x}
                          y={y - 20}
                          textAnchor="middle"
                          className="text-xs font-medium fill-gray-700 pointer-events-none"
                        >
                          {marker.name.split(' ')[0]}
                        </text>
                        
                        {/* Pulse animation for important sites */}
                        {marker.type === 'UNESCO Site' && (
                          <motion.circle
                            cx={x}
                            cy={y}
                            r={15}
                            fill="none"
                            stroke="#FF9933"
                            strokeWidth="2"
                            opacity={0.6}
                            animate={{
                              r: [8, 20, 8],
                              opacity: [0.6, 0, 0.6],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                        )}
                      </motion.g>
                    )
                  })}
                </svg>

                {/* Map controls */}
                <div className="absolute top-4 right-4 space-y-2">
                  <Button size="sm" variant="outline" className="bg-white/90">
                    <Navigation className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="bg-white/90">
                    Satellite
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Site Information Panel */}
          <div className="space-y-6">
            <AnimatePresence mode="wait">
              {selectedMarker ? (
                <motion.div
                  key={selectedMarker.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="border-0 shadow-lg">
                    <div className="relative overflow-hidden">
                      <img
                        src={selectedMarker.image}
                        alt={selectedMarker.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-heritage-600 text-white text-xs rounded-full">
                          {selectedMarker.type}
                        </span>
                      </div>
                    </div>
                    
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {selectedMarker.name}
                      </h3>
                      
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center text-gray-600">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span className="text-sm">
                            {selectedMarker.lat.toFixed(4)}°N, {selectedMarker.lng.toFixed(4)}°E
                          </span>
                        </div>
                        
                        {/* Travel information */}
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="text-center p-2 bg-gray-50 rounded">
                            <Car className="w-4 h-4 mx-auto mb-1 text-gray-600" />
                            <span className="text-gray-600">2-3 hrs</span>
                          </div>
                          <div className="text-center p-2 bg-gray-50 rounded">
                            <Train className="w-4 h-4 mx-auto mb-1 text-gray-600" />
                            <span className="text-gray-600">1-2 hrs</span>
                          </div>
                          <div className="text-center p-2 bg-gray-50 rounded">
                            <Plane className="w-4 h-4 mx-auto mb-1 text-gray-600" />
                            <span className="text-gray-600">30 min</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="heritage" size="sm" className="w-full">
                          Get Directions
                        </Button>
                        <Button variant="outline" size="sm" className="w-full">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center p-8"
                >
                  <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Select a Heritage Site
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Click on any marker to view detailed information and travel options
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick stats */}
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Quick Stats</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Sites</span>
                    <span className="font-medium">{biharMap.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">UNESCO Sites</span>
                    <span className="font-medium">
                      {biharMap.filter(m => m.type === 'UNESCO Site').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Ancient Sites</span>
                    <span className="font-medium">
                      {biharMap.filter(m => m.type.includes('Ancient')).length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}