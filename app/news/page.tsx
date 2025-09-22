import { LatestUpdates } from '@/components/latest-updates'
import { EventsCalendar } from '@/components/events-calendar'

export const metadata = {
  title: 'News & Events - Bihar Heritage Explorer',
  description: 'Stay updated with the latest news, archaeological discoveries, and cultural events in Bihar.',
}

export default function NewsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold font-playfair mb-6">
            News & Events
          </h1>
          <p className="text-xl md:text-2xl text-blue-200 max-w-3xl mx-auto">
            Stay informed about archaeological discoveries, cultural events, and heritage conservation efforts
          </p>
        </div>
      </section>

      <LatestUpdates />
      <EventsCalendar />
    </div>
  )
}