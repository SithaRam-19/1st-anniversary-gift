import React, { useState, useEffect } from 'react';
import Confetti from './Confetti';

const VOWS = [
  { icon: '💍', vow: 'I promise to always be your safe harbour' },
  { icon: '🌅', vow: 'I promise to choose you every single morning' },
  { icon: '😂', vow: 'I promise to be your partner in every laugh and every tear' },
  { icon: '🌿', vow: 'I promise to grow with you, never away from you' },
  { icon: '🔥', vow: 'I promise to keep the spark alive, always' },
  { icon: '♾️', vow: 'I promise to love you more every day than the day before' },
];

const SurpriseScreen = ({ onRestart }) => {
  const [step, setStep] = useState(0);
  const [showConfetti, setShowConfetti] = useState(true);
  const [showVows, setShowVows] = useState(false);
  const [revealedVows, setRevealedVows] = useState([]);
  const [finalReveal, setFinalReveal] = useState(false);
  const [danceActive, setDanceActive] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setDanceActive(true), 500);
    const t2 = setTimeout(() => setStep(1), 1200);
    const t3 = setTimeout(() => setStep(2), 2500);
    const t4 = setTimeout(() => {
      setShowConfetti(false);
      setShowVows(true);
    }, 3500);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (!showVows) return;
    VOWS.forEach((_, i) => {
      setTimeout(() => {
        setRevealedVows(r => [...r, i]);
      }, i * 350);
    });
    setTimeout(() => setFinalReveal(true), VOWS.length * 350 + 500);
  }, [showVows]);

  return (
    <div
      className="min-h-screen relative z-10 flex flex-col items-center justify-center py-16 px-4 overflow-hidden"
      style={{ fontFamily: 'Lato, sans-serif' }}
    >
      <Confetti active={showConfetti} />

      {/* Radial glow backdrop */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(225,29,72,0.15) 0%, transparent 70%)',
          animation: 'pulseGlow 3s ease-in-out infinite',
        }}
      />

      {/* CELEBRATION HEADER */}
      <div
        className="text-center space-y-4 relative z-10"
        style={{
          opacity: step >= 1 ? 1 : 0,
          transform: step >= 1 ? 'translateY(0) scale(1)' : 'translateY(-30px) scale(0.8)',
          transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Dance emoji row */}
        <div className="flex justify-center gap-3 text-5xl mb-4">
          {['💃', '🥂', '🕺'].map((e, i) => (
            <span
              key={i}
              className="select-none"
              style={{
                display: 'inline-block',
                animation: danceActive ? `danceWiggle 0.6s ease-in-out ${i * 0.1}s infinite alternate` : 'none',
                filter: 'drop-shadow(0 0 15px rgba(251,113,133,0.8))',
              }}
            >
              {e}
            </span>
          ))}
        </div>

        <div className="space-y-1">
          <p className="text-rose-300/60 tracking-[0.5em] uppercase text-xs">
            🎊 Celebrating Our Love 🎊
          </p>
          <h2
            className="glow-gold"
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(2rem, 6vw, 4rem)',
              fontWeight: 700,
              color: '#ffd700',
              textShadow: '0 0 20px rgba(255,215,0,0.6), 0 0 40px rgba(255,215,0,0.3)',
            }}
          >
            One Year Down,
          </h2>
          <h2
            className="glow-text"
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(2rem, 6vw, 4rem)',
              fontWeight: 700,
              fontStyle: 'italic',
              color: '#fb7185',
            }}
          >
            Forever to Go 💕
          </h2>
        </div>
      </div>

      {/* VOWS SECTION */}
      {showVows && (
        <div
          className="w-full max-w-xl mt-12 space-y-3 relative z-10"
          style={{ animation: 'fadeInUp 0.6s ease-out forwards' }}
        >
          <h3
            className="text-center text-rose-200/60 text-sm tracking-widest uppercase mb-6"
          >
            My Promises to You
          </h3>
          {VOWS.map((vow, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-500"
              style={{
                opacity: revealedVows.includes(i) ? 1 : 0,
                transform: revealedVows.includes(i) ? 'translateX(0)' : 'translateX(-30px)',
                background: revealedVows.includes(i)
                  ? 'linear-gradient(135deg, rgba(225,29,72,0.12), rgba(74,0,40,0.3))'
                  : 'transparent',
                border: revealedVows.includes(i) ? '1px solid rgba(225,29,72,0.2)' : '1px solid transparent',
                transitionDelay: `${i * 0.05}s`,
              }}
            >
              <span className="text-2xl flex-shrink-0">{vow.icon}</span>
              <p
                className="text-rose-100/90"
                style={{ fontFamily: '"Dancing Script", cursive', fontSize: '1.15rem' }}
              >
                {vow.vow}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* FINAL MESSAGE */}
      {finalReveal && (
        <div
          className="w-full max-w-xl mt-12 relative z-10 text-center space-y-6"
          style={{ animation: 'fadeInScale 1s cubic-bezier(0.16,1,0.3,1) forwards' }}
        >
          {/* Heart cluster */}
          <div className="text-5xl space-x-2 select-none">
            {['💖', '👑', '💖'].map((e, i) => (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  animation: `heartbeat ${1.5 + i * 0.2}s ease-in-out infinite`,
                  filter: 'drop-shadow(0 0 20px rgba(225,29,72,0.8))',
                }}
              >
                {e}
              </span>
            ))}
          </div>

          {/* Final love message card */}
          <div
            className="relative p-8 rounded-3xl overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(190,18,60,0.2) 0%, rgba(74,0,40,0.5) 50%, rgba(190,18,60,0.2) 100%)',
              border: '1px solid rgba(251,113,133,0.3)',
              boxShadow: '0 0 60px rgba(225,29,72,0.2), 0 30px 80px rgba(0,0,0,0.4)',
            }}
          >
            {/* Shimmer overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%)',
                backgroundSize: '200% auto',
                animation: 'shimmer 3s linear infinite',
              }}
            />

            <div className="relative space-y-4">
              <p
                className="text-3xl glow-text"
                style={{
                  fontFamily: '"Dancing Script", cursive',
                  color: '#fff8f0',
                  lineHeight: 1.4,
                }}
              >
                "You are my today and all of my tomorrows."
              </p>
              <p className="text-rose-300/60 text-sm tracking-widest uppercase">
                — Forever Yours 💌
              </p>
            </div>
          </div>

          {/* Year badge */}
          <div
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(255,215,0,0.1), rgba(255,215,0,0.05))',
              border: '1px solid rgba(255,215,0,0.4)',
              boxShadow: '0 0 20px rgba(255,215,0,0.1)',
            }}
          >
            <span className="text-2xl">💍</span>
            <span
              className="glow-gold font-bold text-xl"
              style={{ fontFamily: '"Playfair Display", serif', color: '#ffd700' }}
            >
              1 Year of Us
            </span>
            <span className="text-2xl">💍</span>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button
              onClick={onRestart}
              className="px-8 py-3 rounded-full text-rose-200 text-sm font-medium tracking-wide transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            >
              💖 Replay from Start
            </button>
            <button
              onClick={() => {
                setShowConfetti(true);
                setTimeout(() => setShowConfetti(false), 3000);
              }}
              className="px-8 py-3 rounded-full text-white text-sm font-medium tracking-wide transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                background: 'linear-gradient(135deg, #be123c, #e11d48)',
                border: '1px solid rgba(255,255,255,0.15)',
                boxShadow: '0 0 20px rgba(225,29,72,0.4)',
              }}
            >
              🎊 Celebrate Again!
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes danceWiggle {
          0% { transform: rotate(-20deg) scale(1.1) translateY(-8px); }
          100% { transform: rotate(20deg) scale(1.1) translateY(-8px); }
        }
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          14% { transform: scale(1.3); }
          28% { transform: scale(1); }
          42% { transform: scale(1.3); }
          70% { transform: scale(1); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.92); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </div>
  );
};

export default SurpriseScreen;
