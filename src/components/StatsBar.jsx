import { useInView } from '../hooks/useInView'

const stats = [
  { number: '14,200+', label: 'Happy Customers' },
  { number: '4.9★', label: 'Average Rating' },
  { number: '87%', label: 'See Results in 4 Weeks' },
  { number: '30-Day', label: 'Money-Back Guarantee' },
]

export default function StatsBar() {
  const [ref, inView] = useInView()
  return (
    <section ref={ref} className="py-16 bg-sienna-600">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={s.label}
              className={`text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              <p className="font-display text-4xl md:text-5xl font-semibold text-white mb-2">{s.number}</p>
              <p className="text-sienna-100 text-sm font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
