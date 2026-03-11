const valueProps = [
  {
    title: 'No Pesticides',
    body: 'Clean cultivation from seed to harvest. Nothing you wouldn\'t want in your body.',
  },
  {
    title: 'Double Lab-Tested',
    body: 'Every batch tested twice — once in-house, once by an independent third party.',
  },
  {
    title: 'Locally Sourced',
    body: 'Grown in LaBelle, Florida. Supporting local agriculture and our community.',
  },
]

export default function BrandStrip() {
  return (
    <section className="bg-forest py-10">
      <div className="container-site">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-offwhite/20">
          {valueProps.map((item) => (
            <div key={item.title} className="text-center px-8 py-6 md:py-0">
              <p className="font-serif text-xl text-gold mb-2">{item.title}</p>
              <p className="font-sans text-sm text-offwhite/60 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
