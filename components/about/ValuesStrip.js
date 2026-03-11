import Image from 'next/image'

const values = [
  {
    title: 'Transparency',
    body: 'We publish lab results, disclose our growing practices, and explain our process openly.',
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      </svg>
    ),
  },
  {
    title: 'Integrity',
    body: 'No shortcuts. No irradiation. No compromises on quality, ever — regardless of cost.',
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
  },
  {
    title: 'Community',
    body: 'LaBelle is our home. We employ locally, source locally, and give back locally.',
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
      </svg>
    ),
  },
]

export default function ValuesStrip() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=80"
        alt="Forest canopy — natural and serene"
        fill
        className="object-cover object-center"
        unoptimized
      />
      <div className="absolute inset-0 bg-nearblack/80" />

      <div className="relative z-10 container-site text-center">
        <p className="eyebrow text-gold mb-4 tracking-[0.25em]">Our Foundation</p>
        <h2
          className="font-serif text-offwhite mb-4"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}
        >
          Built by Experienced Growers
        </h2>
        <p className="text-offwhite/55 max-w-xl mx-auto text-base leading-relaxed mb-14">
          Our team brings decades of combined agricultural expertise and a shared passion for elevating the craft of cannabis cultivation.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-offwhite/8 border border-offwhite/15 rounded-card p-8 backdrop-blur-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center mx-auto mb-5">
                {v.icon}
              </div>
              <h3 className="font-serif text-gold text-lg mb-2">{v.title}</h3>
              <p className="text-offwhite/55 text-sm leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
