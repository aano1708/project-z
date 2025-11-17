import { useEffect, useState } from "react";

interface FloatingBubbleProps {
  delay?: number;
}

export const FloatingBubble = ({ delay = 0 }: FloatingBubbleProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState(30);

  useEffect(() => {
    setPosition({
      x: Math.random() * 100,
      y: Math.random() * 100,
    });
    setSize(Math.random() * 40 + 20);
  }, []);

  return (
    <div
      className="absolute rounded-full bg-gradient-romantic opacity-20 animate-float blur-sm"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        width: `${size}px`,
        height: `${size}px`,
        animationDelay: `${delay}s`,
      }}
    />
  );
};
