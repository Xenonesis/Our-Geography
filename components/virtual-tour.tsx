'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Play, Pause, Volume2, RotateCcw, Maximize, Camera, Headphones } from 'lucide-react'

interface TourStop {
  id: string
  title: string
  description: string
  image: string
  audio?: string
  duration: string
  type: 'video' | 'panoramic' | 'gallery'
}

const virtualTours = [
  {
    id: 'mahabodhi-temple',
    title: 'Mahabodhi Temple Virtual Tour',
    description: 'Experience the sacred site where Buddha attained enlightenment',
    thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600',
    duration: '15 minutes',
    stops: [
      {
        id: 'entrance',
        title: 'Temple Entrance',
        description: 'Welcome to the sacred Mahabodhi Temple complex. Notice the ancient architecture and peaceful atmosphere.',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
        duration: '2 min',
        type: 'panoramic' as const
      },
      {
        id: 'bodhi-tree',
        title: 'The Sacred Bodhi Tree',
        description: 'This is the descendant of the original Bodhi tree under which Buddha meditated and attained enlightenment.',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
        duration: '3 min',
        type: 'video' as const
      },
      {
        id: 'main-temple',
        title: 'Main Temple Structure',
        description: 'The 50-meter tall temple structure dates back to the 5th-6th century CE.',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
        duration: '4 min',
        type: 'gallery' as const
      }
    ]
  },
  {
    id: 'nalanda-university',
    title: 'Nalanda University Ruins',
    description: 'Explore the remains of the world\'s oldest university',
    thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600',
    duration: '20 minutes',
    stops: [
      {
        id: 'main-campus',
        title: 'University Campus',
        description: 'Walk through the ancient corridors where scholars from across Asia once studied.',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
        duration: '5 min',
        type: 'panoramic' as const
      },
      {
        id: 'library-ruins',
        title: 'Great Library Ruins',
        description: 'The legendary library Dharmaganja housed millions of manuscripts.',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
        duration: '3 min',
        type: 'video' as const
      }
    ]
  }
]

export function VirtualTour() {
  const [selectedTour, setSelectedTour] = useState<typeof virtualTours[0] | null>(null)
  const [currentStop, setCurrentStop] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const handleStartTour = (tour: typeof virtualTours[0]) => {
    setSelectedTour(tour)
    setCurrentStop(0)
    setIsPlaying(true)
  }

  const handleNextStop = () => {
    if (selectedTour && currentStop < selectedTour.stops.length - 1) {
      setCurrentStop(currentStop + 1)
    }
  }

  const handlePrevStop = () => {
    if (currentStop > 0) {
      setCurrentStop(currentStop - 1)
    }
  }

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
            Virtual Tours
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience Bihar's heritage sites from anywhere in the world with our immersive virtual tours
          </p>
        </motion.div>

        {!selectedTour ? (
          /* Tour Selection */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {virtualTours.map((tour, index) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={tour.thumbnail}
                      alt={tour.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    {/* Play button overlay */}
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                        <Play className="w-8 h-8 text-heritage-600 ml-1" />
                      </div>
                    </motion.div>

                    {/* Duration badge */}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-black/60 text-white text-sm rounded-full">
                        {tour.duration}
                      </span>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-heritage-600 transition-colors duration-300">
                      {tour.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {tour.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        {tour.stops.length} stops • {tour.duration}
                      </span>
                      
                      <Button
                        variant="heritage"
                        size="sm"
                        onClick={() => handleStartTour(tour)}
                        className="group-hover:scale-105 transition-transform duration-300"
                      >
                        Start Tour
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Tour Player */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className={`${isFullscreen ? 'fixed inset-0 z-50 bg-black' : 'relative'}`}
          >
            <Card className={`border-0 shadow-2xl overflow-hidden ${isFullscreen ? 'h-full rounded-none' : ''}`}>
              {/* Tour Header */}
              <div className="bg-gray-900 text-white p-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedTour(null)}
                    className="text-white hover:bg-white/20"
                  >
                    ← Back to Tours
                  </Button>
                  <div>
                    <h3 className="font-semibold">{selectedTour.title}</h3>
                    <p className="text-sm text-gray-300">
                      Stop {currentStop + 1} of {selectedTour.stops.length}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    className="text-white hover:bg-white/20"
                  >
                    <Maximize className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Tour Content */}
              <div className={`relative ${isFullscreen ? 'h-5/6' : 'h-96'}`}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStop}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                    className="relative h-full"
                  >
                    <img
                      src={selectedTour.stops[currentStop].image}
                      alt={selectedTour.stops[currentStop].title}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Content overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                      <h4 className="text-2xl font-bold text-white mb-2">
                        {selectedTour.stops[currentStop].title}
                      </h4>
                      <p className="text-white/90 leading-relaxed">
                        {selectedTour.stops[currentStop].description}
                      </p>
                    </div>

                    {/* Interactive hotspots */}
                    <div className="absolute top-1/2 left-1/3 w-4 h-4 bg-heritage-600 rounded-full animate-pulse cursor-pointer shadow-lg" />
                    <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-heritage-600 rounded-full animate-pulse cursor-pointer shadow-lg" />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Tour Controls */}
              <div className="bg-gray-100 p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handlePrevStop}
                      disabled={currentStop === 0}
                    >
                      ← Previous
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleNextStop}
                      disabled={currentStop === selectedTour.stops.length - 1}
                    >
                      Next →
                    </Button>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Volume2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Camera className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Headphones className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-heritage-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentStop + 1) / selectedTour.stops.length) * 100}%` }}
                  />
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </section>
  )
}