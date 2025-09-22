'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { X, Download, Share2, Heart, Eye, Search, Filter, Grid, List } from 'lucide-react'

interface Photo {
  id: string
  title: string
  description: string
  photographer: string
  location: string
  category: string
  tags: string[]
  url: string
  likes: number
  views: number
  isLiked: boolean
  uploadDate: string
}

const photos: Photo[] = [
  {
    id: '1',
    title: 'Mahabodhi Temple at Sunrise',
    description: 'The sacred Mahabodhi Temple complex bathed in golden morning light',
    photographer: 'Rahul Verma',
    location: 'Bodh Gaya',
    category: 'Heritage Sites',
    tags: ['temple', 'sunrise', 'buddhism', 'architecture'],
    url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600',
    likes: 142,
    views: 1250,
    isLiked: false,
    uploadDate: '2024-01-15'
  },
  {
    id: '2',
    title: 'Madhubani Art in Progress',
    description: 'Traditional Mithila artist creating intricate patterns with natural colors',
    photographer: 'Priya Sharma',
    location: 'Madhubani',
    category: 'Culture & Arts',
    tags: ['madhubani', 'art', 'painting', 'tradition'],
    url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600',
    likes: 89,
    views: 756,
    isLiked: true,
    uploadDate: '2024-01-18'
  },
  {
    id: '3',
    title: 'Ancient Nalanda Ruins',
    description: 'Remnants of the world\'s oldest university surrounded by peaceful gardens',
    photographer: 'Dr. Kumar Singh',
    location: 'Nalanda',
    category: 'Archaeological Sites',
    tags: ['nalanda', 'ruins', 'university', 'history'],
    url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600',
    likes: 203,
    views: 1890,
    isLiked: false,
    uploadDate: '2024-01-20'
  },
  {
    id: '4',
    title: 'Chhath Puja Devotees',
    description: 'Devotees offering prayers to the Sun God during Chhath Puja festival',
    photographer: 'Anita Devi',
    location: 'Patna Ghat',
    category: 'Festivals',
    tags: ['chhath', 'festival', 'devotion', 'culture'],
    url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600',
    likes: 156,
    views: 967,
    isLiked: true,
    uploadDate: '2024-01-10'
  }
]

const categories = ['All', 'Heritage Sites', 'Culture & Arts', 'Archaeological Sites', 'Festivals', 'Nature', 'People']

export function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const filteredPhotos = photos.filter(photo => {
    const matchesCategory = selectedCategory === 'All' || photo.category === selectedCategory
    const matchesSearch = photo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         photo.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const handlePhotoClick = (photo: Photo) => {
    setSelectedPhoto(photo)
  }

  const handleLike = (photoId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    // Handle like functionality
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
          <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-600 rounded-full mb-6">
            <Eye className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 font-playfair mb-4">
            Photo Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore Bihar's beauty through stunning photography showcasing its heritage, culture, and natural wonders
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-8 space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search photos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'heritage' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'heritage' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'heritage' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Photo Grid */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => handlePhotoClick(photo)}
                className="cursor-pointer group"
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={photo.url}
                      alt={photo.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Overlay content */}
                    <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h3 className="font-semibold mb-1">{photo.title}</h3>
                      <p className="text-sm text-white/90">{photo.location}</p>
                    </div>

                    {/* Action buttons */}
                    <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => handleLike(photo.id, e)}
                        className={`w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center ${
                          photo.isLiked ? 'text-red-500' : 'text-white'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${photo.isLiked ? 'fill-current' : ''}`} />
                      </motion.button>
                    </div>

                    {/* Category badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-2 py-1 bg-purple-600 text-white text-xs rounded-full">
                        {photo.category}
                      </span>
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                          <Heart className="w-3 h-3 mr-1" />
                          {photo.likes}
                        </span>
                        <span className="flex items-center">
                          <Eye className="w-3 h-3 mr-1" />
                          {photo.views}
                        </span>
                      </div>
                      <span>By {photo.photographer}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="space-y-4">
            {filteredPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => handlePhotoClick(photo)}
                className="cursor-pointer"
              >
                <Card className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-0">
                    <div className="flex">
                      <div className="w-48 h-32 flex-shrink-0">
                        <img
                          src={photo.url}
                          alt={photo.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-6">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{photo.title}</h3>
                            <p className="text-gray-600 text-sm mb-3">{photo.description}</p>
                            <div className="flex flex-wrap gap-2 mb-3">
                              {photo.tags.map((tag, i) => (
                                <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>By {photo.photographer}</span>
                              <span>•</span>
                              <span>{photo.location}</span>
                              <span>•</span>
                              <span>{new Date(photo.uploadDate).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span className="flex items-center">
                              <Heart className="w-4 h-4 mr-1" />
                              {photo.likes}
                            </span>
                            <span className="flex items-center">
                              <Eye className="w-4 h-4 mr-1" />
                              {photo.views}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Photo Modal */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedPhoto(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between p-4 border-b">
                  <h2 className="text-xl font-semibold">{selectedPhoto.title}</h2>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedPhoto(null)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-6">
                  <div className="mb-6">
                    <img
                      src={selectedPhoto.url}
                      alt={selectedPhoto.title}
                      className="w-full h-auto rounded-lg"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                      <p className="text-gray-600 mb-4">{selectedPhoto.description}</p>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Photographer:</span>
                          <span className="font-medium">{selectedPhoto.photographer}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Location:</span>
                          <span className="font-medium">{selectedPhoto.location}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Category:</span>
                          <span className="font-medium">{selectedPhoto.category}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Upload Date:</span>
                          <span className="font-medium">{new Date(selectedPhoto.uploadDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Tags</h3>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {selectedPhoto.tags.map((tag, i) => (
                          <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-sm rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-heritage-600">{selectedPhoto.likes}</div>
                          <div className="text-sm text-gray-600">Likes</div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-heritage-600">{selectedPhoto.views}</div>
                          <div className="text-sm text-gray-600">Views</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}