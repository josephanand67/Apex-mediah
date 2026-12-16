import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { EventsHero } from '@/components/events/events-hero'
import { PastEvents } from '@/components/events/past-events'
import { cms } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Events',
  description: 'Watch highlights from Joseph Anand\'s author appearances, book launches, and featured speaking sessions.',
}

export default async function EventsPage() {
  const galleryEntry = await cms.getEntry('eventGalleries', 'singapore-cxo-award-ceremony')
  const gallery = galleryEntry?.data.status === 'published' ? galleryEntry.data : undefined

  return (
    <>
      <Navbar />
      <main>
        <EventsHero />
        <PastEvents gallery={gallery ? {
          title: gallery.title,
          description: gallery.description,
          location: gallery.location,
          images: gallery.images,
        } : undefined} />
      </main>
      <Footer />
    </>
  )
}
