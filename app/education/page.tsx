import { EducationHero } from '@/components/education-hero'
import { AncientUniversities } from '@/components/ancient-universities'
import { LearningTraditions } from '@/components/learning-traditions'

export const metadata = {
  title: 'Ancient Education in Bihar - Nalanda and Vikramshila Universities',
  description: 'Explore the ancient centers of learning in Bihar including Nalanda and Vikramshila universities.',
}

export default function EducationPage() {
  return (
    <div className="min-h-screen">
      <EducationHero />
      <AncientUniversities />
      <LearningTraditions />
    </div>
  )
}