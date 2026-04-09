import React, { useMemo } from 'react';

const StarField = () => {
  const stars = useMemo(() =>
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${1 + Math.random() * 3}px`,
      duration: `${1.5 + Math.random() * 3}s`,
      delay: `${Math.random() * 4}s`,
      opacity: 0.2 + Math.random() * 0.6,
    })),
  []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {stars.map((s) => (
        <div
          key={s.id}
          className="star"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            '--twinkle-duration': s.duration,
            '--twinkle-delay': s.delay,
          }}
        />
      ))}
    </div>
  );
};

export default StarField;
