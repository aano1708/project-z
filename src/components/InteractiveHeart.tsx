import { useState } from "react";
import { Heart } from "lucide-react";

interface InteractiveHeartProps {
  x: number;
  y: number;
  id: number;
  onComplete: (id: number) => void;
}

export const InteractiveHeart = ({ x, y, id, onComplete }: InteractiveHeartProps) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useState(() => {
    setIsAnimating(true);
    setTimeout(() => {
      onComplete(id);
    }, 2000);
  });

  return (
    <Heart
      className={`fixed pointer-events-none text-primary ${isAnimating ? 'animate-fade-in-up opacity-0' : 'opacity-100'}`}
      style={{
        left: `${x}px`,
        top: `${y}px`,
        width: '40px',
        height: '40px',
        fill: "currentColor",
        zIndex: 9999,
      }}
    />
  );
};
