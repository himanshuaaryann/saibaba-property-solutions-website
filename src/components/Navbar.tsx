import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'navbar-scrolled' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('hero')}>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-lg font-bold"
              style={{
                background: 'linear-gradient(135deg, #C9A84C, #F0D080)',
                color: '#0A1628',
              }}
            >
              S
            </div>
            <div>
              <div
                className="font-bold text-sm sm:text-base leading-tight gold-text-static"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Saibaba Property
              </div>
              <div className="text-white/50 text-xs tracking-widest">SOLUTIONS</div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: 'Home', id: 'hero' },
              { label: 'About', id: 'about' },
              { label: 'Properties', id: 'properties' },
              { label: 'EMI Calculator', id: 'emi' },
              { label: 'Contact', id: 'footer' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="nav-link text-white/80 hover:text-white text-sm font-medium tracking-wide transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:7700054125"
              className="btn-gold px-5 py-2 rounded-full text-sm font-bold tracking-wide"
            >
              📞 Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white/80 hover:text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden glass-dark rounded-2xl mb-4 p-4 animate-slideDown">
            {[
              { label: 'Home', id: 'hero' },
              { label: 'About', id: 'about' },
              { label: 'Properties', id: 'properties' },
              { label: 'EMI Calculator', id: 'emi' },
              { label: 'Contact', id: 'footer' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="block w-full text-left text-white/80 hover:text-white py-3 px-4 text-sm font-medium border-b border-white/10 last:border-0 transition-colors"
              >
                {item.label}
              </button>
            ))}
            <div className="mt-3">
              <a
                href="tel:7700054125"
                className="btn-gold w-full block text-center py-2.5 rounded-xl text-sm font-bold"
              >
                📞 Call: 7700054125
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
