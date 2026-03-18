import { useInView } from '../hooks/useInView'

const reviews = [
  {
    name: 'Sophie M.',
    pronouns: 'she/her',
    location: 'Manchester, UK',
    avatar: '/images/avatar1.png',
    quote: "I've tried laser, I've tried creams — nothing worked long-term. Three weeks in with Nura and my chin was noticeably smoother. I actually cried. First time I'd looked in the mirror without wincing.",
  },
  {
    name: 'Zara K.',
    pronouns: 'she/they',
    location: 'Toronto, CA',
    avatar: '/images/avatar2.png',
    quote: "Managing HRT is already a journey. Dealing with body hair on top of everything was exhausting. Nura genuinely changed that — less hair, less mental load, more energy for what actually matters.",
  },
  {
    name: 'Riley T.',
    pronouns: 'she/her',
    location: 'Austin, TX',
    avatar: '/images/avatar3.png',
    quote: "Eight weeks in. My upper lip and chin are dramatically smoother. It doesn't sting, doesn't break me out — it just quietly works. I tell literally everyone I know about this oil.",
  },
]

const Stars = () => (
  <div className="flex gap-1 mb-4">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
)

export default function Testimonials() {
  const [ref, inView] = useInView()
  return (
    <section id="testimonials" ref={ref} className="py-24 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-sienna-500 text-xs font-semibold tracking-widest uppercase mb-4">Real Stories</p>
          <h2 className="font-display text-4xl md:text-5xl text-brown-900 font-semibold mb-3">From their words.</h2>
          <p className="text-brown-600 text-lg">Real customers. Real journeys. Real results.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={r.name}
              className={`bg-white rounded-2xl p-7 border border-cream-300 flex flex-col
                hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300
                ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 130}ms` }}>
              <Stars />
              <p className="text-brown-700 text-sm leading-relaxed italic flex-1 mb-6">"{r.quote}"</p>
              <div className="flex items-center gap-3">
                <img src={r.avatar} alt={r.name} className="w-11 h-11 rounded-full object-cover border-2 border-cream-300" />
                <div>
                  <p className="font-semibold text-brown-900 text-sm">{r.name}</p>
                  <p className="text-brown-500 text-xs">{r.pronouns} · {r.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
