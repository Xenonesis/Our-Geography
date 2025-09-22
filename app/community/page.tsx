import { DiscussionForum } from '@/components/discussion-forum'
import { UserDashboard } from '@/components/user-dashboard'

export const metadata = {
  title: 'Community - Bihar Heritage Explorer',
  description: 'Join our community of heritage enthusiasts, participate in discussions, and share your experiences.',
}

export default function CommunityPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-green-900 via-teal-800 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold font-playfair mb-6">
            Community
          </h1>
          <p className="text-xl md:text-2xl text-green-200 max-w-3xl mx-auto">
            Connect with fellow heritage enthusiasts and share your passion for Bihar's rich culture
          </p>
        </div>
      </section>

      <DiscussionForum />
      <UserDashboard />
    </div>
  )
}