import { useEffect, useState } from "react";
import { Heart, Star, Sparkles } from "lucide-react";

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotation: number;
  delay: number;
  icon: typeof Heart | typeof Star | typeof Sparkles;
  color: string;
}

interface ConfettiEffectProps {
  active: boolean;
  onComplete: () => void;
}

export const ConfettiEffect = ({ active, onComplete }: ConfettiEffectProps) => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (active) {
      const icons = [Heart, Star, Sparkles];
      const colors = ['text-primary', 'text-accent', 'text-secondary'];
      
      const newPieces = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: -10,
        rotation: Math.random() * 360,
        delay: Math.random() * 0.5,
        icon: icons[Math.floor(Math.random() * icons.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
      }));

      setPieces(newPieces);

      setTimeout(() => {
        setPieces([]);
        onComplete();
      }, 3000);
    }
  }, [active, onComplete]);

  if (!active || pieces.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((piece) => {
        const Icon = piece.icon;
        return (
          <Icon
            key={piece.id}
            className={`absolute ${piece.color} animate-fade-in-up opacity-0`}
            style={{
              left: `${piece.x}%`,
              top: `${piece.y}%`,
              transform: `rotate(${piece.rotation}deg)`,
              animationDelay: `${piece.delay}s`,
              animationDuration: '2.5s',
              width: '30px',
              height: '30px',
              fill: 'currentColor',
            }}
          />
        );
      })}
    </div>
  );
};
