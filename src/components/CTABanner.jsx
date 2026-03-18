import { useInView } from '../hooks/useInView'

export default function CTABanner() {
  const [ref, inView] = useInView()
  return (
    <section id="buy" ref={ref} className="py-24 px-6 bg-cream">
      <div className="max-w-3xl mx-auto text-center">
        <div className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-5xl mb-6">🌿</div>
          <h2 className="font-display text-4xl md:text-5xl text-brown-900 font-semibold mb-4">
            Ready to start<br />your journey?
          </h2>
          <p className="text-brown-600 text-lg mb-8 max-w-md mx-auto">
            Join over 14,000 customers who found a gentler, more natural path to the skin they've always wanted.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="https://your-shopify-store.myshopify.com" target="_blank" rel="noopener noreferrer"
              className="bg-sienna-500 text-white px-10 py-4 rounded-full text-base font-semibold
                hover:bg-sienna-600 transition-all hover:shadow-2xl hover:scale-105 active:scale-95">
              Buy Now — $49
            </a>
            <p className="text-brown-500 text-sm">Free shipping · 30-day money-back guarantee</p>
          </div>
        </div>
      </div>
    </section>
  )
}
