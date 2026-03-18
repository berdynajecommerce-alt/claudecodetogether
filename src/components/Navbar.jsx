import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Benefits', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-cream/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <div className="font-display text-2xl font-semibold text-brown-900 tracking-tight">
          nura<span className="text-sienna-500">.</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.label} href={l.href}
              className="text-brown-700 hover:text-sienna-500 transition-colors text-sm font-medium">
              {l.label}
            </a>
          ))}
          <a href="#buy"
            className="bg-sienna-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold
              hover:bg-sienna-600 transition-all hover:shadow-lg hover:scale-105 active:scale-95">
            Buy Now
          </a>
        </div>

        <button className="md:hidden text-brown-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen
            ? <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            : <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          }
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-cream/98 backdrop-blur-md border-t border-cream-300 px-6 py-5 flex flex-col gap-4">
          {links.map(l => (
            <a key={l.label} href={l.href} className="text-brown-700 text-sm font-medium"
              onClick={() => setMenuOpen(false)}>{l.label}</a>
          ))}
          <a href="#buy"
            className="bg-sienna-500 text-white px-5 py-3 rounded-full text-sm font-semibold text-center"
            onClick={() => setMenuOpen(false)}>
            Buy Now
          </a>
        </div>
      )}
    </nav>
  )
}
