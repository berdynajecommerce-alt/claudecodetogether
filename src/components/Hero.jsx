import { useEffect, useState } from 'react'

const CheckIcon = () => (
  <svg className="w-4 h-4 text-sage" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
  </svg>
)

export default function Hero() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { setTimeout(() => setLoaded(true), 80) }, [])

  const cls = (delay = 0) =>
    `transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cream">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-sienna-100 opacity-50 blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-96 h-96 rounded-full bg-brown-100 opacity-40 blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-sage-light opacity-20 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-16 md:py-0 grid md:grid-cols-2 gap-12 items-center min-h-screen">
        {/* Left */}
        <div className={`${cls()} transition-delay-0`}>
          <div className="inline-flex items-center gap-2 bg-sienna-50 border border-sienna-100 text-sienna-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-sienna-500 animate-pulse" />
            Natural Hair Reduction Oil
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-[4.5rem] font-semibold text-brown-900 leading-[1.1] mb-6">
            Finally. Skin<br />
            That Feels<br />
            <em className="text-sienna-500 not-italic">Like You.</em>
          </h1>

          <p className="text-brown-700 text-lg leading-relaxed mb-8 max-w-md">
            Plant-powered cyperus rotundus oil, clinically studied to reduce unwanted facial and body hair — gentle enough for sensitive skin, designed for <em>your</em> journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a href="#buy" id="hero-buy-btn"
              className="bg-sienna-500 text-white px-8 py-4 rounded-full text-base font-semibold
                hover:bg-sienna-600 transition-all hover:shadow-xl hover:scale-105 active:scale-95 text-center">
              Buy Now — $49
            </a>
            <a href="#how-it-works"
              className="border border-brown-400 text-brown-700 px-8 py-4 rounded-full text-base font-semibold
                hover:border-sienna-400 hover:text-sienna-600 transition-all text-center">
              See How It Works
            </a>
          </div>

          <div className="flex flex-wrap gap-5 text-sm text-brown-600">
            {['Cruelty-Free', '100% Vegan', '30-Day Guarantee'].map(t => (
              <div key={t} className="flex items-center gap-2">
                <CheckIcon />
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Product */}
        <div className={`relative flex justify-center items-center transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-sienna-100 via-cream-200 to-brown-100 opacity-90" />

          {/* Floating botanicals */}
          {[
            { emoji: '🌿', cls: 'top-4 left-6 text-4xl', delay: '0s', dur: '3s' },
            { emoji: '✨', cls: 'bottom-8 right-6 text-3xl', delay: '0.5s', dur: '3.5s' },
            { emoji: '🌸', cls: 'top-16 right-4 text-2xl', delay: '1s', dur: '4s' },
          ].map(({ emoji, cls, delay, dur }) => (
            <span key={emoji} className={`absolute ${cls} animate-bounce`}
              style={{ animationDelay: delay, animationDuration: dur }}>
              {emoji}
            </span>
          ))}

          <img
            src="/images/product.png"
            alt="Nura Botanical Hair Reduction Oil"
            className="relative z-10 w-56 md:w-72 h-auto drop-shadow-2xl animate-float"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-brown-400 text-xs">
        <span className="tracking-wider">scroll</span>
        <svg className="w-4 h-4 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
