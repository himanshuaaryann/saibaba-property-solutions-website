export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Luxury Real Estate"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.35)' }}
        />
        {/* Gradient overlays */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(10,22,40,0.3) 0%, rgba(10,22,40,0.1) 40%, rgba(10,22,40,0.6) 80%, rgba(10,22,40,1) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 30%, rgba(10,22,40,0.5) 100%)',
          }}
        />
      </div>

      {/* Particle effects */}
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: '#C9A84C',
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            opacity: 0.15 + Math.random() * 0.3,
            animation: `float ${3 + Math.random() * 4}s ease-in-out ${Math.random() * 4}s infinite`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-8 max-w-5xl mx-auto">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-8 animate-fadeInUp"
          style={{ animationDelay: '0.1s', opacity: 0 }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-white/80 text-xs tracking-widest font-medium">TRUSTED PROPERTY CONSULTANTS</span>
        </div>

        {/* Main Headline */}
        <h1
          className="font-bold text-white mb-4 leading-tight animate-fadeInUp"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2.2rem, 6vw, 5rem)',
            textShadow: '0 2px 40px rgba(0,0,0,0.5)',
            animationDelay: '0.3s',
            opacity: 0,
          }}
        >
          Find Your{' '}
          <span className="gold-text">Dream Property</span>
          <br />
          in Kharghar
        </h1>

        {/* Subheadline */}
        <p
          className="text-white/70 mb-3 animate-fadeInUp"
          style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            letterSpacing: '0.05em',
            animationDelay: '0.5s',
            opacity: 0,
          }}
        >
          Trusted Property Consultants Since 2024
        </p>

        {/* Gold divider */}
        <div
          className="gold-divider w-32 mx-auto mb-8 animate-fadeIn"
          style={{ animationDelay: '0.6s', opacity: 0 }}
        />

        {/* Stats */}
        <div
          className="flex items-center justify-center gap-6 sm:gap-10 mb-10 animate-fadeInUp"
          style={{ animationDelay: '0.7s', opacity: 0 }}
        >
          {[
            { number: '500+', label: 'Properties' },
            { number: '₹100Cr+', label: 'Worth Sold' },
            { number: '100%', label: 'Transparent' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="gold-text-static text-xl sm:text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                {stat.number}
              </div>
              <div className="text-white/50 text-xs tracking-widest mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp"
          style={{ animationDelay: '0.9s', opacity: 0 }}
        >
          <button
            onClick={() => scrollTo('properties')}
            className="btn-gold px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold tracking-wide shadow-lg"
            style={{ minWidth: 200 }}
          >
            🏠 View Properties
          </button>
          <button
            onClick={() => scrollTo('footer')}
            className="btn-outline-gold px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-sm sm:text-base tracking-wide"
            style={{ minWidth: 200 }}
          >
            📞 Contact Us
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float"
        style={{ animationDelay: '1.5s' }}
      >
        <span className="text-white/40 text-xs tracking-widest">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-transparent via-gold-400 to-transparent" style={{ background: 'linear-gradient(to bottom, transparent, #C9A84C, transparent)' }} />
      </div>
    </section>
  );
}
