export default function AboutCTA() {
  return (
    <section id="contact" className="section-padding bg-forest">
      <div className="container-site text-center">
        <div className="w-14 h-px bg-gold/50 mx-auto mb-8" />

        <p className="eyebrow text-gold mb-4 tracking-widest">Come See Us</p>

        <h2
          className="font-serif text-offwhite mb-6"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}
        >
          Visit Us in LaBelle
        </h2>

        <div className="mb-8 space-y-2">
          <address className="not-italic font-sans text-offwhite/65 text-base">
            2221 Keri Road, LaBelle, FL 33930
          </address>
          <p className="font-sans text-offwhite/65 text-base">
            Open daily · 9:00am – 5:00pm
          </p>
          <a
            href="mailto:info@livefino.com"
            className="inline-block font-sans text-gold hover:text-offwhite transition-colors duration-200 text-base"
          >
            info@livefino.com
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://maps.google.com/?q=2221+Keri+Road+LaBelle+FL"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            Get Directions
          </a>
          <a href="mailto:info@livefino.com" className="btn-secondary">
            Contact Us
          </a>
        </div>

        <div className="w-14 h-px bg-gold/30 mx-auto mt-10" />
      </div>
    </section>
  )
}
