import React, { useEffect, useState } from 'react';

const HEART_EMOJIS = ['❤️', '💖', '💗', '💕', '💓', '💞', '💝', '🌹', '✨', '💫'];

const FloatingHearts = ({ count = 15, active = true }) => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    if (!active) return;
    const newHearts = Array.from({ length: count }, (_, i) => ({
      id: i,
      emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
      left: `${Math.random() * 95}%`,
      size: `${0.8 + Math.random() * 1.8}rem`,
      duration: `${4 + Math.random() * 6}s`,
      delay: `${Math.random() * 8}s`,
    }));
    setHearts(newHearts);
  }, [count, active]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="heart-particle select-none"
          style={{
            left: h.left,
            '--size': h.size,
            '--duration': h.duration,
            '--delay': h.delay,
          }}
        >
          {h.emoji}
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;
