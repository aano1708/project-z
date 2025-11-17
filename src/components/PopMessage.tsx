import { useEffect, useState } from "react";
import { Heart, Star, Sparkles } from "lucide-react";

interface PopMessageProps {
  x: number;
  y: number;
  id: number;
  onComplete: (id: number) => void;
}

const messages = [
  "I Love You!",
  "You're Amazing!",
  "Forever!",
  "My Heart!",
  "So Cute!",
  "Beautiful!",
  "Perfect!",
  "Angel!",
];

const icons = [Heart, Star, Sparkles];

export const PopMessage = ({ x, y, id, onComplete }: PopMessageProps) => {
  const [message] = useState(messages[Math.floor(Math.random() * messages.length)]);
  const Icon = icons[Math.floor(Math.random() * icons.length)];
  const [color] = useState(`hsl(${Math.random() * 60 + 320}, 80%, 60%)`);

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete(id);
    }, 2500);
    return () => clearTimeout(timer);
  }, [id, onComplete]);

  return (
    <div
      className="fixed pointer-events-none z-50 animate-fade-in-up opacity-0"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        color: color,
      }}
    >
      <div className="flex flex-col items-center gap-2">
        <Icon className="w-8 h-8 animate-heart-beat" fill="currentColor" />
        <span className="font-display text-2xl whitespace-nowrap drop-shadow-lg">
          {message}
        </span>
      </div>
    </div>
  );
};
