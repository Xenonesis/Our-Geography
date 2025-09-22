import { CultureHero } from '@/components/culture-hero'
import { CultureCategories } from '@/components/culture-categories'
import { FestivalsSection } from '@/components/festivals-section'
import { ArtFormsSection } from '@/components/art-forms-section'

export const metadata = {
  title: 'Culture of Bihar - Traditional Arts, Festivals, and Heritage',
  description: 'Experience Bihar\'s vibrant culture through Madhubani painting, Chhath Puja, traditional music, and folk arts.',
}

export default function CulturePage() {
  return (
    <div className="min-h-screen">
      <CultureHero />
      <CultureCategories />
      <ArtFormsSection />
      <FestivalsSection />
    </div>
  )
}