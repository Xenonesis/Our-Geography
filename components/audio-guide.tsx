'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Play, Pause, Volume2, Download, Headphones, SkipBack, SkipForward } from 'lucide-react'

interface AudioTrack {
  id: string
  title: string
  duration: string
  description: string
  speaker: string
  language: string
  category: string
}

const audioTracks: AudioTrack[] = [
  {
    id: 'mahabodhi-intro',
    title: 'Introduction to Mahabodhi Temple',
    duration: '3:45',
    description: 'Learn about the sacred site where Buddha attained enlightenment',
    speaker: 'Dr. Priya Sharma',
    language: 'English',
    category: 'Heritage Sites'
  },
  {
    id: 'buddha-story',
    title: 'The Story of Buddha\'s Enlightenment',
    duration: '8:20',
    description: 'Journey through Buddha\'s path to enlightenment in Bodh Gaya',
    speaker: 'Lama Tenzin',
    language: 'English',
    category: 'Religious History'
  },
  {
    id: 'nalanda-tour',
    title: 'Walking Through Ancient Nalanda',
    duration: '12:30',
    description: 'Explore the ruins of the world\'s oldest university',
    speaker: 'Prof. Rajesh Kumar',
    language: 'English',
    category: 'Education'
  },
  {
    id: 'madhubani-art',
    title: 'Understanding Madhubani Painting',
    duration: '6:15',
    description: 'Discover the techniques and symbolism of Mithila art',
    speaker: 'Artist Sita Devi',
    language: 'Hindi',
    category: 'Culture'
  }
]

export function AudioGuide() {
  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [selectedLanguage, setSelectedLanguage] = useState('English')
  const audioRef = useRef<HTMLAudioElement>(null)

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleTrackSelect = (track: AudioTrack) => {
    setCurrentTrack(track)
    setCurrentTime(0)
    setIsPlaying(true)
  }

  const filteredTracks = audioTracks.filter(track => track.language === selectedLanguage)

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-full mb-6">
            <Headphones className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 font-playfair mb-4">
            Audio Guides
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Listen to expert narrations and immerse yourself in Bihar's rich heritage
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Track List */}
          <div className="lg:col-span-2">
            {/* Language selector */}
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-sm font-medium text-gray-700">Language:</span>
              {['English', 'Hindi'].map((lang) => (
                <Button
                  key={lang}
                  variant={selectedLanguage === lang ? "heritage" : "outline"}
                  size="sm"
                  onClick={() => setSelectedLanguage(lang)}
                >
                  {lang}
                </Button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredTracks.map((track, index) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className={`cursor-pointer transition-all duration-300 ${
                    currentTrack?.id === track.id ? 'ring-2 ring-heritage-600 shadow-lg' : 'hover:shadow-md'
                  }`}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleTrackSelect(track)}
                          className="flex-shrink-0 w-12 h-12 rounded-full"
                        >
                          <Play className="w-5 h-5" />
                        </Button>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-gray-900 truncate">{track.title}</h3>
                            <span className="text-sm text-gray-500">{track.duration}</span>
                          </div>
                          
                          <p className="text-gray-600 text-sm mb-2">{track.description}</p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                              <span>By {track.speaker}</span>
                              <span>•</span>
                              <span className="px-2 py-1 bg-gray-100 rounded">{track.category}</span>
                            </div>
                            
                            <Button variant="ghost" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Audio Player */}
          <div className="space-y-6">
            {currentTrack ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-0 shadow-lg sticky top-6">
                  <CardContent className="p-6">
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-heritage-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Volume2 className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-1">{currentTrack.title}</h3>
                      <p className="text-sm text-gray-600">By {currentTrack.speaker}</p>
                    </div>

                    {/* Progress bar */}
                    <div className="mb-6">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-heritage-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: '35%' }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>1:23</span>
                        <span>{currentTrack.duration}</span>
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-center space-x-4 mb-6">
                      <Button variant="outline" size="sm">
                        <SkipBack className="w-4 h-4" />
                      </Button>
                      
                      <Button
                        variant="heritage"
                        size="lg"
                        onClick={handlePlayPause}
                        className="w-14 h-14 rounded-full"
                      >
                        {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                      </Button>
                      
                      <Button variant="outline" size="sm">
                        <SkipForward className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Additional info */}
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Category:</span>
                        <span className="font-medium">{currentTrack.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Language:</span>
                        <span className="font-medium">{currentTrack.language}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8 text-center">
                  <Headphones className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">Select an Audio Guide</h3>
                  <p className="text-gray-600 text-sm">
                    Choose from our collection of expert narrations to enhance your heritage experience
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Features */}
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Features</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-heritage-400 rounded-full mr-3" />
                    High-quality audio narration
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-heritage-400 rounded-full mr-3" />
                    Multiple language options
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-heritage-400 rounded-full mr-3" />
                    Expert commentary
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-heritage-400 rounded-full mr-3" />
                    Offline download available
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}