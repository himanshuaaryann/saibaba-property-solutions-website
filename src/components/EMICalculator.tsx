import { useState, useCallback } from 'react';

function formatCurrency(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  } else if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

function formatMonthly(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export default function EMICalculator() {
  const [propertyPrice, setPropertyPrice] = useState(8500000);
  const [downPayment, setDownPayment] = useState(1700000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const calculateEMI = useCallback(() => {
    const principal = propertyPrice - downPayment;
    if (principal <= 0) return { emi: 0, totalInterest: 0, totalAmount: 0 };
    const r = interestRate / 12 / 100;
    const n = tenure * 12;
    if (r === 0) {
      const emi = principal / n;
      return { emi, totalInterest: 0, totalAmount: principal };
    }
    const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalAmount = emi * n;
    const totalInterest = totalAmount - principal;
    return { emi, totalInterest, totalAmount };
  }, [propertyPrice, downPayment, interestRate, tenure]);

  const { emi, totalInterest, totalAmount } = calculateEMI();
  const loanAmount = propertyPrice - downPayment;
  const downPaymentPercent = Math.round((downPayment / propertyPrice) * 100);

  return (
    <section id="emi" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Bg */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.03) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm tracking-[0.4em] font-medium mb-3" style={{ color: '#C9A84C' }}>
            FINANCIAL PLANNING
          </p>
          <h2
            className="section-title text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            EMI Calculator
          </h2>
          <p className="mt-6 text-white/60 max-w-xl mx-auto">
            Plan your home purchase smartly. Calculate your monthly EMI and make an informed decision.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div
            className="rounded-2xl p-6 sm:p-8 gold-border"
            style={{
              background: 'linear-gradient(135deg, rgba(13,31,60,0.9) 0%, rgba(10,22,40,0.95) 100%)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <h3 className="text-white font-bold text-xl mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Loan Details
            </h3>

            {/* Property Price */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-white/70 text-sm font-medium">Property Price</label>
                <span className="gold-text-static font-bold text-sm">{formatCurrency(propertyPrice)}</span>
              </div>
              <input
                type="range"
                min={2000000}
                max={50000000}
                step={100000}
                value={propertyPrice}
                onChange={e => {
                  const val = Number(e.target.value);
                  setPropertyPrice(val);
                  setDownPayment(Math.round(val * 0.2));
                }}
                className="w-full"
              />
              <div className="flex justify-between text-white/30 text-xs mt-1">
                <span>₹20 L</span>
                <span>₹5 Cr</span>
              </div>
              <input
                type="number"
                value={propertyPrice}
                onChange={e => setPropertyPrice(Number(e.target.value))}
                className="emi-input w-full mt-2 px-4 py-2.5 rounded-xl text-sm"
                placeholder="Enter property price"
              />
            </div>

            {/* Down Payment */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-white/70 text-sm font-medium">Down Payment ({downPaymentPercent}%)</label>
                <span className="gold-text-static font-bold text-sm">{formatCurrency(downPayment)}</span>
              </div>
              <input
                type="range"
                min={Math.round(propertyPrice * 0.1)}
                max={Math.round(propertyPrice * 0.9)}
                step={50000}
                value={downPayment}
                onChange={e => setDownPayment(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-white/30 text-xs mt-1">
                <span>10%</span>
                <span>90%</span>
              </div>
              <input
                type="number"
                value={downPayment}
                onChange={e => setDownPayment(Number(e.target.value))}
                className="emi-input w-full mt-2 px-4 py-2.5 rounded-xl text-sm"
                placeholder="Enter down payment"
              />
            </div>

            {/* Interest Rate */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-white/70 text-sm font-medium">Interest Rate (per annum)</label>
                <span className="gold-text-static font-bold text-sm">{interestRate}%</span>
              </div>
              <input
                type="range"
                min={6}
                max={15}
                step={0.1}
                value={interestRate}
                onChange={e => setInterestRate(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-white/30 text-xs mt-1">
                <span>6%</span>
                <span>15%</span>
              </div>
            </div>

            {/* Loan Tenure */}
            <div className="mb-2">
              <div className="flex justify-between items-center mb-2">
                <label className="text-white/70 text-sm font-medium">Loan Tenure</label>
                <span className="gold-text-static font-bold text-sm">{tenure} Years</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                step={1}
                value={tenure}
                onChange={e => setTenure(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-white/30 text-xs mt-1">
                <span>1 Year</span>
                <span>30 Years</span>
              </div>
            </div>
          </div>

          {/* Result Panel */}
          <div className="flex flex-col gap-5">
            {/* EMI Result */}
            <div
              className="rounded-2xl p-6 sm:p-8 text-center relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #0D1F3C, #132040)',
                border: '1px solid rgba(201,168,76,0.4)',
                boxShadow: '0 0 40px rgba(201,168,76,0.1)',
              }}
            >
              {/* BG glow */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.3) 0%, transparent 70%)',
                }}
              />
              <div className="relative z-10">
                <p className="text-white/50 text-sm tracking-widest mb-2">MONTHLY EMI</p>
                <div
                  className="gold-text text-4xl sm:text-5xl font-bold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {formatMonthly(emi)}
                </div>
                <p className="text-white/40 text-xs">per month for {tenure} years</p>
              </div>
            </div>

            {/* Breakdown */}
            <div
              className="rounded-2xl p-6 gold-border"
              style={{
                background: 'linear-gradient(135deg, rgba(13,31,60,0.9) 0%, rgba(10,22,40,0.95) 100%)',
              }}
            >
              <h4 className="text-white/70 text-sm font-medium mb-4 tracking-wider">LOAN BREAKDOWN</h4>
              {[
                { label: 'Loan Amount', value: formatCurrency(loanAmount), color: '#60a5fa' },
                { label: 'Down Payment', value: formatCurrency(downPayment), color: '#4ade80' },
                { label: 'Total Interest', value: formatCurrency(totalInterest), color: '#f87171' },
                { label: 'Total Amount Payable', value: formatCurrency(totalAmount + downPayment), color: '#C9A84C' },
              ].map(item => (
                <div
                  key={item.label}
                  className="flex items-center justify-between py-3 border-b last:border-0"
                  style={{ borderColor: 'rgba(255,255,255,0.08)' }}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                    <span className="text-white/60 text-sm">{item.label}</span>
                  </div>
                  <span className="font-bold text-sm" style={{ color: item.color }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Pie-like visual bar */}
            <div className="rounded-2xl p-5 gold-border" style={{ background: 'rgba(13,31,60,0.8)' }}>
              <p className="text-white/50 text-xs mb-3">PRINCIPAL vs INTEREST</p>
              <div className="flex rounded-full overflow-hidden h-3">
                <div
                  className="h-full transition-all duration-500"
                  style={{
                    width: `${totalAmount > 0 ? (loanAmount / (totalAmount + downPayment)) * 100 : 0}%`,
                    background: 'linear-gradient(90deg, #60a5fa, #3b82f6)',
                  }}
                />
                <div
                  className="h-full transition-all duration-500"
                  style={{
                    width: `${totalAmount > 0 ? (totalInterest / (totalAmount + downPayment)) * 100 : 0}%`,
                    background: 'linear-gradient(90deg, #ef4444, #dc2626)',
                  }}
                />
                <div
                  className="h-full transition-all duration-500"
                  style={{
                    flex: 1,
                    background: 'linear-gradient(90deg, #4ade80, #22c55e)',
                  }}
                />
              </div>
              <div className="flex gap-4 mt-2 flex-wrap">
                {[
                  { label: 'Principal', color: '#60a5fa' },
                  { label: 'Interest', color: '#ef4444' },
                  { label: 'Down Payment', color: '#4ade80' },
                ].map(l => (
                  <div key={l.label} className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                    <span className="text-white/50 text-xs">{l.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact CTA */}
            <a
              href="tel:7700054125"
              className="btn-gold w-full text-center py-4 rounded-2xl font-bold text-base tracking-wide"
            >
              📞 Get Home Loan Assistance
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
