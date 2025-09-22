'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, BookOpen, Heart, Clock, Trophy, MapPin, 
  Download, Star, Calendar, Share2 
} from 'lucide-react'

const userProfile = {
  name: 'Aditya Kumar',
  email: 'aditya@example.com',
  joinDate: '2024-01-15',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  level: 'Heritage Explorer',
  points: 1250,
  badgesEarned: 8,
  sitesVisited: 12
}

const recentActivity = [
  {
    type: 'visit',
    title: 'Completed virtual tour of Mahabodhi Temple',
    date: '2024-01-20',
    points: 50
  },
  {
    type: 'quiz',
    title: 'Scored 85% on Buddhism History Quiz',
    date: '2024-01-18',
    points: 100
  },
  {
    type: 'bookmark',
    title: 'Bookmarked Nalanda University article',
    date: '2024-01-16',
    points: 10
  }
]

const bookmarkedItems = [
  {
    id: '1',
    title: 'Mahabodhi Temple Complex',
    type: 'Heritage Site',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300',
    savedDate: '2024-01-20'
  },
  {
    id: '2',
    title: 'Madhubani Painting Techniques',
    type: 'Cultural Art',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300',
    savedDate: '2024-01-18'
  }
]

const achievements = [
  { id: 1, name: 'First Steps', description: 'Completed your first virtual tour', icon: '🚶', earned: true },
  { id: 2, name: 'Quiz Master', description: 'Scored 80%+ on 3 quizzes', icon: '🧠', earned: true },
  { id: 3, name: 'Culture Explorer', description: 'Explored 5 cultural topics', icon: '🎨', earned: true },
  { id: 4, name: 'Heritage Guardian', description: 'Bookmarked 10 heritage sites', icon: '🏛️', earned: false },
  { id: 5, name: 'Time Traveler', description: 'Explored all historical periods', icon: '⏰', earned: false }
]

export function UserDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Profile Header */}
          <Card className="border-0 shadow-lg mb-8">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative"
                >
                  <img
                    src={userProfile.avatar}
                    alt={userProfile.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-heritage-200"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-heritage-600 rounded-full flex items-center justify-center">
                    <Trophy className="w-4 h-4 text-white" />
                  </div>
                </motion.div>
                
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 font-playfair mb-2">
                    {userProfile.name}
                  </h1>
                  <p className="text-gray-600 mb-2">{userProfile.email}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>Level: {userProfile.level}</span>
                    <span>•</span>
                    <span>Joined {new Date(userProfile.joinDate).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <Button variant="heritage">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Profile
                  </Button>
                  <Button variant="outline">
                    Edit Profile
                  </Button>
                </div>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                <div className="text-center p-4 bg-heritage-50 rounded-lg">
                  <div className="text-2xl font-bold text-heritage-600">{userProfile.points}</div>
                  <div className="text-sm text-gray-600">Points Earned</div>
                </div>
                <div className="text-center p-4 bg-heritage-50 rounded-lg">
                  <div className="text-2xl font-bold text-heritage-600">{userProfile.badgesEarned}</div>
                  <div className="text-sm text-gray-600">Badges</div>
                </div>
                <div className="text-center p-4 bg-heritage-50 rounded-lg">
                  <div className="text-2xl font-bold text-heritage-600">{userProfile.sitesVisited}</div>
                  <div className="text-sm text-gray-600">Sites Explored</div>
                </div>
                <div className="text-center p-4 bg-heritage-50 rounded-lg">
                  <div className="text-2xl font-bold text-heritage-600">95%</div>
                  <div className="text-sm text-gray-600">Completion</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dashboard Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="bookmarks">Bookmarks</TabsTrigger>
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Activity */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Clock className="w-5 h-5 mr-2 text-heritage-600" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50"
                        >
                          <div className="w-8 h-8 bg-heritage-100 rounded-full flex items-center justify-center flex-shrink-0">
                            {activity.type === 'visit' && <MapPin className="w-4 h-4 text-heritage-600" />}
                            {activity.type === 'quiz' && <Trophy className="w-4 h-4 text-heritage-600" />}
                            {activity.type === 'bookmark' && <Heart className="w-4 h-4 text-heritage-600" />}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-xs text-gray-500">{activity.date}</span>
                              <span className="text-xs font-medium text-heritage-600">+{activity.points} pts</span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <Button variant="outline" className="h-20 flex-col">
                        <BookOpen className="w-6 h-6 mb-2" />
                        Take Quiz
                      </Button>
                      <Button variant="outline" className="h-20 flex-col">
                        <MapPin className="w-6 h-6 mb-2" />
                        Virtual Tour
                      </Button>
                      <Button variant="outline" className="h-20 flex-col">
                        <Download className="w-6 h-6 mb-2" />
                        Downloads
                      </Button>
                      <Button variant="outline" className="h-20 flex-col">
                        <Calendar className="w-6 h-6 mb-2" />
                        Events
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="bookmarks">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bookmarkedItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -5 }}
                  >
                    <Card className="border-0 shadow-lg overflow-hidden">
                      <div className="relative">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-48 object-cover"
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute top-2 right-2 bg-white/90"
                        >
                          <Heart className="w-4 h-4 text-red-500 fill-current" />
                        </Button>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">{item.type}</p>
                        <p className="text-xs text-gray-500">Saved on {item.savedDate}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="achievements">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className={`border-0 shadow-lg ${achievement.earned ? 'bg-heritage-50' : 'bg-gray-50'}`}>
                      <CardContent className="p-6 text-center">
                        <div className={`text-4xl mb-4 ${achievement.earned ? '' : 'grayscale'}`}>
                          {achievement.icon}
                        </div>
                        <h3 className={`font-semibold mb-2 ${achievement.earned ? 'text-heritage-900' : 'text-gray-600'}`}>
                          {achievement.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">{achievement.description}</p>
                        {achievement.earned ? (
                          <div className="flex items-center justify-center text-heritage-600">
                            <Trophy className="w-4 h-4 mr-1" />
                            <span className="text-sm font-medium">Earned</span>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-500">Not earned yet</span>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="activity">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Activity Timeline</h3>
                  <div className="space-y-6">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-heritage-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Star className="w-5 h-5 text-heritage-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{activity.title}</h4>
                          <p className="text-sm text-gray-600">Earned {activity.points} points</p>
                          <p className="text-xs text-gray-500 mt-1">{activity.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  )
}