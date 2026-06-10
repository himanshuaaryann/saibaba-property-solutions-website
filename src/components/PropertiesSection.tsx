import { useState } from 'react';

const properties = [
  {
    id: 1,
    name: 'Luxury Apartment',
    type: '2 BHK',
    location: 'Kharghar, Navi Mumbai',
    price: '₹85 Lakhs',
    priceNote: 'Starting Price',
    area: '950 sq.ft',
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    image: 'https://images.pexels.com/photos/36771569/pexels-photo-36771569.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    badge: 'Ready to Move',
    badgeColor: '#22c55e',
    highlights: ['RERA Registered', 'Club House', 'Kids Play Area'],
    floor: 'High Floor',
  },
  {
    id: 2,
    name: 'Premium Residence',
    type: '3 BHK',
    location: 'Kharghar, Navi Mumbai',
    price: '₹1.25 Crore',
    priceNote: 'Starting Price',
    area: '1400 sq.ft',
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    image: 'https://images.pexels.com/photos/2771935/pexels-photo-2771935.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    badge: 'Hot Deal',
    badgeColor: '#C9A84C',
    highlights: ['Swimming Pool', 'Gym', 'Garden View'],
    floor: 'Premium Floor',
  },
  {
    id: 3,
    name: 'Luxury Penthouse',
    type: '4 BHK',
    location: 'Kharghar, Navi Mumbai',
    price: '₹2.5 Crore',
    priceNote: 'Starting Price',
    area: '2200 sq.ft',
    bedrooms: 4,
    bathrooms: 3,
    parking: 2,
    image: 'https://images.pexels.com/photos/16573669/pexels-photo-16573669.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    badge: 'Ultra Luxury',
    badgeColor: '#8B5CF6',
    highlights: ['Private Terrace', 'Smart Home', 'Panoramic View'],
    floor: 'Top Floor',
  },
];

export default function PropertiesSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="properties" className="py-20 sm:py-28 relative overflow-hidden">
      {/* BG gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(13,31,60,0.5) 50%, transparent 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm tracking-[0.4em] font-medium mb-3" style={{ color: '#C9A84C' }}>
            FEATURED LISTINGS
          </p>
          <h2
            className="section-title text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Premium Properties
            <br />
            <span className="gold-text">in Kharghar</span>
          </h2>
          <p className="mt-6 text-white/60 max-w-xl mx-auto">
            Handpicked luxury properties that offer the finest living experience in Navi Mumbai's most sought-after location.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {properties.map(property => (
            <div
              key={property.id}
              className="property-card rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: 'linear-gradient(180deg, rgba(13,31,60,0.9) 0%, rgba(10,22,40,0.95) 100%)',
                border: `1px solid ${hoveredId === property.id ? 'rgba(201,168,76,0.5)' : 'rgba(201,168,76,0.15)'}`,
                boxShadow: hoveredId === property.id
                  ? '0 30px 60px rgba(0,0,0,0.5), 0 0 40px rgba(201,168,76,0.1)'
                  : '0 10px 30px rgba(0,0,0,0.3)',
              }}
              onMouseEnter={() => setHoveredId(property.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover transition-transform duration-700"
                  style={{
                    transform: hoveredId === property.id ? 'scale(1.08)' : 'scale(1)',
                  }}
                />
                {/* Gradient overlay on image */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(10,22,40,0.6) 100%)',
                  }}
                />
                {/* Badge */}
                <div
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold tracking-wide"
                  style={{ background: property.badgeColor, color: property.badgeColor === '#C9A84C' ? '#0A1628' : 'white' }}
                >
                  {property.badge}
                </div>
                {/* Floor badge */}
                <div className="absolute top-3 right-3 glass px-2 py-1 rounded-full text-xs text-white/80">
                  {property.floor}
                </div>
                {/* Price overlay */}
                <div className="absolute bottom-3 left-3">
                  <div className="gold-text-static text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {property.price}
                  </div>
                  <div className="text-white/60 text-xs">{property.priceNote}</div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Name & Type */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3
                      className="text-white font-bold text-lg leading-tight"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {property.name}
                    </h3>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-white/40 text-xs">📍</span>
                      <span className="text-white/50 text-xs">{property.location}</span>
                    </div>
                  </div>
                  <div
                    className="px-2.5 py-1 rounded-lg text-xs font-bold"
                    style={{ background: 'rgba(201,168,76,0.15)', color: '#C9A84C', border: '1px solid rgba(201,168,76,0.3)' }}
                  >
                    {property.type}
                  </div>
                </div>

                {/* Gold divider */}
                <div className="gold-divider mb-4" />

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { icon: '🛏️', label: `${property.bedrooms} Bed` },
                    { icon: '🚿', label: `${property.bathrooms} Bath` },
                    { icon: '📐', label: property.area },
                  ].map(stat => (
                    <div
                      key={stat.label}
                      className="flex flex-col items-center py-2 rounded-xl text-center"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                    >
                      <span className="text-base mb-0.5">{stat.icon}</span>
                      <span className="text-white/70 text-xs font-medium">{stat.label}</span>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {property.highlights.map(h => (
                    <span
                      key={h}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(201,168,76,0.08)', color: 'rgba(201,168,76,0.8)', border: '1px solid rgba(201,168,76,0.2)' }}
                    >
                      ✦ {h}
                    </span>
                  ))}
                </div>

                {/* View Details Button */}
                <a
                  href="tel:7700054125"
                  className="block w-full text-center py-2.5 rounded-xl text-sm font-bold transition-all duration-300"
                  style={{
                    background: hoveredId === property.id
                      ? 'linear-gradient(135deg, #C9A84C, #F0D080)'
                      : 'rgba(201,168,76,0.1)',
                    color: hoveredId === property.id ? '#0A1628' : '#C9A84C',
                    border: '1px solid rgba(201,168,76,0.4)',
                  }}
                >
                  View Details & Enquire →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-white/40 text-sm mt-10">
          * Prices are indicative and subject to change. Contact us for exact pricing.
        </p>
      </div>
    </section>
  );
}
