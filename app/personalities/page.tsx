import { PersonalitiesHero } from '@/components/personalities-hero'
import { PersonalitiesGrid } from '@/components/personalities-grid'
import { PersonalitiesTimeline } from '@/components/personalities-timeline'

export const metadata = {
  title: 'Great Personalities of Bihar - Historical Figures and Leaders',
  description: 'Meet the great personalities from Bihar including Buddha, Mahavira, Ashoka, Chanakya, and modern leaders.',
}

export default function PersonalitiesPage() {
  return (
    <div className="min-h-screen">
      <PersonalitiesHero />
      <PersonalitiesGrid />
      <PersonalitiesTimeline />
    </div>
  )
}