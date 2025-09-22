'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { personalities } from '@/lib/data'

const timelinePeriods = [
  {
    period: 'Ancient Era',
    timeRange: '6th century BCE - 6th century CE',
    color: 'from-orange-500 to-red-500',
    personalities: personalities.filter(p => p.period.includes('BCE') || p.name.includes('Buddha') || p.name.includes('Mahavira'))
  },
  {
    period: 'Classical Period',
    timeRange: '3rd century BCE - 6th century CE',
    color: 'from-blue-500 to-indigo-500',
    personalities: personalities.filter(p => p.name.includes('Chanakya') || p.name.includes('Chandragupta'))
  },
  {
    period: 'Modern Era',
    timeRange: '19th - 20th century CE',
    color: 'from-green-500 to-emerald-500',
    personalities: personalities.filter(p => p.period.includes('1885') || p.period.includes('1963'))
  }
]

export function PersonalitiesTimeline() {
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
            Historical Timeline
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Journey through different eras and meet the personalities who defined each period
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 via-blue-500 to-green-500 rounded-full" />

          <div className="space-y-16">
            {timelinePeriods.map((period, periodIndex) => (
              <motion.div
                key={period.period}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: periodIndex * 0.2 }}
                className="relative"
              >
                {/* Period header */}
                <div className="flex items-center justify-center mb-8">
                  <div className={`bg-gradient-to-r ${period.color} rounded-full p-6 shadow-lg z-10`}>
                    <div className="text-center text-white">
                      <h3 className="text-xl font-bold">{period.period}</h3>
                      <p className="text-sm opacity-90">{period.timeRange}</p>
                    </div>
                  </div>
                </div>

                {/* Personalities in this period */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {period.personalities.map((person, index) => (
                    <motion.div
                      key={person.id}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="group cursor-pointer border-0 shadow-md hover:shadow-lg transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                              <img
                                src={person.image}
                                alt={person.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-gray-900 mb-1 group-hover:text-heritage-600 transition-colors duration-300">
                                {person.name}
                              </h4>
                              <p className="text-sm text-gray-600 mb-2">{person.period}</p>
                              <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                                {person.significance}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}