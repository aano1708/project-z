import { useState } from "react";
import { Heart, X } from "lucide-react";

interface LoveNoteProps {
  message: string;
  onClose: () => void;
}

export const LoveNote = ({ message, onClose }: LoveNoteProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      {!isOpen ? (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(true);
          }}
          className="group relative bg-gradient-romantic px-6 py-4 rounded-2xl shadow-romantic hover:shadow-glow transition-all duration-300 hover:scale-105"
        >
          <Heart className="w-8 h-8 text-white fill-white animate-heart-beat" />
          <span className="absolute -top-2 -right-2 flex h-6 w-6">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-6 w-6 bg-accent items-center justify-center text-white text-xs">!</span>
          </span>
        </button>
      ) : (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in-up"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(false);
            onClose();
          }}
        >
          <div
            className="relative bg-gradient-card rounded-3xl p-8 max-w-md w-full shadow-glow animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
                onClose();
              }}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <Heart className="w-12 h-12 text-primary fill-primary mx-auto mb-4 animate-heart-beat" />
            <p className="font-romantic text-2xl text-center text-foreground leading-relaxed">
              {message}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
