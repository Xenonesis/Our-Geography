'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { GraduationCap, BookOpen, Users, Globe } from 'lucide-react'

export function EducationHero() {
  return (
    <section className="relative py-24 bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20c0 0 8-8 8-16s-8-8-16-8-8 8-8 16 8 8 16 8zM8 24c0 0 8-8 8-16s-8-8-16-8-8 8-8 16 8 8 16 8z'/%3E%3C/g%3E%3C/svg%3E")`,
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
            className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-full mb-8"
          >
            <GraduationCap className="w-10 h-10 text-white" />
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-bold font-playfair mb-6">
            Ancient Education
          </h1>
          
          <p className="text-xl md:text-2xl text-indigo-200 max-w-3xl mx-auto mb-12 leading-relaxed">
            Discover the world's oldest centers of learning - Nalanda and Vikramshila Universities, 
            where knowledge flourished and scholars from across the world gathered.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {[
              { icon: BookOpen, title: 'Universities', count: '2' },
              { icon: Users, title: 'Students', count: '10,000+' },
              { icon: Globe, title: 'Countries', count: '20+' },
              { icon: GraduationCap, title: 'Subjects', count: '50+' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-full mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-indigo-300 font-playfair mb-2">
                  {item.count}
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}