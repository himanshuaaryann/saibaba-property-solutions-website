export default function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden pt-16 pb-8">
      {/* Top gold divider */}
      <div className="gold-divider mb-12" />

      {/* BG */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(5,13,26,0.8) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold"
                style={{
                  background: 'linear-gradient(135deg, #C9A84C, #F0D080)',
                  color: '#0A1628',
                }}
              >
                S
              </div>
              <div>
                <div
                  className="font-bold gold-text-static"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Saibaba Property Solutions
                </div>
                <div className="text-white/40 text-xs tracking-widest">SINCE 2024</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              Your trusted partner for premium real estate in Kharghar, Navi Mumbai. 
              We make your dream home a beautiful reality.
            </p>
            {/* Social icons / badges */}
            <div className="flex gap-3">
              {['🏠', '📈', '🤝'].map((icon, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-base"
                  style={{
                    background: 'rgba(201,168,76,0.1)',
                    border: '1px solid rgba(201,168,76,0.2)',
                  }}
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="gold-text-static font-bold text-lg mb-5"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', id: 'hero' },
                { label: 'About Us', id: 'about' },
                { label: 'Properties', id: 'properties' },
                { label: 'EMI Calculator', id: 'emi' },
              ].map(link => (
                <li key={link.id}>
                  <button
                    onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-2"
                  >
                    <span style={{ color: '#C9A84C' }}>→</span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4
              className="gold-text-static font-bold text-lg mb-5"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="text-lg mt-0.5">📍</span>
                <div>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Shop No. 2, Prime Mall, Millennium Orchid Building Back Side, Plot No. C3,
                    Sector 12, Kharghar, Maharashtra 410210
                  </p>
                </div>
              </li>
              <li className="flex gap-3 items-center">
                <span className="text-lg">📞</span>
                <a
                  href="tel:7700054125"
                  className="text-white/70 hover:text-white text-sm transition-colors"
                >
                  7700054125
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <span className="text-lg">🕐</span>
                <span className="text-white/70 text-sm">Mon–Sun: 9:00 AM – 8:00 PM</span>
              </li>
            </ul>

            {/* CTA */}
            <div className="flex gap-3 mt-5">
              <a
                href="tel:7700054125"
                className="btn-gold px-5 py-2.5 rounded-xl text-sm font-bold"
              >
                📞 Call
              </a>
              <a
                href="https://wa.me/917700054125"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #25D366, #128C7E)',
                  color: 'white',
                }}
              >
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="gold-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-white/40 text-xs">
            © 2026 Saibaba Property Solutions. All Rights Reserved.
          </p>
          <div className="flex items-center gap-1">
            <span className="text-white/30 text-xs">Designed by</span>
            <a
              href="tel:8725838879"
              className="text-xs font-medium"
              style={{ color: '#C9A84C' }}
            >
              Growth Network
            </a>
          </div>
          <p className="text-white/30 text-xs">
            RERA Compliant | Trusted Since 2024
          </p>
        </div>
      </div>
    </footer>
  );
}
