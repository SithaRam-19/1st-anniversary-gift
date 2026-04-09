import React, { useMemo } from 'react';

const COLORS = ['#e11d48', '#fb7185', '#ffd700', '#f4c430', '#fff', '#fda4af', '#fde68a'];

const Confetti = ({ active }) => {
  const pieces = useMemo(() =>
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${-5 - Math.random() * 10}%`,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: `${6 + Math.random() * 10}px`,
      duration: `${2 + Math.random() * 3}s`,
      delay: `${Math.random() * 2}s`,
      spin: (Math.random() - 0.5) * 720,
      shape: Math.random() > 0.5 ? '50%' : '0%',
    })),
  []);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.shape,
            '--cf-duration': p.duration,
            '--cf-delay': p.delay,
            '--spin': p.spin,
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;
