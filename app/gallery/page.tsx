import { PhotoGallery } from '@/components/photo-gallery'

export const metadata = {
  title: 'Photo Gallery - Bihar Heritage Explorer',
  description: 'Browse stunning photography showcasing Bihar\'s heritage sites, culture, and natural beauty.',
}

export default function GalleryPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-purple-900 via-pink-800 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold font-playfair mb-6">
            Photo Gallery
          </h1>
          <p className="text-xl md:text-2xl text-purple-200 max-w-3xl mx-auto">
            Explore Bihar's beauty through stunning photography and visual storytelling
          </p>
        </div>
      </section>

      <PhotoGallery />
    </div>
  )
}