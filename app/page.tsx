import { Hero } from '@/components/hero'
import { FeaturedContent } from '@/components/featured-content'
import { QuickNavigation } from '@/components/quick-navigation'
import { LatestUpdates } from '@/components/latest-updates'
import { CulturalShowcase } from '@/components/cultural-showcase'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <QuickNavigation />
      <FeaturedContent />
      <CulturalShowcase />
      <LatestUpdates />
    </div>
  )
}