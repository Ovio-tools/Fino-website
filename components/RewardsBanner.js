import Image from 'next/image'

export default function RewardsBanner() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=80"
        alt="Forest canopy"
        fill
        className="object-cover object-center"
        unoptimized
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-forest/85" />

      {/* Content */}
      <div className="relative z-10 container-site text-center">
        <div className="w-14 h-px bg-gold mx-auto mb-6" />

        <p className="eyebrow text-gold mb-4 tracking-[0.3em]">Fino Rewards</p>

        <h2
          className="font-serif text-offwhite mb-5"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}
        >
          Fino Rewards Program
        </h2>

        <p className="text-offwhite/65 max-w-xl mx-auto text-base leading-relaxed mb-10">
          Earn points on every purchase and unlock exclusive perks, early access to new products, and member-only discounts.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#" className="btn-gold">
            Sign Up
          </a>
          <a href="#" className="btn-secondary">
            Sign In
          </a>
        </div>

        <div className="w-14 h-px bg-gold/40 mx-auto mt-10" />
      </div>
    </section>
  )
}
