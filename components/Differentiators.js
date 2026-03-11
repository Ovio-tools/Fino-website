const items = [
  {
    title: 'No Irradiation — Ever',
    body: 'We never expose our products to radiation for sterilization. What you get is pure and natural.',
    icon: (
      <svg className="w-6 h-6 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Pesticide-Free Cultivation',
    body: 'From seed to harvest, our plants are grown without pesticides or harmful chemicals. Ever.',
    icon: (
      <svg className="w-6 h-6 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 3Z" />
      </svg>
    ),
  },
  {
    title: 'Double Lab-Tested for Purity',
    body: 'Every product undergoes rigorous in-house testing followed by independent third-party verification.',
    icon: (
      <svg className="w-6 h-6 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15m-15.6-.5h15.6" />
      </svg>
    ),
  },
  {
    title: 'Locally Sourced Inputs',
    body: 'We partner with Florida farmers for our growing inputs, keeping dollars in the local economy.',
    icon: (
      <svg className="w-6 h-6 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
      </svg>
    ),
  },
  {
    title: 'Unique Genetic Strains',
    body: 'Our cultivators develop proprietary genetics for unmatched terpene profiles and cannabinoid ratios.',
    icon: (
      <svg className="w-6 h-6 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
      </svg>
    ),
  },
  {
    title: 'Experienced Growers & Team',
    body: 'Our team brings decades of combined agricultural and cannabis expertise to every single grow.',
    icon: (
      <svg className="w-6 h-6 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
      </svg>
    ),
  },
]

export default function Differentiators() {
  return (
    <section className="section-padding bg-forest">
      <div className="container-site">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="eyebrow text-gold mb-3">Why Fino</p>
          <h2
            className="font-serif text-offwhite mb-4"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}
          >
            What Makes Fino Different
          </h2>
          <p className="text-offwhite/50 max-w-xl mx-auto text-base leading-relaxed">
            We hold ourselves to a higher standard — not because we have to, but because our patients deserve it.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div
              key={item.title}
              className="p-7 rounded-card border border-offwhite/10 hover:border-sage/30 transition-colors duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-sage/15 flex items-center justify-center mb-5">
                {item.icon}
              </div>
              <h3 className="font-serif text-offwhite text-lg mb-2">{item.title}</h3>
              <p className="text-offwhite/55 text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
