import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const faqs = [
  {
    q: 'How does cyperus rotundus oil reduce hair growth?',
    a: 'Cyperus rotundus contains compounds that naturally inhibit 5α-reductase — the enzyme that converts testosterone into DHT, the primary driver of hair follicle activity. Applied topically, it gradually reduces hair growth at the root, making hair finer, slower-growing, and less visible over time.',
  },
  {
    q: 'Is it safe to use alongside HRT?',
    a: "Yes. Nura is specifically formulated to be gentle on skin undergoing hormonal changes. Our oil doesn't interfere with hormone therapy medication — it works alongside your body's natural transition to help reduce residual hair growth.",
  },
  {
    q: 'When will I see results?',
    a: 'Most customers notice softer, finer hair within 3–4 weeks of daily use. Significant reduction in hair density typically occurs between 6–10 weeks. Results vary based on hair type, application area, and consistency.',
  },
  {
    q: 'Which areas can I use it on?',
    a: 'Nura is safe for use on the face (chin, upper lip, sideburns), neck, arms, legs, and chest. Avoid the eye area and broken skin. It\'s gentle enough for daily facial use, even on sensitive skin.',
  },
  {
    q: 'Is Nura cruelty-free and vegan?',
    a: 'Absolutely. Nura is 100% vegan, cruelty-free, and free from parabens, sulfates, and synthetic fragrances. Our cyperus rotundus is sustainably wild-harvested and cold-processed without harsh solvents.',
  },
  {
    q: "What if it doesn't work for me?",
    a: "We offer a full 30-day money-back guarantee. If you're not satisfied, email us at hello@nurabotanicals.com and we'll process your full refund within 48 hours — no return required, no questions asked.",
  },
]

function Item({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-cream-300 last:border-0">
      <button
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
        onClick={() => setOpen(!open)}>
        <span className="font-medium text-brown-900 group-hover:text-sienna-600 transition-colors">{q}</span>
        <span className={`text-sienna-500 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      <div className={`accordion-content ${open ? 'open' : ''}`}>
        <p className="text-brown-600 text-sm leading-relaxed pb-5">{a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [ref, inView] = useInView()
  return (
    <section id="faq" ref={ref} className="py-24 px-6 bg-cream-200">
      <div className="max-w-2xl mx-auto">
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-sienna-500 text-xs font-semibold tracking-widest uppercase mb-4">FAQ</p>
          <h2 className="font-display text-4xl md:text-5xl text-brown-900 font-semibold">Questions? We've got answers.</h2>
        </div>
        <div className={`bg-white rounded-2xl px-8 py-2 border border-cream-300 shadow-sm transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {faqs.map(f => <Item key={f.q} {...f} />)}
        </div>
      </div>
    </section>
  )
}
