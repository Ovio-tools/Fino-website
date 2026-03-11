import Image from 'next/image'
import Link from 'next/link'

export default function AboutTeaser() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-site">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-card overflow-hidden" style={{ aspectRatio: '3/2' }}>
              <Image
                src="https://images.unsplash.com/photo-1560574188-6a6774965120?w=700&q=80"
                alt="Fino Cannabis cultivation — hands tending to plants"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-5 -right-5 w-28 h-28 rounded-full bg-gold/15 -z-10 hidden lg:block" />
          </div>

          {/* Text */}
          <div className="w-full lg:w-1/2">
            <p className="eyebrow text-sage mb-4">Our Story</p>
            <h2
              className="font-serif text-forest mb-6"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}
            >
              Grown Naturally. Tested Rigorously. Shared Openly.
            </h2>

            <blockquote className="border-l-4 border-gold pl-5 my-6">
              <p className="font-serif text-forest text-lg leading-relaxed italic">
                "We believe the plant deserves the same care as what goes into your body — because it does."
              </p>
            </blockquote>

            <p className="text-warmgray leading-relaxed mb-4">
              Fino Cannabis was founded on a simple idea: that cannabis cultivated with integrity, transparency, and care produces a better product and a better experience. We grow pesticide-free, source our inputs locally, and publish our lab results for every batch we sell.
            </p>
            <p className="text-warmgray leading-relaxed mb-8">
              Our team of experienced growers in LaBelle, Florida brings decades of agricultural knowledge to craft small-batch cannabis that honors both the plant and the patient. No irradiation. No shortcuts. Just clean, flavorful, effective cannabis.
            </p>

            <Link href="/about" className="inline-flex items-center gap-2 font-sans font-medium text-forest hover:text-sage transition-colors duration-200">
              Learn more about us
              <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
