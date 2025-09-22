import { InteractiveMap } from '@/components/interactive-map'
import { VirtualTour } from '@/components/virtual-tour'
import { QuizSection } from '@/components/quiz-section'
import { AudioGuide } from '@/components/audio-guide'
import { UserDashboard } from '@/components/user-dashboard'
import { DiscussionForum } from '@/components/discussion-forum'
import { EventsCalendar } from '@/components/events-calendar'
import { PhotoGallery } from '@/components/photo-gallery'
import { MultilingualDemo } from '@/components/multilingual-support'
import { AdvancedSearch } from '@/components/advanced-search'

export const metadata = {
  title: 'Advanced Features - Bihar Heritage Explorer',
  description: 'Explore advanced features including virtual tours, interactive maps, quizzes, audio guides, and community forums.',
}

export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold font-playfair mb-6">
            Advanced Features
          </h1>
          <p className="text-xl md:text-2xl text-purple-200 max-w-3xl mx-auto">
            Discover Bihar's heritage through cutting-edge technology and interactive experiences
          </p>
        </div>
      </section>

      {/* Interactive Map */}
      <InteractiveMap />
      
      {/* Virtual Tours */}
      <VirtualTour />
      
      {/* Advanced Search */}
      <AdvancedSearch />
      
      {/* Quiz Section */}
      <QuizSection />
      
      {/* Audio Guides */}
      <AudioGuide />
      
      {/* Photo Gallery */}
      <PhotoGallery />
      
      {/* Events Calendar */}
      <EventsCalendar />
      
      {/* Discussion Forum */}
      <DiscussionForum />
      
      {/* Multilingual Support */}
      <MultilingualDemo />
      
      {/* User Dashboard */}
      <UserDashboard />
    </div>
  )
}