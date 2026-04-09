import React, { useState, useEffect } from 'react';
import useTypingEffect from '../hooks/useTypingEffect';

const MOMENTS = [
  { emoji: '🌅', text: 'The morning you said yes — the best day of my life.' },
  { emoji: '💍', text: 'When I slipped that ring on your finger, my heart nearly burst.' },
  { emoji: '🎂', text: 'Dancing at our reception, I knew I was the luckiest person alive.' },
  { emoji: '☕', text: 'Every quiet morning coffee is my favourite moment with you.' },
  { emoji: '🌙', text: 'Falling asleep knowing you\'re beside me — pure bliss.' },
  { emoji: '✈️', text: 'Every adventure is extraordinary because I share it with you.' },
];

const REACTIONS = {
  hug: {
    emoji: '🤗',
    label: 'Send a Hug',
    color: '#fbbf24',
    message: 'Sending you the warmest, tightest hug! 🤗💛',
    particles: ['🤗', '🫂', '💛', '🌟', '✨'],
  },
  kiss: {
    emoji: '😘',
    label: 'Blow a Kiss',
    color: '#fb7185',
    message: 'A thousand kisses for my beautiful wife! 😘💋❤️',
    particles: ['😘', '💋', '💗', '❤️', '🌹'],
  },
  dance: {
    emoji: '💃',
    label: 'Let\'s Dance!',
    color: '#a78bfa',
    message: 'May we always dance through life together! 💃🕺🎵',
    particles: ['💃', '🕺', '🎵', '🎶', '✨'],
  },
};

const ParticlesBurst = ({ particles, active }) => {
  if (!active) return null;
  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute text-2xl select-none"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
            animation: `particleBurst ${0.8 + Math.random() * 0.6}s ease-out forwards`,
            animationDelay: `${Math.random() * 0.3}s`,
            '--tx': `${(Math.random() - 0.5) * 300}px`,
            '--ty': `${(Math.random() - 0.5) * 300}px`,
          }}
        >
          {particles[Math.floor(Math.random() * particles.length)]}
        </div>
      ))}
    </div>
  );
};

