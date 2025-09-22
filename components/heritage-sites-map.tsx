'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, Navigation, Phone, Clock } from 'lucide-react'
import { heritageSites } from '@/lib/data'

export function HeritageSitesMap() {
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
            Plan Your Heritage Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Interactive map and travel information for visiting Bihar's heritage sites
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map placeholder */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="h-96 border-0 shadow-lg overflow-hidden">
                <div className="relative h-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-heritage-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Interactive Map</h3>
                    <p className="text-gray-600">
                      Interactive map showing all heritage sites will be displayed here
                    </p>
                    <Button variant="heritage" className="mt-4">
                      View Full Map
                    </Button>
                  </div>
                  
                  {/* Sample location markers */}
                  {[
                    { top: '20%', left: '30%', name: 'Nalanda' },
                    { top: '40%', left: '25%', name: 'Rajgir' },
                    { top: '35%', left: '40%', name: 'Bodh Gaya' },
                    { top: '60%', left: '35%', name: 'Vaishali' },
                  ].map((marker, index) => (
                    <motion.div
                      key={marker.name}
                      className="absolute w-3 h-3 bg-red-500 rounded-full shadow-lg cursor-pointer"
                      style={{ top: marker.top, left: marker.left }}
                      whileHover={{ scale: 1.5 }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.2 }}
                    />
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Site information */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Quick Access</h3>
              
              {heritageSites.slice(0, 4).map((site, index) => (
                <motion.div
                  key={site.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="mb-4 border-0 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-12 h-12 bg-heritage-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-6 h-6 text-heritage-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 mb-1">{site.name}</h4>
                          <p className="text-sm text-gray-600 mb-2">{site.location}</p>
                          
                          <div className="space-y-1 text-xs text-gray-500">
                            <div className="flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              <span>{site.visitingHours}</span>
                            </div>
                            <div className="flex items-center">
                              <Navigation className="w-3 h-3 mr-1" />
                              <span>{site.nearestRailway}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Travel tips */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="border-0 shadow-lg bg-heritage-50">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Travel Tips</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Best time to visit: October to March</li>
                    <li>• Carry valid ID for entry to heritage sites</li>
                    <li>• Photography may require additional fees</li>
                    <li>• Hire local guides for detailed information</li>
                    <li>• Respect religious customs and traditions</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}