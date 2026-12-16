'use client'

import Image from 'next/image'
import Link from 'next/link'
import { memo, useRef, useState } from 'react'
import { Play, ExternalLink, Images, ChevronLeft, ChevronRight } from 'lucide-react'
import { ScrollReveal, DecorativeLine } from '@/components/premium-effects'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const eventGallery = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-12%20at%2001.18.07-zJlZYNg2xrqxI1BYIyp9IAQJUM0Bu6.jpeg',
    alt: 'Singapore 2026 Awards and Recognition presentation displayed in its case.',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-12%20at%2001.18.09-IhonYNduTfmj1qry3TLrXr23mIW1gx.jpeg',
    alt: 'CXO 2.0 Business Leadership Excellence Award presented to Dr. Joseph Anand.',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-12%20at%2001.19.34-CEmqIinJyNTCRmhKyZoqdvSe4IFN0x.jpeg',
    alt: 'Dr. Joseph Anand speaking at a conference podium on stage.',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-12%20at%2001.18.05-PCH9WMcW1L2Fwx4Xo2ZHqqfkObWZrn.jpeg',
    alt: 'Four conference speakers together beneath the Unscripted Leadership event backdrop.',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-12%20at%2001.19.31-FHeAM2coLKN1ectD0fMg5B28qubof8.jpeg',
    alt: 'Dr. Joseph Anand holding his award on stage at the Singapore ceremony.',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-12%20at%2001.19.30-BzDmU4cIMrHsTRKrkvr2P7jKsUTtPt.jpeg',
    alt: 'Four panelists posing together at the CXO 2.0 conference.',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-12%20at%2001.18.12-rYAwiaLdTD6hOPbup0LaOiKqtxEeEY.jpeg',
    alt: 'Panel discussion graphic for The Human Element: Balancing Data-Driven Decisions With Intuition.',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-12%20at%2001.18.10-XinwQdavOrSYuTMxr8oK0m6rqc4bN5.jpeg',
    alt: 'Dr. Joseph Anand receiving his award alongside a fellow attendee.',
  },
]

const pastEvents = [
  {
    id: 1,
    title: "Author's Spotlight Session Featuring Dr. Joseph Anand",
    description: "A featured spotlight session exploring Joseph Anand's books, ideas, leadership insights, and personal journey as an author.",
    videoUrl: 'https://www.youtube.com/watch?v=nOHJ_jn03ho&t=9s',
    thumbnailUrl: 'https://img.youtube.com/vi/nOHJ_jn03ho/maxresdefault.jpg',
  },
  {
    id: 2,
    title: 'The P Series Book Launch Singapore',
    description: 'A special launch event celebrating the release of The P Series and sharing the inspiration behind the books.',
    videoUrl: 'https://www.youtube.com/watch?v=LDsrBBCPgqY&t=1336s',
    thumbnailUrl: 'https://img.youtube.com/vi/LDsrBBCPgqY/maxresdefault.jpg',
  },
  {
    id: 3,
    title: 'The P Series Book Launch Singapore Highlight Video',
    description: 'Highlights and memorable moments from The P Series Book Launch event in Singapore.',
    videoUrl: 'https://www.youtube.com/watch?v=awhbwDxuLXU',
    thumbnailUrl: 'https://img.youtube.com/vi/awhbwDxuLXU/maxresdefault.jpg',
  },
]

