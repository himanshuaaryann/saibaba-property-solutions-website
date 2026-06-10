import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Animate progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1.5;
      });
    }, 30);

    // Trigger fade out after 3s
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 3000);

    // Trigger complete after fade out
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3700);

    return () => {
      clearInterval(interval);
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{
        background: 'radial-gradient(ellipse at center, #0D1F3C 0%, #0A1628 50%, #050D1A 100%)',
        transition: 'opacity 0.7s ease',
        opacity: fadeOut ? 0 : 1,
        pointerEvents: fadeOut ? 'none' : 'all',
      }}
    >
      {/* Particle decorations */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
            opacity: 0.2 + Math.random() * 0.4,
          }}
        />
      ))}

      {/* Decorative rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="rounded-full border"
          style={{
            width: 500,
            height: 500,
            borderColor: 'rgba(201,168,76,0.06)',
            animation: 'spinSlow 20s linear infinite',
          }}
        />
      </div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="rounded-full border"
          style={{
            width: 350,
            height: 350,
            borderColor: 'rgba(201,168,76,0.08)',
            animation: 'spinSlow 15s linear infinite reverse',
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative flex flex-col items-center text-center px-6" style={{ maxWidth: 480 }}>
        {/* Gold ornament top */}
        <div className="mb-6 animate-fadeIn" style={{ animationDelay: '0.1s', opacity: 0 }}>
          <div className="text-3xl tracking-[0.5em] gold-text-static font-light">✦ ✦ ✦</div>
        </div>

        {/* Sai Baba Image */}
        <div
          className="relative mb-6 animate-scaleIn"
          style={{
            animationDelay: '0.2s',
            opacity: 0,
            animation: 'scaleIn 0.8s ease 0.2s forwards',
          }}
        >
          {/* Outer glow ring */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(201,168,76,0.4) 0%, transparent 70%)',
              filter: 'blur(20px)',
              animation: 'goldPulse 3s ease-in-out infinite',
            }}
          />
          {/* Image container */}
          <div
            className="relative rounded-full overflow-hidden"
            style={{
              width: 160,
              height: 160,
              border: '3px solid',
              borderColor: '#C9A84C',
              boxShadow: '0 0 40px rgba(201,168,76,0.5), 0 0 80px rgba(201,168,76,0.2), inset 0 0 20px rgba(201,168,76,0.1)',
            }}
          >
            <img
              src="/images/saibaba.jpg"
              alt="Sai Baba"
              className="w-full h-full object-cover object-top"
              style={{ filter: 'brightness(1.05) contrast(1.05)' }}
            />
          </div>
          {/* Decorative ring around image */}
          <div
            className="absolute rounded-full"
            style={{
              inset: -8,
              border: '1px solid rgba(201,168,76,0.4)',
              borderRadius: '50%',
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              inset: -16,
              border: '1px dashed rgba(201,168,76,0.2)',
              borderRadius: '50%',
              animation: 'spinSlow 10s linear infinite',
            }}
          />
        </div>

        {/* Company Name */}
        <h1
          className="gold-text font-bold mb-1 tracking-wide"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(22px, 5vw, 32px)',
            animation: 'fadeInUp 0.8s ease 0.5s forwards',
            opacity: 0,
          }}
        >
          Saibaba Property Solutions
        </h1>

        {/* Gold divider */}
        <div className="gold-divider w-48 my-3" style={{ animation: 'fadeIn 0.8s ease 0.7s forwards', opacity: 0 }} />

        {/* Since */}
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.1rem',
            color: '#C9A84C',
            letterSpacing: '0.4em',
            fontWeight: 300,
            animation: 'fadeInUp 0.8s ease 0.8s forwards',
            opacity: 0,
          }}
        >
          SINCE 2024
        </p>

        {/* Tagline */}
        <p
          className="text-white/50 text-sm mt-2 mb-8 tracking-widest"
          style={{
            animation: 'fadeIn 0.8s ease 1s forwards',
            opacity: 0,
            letterSpacing: '0.2em',
          }}
        >
          PREMIUM REAL ESTATE
        </p>

        {/* Progress Bar */}
        <div
          className="w-full"
          style={{ animation: 'fadeIn 0.5s ease 1.2s forwards', opacity: 0 }}
        >
          <div
            className="w-full rounded-full overflow-hidden"
            style={{
              height: 3,
              background: 'rgba(201,168,76,0.15)',
            }}
          >
            <div
              className="h-full rounded-full progress-bar"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <p className="text-center text-white/40 text-xs mt-2 tracking-widest">
            {progress < 100 ? 'LOADING EXCELLENCE...' : 'WELCOME'}
          </p>
        </div>

        {/* Bottom ornament */}
        <div className="mt-6" style={{ animation: 'fadeIn 0.8s ease 1.3s forwards', opacity: 0 }}>
          <div className="text-lg tracking-[0.4em] gold-text-static font-light">✦ ✦ ✦</div>
        </div>
      </div>
    </div>
  );
}
