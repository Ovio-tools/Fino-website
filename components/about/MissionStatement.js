export default function MissionStatement() {
  return (
    <section className="section-padding bg-offwhite">
      <div className="container-site">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-14 h-px bg-gold mx-auto mb-10" />

          <blockquote>
            <p
              className="font-serif text-forest leading-[1.3]"
              style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
            >
              "Our mission is simple: grow naturally, test rigorously, and share everything with our community."
            </p>
            <footer className="mt-6 font-sans text-sm text-warmgray tracking-wider">
              — The Fino Team, LaBelle, Florida
            </footer>
          </blockquote>

          <div className="w-14 h-px bg-border mx-auto mt-10 mb-10" />

          <div className="space-y-5 text-left md:text-center">
            <p className="text-warmgray text-base leading-relaxed max-w-2xl mx-auto">
              Fino Cannabis was born from a belief that patients deserve better — better information, better cultivation practices, and better products. We are a Florida-licensed medical cannabis dispensary based in LaBelle, committed to transparency at every step of our process.
            </p>
            <p className="text-warmgray text-base leading-relaxed max-w-2xl mx-auto">
              From our pesticide-free grows to our independently verified lab results, we document and share everything. Because when you know where your cannabis comes from, you can trust what it does for you. That's the Fino promise.
            </p>
            <p className="text-warmgray text-base leading-relaxed max-w-2xl mx-auto">
              We serve the patients and community of Hendry County and the surrounding region — and we take that responsibility seriously. Every product on our shelves meets our strict standards for purity, potency, and care.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
