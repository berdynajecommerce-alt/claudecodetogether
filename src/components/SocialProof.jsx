import { useInView } from '../hooks/useInView'

const pubs = [
  { name: 'them.', cls: 'font-display italic text-xl' },
  { name: 'Healthline', cls: 'font-sans font-bold text-base tracking-tight' },
  { name: 'Well+Good', cls: 'font-display text-lg font-medium' },
  { name: 'Allure', cls: 'font-display italic text-xl font-semibold' },
  { name: 'Refinery29', cls: 'font-sans text-xs font-bold tracking-widest uppercase' },
  { name: 'LGBTQ+ Nation', cls: 'font-sans text-xs font-bold tracking-wide' },
]

export default function SocialProof() {
  const [ref, inView] = useInView()
  return (
    <section ref={ref} className="py-12 bg-cream-200 border-y border-cream-300">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className={`text-xs font-semibold tracking-widest uppercase text-brown-500 mb-8 transition-all duration-500 ${inView ? 'opacity-100' : 'opacity-0'}`}>
          As Featured In
        </p>
        <div className={`flex flex-wrap justify-center items-center gap-8 md:gap-12 transition-all duration-700 ${inView ? 'opacity-100' : 'opacity-0'}`}>
          {pubs.map(p => (
            <span key={p.name} className={`${p.cls} text-brown-400 hover:text-brown-700 transition-colors cursor-default`}>
              {p.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
