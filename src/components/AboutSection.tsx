const features = [
  {
    icon: '✅',
    title: 'Verified Properties',
    desc: 'Every property is thoroughly verified with legal documentation checks for complete peace of mind.',
  },
  {
    icon: '🎓',
    title: 'Expert Consultation',
    desc: 'Our experienced consultants guide you through every step of your property buying journey.',
  },
  {
    icon: '📈',
    title: 'Investment Guidance',
    desc: 'Get expert property investment advice to maximize your returns in Kharghar\'s growing market.',
  },
  {
    icon: '🏦',
    title: 'Home Loan Assistance',
    desc: 'We partner with top banks to help you secure the best home loan rates and quick approval.',
  },
  {
    icon: '📍',
    title: 'Local Market Expertise',
    desc: 'Deep knowledge of Kharghar\'s real estate landscape, upcoming projects, and price trends.',
  },
  {
    icon: '🤝',
    title: 'Transparent Deals',
    desc: 'No hidden costs. No surprises. Complete transparency in every transaction we handle.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute top-0 left-0 w-full h-full"
        style={{
          background: 'radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.04) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(201,168,76,0.04) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.4em] font-medium mb-3" style={{ color: '#C9A84C' }}>
            WHY CHOOSE US
          </p>
          <h2
            className="section-title text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Trusted Partner in
            <br />
            <span className="gold-text">Real Estate Excellence</span>
          </h2>
          <p className="mt-6 text-white/60 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            With deep roots in Kharghar's property market, we bring you unmatched expertise,
            honest guidance, and premium service that makes your dream home a reality.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="feature-card glass rounded-2xl p-6 sm:p-8 gold-border cursor-default"
              style={{
                background: 'linear-gradient(135deg, rgba(13,31,60,0.8) 0%, rgba(10,22,40,0.9) 100%)',
              }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5"
                style={{
                  background: 'linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.05))',
                  border: '1px solid rgba(201,168,76,0.3)',
                }}
              >
                {feature.icon}
              </div>

              {/* Title */}
              <h3
                className="text-white font-bold text-lg mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-white/60 text-sm leading-relaxed">
                {feature.desc}
              </p>

              {/* Gold accent line */}
              <div
                className="mt-5 h-0.5 rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #C9A84C, transparent)',
                  width: 40,
                }}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <div className="inline-flex items-center gap-4 glass px-8 py-4 rounded-2xl gold-border">
            <div>
              <div className="text-white/50 text-xs tracking-widest mb-1">READY TO BEGIN?</div>
              <div className="gold-text-static font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                Call Us: 7700054125
              </div>
            </div>
            <a
              href="tel:7700054125"
              className="btn-gold px-6 py-2.5 rounded-full text-sm font-bold"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
