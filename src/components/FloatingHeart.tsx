import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

interface FloatingHeartProps {
  delay?: number;
}

export const FloatingHeart = ({ delay = 0 }: FloatingHeartProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState(20);

  useEffect(() => {
    setPosition({
      x: Math.random() * 100,
      y: Math.random() * 100,
    });
    setSize(Math.random() * 20 + 15);
  }, []);

  return (
    <Heart
      className="absolute animate-float text-primary opacity-20"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        width: `${size}px`,
        height: `${size}px`,
        animationDelay: `${delay}s`,
        fill: "currentColor",
      }}
    />
  );
};
