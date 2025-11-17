import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";

interface InteractiveButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export const InteractiveButton = ({ children, onClick }: InteractiveButtonProps) => {
  const [isPressed, setIsPressed] = useState(false);
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [sparkleId, setSparkleId] = useState(0);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 200);

    // Create sparkle effect
    const rect = e.currentTarget.getBoundingClientRect();
    const newSparkles = Array.from({ length: 5 }, (_, i) => ({
      id: sparkleId + i,
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
    }));
    
    setSparkles([...sparkles, ...newSparkles]);
    setSparkleId(sparkleId + 5);

    setTimeout(() => {
      setSparkles(prev => prev.filter(s => !newSparkles.find(ns => ns.id === s.id)));
    }, 1000);

    onClick?.();
  };

  return (
    <button
      onClick={handleClick}
      className={`relative overflow-hidden bg-gradient-romantic px-8 py-4 rounded-2xl shadow-romantic hover:shadow-glow transition-all duration-300 hover:scale-110 ${
        isPressed ? 'scale-95' : ''
      } group`}
    >
      {sparkles.map((sparkle) => (
        <Sparkles
          key={sparkle.id}
          className="absolute text-white animate-sparkle pointer-events-none"
          style={{
            left: `${sparkle.x}px`,
            top: `${sparkle.y}px`,
            width: '20px',
            height: '20px',
          }}
        />
      ))}
      
      <div className="relative flex items-center gap-3 text-white font-display text-xl">
        <Heart className="w-6 h-6 animate-heart-beat group-hover:fill-white" />
        {children}
        <Heart className="w-6 h-6 animate-heart-beat group-hover:fill-white" />
      </div>
    </button>
  );
};
