import { HistoryTimeline } from '@/components/history-timeline'
import { HistoryPeriods } from '@/components/history-periods'
import { HistoryHero } from '@/components/history-hero'

export const metadata = {
  title: 'History of Bihar - From Ancient Magadha to Modern Times',
  description: 'Explore the rich history of Bihar from the ancient Magadha Empire through medieval periods to modern independence movement.',
}

export default function HistoryPage() {
  return (
    <div className="min-h-screen">
      <HistoryHero />
      <HistoryPeriods />
      <HistoryTimeline />
    </div>
  )
}