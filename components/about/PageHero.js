import Image from 'next/image'

export default function PageHero() {
  return (
    <section className="relative flex items-end justify-center overflow-hidden bg-nearblack" style={{ height: '60vh', minHeight: '400px' }}>
      <Image
        src="https://images.unsplash.com/photo-1585554530024-1e0cfe3f8d28?w=1600&q=80"
        alt="Botanical herbs and plants from above"
        fill
        className="object-cover object-center"
        priority
        unoptimized
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-nearblack/40 via-nearblack/30 to-nearblack/75" />

      {/* Content */}
      <div className="relative z-10 container-site w-full pb-16 text-center">
        <p className="eyebrow text-gold tracking-[0.3em] mb-4">Fino Cannabis</p>
        <h1
          className="font-serif text-offwhite mb-4"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
        >
          About Fino Cannabis
        </h1>
        <div className="w-14 h-px bg-gold mx-auto mb-4" />
        <p className="text-offwhite/65 text-base md:text-lg max-w-md mx-auto">
          Holistic cultivation meets cutting-edge technique.
        </p>
      </div>
    </section>
  )
}
