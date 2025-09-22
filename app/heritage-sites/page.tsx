import { HeritageSitesHero } from '@/components/heritage-sites-hero'
import { HeritageSitesGrid } from '@/components/heritage-sites-grid'
import { HeritageSitesMap } from '@/components/heritage-sites-map'

export const metadata = {
  title: 'Heritage Sites of Bihar - UNESCO Sites and Ancient Monuments',
  description: 'Discover Bihar\'s magnificent heritage sites including Mahabodhi Temple, Nalanda University, and other historic monuments.',
}

export default function HeritageSitesPage() {
  return (
    <div className="min-h-screen">
      <HeritageSitesHero />
      <HeritageSitesGrid />
      <HeritageSitesMap />
    </div>
  )
}