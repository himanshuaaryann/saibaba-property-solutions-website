export default function DemoLockSection() {
  const whatsappUrl =
    'https://wa.me/918725838879?text=Hi%2C%20I%20want%20to%20unlock%20the%20full%20Saibaba%20Property%20Solutions%20website%20demo.';

  return (
    <section className="relative py-0 overflow-hidden">
      {/* Blurred fake content behind */}
      <div
        className="relative"
        style={{ minHeight: 400, overflow: 'hidden' }}
      >
        {/* Fake blurred content */}
        <div
          className="w-full"
          style={{
            filter: 'blur(8px)',
            pointerEvents: 'none',
            userSelect: 'none',
            opacity: 0.3,
          }}
        >
          <div className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="rounded-2xl h-40 bg-white/10" />
            ))}
            {[1, 2].map(i => (
              <div key={i} className="col-span-1 rounded-2xl h-24 bg-white/10" />
            ))}
            <div className="col-span-1 rounded-2xl h-24 bg-white/10" />
          </div>
        </div>

        {/* Lock overlay */}
        <div className="absolute inset-0 lock-overlay flex items-center justify-center">
          <div className="max-w-2xl mx-auto px-4 text-center">
            {/* Lock Icon */}
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-3xl mx-auto mb-6"
              style={{
                background: 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.05))',
                border: '2px solid rgba(201,168,76,0.5)',
                boxShadow: '0 0 40px rgba(201,168,76,0.3)',
                animation: 'goldPulse 3s ease-in-out infinite',
              }}
            >
              🔒
            </div>

            {/* DEMO VERSION title */}
            <div
              className="inline-block px-6 py-2 rounded-full mb-4 text-xs font-bold tracking-[0.4em]"
              style={{
                background: 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.1))',
                border: '1px solid rgba(201,168,76,0.4)',
                color: '#C9A84C',
              }}
            >
              DEMO VERSION
            </div>

            <h2
              className="text-3xl sm:text-4xl font-bold text-white mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              You have reached the{' '}
              <span className="gold-text">demo limit</span>
            </h2>

            <div className="gold-divider w-24 mx-auto my-5" />

            <p className="text-white/60 text-base sm:text-lg mb-2">
              To unlock the complete website and all premium features, contact:
            </p>

            <div
              className="inline-block glass rounded-2xl px-8 py-5 mb-8 gold-border"
              style={{ background: 'rgba(10,22,40,0.8)' }}
            >
              <p className="text-white/50 text-xs tracking-widest mb-2">POWERED BY</p>
              <h3
                className="gold-text text-2xl sm:text-3xl font-bold mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Growth Network
              </h3>
              <p className="text-white/50 text-sm">Premium Digital Solutions</p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* Call Now */}
              <a
                href="tel:8725838879"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-base tracking-wide transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #C9A84C, #F0D080)',
                  color: '#0A1628',
                  boxShadow: '0 10px 30px rgba(201,168,76,0.4)',
                  minWidth: 220,
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-3px)';
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 20px 40px rgba(201,168,76,0.5)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 10px 30px rgba(201,168,76,0.4)';
                }}
              >
                <span className="text-xl">📞</span>
                <div className="text-left">
                  <div className="text-xs opacity-70 font-normal">Call Now</div>
                  <div>8725838879</div>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-base tracking-wide transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #25D366, #128C7E)',
                  color: 'white',
                  boxShadow: '0 10px 30px rgba(37,211,102,0.3)',
                  minWidth: 220,
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-3px)';
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 20px 40px rgba(37,211,102,0.4)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 10px 30px rgba(37,211,102,0.3)';
                }}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs opacity-70 font-normal">WhatsApp</div>
                  <div>8725838879</div>
                </div>
              </a>
            </div>

            <p className="text-white/30 text-xs mt-6 tracking-wide">
              ✦ Mention: "Saibaba Property Solutions Website" ✦
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
