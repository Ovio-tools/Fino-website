import Image from 'next/image'

const categories = [
  {
    label: 'Flower',
    image: 'https://images.unsplash.com/photo-1616091216791-a5360b5d1f80?w=600&q=80',
    alt: 'Cannabis flower buds',
  },
  {
    label: 'Pre-Rolls',
    image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=600&q=80',
    alt: 'Pre-rolled cannabis joints',
  },
  {
    label: 'Vaporizers',
    image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=600&q=80',
    alt: 'Vaporizer devices',
  },
  {
    label: 'Edibles',
    image: 'https://images.unsplash.com/photo-1559181567-c3190ca9d5db?w=600&q=80',
    alt: 'Cannabis infused edibles',
  },
  {
    label: 'Concentrates',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80',
    alt: 'Cannabis concentrates',
  },
  {
    label: 'Topicals',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&q=80',
    alt: 'Cannabis topical products',
  },
  {
    label: 'Tinctures',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80',
    alt: 'Cannabis tincture drops',
  },
  {
    label: 'Accessories',
    image: 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=600&q=80',
    alt: 'Cannabis accessories',
  },
]

export default function CategoryGrid() {
  return (
    <section id="categories" className="section-padding bg-offwhite">
      <div className="container-site">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="eyebrow text-sage mb-3">Browse Categories</p>
          <h2
            className="font-serif text-forest mb-4"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}
          >
            Shop by Category
          </h2>
          <p className="text-warmgray text-base max-w-lg mx-auto">
            Explore our full range of premium, lab-tested cannabis products.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {categories.map((cat) => (
            <a
              key={cat.label}
              href="#"
              className="group relative overflow-hidden rounded-card block"
              style={{ aspectRatio: '3/4' }}
            >
              {/* Image with hover scale */}
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.05]">
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-nearblack/80 via-nearblack/20 to-transparent transition-opacity duration-300 group-hover:from-nearblack/60" />

              {/* Category label */}
              <div className="absolute inset-0 flex flex-col items-center justify-end p-4 pb-5">
                <p className="font-serif text-offwhite text-xl md:text-2xl text-center leading-tight">
                  {cat.label}
                </p>
              </div>

              {/* External link icon */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <svg className="w-4 h-4 text-offwhite/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        <p className="text-center text-warmgray text-sm mt-8">
          All products available through our online dispensary — medical card required.
        </p>
      </div>
    </section>
  )
}
