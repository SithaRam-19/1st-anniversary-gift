import React, { useState, useEffect } from 'react';
import useTypingEffect from '../hooks/useTypingEffect';

const LandingScreen = ({ onEnter }) => {
  const [showContent, setShowContent] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [heartBeat, setHeartBeat] = useState(false);

  const { displayedText } = useTypingEffect(
    'To the love of my life...',
    80,
    1200
  );

  useEffect(() => {
    const t1 = setTimeout(() => setShowContent(true), 400);
    const t2 = setTimeout(() => setShowButton(true), 3500);
    const t3 = setTimeout(() => setHeartBeat(true), 800);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #3d0020 0%, #1a0010 50%, #0d0008 100%)' }}>

      {/* Ambient rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[300, 450, 600, 750].map((size, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-rose-800/20"
            style={{
              width: size,
              height: size,
              animation: `ringExpand ${3 + i}s ease-out ${i * 0.5}s infinite`,
              opacity: 0.3 - i * 0.05,
            }}
          />
        ))}
      </div>

      {/* Petal particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="absolute text-2xl pointer-events-none select-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-30px',
            animation: `petalFall ${6 + Math.random() * 6}s linear ${Math.random() * 8}s infinite`,
            '--sway': (Math.random() - 0.5) * 100,
            '--fall-duration': `${6 + Math.random() * 6}s`,
            '--fall-delay': `${Math.random() * 8}s`,
            fontSize: `${1 + Math.random()}rem`,
          }}
        >
          🌹
        </div>
      ))}

      {/* Main content */}
      <div
        className="relative z-10 flex flex-col items-center gap-8 px-6 text-center"
        style={{
          opacity: showContent ? 1 : 0,
          transform: showContent ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Big heart */}
        <div
          className="text-8xl select-none cursor-pointer"
          style={{
            animation: heartBeat ? 'heartbeat 1.5s ease-in-out infinite' : 'none',
            filter: 'drop-shadow(0 0 30px rgba(225,29,72,0.8)) drop-shadow(0 0 60px rgba(225,29,72,0.4))',
          }}
          onClick={() => setHeartBeat(h => !h)}
        >
          💖
        </div>

        {/* Anniversary text */}
        <div className="space-y-2">
          <p
            className="text-rose-300/60 text-sm tracking-[0.4em] uppercase font-body"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            ✨ One Year of Forever ✨
          </p>
          <h1
            className="glow-text"
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(2.5rem, 8vw, 5rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              color: '#fff8f0',
            }}
          >
            Happy 1st
            <br />
            <span style={{ color: '#fb7185', fontStyle: 'italic' }}>Anniversary</span>
          </h1>
        </div>

        {/* Typing effect */}
        <div className="h-10 flex items-center">
          <p
            className="text-rose-200 text-xl typing-cursor"
            style={{ fontFamily: '"Dancing Script", cursive', fontSize: '1.5rem' }}
          >
            {displayedText}
          </p>
        </div>

        {/* Emoji row */}
        <div className="flex gap-4 text-3xl select-none">
          {['🤗', '💕', '😘', '💞', '🌹'].map((emoji, i) => (
            <span
              key={i}
              className="cursor-default"
              style={{
                animation: `bounceSoft ${1.5 + i * 0.2}s ease-in-out ${i * 0.15}s infinite`,
                display: 'inline-block',
                filter: 'drop-shadow(0 0 8px rgba(251,113,133,0.6))',
              }}
            >
              {emoji}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <div
          style={{
            opacity: showButton ? 1 : 0,
            transform: showButton ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <button
            onClick={onEnter}
            className="shimmer-btn relative overflow-hidden px-10 py-4 rounded-full text-white font-semibold text-lg tracking-wide shadow-2xl transform transition-all duration-300 hover:scale-110 hover:shadow-rose-500/50 active:scale-95"
            style={{
              fontFamily: '"Playfair Display", serif',
              boxShadow: '0 0 30px rgba(225,29,72,0.5), 0 10px 40px rgba(0,0,0,0.5)',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            <span className="relative z-10 flex items-center gap-2">
              💌 Open Your Gift
            </span>
          </button>

          <p className="text-rose-400/50 text-xs mt-3 tracking-widest uppercase animate-pulse">
            Click to begin the journey
          </p>
        </div>
      </div>

      <style>{`
        @keyframes ringExpand {
          0% { transform: scale(0.8); opacity: 0.4; }
          100% { transform: scale(1.2); opacity: 0; }
        }
        @keyframes bounceSoft {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          14% { transform: scale(1.3); }
          28% { transform: scale(1); }
          42% { transform: scale(1.3); }
          70% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default LandingScreen;
