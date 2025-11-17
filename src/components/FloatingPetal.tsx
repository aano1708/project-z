import { useEffect, useState } from "react";

interface FloatingPetalProps {
  delay?: number;
}

export const FloatingPetal = ({ delay = 0 }: FloatingPetalProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState(20);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    setPosition({
      x: Math.random() * 100,
      y: Math.random() * 100,
    });
    setSize(Math.random() * 15 + 10);
    setRotation(Math.random() * 360);
  }, []);

  return (
    <div
      className="absolute animate-float opacity-30"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        width: `${size}px`,
        height: `${size}px`,
        animationDelay: `${delay}s`,
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
        <path
          d="M50,30 Q30,10 10,30 Q-10,50 10,70 Q30,90 50,70 Q70,90 90,70 Q110,50 90,30 Q70,10 50,30 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
};
