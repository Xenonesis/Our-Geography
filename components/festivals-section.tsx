'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, Users, MapPin, Clock, ArrowRight } from 'lucide-react'

const festivals = [
  {
    name: 'Chhath Puja',
    description: 'Bihar\'s most distinctive festival dedicated to the Sun God, celebrated with great devotion and community participation.',
    period: 'October/November (Kartik)',
    duration: '4 Days',
    significance: 'Most important festival of Bihar',
    participants: '50+ Million devotees',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    color: 'from-orange-500 to-red-500',
    rituals: [
      'Nahay Khay - Ritual bathing and fasting',
      'Lohanda/Kharna - Preparing offerings',
      'Sandhya Arghya - Evening offerings',
      'Usha Arghya - Dawn offerings'
    ]
  },
  {
    name: 'Durga Puja',
    description: 'Grand celebration of Goddess Durga with elaborate pandals, cultural programs, and community festivities.',
    period: 'September/October (Ashwin)',
    duration: '10 Days',
    significance: 'Second biggest festival in Bihar',
    participants: '30+ Million devotees',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    color: 'from-red-500 to-pink-500',
    rituals: [
      'Mahalaya - Invoking the goddess',
      'Saptami to Dashami - Main celebration',
      'Sindoor Khela - Vermillion playing',
      'Visarjan - Immersion ceremony'
    ]
  },
  {
    name: 'Saraswati Puja',
    description: 'Celebration of Goddess Saraswati, the deity of knowledge, music, and arts, especially popular among students.',
    period: 'January/February (Magha)',
    duration: '2 Days',
    significance: 'Festival of knowledge and arts',
    participants: '20+ Million devotees',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    color: 'from-yellow-500 to-orange-500',
    rituals: [
      'Puja preparation by students',
      'Offering of books and instruments',
      'Cultural programs and competitions',
      'Community celebrations'
    ]
  }
]

export function FestivalsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-heritage-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 font-playfair mb-4">
            Vibrant Festivals
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the joy and spirituality of Bihar's most celebrated festivals
          </p>
        </motion.div>

        <div className="space-y-16">
          {festivals.map((festival, index) => (
            <motion.div
              key={festival.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="overflow-hidden border-0 shadow-2xl">
                <div className={`h-2 bg-gradient-to-r ${festival.color}`} />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={festival.image}
                      alt={festival.name}
                      className="w-full h-96 lg:h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <div className="absolute bottom-6 left-6 text-white">
                      <h3 className="text-3xl font-bold mb-2">{festival.name}</h3>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          <span>{festival.period}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          <span>{festival.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 className="text-3xl font-bold text-gray-900 font-playfair mb-4">
                      {festival.name}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {festival.description}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-heritage-50 p-4 rounded-lg">
                        <div className="flex items-center mb-2">
                          <Users className="w-5 h-5 text-heritage-600 mr-2" />
                          <span className="font-medium text-gray-900">Participants</span>
                        </div>
                        <div className="text-heritage-700 font-bold">{festival.participants}</div>
                      </div>
                      <div className="bg-heritage-50 p-4 rounded-lg">
                        <div className="flex items-center mb-2">
                          <MapPin className="w-5 h-5 text-heritage-600 mr-2" />
                          <span className="font-medium text-gray-900">Significance</span>
                        </div>
                        <div className="text-heritage-700 font-bold text-sm">{festival.significance}</div>
                      </div>
                    </div>

                    {/* Rituals */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Key Rituals & Traditions:</h4>
                      <div className="space-y-2">
                        {festival.rituals.map((ritual, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="flex items-start"
                          >
                            <div className="w-2 h-2 bg-heritage-400 rounded-full mt-2 mr-3 flex-shrink-0" />
                            <span className="text-gray-600 text-sm">{ritual}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <Button variant="heritage" className="group">
                      Learn More About {festival.name}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Festival Calendar CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Festival Calendar & Events
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Plan your visit to Bihar during these magnificent festivals and experience 
              the state's vibrant cultural celebrations firsthand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="heritage" size="lg">
                View Festival Calendar
                <Calendar className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg">
                Cultural Events
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}