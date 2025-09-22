'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react'

const footerSections = [
  {
    title: 'Explore',
    links: [
      { name: 'Ancient History', href: '/history/ancient' },
      { name: 'Medieval Period', href: '/history/medieval' },
      { name: 'Modern Era', href: '/history/modern' },
      { name: 'Cultural Heritage', href: '/culture' },
    ],
  },
  {
    title: 'Heritage Sites',
    links: [
      { name: 'Mahabodhi Temple', href: '/heritage-sites/mahabodhi' },
      { name: 'Nalanda University', href: '/heritage-sites/nalanda' },
      { name: 'Rajgir', href: '/heritage-sites/rajgir' },
      { name: 'Vaishali', href: '/heritage-sites/vaishali' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Educational Materials', href: '/resources/education' },
      { name: 'Research Papers', href: '/resources/research' },
      { name: 'Photo Gallery', href: '/gallery' },
      { name: 'Virtual Tours', href: '/virtual-tours' },
    ],
  },
  {
    title: 'About',
    links: [
      { name: 'Our Mission', href: '/about' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
    ],
  },
]

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand section */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-2xl font-bold text-gradient font-playfair mb-4">
                  Bihar Heritage Explorer
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Preserving and promoting Bihar's rich cultural heritage through digital storytelling. 
                  Discover the land that gave birth to Buddhism, Jainism, and shaped human civilization.
                </p>
                
                {/* Contact info */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-saffron" />
                    <span className="text-gray-300">info@biharheritage.org</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-saffron" />
                    <span className="text-gray-300">+91 612 xxx xxxx</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-saffron" />
                    <span className="text-gray-300">Patna, Bihar, India</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Footer sections */}
            {footerSections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <h4 className="text-lg font-semibold mb-4 text-saffron">
                  {section.title}
                </h4>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-gray-300 hover:text-white transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Newsletter section */}
        <motion.div
          className="border-t border-gray-800 py-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-xl font-semibold mb-2">Stay Updated</h4>
              <p className="text-gray-300">
                Subscribe to our newsletter for the latest discoveries and cultural insights from Bihar.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-saffron text-white"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gradient-to-r from-saffron to-heritage-600 text-white rounded-md hover:from-saffron/90 hover:to-heritage-600/90 transition-all duration-200"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom footer */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <motion.p
              className="text-gray-400 text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              © 2024 Bihar Heritage Explorer. All rights reserved. Preserving history for future generations.
            </motion.p>
            
            <motion.div
              className="flex space-x-4 mt-4 md:mt-0"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="text-gray-400 hover:text-saffron transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  )
}