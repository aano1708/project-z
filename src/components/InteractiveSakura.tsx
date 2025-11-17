import { useState } from "react";

interface InteractiveSakuraProps {
  x: number;
  y: number;
  id: number;
  onComplete: (id: number) => void;
}

export const InteractiveSakura = ({ x, y, id, onComplete }: InteractiveSakuraProps) => {
  const [isAnimating] = useState(true);

  useState(() => {
    setTimeout(() => {
      onComplete(id);
    }, 3000);
  });

  return (
    <div
      className={`fixed pointer-events-none ${isAnimating ? 'animate-fade-in-up opacity-0' : 'opacity-100'}`}
      style={{
        left: `${x}px`,
        top: `${y}px`,
        width: '50px',
        height: '50px',
        zIndex: 9999,
      }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full text-accent">
        <path
          d="M50,30 Q30,10 10,30 Q-10,50 10,70 Q30,90 50,70 Q70,90 90,70 Q110,50 90,30 Q70,10 50,30 Z"
          fill="currentColor"
          opacity="0.8"
        />
      </svg>
    </div>
  );
};
