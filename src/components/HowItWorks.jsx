import { useInView } from '../hooks/useInView'

const steps = [
  { n: '01', icon: '💧', title: 'Cleanse', desc: 'Wash and dry the treatment area. Clean skin allows maximum absorption for the most effective results.' },
  { n: '02', icon: '🤲', title: 'Apply', desc: 'Warm 2–3 drops between your fingertips and gently massage into the area using circular motions.' },
  { n: '03', icon: '🌸', title: 'Transform', desc: 'Repeat daily. Most customers notice softer, finer hair in 3–4 weeks and significant reduction by week 8.' },
]

export default function HowItWorks() {
  const [ref, inView] = useInView()
  return (
    <section id="how-it-works" ref={ref} className="py-24 px-6 bg-cream-200">
      <div className="max-w-5xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-sienna-500 text-xs font-semibold tracking-widest uppercase mb-4">The Process</p>
          <h2 className="font-display text-4xl md:text-5xl text-brown-900 font-semibold">
            Three steps.<br />
            <span className="text-sienna-500">Life-changing results.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-10 left-[20%] right-[20%] h-px bg-gradient-to-r from-transparent via-sienna-300 to-transparent" />

          {steps.map((s, i) => (
            <div key={s.n}
              className={`flex flex-col items-center text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 150}ms` }}>
              <div className="w-20 h-20 rounded-full bg-sienna-500 flex items-center justify-center text-white font-display text-2xl font-semibold shadow-lg mb-5 relative z-10">
                {s.n}
              </div>
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="font-display text-2xl font-semibold text-brown-900 mb-3">{s.title}</h3>
              <p className="text-brown-600 text-sm leading-relaxed max-w-xs">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
