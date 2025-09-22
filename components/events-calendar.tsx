'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, MapPin, Clock, Users, Ticket, ChevronLeft, ChevronRight } from 'lucide-react'

interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  type: 'festival' | 'exhibition' | 'workshop' | 'tour' | 'lecture'
  image: string
  capacity: number
  registered: number
  price: string
}

const events: Event[] = [
  {
    id: '1',
    title: 'Chhath Puja Celebration 2024',
    description: 'Join the grand celebration of Bihar\'s most important festival with traditional rituals and cultural programs.',
    date: '2024-11-07',
    time: '05:00 AM',
    location: 'Ganga Ghat, Patna',
    type: 'festival',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600',
    capacity: 1000,
    registered: 750,
    price: 'Free'
  },
  {
    id: '2',
    title: 'Madhubani Art Workshop',
    description: 'Learn traditional Mithila painting techniques from master artists in this hands-on workshop.',
    date: '2024-02-15',
    time: '10:00 AM',
    location: 'Bihar Museum, Patna',
    type: 'workshop',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600',
    capacity: 50,
    registered: 35,
    price: '₹500'
  },
  {
    id: '3',
    title: 'Nalanda Heritage Exhibition',
    description: 'Discover the archaeological treasures and historical significance of ancient Nalanda University.',
    date: '2024-02-20',
    time: '09:00 AM',
    location: 'Nalanda Archaeological Museum',
    type: 'exhibition',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600',
    capacity: 200,
    registered: 120,
    price: '₹100'
  },
  {
    id: '4',
    title: 'Buddhist Philosophy Lecture Series',
    description: 'Renowned scholars discuss the philosophical teachings that originated in Bihar.',
    date: '2024-02-25',
    time: '02:00 PM',
    location: 'University Auditorium, Patna',
    type: 'lecture',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600',
    capacity: 300,
    registered: 180,
    price: '₹200'
  }
]

const eventTypeColors = {
  festival: 'from-orange-500 to-red-500',
  exhibition: 'from-blue-500 to-indigo-500',
  workshop: 'from-green-500 to-emerald-500',
  tour: 'from-purple-500 to-violet-500',
  lecture: 'from-yellow-500 to-orange-500'
}

const eventTypeIcons = {
  festival: Calendar,
  exhibition: MapPin,
  workshop: Users,
  tour: MapPin,
  lecture: Clock
}

export function EventsCalendar() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list')
  const [selectedType, setSelectedType] = useState<string>('all')

  const filteredEvents = events.filter(event => {
    if (selectedType === 'all') return true
    return event.type === selectedType
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-600 rounded-full mb-6">
            <Calendar className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 font-playfair mb-4">
            Events & Festivals
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover upcoming cultural events, festivals, workshops, and educational programs celebrating Bihar's heritage
          </p>
        </motion.div>

        {/* Filters and View Toggle */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 space-y-4 md:space-y-0">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedType === 'all' ? 'heritage' : 'outline'}
              size="sm"
              onClick={() => setSelectedType('all')}
            >
              All Events
            </Button>
            {Object.keys(eventTypeColors).map((type) => (
              <Button
                key={type}
                variant={selectedType === type ? 'heritage' : 'outline'}
                size="sm"
                onClick={() => setSelectedType(type)}
                className="capitalize"
              >
                {type}
              </Button>
            ))}
          </div>

          <div className="flex space-x-2">
            <Button
              variant={viewMode === 'list' ? 'heritage' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              List View
            </Button>
            <Button
              variant={viewMode === 'calendar' ? 'heritage' : 'outline'}
              size="sm"
              onClick={() => setViewMode('calendar')}
            >
              Calendar View
            </Button>
          </div>
        </div>

        {viewMode === 'list' ? (
          /* List View */
          <div className="space-y-6">
            {filteredEvents.map((event, index) => {
              const IconComponent = eventTypeIcons[event.type]
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Event Image */}
                      <div className="relative overflow-hidden">
                        <motion.img
                          src={event.image}
                          alt={event.title}
                          className="w-full h-64 md:h-full object-cover"
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                        />
                        <div className="absolute top-4 left-4">
                          <span className={`px-3 py-1 text-white text-sm rounded-full bg-gradient-to-r ${eventTypeColors[event.type]} capitalize`}>
                            {event.type}
                          </span>
                        </div>
                        <div className="absolute bottom-4 right-4">
                          <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2">
                            <IconComponent className="w-5 h-5 text-gray-700" />
                          </div>
                        </div>
                      </div>

                      {/* Event Details */}
                      <div className="md:col-span-2 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                              {event.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                              {event.description}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                          <div className="space-y-2">
                            <div className="flex items-center text-gray-600">
                              <Calendar className="w-4 h-4 mr-2" />
                              <span className="text-sm">{formatDate(event.date)}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <Clock className="w-4 h-4 mr-2" />
                              <span className="text-sm">{event.time}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <MapPin className="w-4 h-4 mr-2" />
                              <span className="text-sm">{event.location}</span>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center text-gray-600">
                              <Users className="w-4 h-4 mr-2" />
                              <span className="text-sm">
                                {event.registered}/{event.capacity} registered
                              </span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <Ticket className="w-4 h-4 mr-2" />
                              <span className="text-sm font-medium">{event.price}</span>
                            </div>
                            
                            {/* Registration Progress */}
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-heritage-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button variant="heritage">
                            Register Now
                          </Button>
                          <Button variant="outline">
                            Learn More
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        ) : (
          /* Calendar View */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl">
                    {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </CardTitle>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="text-center text-sm font-medium text-gray-600 p-2">
                      {day}
                    </div>
                  ))}
                </div>
                
                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: 35 }, (_, i) => (
                    <div
                      key={i}
                      className="aspect-square border rounded-lg p-2 hover:bg-gray-50 cursor-pointer relative"
                    >
                      <span className="text-sm text-gray-600">{(i % 31) + 1}</span>
                      {i === 15 && (
                        <div className="absolute bottom-1 left-1 right-1">
                          <div className="w-full h-1 bg-heritage-600 rounded-full" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </section>
  )
}