const MainGift = ({ onOpenSurprise }) => {
  const [activeReaction, setActiveReaction] = useState(null);
  const [reactionMsg, setReactionMsg] = useState('');
  const [activeMoment, setActiveMoment] = useState(0);
  const [showParticles, setShowParticles] = useState(false);
  const [particleEmojis, setParticleEmojis] = useState([]);
  const [letterOpen, setLetterOpen] = useState(false);
  const [isDancing, setIsDancing] = useState(false);

  const { displayedText: momentText } = useTypingEffect(
    MOMENTS[activeMoment].text,
    45,
    200
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMoment(m => (m + 1) % MOMENTS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleReaction = (key) => {
    const r = REACTIONS[key];
    setActiveReaction(key);
    setReactionMsg(r.message);
    setParticleEmojis(r.particles);
    setShowParticles(true);
    if (key === 'dance') setIsDancing(true);

    setTimeout(() => {
      setShowParticles(false);
      setActiveReaction(null);
      if (key === 'dance') setIsDancing(false);
    }, 2500);
  };

  return (
    <div
      className="min-h-screen relative z-10 flex flex-col items-center py-12 px-4 gap-12"
      style={{ fontFamily: 'Lato, sans-serif' }}
    >
      <ParticlesBurst particles={particleEmojis} active={showParticles} />

      {/* Header */}
      <div className="text-center space-y-3 page-enter">
        <p className="text-rose-300/60 tracking-[0.5em] uppercase text-xs">
          ✨ A Message From My Heart ✨
        </p>
        <h2
          className="glow-text"
          style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: 'clamp(1.8rem, 5vw, 3.5rem)',
            color: '#fff8f0',
            fontWeight: 700,
          }}
        >
          My Dearest{' '}
          <span style={{ color: '#fb7185', fontStyle: 'italic' }}>Love</span>
        </h2>
      </div>

      {/* Memory Carousel */}
      <div
        className="w-full max-w-2xl"
        style={{ animation: 'fadeInUp 0.8s ease-out 0.2s both' }}
      >
        <div
          className="relative rounded-3xl p-8 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(225,29,72,0.15) 0%, rgba(74,0,40,0.4) 100%)',
            border: '1px solid rgba(225,29,72,0.3)',
            boxShadow: '0 0 40px rgba(225,29,72,0.1), inset 0 0 40px rgba(0,0,0,0.2)',
          }}
        >
          <div className="text-center space-y-4">
            <div
              className="text-5xl"
              style={{ filter: 'drop-shadow(0 0 15px rgba(251,113,133,0.7))' }}
            >
              {MOMENTS[activeMoment].emoji}
            </div>
            <p
              className="text-rose-100 text-xl min-h-[3rem] typing-cursor"
              style={{ fontFamily: '"Dancing Script", cursive', fontSize: '1.4rem', lineHeight: 1.6 }}
            >
              {momentText}
            </p>
            {/* Dots */}
            <div className="flex justify-center gap-2 pt-2">
              {MOMENTS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveMoment(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: activeMoment === i ? '24px' : '8px',
                    height: '8px',
                    background: activeMoment === i ? '#fb7185' : 'rgba(251,113,133,0.3)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Reaction Buttons */}
      <div
        className="w-full max-w-2xl space-y-4"
        style={{ animation: 'fadeInUp 0.8s ease-out 0.4s both' }}
      >
        <h3
          className="text-center text-rose-300/70 tracking-widest uppercase text-xs"
        >
          Tap to Express Your Love
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {Object.entries(REACTIONS).map(([key, r]) => (
            <button
              key={key}
              onClick={() => handleReaction(key)}
              className="relative overflow-hidden flex flex-col items-center gap-2 p-5 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 group"
              style={{
                background: activeReaction === key
                  ? `${r.color}30`
                  : 'rgba(255,255,255,0.05)',
                border: `1px solid ${activeReaction === key ? r.color : 'rgba(255,255,255,0.1)'}`,
                boxShadow: activeReaction === key ? `0 0 25px ${r.color}50` : 'none',
              }}
            >
              <span
                className="text-4xl select-none"
                style={{
                  animation: key === 'dance' && isDancing ? 'danceWiggle 0.6s ease-in-out infinite' : 'none',
                  display: 'inline-block',
                  filter: activeReaction === key ? `drop-shadow(0 0 12px ${r.color})` : 'none',
                }}
              >
                {r.emoji}
              </span>
              <span className="text-rose-200/70 text-xs font-medium tracking-wide text-center">
                {r.label}
              </span>
            </button>
          ))}
        </div>

        {/* Reaction message */}
        <div
          className="text-center h-10 flex items-center justify-center"
          style={{
            opacity: reactionMsg && !showParticles === false ? 1 : reactionMsg ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}
        >
          <p
            className="text-rose-300 text-lg"
            style={{ fontFamily: '"Dancing Script", cursive' }}
          >
            {reactionMsg}
          </p>
        </div>
      </div>

      {/* Love Letter */}
      <div
        className="w-full max-w-2xl"
        style={{ animation: 'fadeInUp 0.8s ease-out 0.6s both' }}
      >
        <button
          onClick={() => setLetterOpen(!letterOpen)}
          className="w-full flex items-center justify-between p-5 rounded-2xl transition-all duration-500 hover:scale-[1.02] group"
          style={{
            background: 'linear-gradient(135deg, rgba(255,215,0,0.08) 0%, rgba(225,29,72,0.1) 100%)',
            border: '1px solid rgba(255,215,0,0.2)',
          }}
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">{letterOpen ? '💌' : '✉️'}</span>
            <span
              className="text-gold-300 font-medium"
              style={{ color: '#ffd700', fontFamily: '"Playfair Display", serif' }}
            >
              A Love Letter From Me
            </span>
          </div>
          <span
            className="text-rose-300/50 transition-transform duration-300"
            style={{ transform: letterOpen ? 'rotate(180deg)' : 'rotate(0)' }}
          >
            ▼
          </span>
        </button>

        <div
          style={{
            maxHeight: letterOpen ? '600px' : '0',
            overflow: 'hidden',
            transition: 'max-height 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div
            className="rounded-b-2xl p-8 space-y-5"
            style={{
              background: 'rgba(10,0,5,0.6)',
              border: '1px solid rgba(255,215,0,0.1)',
              borderTop: 'none',
            }}
          >
            {[
              "My darling, one year has passed since the most beautiful day of my life — the day you became my wife. And yet it feels like both yesterday and forever.",
              "You are my calm in every storm, my laughter on the hardest days, and my home no matter where I am. Loving you has been the greatest adventure.",
              "Every morning I wake up next to you, I am reminded of how incredibly lucky I am. Not just to have found you, but to be chosen by you in return.",
              "Thank you for your patience, your kindness, your smile that lights up every room, and the way you love me — even my imperfect parts.",
              "Here's to a lifetime of us. More adventures, more laughter, more love. Happy First Anniversary, my forever person. 💍"
            ].map((para, i) => (
              <p
                key={i}
                className="text-rose-100/80 leading-relaxed"
                style={{
                  fontFamily: i === 4 ? '"Dancing Script", cursive' : 'Lato, sans-serif',
                  fontSize: i === 4 ? '1.3rem' : '1rem',
                  color: i === 4 ? '#fb7185' : undefined,
                  animation: letterOpen ? `fadeInUp 0.6s ease-out ${i * 0.15}s both` : 'none',
                }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Open Surprise Button */}
      <div
        className="text-center space-y-4 pb-8"
        style={{ animation: 'fadeInUp 0.8s ease-out 0.8s both' }}
      >
        <p className="text-rose-300/50 text-sm tracking-widest uppercase">
          One more thing awaits...
        </p>
        <button
          onClick={onOpenSurprise}
          className="relative overflow-hidden px-12 py-5 rounded-full text-white text-xl font-bold tracking-wider transition-all duration-300 hover:scale-110 active:scale-95 ring-pulse group"
          style={{
            fontFamily: '"Playfair Display", serif',
            background: 'linear-gradient(135deg, #be123c, #e11d48, #9f1239)',
            boxShadow: '0 0 40px rgba(225,29,72,0.6), 0 15px 50px rgba(0,0,0,0.5)',
            border: '1px solid rgba(255,255,255,0.15)',
          }}
        >
          <span className="relative z-10 flex items-center gap-3">
            🎁 Open Surprise
            <span style={{ animation: 'bounceSoft 1s ease-in-out infinite', display: 'inline-block' }}>✨</span>
          </span>
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: 'linear-gradient(135deg, rgba(255,215,0,0.2), rgba(255,255,255,0.1))' }}
          />
        </button>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes particleBurst {
          from { opacity: 1; transform: translate(0, 0) scale(0.5); }
          to {
            opacity: 0;
            transform: translate(var(--tx), var(--ty)) scale(1.5);
          }
        }
        @keyframes danceWiggle {
          0% { transform: rotate(-20deg) scale(1.2) translateY(-5px); }
          25% { transform: rotate(0deg) scale(1.4) translateY(-15px); }
          50% { transform: rotate(20deg) scale(1.2) translateY(-5px); }
          75% { transform: rotate(0deg) scale(1.4) translateY(-15px); }
          100% { transform: rotate(-20deg) scale(1.2) translateY(-5px); }
        }
        @keyframes bounceSoft {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes ringPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(225,29,72,0.7), 0 0 40px rgba(225,29,72,0.6); }
          50% { box-shadow: 0 0 0 20px rgba(225,29,72,0), 0 0 40px rgba(225,29,72,0.6); }
        }
        .ring-pulse { animation: ringPulse 2s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default MainGift;