export const PastEvents = memo(function PastEvents() {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const activeGalleryImage = eventGallery[activeGalleryIndex]

  const moveGallery = (direction: -1 | 1) => {
    setActiveGalleryIndex((current) => (current + direction + eventGallery.length) % eventGallery.length)
  }

  return (
    <section className="py-20 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-gold/10 text-gold text-sm font-semibold uppercase tracking-widest rounded-full mb-4">
            Watch & Learn
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-4">
            Past Events
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Highlights from recent author appearances, book launches, and featured sessions.
          </p>
          <DecorativeLine className="mt-6 mx-auto max-w-xs" />
        </ScrollReveal>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pastEvents.map((event, index) => (
            <ScrollReveal key={event.id} delay={index * 50}>
              <Link
                href={event.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                prefetch={false}
                className="group block bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-200"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={event.thumbnailUrl}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading="lazy"
                  />
                  
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/40 transition-colors duration-200" />
                  
                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-200">
                      <Play className="h-6 w-6 text-navy ml-1" fill="currentColor" />
                    </div>
                  </div>
                  
                  {/* Badge */}
                  <div className="absolute top-3 right-3 px-2 py-1 bg-navy/80 rounded-full">
                    <span className="text-xs font-medium text-cream">Video</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-navy group-hover:text-gold transition-colors line-clamp-2 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-sm text-charcoal/70 line-clamp-2 mb-3">
                    {event.description}
                  </p>
                  <div className="flex items-center text-sm font-medium text-gold">
                    Watch Event
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center border-t border-navy/10 pt-12">
          <ScrollReveal className="w-full max-w-xl">
            <Dialog open={galleryOpen} onOpenChange={setGalleryOpen}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="group block w-full overflow-hidden rounded-xl bg-white text-left shadow-md transition-shadow duration-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={eventGallery[4].src}
                      alt={eventGallery[4].alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 576px"
                    />
                    <div className="absolute inset-0 bg-navy/35 transition-colors duration-300 group-hover:bg-navy/50" />
                    <span className="absolute right-3 top-3 rounded-full bg-navy/80 px-3 py-1 text-xs font-medium text-cream">
                      Gallery
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy shadow-lg transition-transform duration-300 group-hover:scale-105">
                        <Images aria-hidden="true" className="h-5 w-5" />
                        View Gallery
                      </span>
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="mb-2 font-serif text-lg font-semibold text-navy transition-colors group-hover:text-gold">
                      Latest Event Highlights
                    </h3>
                    <p className="mb-3 text-sm text-charcoal/70">
                      Capturing memorable moments from Singapore CXO Award ceremony.
                    </p>
                    <span className="inline-flex items-center text-sm font-medium text-gold">
                      View Gallery
                      <ChevronRight aria-hidden="true" className="ml-2 h-4 w-4" />
                    </span>
                  </div>
                </button>
              </DialogTrigger>

              <DialogContent
                className="w-[calc(100%-1rem)] max-w-6xl border-navy/20 bg-navy p-3 text-cream shadow-2xl sm:p-5"
                onKeyDown={(event) => {
                  if (event.key === 'ArrowLeft') {
                    event.preventDefault()
                    moveGallery(-1)
                  } else if (event.key === 'ArrowRight') {
                    event.preventDefault()
                    moveGallery(1)
                  }
                }}
              >
                <DialogHeader className="pr-10 text-left">
                  <DialogTitle className="font-serif text-xl font-semibold text-cream sm:text-2xl">
                    Latest Event Highlights
                  </DialogTitle>
                  <DialogDescription className="text-cream/70">
                    Moments from the Singapore CXO Award ceremony.
                  </DialogDescription>
                </DialogHeader>

                <div
                  className="relative isolate flex h-[min(62vh,720px)] min-h-64 items-center justify-center overflow-hidden rounded-lg bg-charcoal/70"
                  onTouchStart={(event) => {
                    const touch = event.changedTouches[0]
                    touchStart.current = { x: touch.clientX, y: touch.clientY }
                  }}
                  onTouchEnd={(event) => {
                    const start = touchStart.current
                    const touch = event.changedTouches[0]
                    touchStart.current = null
                    if (!start) return

                    const deltaX = touch.clientX - start.x
                    const deltaY = touch.clientY - start.y
                    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
                      moveGallery(deltaX > 0 ? -1 : 1)
                    }
                  }}
                >
                  <Image
                    key={activeGalleryImage.src}
                    src={activeGalleryImage.src}
                    alt={activeGalleryImage.alt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 1152px"
                    className="animate-in fade-in-0 zoom-in-95 object-contain duration-300"
                  />
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => moveGallery(-1)}
                    className="absolute left-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy/80 text-cream shadow-lg transition-colors hover:bg-gold hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <ChevronLeft aria-hidden="true" className="size-6" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => moveGallery(1)}
                    className="absolute right-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy/80 text-cream shadow-lg transition-colors hover:bg-gold hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <ChevronRight aria-hidden="true" className="size-6" />
                  </button>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p aria-live="polite" aria-atomic="true" className="text-sm font-medium text-gold">
                    Photo {activeGalleryIndex + 1} of {eventGallery.length}
                  </p>
                  <p className="text-sm leading-relaxed text-cream/75 sm:text-right">
                    {activeGalleryImage.alt}
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
})
