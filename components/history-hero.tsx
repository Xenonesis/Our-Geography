'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Clock, Crown, BookOpen } from 'lucide-react'

export function HistoryHero() {
  return (
    <section className="relative py-24 bg-gradient-to-br from-heritage-900 via-heritage-800 to-heritage-700 text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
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
            className="inline-flex items-center justify-center w-20 h-20 bg-saffron rounded-full mb-8"
          >
            <Clock className="w-10 h-10 text-white" />
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-bold font-playfair mb-6">
            History of Bihar
          </h1>
          
          <p className="text-xl md:text-2xl text-heritage-200 max-w-3xl mx-auto mb-12 leading-relaxed">
            Journey through 2,500 years of remarkable history, from the ancient Magadha Empire 
            to the birthplace of world religions and the cradle of Indian civilization.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: Crown,
                title: 'Ancient Empires',
                description: 'Magadha, Mauryan, and Gupta dynasties that shaped India',
              },
              {
                icon: BookOpen,
                title: 'Religious Heritage',
                description: 'Birthplace of Buddhism and Jainism',
              },
              {
                icon: Clock,
                title: 'Continuous Legacy',
                description: '2,500+ years of documented civilization',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-heritage-600 rounded-full mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-heritage-200">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Button 
              variant="heritage" 
              size="lg"
              className="bg-saffron hover:bg-saffron/90 text-white"
            >
              Explore Timeline
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}