'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MessageCircle, Heart, Reply, Search, Filter, Plus, User, Clock } from 'lucide-react'

interface ForumPost {
  id: string
  title: string
  content: string
  author: string
  avatar: string
  category: string
  timestamp: string
  likes: number
  replies: number
  isLiked: boolean
  tags: string[]
}

const forumPosts: ForumPost[] = [
  {
    id: '1',
    title: 'Best time to visit Mahabodhi Temple?',
    content: 'Planning my first visit to Bodh Gaya. What would be the best time of year to visit the Mahabodhi Temple? Any recommendations for the Buddhist festivals?',
    author: 'Priya Sharma',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e4?w=150&h=150&fit=crop&crop=face',
    category: 'Travel Tips',
    timestamp: '2 hours ago',
    likes: 12,
    replies: 5,
    isLiked: false,
    tags: ['Bodh Gaya', 'Temple Visit', 'Buddhism']
  },
  {
    id: '2',
    title: 'Understanding Madhubani painting symbols',
    content: 'I\'m fascinated by Madhubani art! Can someone explain the meaning behind the common symbols used in traditional Mithila paintings?',
    author: 'Rajesh Kumar',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    category: 'Culture & Arts',
    timestamp: '5 hours ago',
    likes: 18,
    replies: 8,
    isLiked: true,
    tags: ['Madhubani', 'Art', 'Symbolism']
  },
  {
    id: '3',
    title: 'Nalanda University restoration project updates',
    content: 'Has anyone visited the new Nalanda University campus? How does it relate to the ancient ruins? Would love to hear about recent developments.',
    author: 'Dr. Anita Singh',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    category: 'Education & History',
    timestamp: '1 day ago',
    likes: 25,
    replies: 12,
    isLiked: false,
    tags: ['Nalanda', 'Education', 'Restoration']
  }
]

const categories = [
  'All Categories',
  'Travel Tips',
  'Culture & Arts', 
  'Education & History',
  'Religious Sites',
  'Local Cuisine',
  'Photography'
]

export function DiscussionForum() {
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [searchQuery, setSearchQuery] = useState('')
  const [showNewPostForm, setShowNewPostForm] = useState(false)

  const filteredPosts = forumPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All Categories' || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-full mb-6">
            <MessageCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 font-playfair mb-4">
            Community Forum
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with fellow heritage enthusiasts, share experiences, and ask questions about Bihar's cultural treasures
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Search */}
            <Card className="border-0 shadow-md">
              <CardContent className="p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Search discussions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Categories */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Categories</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === category
                          ? 'bg-heritage-100 text-heritage-800'
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Forum Stats */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Forum Stats</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Posts</span>
                    <span className="font-medium">1,247</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Members</span>
                    <span className="font-medium">892</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Today's Posts</span>
                    <span className="font-medium">23</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Header Actions */}
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-gray-900">
                {selectedCategory === 'All Categories' ? 'All Discussions' : selectedCategory}
              </h3>
              <Button
                variant="heritage"
                onClick={() => setShowNewPostForm(true)}
                className="flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>New Post</span>
              </Button>
            </div>

            {/* New Post Form */}
            {showNewPostForm && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Create New Discussion</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Input placeholder="Discussion title..." />
                    <select className="w-full p-2 border rounded-md">
                      <option>Select Category</option>
                      {categories.slice(1).map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                    <textarea
                      placeholder="Share your thoughts, questions, or experiences..."
                      className="w-full p-3 border rounded-md h-32 resize-none"
                    />
                    <div className="flex space-x-2">
                      <Button variant="heritage">Post Discussion</Button>
                      <Button 
                        variant="outline" 
                        onClick={() => setShowNewPostForm(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Forum Posts */}
            <div className="space-y-4">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      {/* Post Header */}
                      <div className="flex items-start space-x-4 mb-4">
                        <img
                          src={post.avatar}
                          alt={post.author}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {post.title}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span className="flex items-center">
                              <User className="w-4 h-4 mr-1" />
                              {post.author}
                            </span>
                            <span className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {post.timestamp}
                            </span>
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                              {post.category}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Post Content */}
                      <p className="text-gray-700 mb-4 leading-relaxed">
                        {post.content}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Post Actions */}
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center space-x-4">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`flex items-center space-x-2 px-3 py-1 rounded-lg transition-colors ${
                              post.isLiked 
                                ? 'text-red-600 bg-red-50' 
                                : 'text-gray-600 hover:bg-gray-50'
                            }`}
                          >
                            <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                            <span className="text-sm">{post.likes}</span>
                          </motion.button>
                          
                          <button className="flex items-center space-x-2 px-3 py-1 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
                            <Reply className="w-4 h-4" />
                            <span className="text-sm">{post.replies}</span>
                          </button>
                        </div>
                        
                        <Button variant="ghost" size="sm">
                          View Discussion
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center">
              <Button variant="outline" size="lg">
                Load More Discussions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}