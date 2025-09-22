'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { timelineData } from '@/lib/data'
import { Calendar, MapPin, Users, Scroll } from 'lucide-react'

const categoryIcons = {
  Religious: Calendar,
  Political: Users,
  Cultural: Scroll,
}

const categoryColors = {
  Religious: 'from-orange-500 to-orange-600',
  Political: 'from-blue-500 to-blue-600',
  Cultural: 'from-purple-500 to-purple-600',
}

export function HistoryTimeline() {
  const [selectedPeriod, setSelectedPeriod] = useState('Ancient Period')
  const [selectedEvent, setSelectedEvent] = useState(null)

  const currentPeriod = timelineData.find(period => period.period === selectedPeriod)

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
            Interactive Timeline
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Navigate through Bihar's history with our interactive timeline
          </p>
        </motion.div>

        {/* Period selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {timelineData.map((period) => (
            <Button
              key={period.period}
              variant={selectedPeriod === period.period ? "heritage" : "outline"}
              onClick={() => setSelectedPeriod(period.period)}
              className="transition-all duration-300"
            >
              {period.period}
            </Button>
          ))}
        </div>

        {/* Timeline visualization */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full timeline-line rounded-full" />

          {/* Events */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedPeriod}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
              className="space-y-12"
            >
              {currentPeriod?.events.map((event, index) => {
                const Icon = categoryIcons[event.category] || Calendar
                const isLeft = index % 2 === 0

                return (
                  <motion.div
                    key={event.year + event.title}
                    initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`flex items-center ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    {/* Content card */}
                    <div className={`w-5/12 ${isLeft ? 'pr-8' : 'pl-8'}`}>
                      <Card 
                        className={`cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${
                          selectedEvent === event ? 'ring-2 ring-saffron' : ''
                        }`}
                        onClick={() => setSelectedEvent(selectedEvent === event ? null : event)}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-center mb-3">
                            <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${categoryColors[event.category]} flex items-center justify-center mr-3`}>
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-saffron">
                                {event.year}
                              </div>
                              <div className="text-xs text-gray-500">
                                {event.category}
                              </div>
                            </div>
                          </div>
                          
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {event.title}
                          </h3>
                          
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {event.description}
                          </p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Timeline dot */}
                    <div className="relative z-10">
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        className={`w-6 h-6 rounded-full bg-gradient-to-r ${categoryColors[event.category]} border-4 border-white shadow-lg cursor-pointer`}
                        onClick={() => setSelectedEvent(selectedEvent === event ? null : event)}
                      />
                    </div>

                    {/* Spacer */}
                    <div className="w-5/12" />
                  </motion.div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Event detail modal */}
        <AnimatePresence>
          {selectedEvent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedEvent(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${categoryColors[selectedEvent.category]} flex items-center justify-center mr-4`}>
                      {React.createElement(categoryIcons[selectedEvent.category] || Calendar, {
                        className: "w-8 h-8 text-white"
                      })}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 font-playfair">
                        {selectedEvent.title}
                      </h2>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                        <span className="font-medium text-saffron">{selectedEvent.year}</span>
                        <span>•</span>
                        <span>{selectedEvent.category}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <img
                      src={selectedEvent.image}
                      alt={selectedEvent.title}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {selectedEvent.description}
                  </p>
                  
                  <Button 
                    onClick={() => setSelectedEvent(null)}
                    variant="heritage"
                  >
                    Close
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}