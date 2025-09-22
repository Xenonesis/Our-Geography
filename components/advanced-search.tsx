'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Filter, Calendar, MapPin, User, Tag, Clock, Star } from 'lucide-react'

interface SearchFilters {
  query: string
  category: string
  timePeriod: string
  location: string
  type: string
  dateRange: { start: string; end: string }
}

interface SearchResult {
  id: string
  title: string
  description: string
  category: string
  type: string
  location: string
  timePeriod: string
  relevanceScore: number
  image: string
  tags: string[]
}

const searchResults: SearchResult[] = [
  {
    id: '1',
    title: 'Mahabodhi Temple Complex',
    description: 'Sacred Buddhist site where Gautama Buddha attained enlightenment under the Bodhi tree.',
    category: 'Heritage Sites',
    type: 'UNESCO World Heritage Site',
    location: 'Bodh Gaya',
    timePeriod: 'Ancient (6th century BCE)',
    relevanceScore: 98,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    tags: ['Buddhism', 'Temple', 'UNESCO', 'Enlightenment']
  },
  {
    id: '2',
    title: 'Gautama Buddha',
    description: 'The founder of Buddhism who attained enlightenment in Bihar and taught the path to liberation.',
    category: 'Personalities',
    type: 'Religious Leader',
    location: 'Bodh Gaya',
    timePeriod: 'Ancient (563-483 BCE)',
    relevanceScore: 95,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    tags: ['Buddhism', 'Philosophy', 'Enlightenment', 'Teacher']
  },
  {
    id: '3',
    title: 'Buddhist Philosophy',
    description: 'The philosophical teachings that originated in Bihar and spread across Asia.',
    category: 'Culture',
    type: 'Philosophy',
    location: 'Bihar',
    timePeriod: 'Ancient (6th century BCE onwards)',
    relevanceScore: 87,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    tags: ['Buddhism', 'Philosophy', 'Teaching', 'Meditation']
  }
]

const categories = ['All', 'Heritage Sites', 'Personalities', 'History', 'Culture', 'Education']
const timePeriods = ['All', 'Ancient (Before 600 CE)', 'Medieval (600-1700 CE)', 'Modern (1700 CE onwards)']
const locations = ['All', 'Bodh Gaya', 'Nalanda', 'Rajgir', 'Vaishali', 'Patna', 'Madhubani']
const types = ['All', 'UNESCO Site', 'Religious Leader', 'Emperor', 'Festival', 'Art Form', 'University']

export function AdvancedSearch() {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    category: 'All',
    timePeriod: 'All',
    location: 'All',
    type: 'All',
    dateRange: { start: '', end: '' }
  })
  const [results, setResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const handleSearch = async () => {
    setIsSearching(true)
    
    // Simulate search delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Filter results based on search criteria
    let filteredResults = searchResults.filter(result => {
      const matchesQuery = filters.query === '' || 
        result.title.toLowerCase().includes(filters.query.toLowerCase()) ||
        result.description.toLowerCase().includes(filters.query.toLowerCase()) ||
        result.tags.some(tag => tag.toLowerCase().includes(filters.query.toLowerCase()))
      
      const matchesCategory = filters.category === 'All' || result.category === filters.category
      const matchesLocation = filters.location === 'All' || result.location === filters.location
      const matchesType = filters.type === 'All' || result.type === filters.type
      const matchesTimePeriod = filters.timePeriod === 'All' || result.timePeriod.includes(filters.timePeriod.split(' ')[0])
      
      return matchesQuery && matchesCategory && matchesLocation && matchesType && matchesTimePeriod
    })

    // Sort by relevance score
    filteredResults.sort((a, b) => b.relevanceScore - a.relevanceScore)
    
    setResults(filteredResults)
    setIsSearching(false)
  }

  const updateFilter = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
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
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-full mb-6">
            <Search className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 font-playfair mb-4">
            Advanced Search
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find specific information about Bihar's heritage using our powerful search and filtering system
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Search Filters Sidebar */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Search Filters</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden"
                  >
                    <Filter className="w-4 h-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className={`space-y-4 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                {/* Search Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Search Query
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      type="text"
                      placeholder="Enter keywords..."
                      value={filters.query}
                      onChange={(e) => updateFilter('query', e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={filters.category}
                    onChange={(e) => updateFilter('category', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Time Period Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time Period
                  </label>
                  <select
                    value={filters.timePeriod}
                    onChange={(e) => updateFilter('timePeriod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    {timePeriods.map(period => (
                      <option key={period} value={period}>{period}</option>
                    ))}
                  </select>
                </div>

                {/* Location Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <select
                    value={filters.location}
                    onChange={(e) => updateFilter('location', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    {locations.map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                </div>

                {/* Type Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type
                  </label>
                  <select
                    value={filters.type}
                    onChange={(e) => updateFilter('type', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    {types.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <Button
                  variant="heritage"
                  onClick={handleSearch}
                  disabled={isSearching}
                  className="w-full"
                >
                  {isSearching ? 'Searching...' : 'Search'}
                </Button>

                <Button
                  variant="outline"
                  onClick={() => setFilters({
                    query: '',
                    category: 'All',
                    timePeriod: 'All',
                    location: 'All',
                    type: 'All',
                    dateRange: { start: '', end: '' }
                  })}
                  className="w-full"
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>

            {/* Search Tips */}
            <Card className="border-0 shadow-md">
              <CardContent className="p-4">
                <h4 className="font-medium text-gray-900 mb-3">Search Tips</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Use specific keywords for better results</li>
                  <li>• Combine multiple filters to narrow down</li>
                  <li>• Try searching by person names or places</li>
                  <li>• Use time periods to filter by era</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Search Results */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {results.length > 0 ? `${results.length} Results Found` : 'Enter search criteria to begin'}
              </h3>
              {results.length > 0 && (
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span>Search completed in 0.8s</span>
                </div>
              )}
            </div>

            {/* Search Results */}
            <div className="space-y-6">
              {results.map((result, index) => (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-0">
                      <div className="flex">
                        <div className="w-48 h-32 flex-shrink-0">
                          <img
                            src={result.image}
                            alt={result.title}
                            className="w-full h-full object-cover rounded-l-lg"
                          />
                        </div>
                        <div className="flex-1 p-6">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                {result.title}
                              </h3>
                              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                                <span className="flex items-center">
                                  <Tag className="w-3 h-3 mr-1" />
                                  {result.category}
                                </span>
                                <span className="flex items-center">
                                  <MapPin className="w-3 h-3 mr-1" />
                                  {result.location}
                                </span>
                                <span className="flex items-center">
                                  <Calendar className="w-3 h-3 mr-1" />
                                  {result.timePeriod}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-1 text-sm text-gray-500">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span>{result.relevanceScore}% match</span>
                            </div>
                          </div>
                          
                          <p className="text-gray-600 text-sm leading-relaxed mb-3">
                            {result.description}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex flex-wrap gap-2">
                              {result.tags.map((tag, i) => (
                                <span
                                  key={i}
                                  className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <Button variant="heritage" size="sm">
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* No Results */}
            {results.length === 0 && filters.query && !isSearching && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search criteria or using different keywords
                </p>
                <Button variant="outline" onClick={() => updateFilter('query', '')}>
                  Clear Search
                </Button>
              </motion.div>
            )}

            {/* Loading State */}
            {isSearching && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Search className="w-8 h-8 text-blue-600" />
                  </motion.div>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Searching...</h3>
                <p className="text-gray-600">Finding the best matches for your query</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}