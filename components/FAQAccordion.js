'use client'

import { useState } from 'react'

const faqs = [
  {
    question: 'What are the operating hours of Fino Cannabis?',
    answer: 'We are open daily from 9:00am to 5:00pm, including weekends and most holidays. Our team is available by phone or email outside of those hours for any urgent questions.',
  },
  {
    question: 'Do I need a medical card to purchase products?',
    answer: 'Yes. Florida law requires a valid medical marijuana card (MMTC card) issued by the Florida Department of Health to purchase cannabis products. You must also be 21 years of age or older. Our staff can walk you through the process if you have questions.',
  },
  {
    question: 'What types of cannabis products does Fino Cannabis offer?',
    answer: 'We offer a full range of premium cannabis products including Flower, Pre-Rolls, Vaporizers, Edibles, Concentrates, Topicals, and Tinctures. All products are pesticide-free and double lab-tested for quality and purity.',
  },
  {
    question: 'Are your products lab-tested for quality and safety?',
    answer: 'Absolutely. Every batch of Fino Cannabis products undergoes rigorous testing — first by our in-house team, then by an independent, state-certified laboratory. We publish Certificates of Analysis (COAs) for every product so you always know exactly what you\'re getting.',
  },
  {
    question: 'Where can I get Fino Cannabis delivered?',
    answer: 'We offer delivery service to patients in and around the LaBelle, Florida area, including much of Hendry County. Delivery is subject to availability and your registered address on file with the state. Contact us to confirm your area is covered.',
  },
]

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section id="faqs" className="section-padding bg-offwhite">
      <div className="container-site">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <p className="eyebrow text-sage mb-3">Got Questions?</p>
            <h2
              className="font-serif text-forest"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}
            >
              Frequently Asked Questions
            </h2>
          </div>

          {/* Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i
              return (
                <div
                  key={i}
                  className="border border-border rounded-card overflow-hidden bg-white"
                >
                  <button
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    className="w-full flex justify-between items-center px-6 py-5 text-left hover:bg-surface transition-colors duration-200"
                  >
                    <span className="font-sans font-medium text-charcoal text-base pr-4">
                      {faq.question}
                    </span>
                    <svg
                      className={`w-5 h-5 text-sage flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div
                    id={`faq-answer-${i}`}
                    role="region"
                    className="overflow-hidden"
                    style={{
                      maxHeight: isOpen ? '500px' : '0px',
                      transition: 'max-height 300ms ease-in-out',
                    }}
                  >
                    <div className="px-6 pb-6 pt-1 text-warmgray text-sm leading-relaxed border-t border-border">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Footer link */}
          <div className="text-center mt-10">
            <a
              href="#"
              className="inline-flex items-center gap-2 font-sans font-medium text-forest hover:text-sage transition-colors duration-200"
            >
              View All FAQs
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
