import Image from 'next/image'

const blocks = [
  {
    eyebrow: 'Cultivation',
    heading: 'Pesticide-Free Cultivation',
    body: [
      'Our growing facilities in LaBelle use only organic, natural methods to nurture our plants from seed to harvest. We\'ve made an absolute commitment: no pesticides, no fungicides, no synthetic chemicals of any kind.',
      'Instead, we rely on integrated pest management, beneficial insects, and carefully balanced soil ecosystems. The result is a cleaner, more flavorful, and more effective product — and a farm we\'re proud to let patients visit.',
    ],
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=700&q=80',
    alt: 'Farm at golden hour — Fino Cannabis cultivation fields',
    reverse: false,
  },
  {
    eyebrow: 'Quality',
    heading: 'Rigorous Testing Standards',
    body: [
      'Every batch of Fino Cannabis products undergoes a two-stage testing protocol. First, our in-house team conducts quality and potency testing. Then, an independent, state-certified laboratory verifies our results before anything reaches a patient.',
      'We test for cannabinoid profiles, terpene concentrations, pesticide residues, heavy metals, microbial contaminants, and more. Every product comes with a Certificate of Analysis (COA) that you can access before you buy.',
    ],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700&q=80',
    alt: 'Laboratory testing — science and quality control',
    reverse: true,
  },
  {
    eyebrow: 'Community',
    heading: 'Rooted in Community',
    body: [
      'Fino Cannabis is a LaBelle business, through and through. We source our growing inputs from Florida farmers, employ local people, and reinvest in the community we serve. Hendry County is our home, and we take that seriously.',
      'We believe cannabis should be accessible, understandable, and destigmatized. That\'s why we offer patient education resources, work with physicians to help newcomers navigate the process, and keep our doors open to anyone who has questions.',
    ],
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700&q=80',
    alt: 'Community gathering — people together in a warm setting',
    reverse: false,
  },
]

export default function StoryBlocks() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-site">
        <div className="space-y-20 md:space-y-28">
          {blocks.map((block) => (
            <div
              key={block.heading}
              className={`flex flex-col lg:gap-16 lg:items-center ${
                block.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
              } gap-10`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-card overflow-hidden" style={{ aspectRatio: '3/2' }}>
                  <Image
                    src={block.image}
                    alt={block.alt}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              </div>

              {/* Text */}
              <div className="w-full lg:w-1/2">
                <p className="eyebrow text-sage mb-4">{block.eyebrow}</p>
                <h3
                  className="font-serif text-forest mb-6"
                  style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
                >
                  {block.heading}
                </h3>
                <div className="space-y-4">
                  {block.body.map((para, i) => (
                    <p key={i} className="text-warmgray leading-relaxed text-base">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
