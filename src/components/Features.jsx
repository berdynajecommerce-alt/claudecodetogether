import { useInView } from '../hooks/useInView'

const features = [
  { icon: '🌿', title: 'Plant-Powered Formula', desc: '100% pure cyperus rotundus extract — nature\'s most studied hair-growth inhibitor, distilled to its most potent form.' },
  { icon: '✨', title: 'Results in 4 Weeks', desc: 'Studies show cyperus rotundus can reduce hair density by up to 51% with consistent daily use.' },
  { icon: '💜', title: 'HRT-Compatible', desc: 'Formulated for those on hormone therapy. No interference — only gentle support throughout your transition.' },
  { icon: '🧴', title: 'Simple Daily Routine', desc: 'Just 2–3 drops each morning. Absorbs instantly, no greasy residue, no disruption to your existing skincare.' },
  { icon: '🌍', title: 'Cruelty-Free & Vegan', desc: 'Sustainably wild-harvested, never tested on animals. Beauty that aligns with your values — always.' },
  { icon: '🛡️', title: '30-Day Guarantee', desc: 'Not seeing results? We\'ll refund every penny, no forms, no hassle. We stand fully behind every bottle.' },
]

export default function Features() {
  const [ref, inView] = useInView()
  return (
    <section id="features" ref={ref} className="py-24 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-sienna-500 text-xs font-semibold tracking-widest uppercase mb-4">Why It Works</p>
          <h2 className="font-display text-4xl md:text-5xl text-brown-900 font-semibold mb-4">
            Built for your journey.
          </h2>
          <p className="text-brown-600 text-lg max-w-xl mx-auto">
            Every ingredient, every formulation decision — made with your unique needs in mind.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={f.title}
              className={`bg-white rounded-2xl p-7 border border-cream-300
                hover:shadow-xl hover:border-sienna-200 hover:-translate-y-1.5 transition-all duration-300
                ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-display text-lg font-semibold text-brown-900 mb-2">{f.title}</h3>
              <p className="text-brown-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
