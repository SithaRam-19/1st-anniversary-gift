import React, { useState, useCallback } from 'react';
import LandingScreen from './components/LandingScreen';
import MainGift from './components/MainGift';
import SurpriseScreen from './components/SurpriseScreen';
import FloatingHearts from './components/FloatingHearts';
import StarField from './components/StarField';

// Screen names
const SCREENS = {
  LANDING: 'landing',
  MAIN: 'main',
  SURPRISE: 'surprise',
};

const TransitionWrapper = ({ children, visible }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      opacity: visible ? 1 : 0,
      transform: visible ? 'scale(1) translateY(0)' : 'scale(0.97) translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
      pointerEvents: visible ? 'auto' : 'none',
      overflow: 'hidden',
    }}
  >
    {children}
  </div>
);

function App() {
  const [screen, setScreen] = useState(SCREENS.LANDING);
  const [transitioning, setTransitioning] = useState(false);

  const goTo = useCallback((next) => {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setScreen(next);
      setTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 600);
  }, [transitioning]);

  const handleEnter = useCallback(() => goTo(SCREENS.MAIN), [goTo]);
  const handleSurprise = useCallback(() => goTo(SCREENS.SURPRISE), [goTo]);
  const handleRestart = useCallback(() => goTo(SCREENS.LANDING), [goTo]);

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at top, #2d0020 0%, #1a0010 40%, #0d0008 100%)',
      }}
    >
      {/* Persistent background layers */}
      <StarField />
      <FloatingHearts count={18} active={screen !== SCREENS.LANDING} />

      {/* Gradient mesh background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute"
          style={{
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(225,29,72,0.08) 0%, transparent 70%)',
            top: '-200px',
            right: '-200px',
            animation: 'rotateSlow 30s linear infinite',
          }}
        />
        <div
          className="absolute"
          style={{
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,215,0,0.05) 0%, transparent 70%)',
            bottom: '-100px',
            left: '-100px',
            animation: 'rotateSlow 20s linear infinite reverse',
          }}
        />
      </div>

      {/* Screen stack */}
      <div className="relative" style={{ minHeight: '100vh' }}>
        {/* Landing */}
        <div
          style={{
            position: screen === SCREENS.LANDING ? 'relative' : 'absolute',
            inset: screen !== SCREENS.LANDING ? 0 : undefined,
            opacity: screen === SCREENS.LANDING ? 1 : 0,
            transform: screen === SCREENS.LANDING ? 'none' : 'scale(0.95)',
            transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
            pointerEvents: screen === SCREENS.LANDING ? 'auto' : 'none',
            zIndex: screen === SCREENS.LANDING ? 10 : 1,
          }}
        >
          <LandingScreen onEnter={handleEnter} />
        </div>

        {/* Main Gift */}
        <div
          style={{
            position: screen === SCREENS.MAIN ? 'relative' : 'absolute',
            inset: screen !== SCREENS.MAIN ? 0 : undefined,
            opacity: screen === SCREENS.MAIN ? 1 : 0,
            transform: screen === SCREENS.MAIN ? 'none' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            pointerEvents: screen === SCREENS.MAIN ? 'auto' : 'none',
            zIndex: screen === SCREENS.MAIN ? 10 : 1,
          }}
        >
          <MainGift onOpenSurprise={handleSurprise} />
        </div>

        {/* Surprise */}
        <div
          style={{
            position: screen === SCREENS.SURPRISE ? 'relative' : 'absolute',
            inset: screen !== SCREENS.SURPRISE ? 0 : undefined,
            opacity: screen === SCREENS.SURPRISE ? 1 : 0,
            transform: screen === SCREENS.SURPRISE ? 'none' : 'scale(0.95) translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            pointerEvents: screen === SCREENS.SURPRISE ? 'auto' : 'none',
            zIndex: screen === SCREENS.SURPRISE ? 10 : 1,
          }}
        >
          <SurpriseScreen onRestart={handleRestart} />
        </div>
      </div>

      {/* Progress dots */}
      {screen !== SCREENS.LANDING && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-50"
          style={{ animation: 'fadeIn 0.5s ease-out forwards' }}
        >
          {[SCREENS.LANDING, SCREENS.MAIN, SCREENS.SURPRISE].map((s, i) => (
            <div
              key={s}
              className="rounded-full transition-all duration-500"
              style={{
                width: screen === s ? '24px' : '8px',
                height: '8px',
                background: screen === s
                  ? 'linear-gradient(90deg, #e11d48, #fb7185)'
                  : 'rgba(251,113,133,0.25)',
              }}
            />
          ))}
        </div>
      )}

      <style>{`
        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default App;
