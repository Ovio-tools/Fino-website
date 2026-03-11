import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end justify-center overflow-hidden bg-nearblack">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1536819114556-1e10f967fb61?w=1920&q=80"
        alt="Cannabis greenhouse cultivation"
        fill
        className="object-cover object-center"
        priority
        unoptimized
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-nearblack/50 via-nearblack/20 to-nearblack/80" />

      {/* Content */}
      <div className="relative z-10 container-site w-full pb-24 md:pb-32 text-center">
        {/* Eyebrow */}
        <p className="eyebrow text-gold tracking-[0.3em] mb-6">
          LaBelle, Florida
        </p>

        {/* Logo / Brand Name */}
        <h1
          className="font-serif text-offwhite leading-none mb-4"
          style={{ fontSize: 'clamp(5rem, 14vw, 11rem)', letterSpacing: '0.25em' }}
        >
          FINO
        </h1>

        {/* Tagline */}
        <p className="font-sans text-gold text-base md:text-lg uppercase tracking-[0.2em] mb-4">
          Farm → To → Table Wellness
        </p>

        {/* Subtitle */}
        <p className="font-sans text-offwhite/70 text-base md:text-lg max-w-lg mx-auto leading-relaxed mb-10">
          Premium Florida-grown cannabis focused on flavor, aroma, and quality.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#categories" className="btn-primary">
            Shop Online
            <svg className="ml-2 w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
          <a href="#specials" className="btn-secondary">
            View Specials
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-offwhite/40">
        <span className="text-xs font-sans uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-offwhite/30 animate-pulse" />
      </div>
    </section>
  )
}
