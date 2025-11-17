import { useState } from "react";
import { Heart, Sparkles, Star, Gift, Music } from "lucide-react";
import animeCoupleHero from "@/assets/anime-couple-hero.jpg";
import animeCoupleEmbrace from "@/assets/anime-couple-embrace.jpg";
import { FloatingPetal } from "@/components/FloatingPetal";
import { FloatingBubble } from "@/components/FloatingBubble";
import { InteractiveSakura } from "@/components/InteractiveSakura";
import { LoveNote } from "@/components/LoveNote";
import { PopMessage } from "@/components/PopMessage";
import { InteractiveButton } from "@/components/InteractiveButton";
import { ConfettiEffect } from "@/components/ConfettiEffect";
import { toast } from "sonner";

const loveMessages = [
  "Every moment with you feels like a scene from my favorite anime! 💕",
  "You're the protagonist of my heart's story! ✨",
  "Our love story is better than any romance anime! 🌸",
  "You make my heart go doki doki every single day! 💗",
];

const Index = () => {
  const [sakuras, setSakuras] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [sakuraId, setSakuraId] = useState(0);
  const [popMessages, setPopMessages] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [popId, setPopId] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [loveLevel, setLoveLevel] = useState(0);

  const handleClick = (e: React.MouseEvent) => {
    // Create sakura petal
    const newSakura = {
      id: sakuraId,
      x: e.clientX,
      y: e.clientY,
    };
    setSakuras([...sakuras, newSakura]);
    setSakuraId(sakuraId + 1);

    // Random chance to create pop message
    if (Math.random() > 0.7) {
      const newPop = {
        id: popId,
        x: e.clientX,
        y: e.clientY,
      };
      setPopMessages([...popMessages, newPop]);
      setPopId(popId + 1);
    }

    // Increase love level
    setLoveLevel(prev => Math.min(prev + 1, 100));
  };

  const removeSakura = (id: number) => {
    setSakuras(sakuras.filter(sakura => sakura.id !== id));
  };

  const removePopMessage = (id: number) => {
    setPopMessages(popMessages.filter(pop => pop.id !== id));
  };

  const triggerConfetti = () => {
    setShowConfetti(true);
    toast.success("Love is in the air! 💕", {
      description: "Sending you all my love!",
    });
  };

  const sendLove = () => {
    triggerConfetti();
    toast.success("❤️ I Love You Zainab! ❤️", {
      description: "You mean everything to me!",
    });
  };

  return (
    <div 
      className="min-h-screen bg-gradient-hero overflow-x-hidden cursor-pointer font-body relative"
      onClick={handleClick}
    >
      {/* Floating background effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <FloatingPetal key={`petal-${i}`} delay={i * 0.3} />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <FloatingBubble key={`bubble-${i}`} delay={i * 0.5} />
        ))}
      </div>

      {/* Interactive sakura petals */}
      {sakuras.map((sakura) => (
        <InteractiveSakura
          key={sakura.id}
          id={sakura.id}
          x={sakura.x}
          y={sakura.y}
          onComplete={removeSakura}
        />
      ))}

      {/* Pop messages */}
      {popMessages.map((pop) => (
        <PopMessage
          key={pop.id}
          id={pop.id}
          x={pop.x}
          y={pop.y}
          onComplete={removePopMessage}
        />
      ))}

      {/* Confetti effect */}
      <ConfettiEffect active={showConfetti} onComplete={() => setShowConfetti(false)} />

      {/* Love meter */}
      <div className="fixed top-4 right-4 z-40 pointer-events-none">
        <div className="bg-gradient-card rounded-2xl p-4 shadow-glow">
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-6 h-6 text-primary fill-primary animate-heart-beat" />
            <span className="font-romantic text-lg text-foreground">Love Meter</span>
          </div>
          <div className="w-40 h-3 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-romantic transition-all duration-500"
              style={{ width: `${loveLevel}%` }}
            />
          </div>
          <p className="text-xs text-center mt-1 font-romantic text-muted-foreground">
            {loveLevel}% Full of Love!
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-12">
        <div className="max-w-6xl mx-auto text-center space-y-8 animate-fade-in-up">
          <div className="flex justify-center gap-3 mb-6">
            <Sparkles className="w-12 h-12 text-accent animate-sparkle" />
            <Star className="w-12 h-12 text-primary animate-heart-beat" />
            <Sparkles className="w-12 h-12 text-accent animate-sparkle" style={{ animationDelay: "0.5s" }} />
          </div>
          
          <h1 className="font-display text-6xl md:text-8xl text-primary drop-shadow-lg animate-heart-beat">
            For Zainab
          </h1>
          
          <p className="font-romantic text-3xl md:text-5xl text-foreground/90 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            My Precious Love
          </p>

          <div className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-glow animate-glow-pulse hover:scale-105 transition-transform duration-500">
            <img 
              src={animeCoupleHero} 
              alt="Aryan and Zainab as anime couple under cherry blossoms" 
              className="w-full h-auto"
            />
          </div>

          <div className="flex items-center justify-center gap-4 text-xl md:text-2xl text-foreground/80 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Heart className="w-8 h-8 text-primary fill-primary animate-heart-beat" />
            <span className="font-romantic">From: Aryan ♡ To: Zainab</span>
            <Heart className="w-8 h-8 text-primary fill-primary animate-heart-beat" />
          </div>

          <div className="pt-6" onClick={(e) => e.stopPropagation()}>
            <InteractiveButton onClick={sendLove}>
              Send My Love
            </InteractiveButton>
          </div>
        </div>
      </section>

      {/* Interactive Love Notes Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl md:text-6xl text-accent text-center mb-12 animate-fade-in-up">
            Open My Heart ♡
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 justify-items-center">
            {loveMessages.map((message, index) => (
              <div 
                key={index}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
                onClick={(e) => e.stopPropagation()}
              >
                <LoveNote
                  message={message}
                  onClose={() => {}}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Love Message Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-card rounded-3xl p-8 md:p-12 shadow-glow hover:shadow-romantic transition-all duration-500 hover:scale-105">
            <div className="flex justify-center gap-3 mb-6">
              <Heart className="w-16 h-16 text-primary fill-primary animate-heart-beat" />
              <Sparkles className="w-16 h-16 text-accent animate-sparkle" />
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl text-primary text-center mb-8">
              My Dearest Zainab
            </h2>
            
            <div className="space-y-6 text-lg md:text-xl text-foreground/90 font-body">
              <p className="font-romantic text-2xl leading-relaxed">
                Just like the most beautiful anime romance, you walked into my life and changed everything. 
                You're my real-life shoujo manga protagonist - beautiful, kind, and absolutely perfect! 💖
              </p>
              
              <p className="leading-relaxed">
                Every day with you feels like a dreamy anime scene under cherry blossoms. 
                Your smile lights up my world brighter than the brightest shoujo sparkles. 
                You're not just my girlfriend, you're my soulmate, my best friend, and my forever love! ✨
              </p>
              
              <p className="leading-relaxed">
                Like Kimi ni Todoke, Your Name, and all our favorite romance anime combined, 
                our love story is the most beautiful tale ever written. You make every moment feel magical, 
                and I'm so grateful to be the one who gets to hold your hand through this beautiful journey! 🌸
              </p>
              
              <p className="font-romantic text-3xl text-primary text-center mt-8">
                I love you with all my heart! ❤️
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Gifts Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl text-accent mb-12 animate-fade-in-up">
            Special Gifts For You
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => {
                triggerConfetti();
                toast.success("🎵 Playing our favorite song!", {
                  description: "This song reminds me of you!",
                });
              }}
              className="bg-gradient-card p-8 rounded-3xl shadow-romantic hover:shadow-glow transition-all duration-300 hover:scale-105 group"
            >
              <Music className="w-16 h-16 text-primary mx-auto mb-4 group-hover:animate-heart-beat" />
              <h3 className="font-display text-2xl text-foreground mb-2">Our Song</h3>
              <p className="font-romantic text-muted-foreground">Click to play memories</p>
            </button>

            <button
              onClick={() => {
                triggerConfetti();
                toast.success("💝 A special gift for you!", {
                  description: "You deserve all the love in the world!",
                });
              }}
              className="bg-gradient-card p-8 rounded-3xl shadow-romantic hover:shadow-glow transition-all duration-300 hover:scale-105 group"
            >
              <Gift className="w-16 h-16 text-accent mx-auto mb-4 group-hover:animate-heart-beat" />
              <h3 className="font-display text-2xl text-foreground mb-2">Surprise Gift</h3>
              <p className="font-romantic text-muted-foreground">Unwrap my love</p>
            </button>

            <button
              onClick={() => {
                triggerConfetti();
                toast.success("⭐ You're my shining star!", {
                  description: "You light up my entire universe!",
                });
              }}
              className="bg-gradient-card p-8 rounded-3xl shadow-romantic hover:shadow-glow transition-all duration-300 hover:scale-105 group"
            >
              <Star className="w-16 h-16 text-accent mx-auto mb-4 group-hover:animate-heart-beat fill-accent" />
              <h3 className="font-display text-2xl text-foreground mb-2">Wishes</h3>
              <p className="font-romantic text-muted-foreground">Make a wish together</p>
            </button>
          </div>
        </div>
      </section>

      {/* Second Image Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="font-display text-4xl md:text-6xl text-accent animate-fade-in-up">
            Forever Together ♡
          </h2>
          
          <div className="relative rounded-3xl overflow-hidden shadow-glow animate-glow-pulse hover:scale-105 transition-transform duration-500">
            <img 
              src={animeCoupleEmbrace} 
              alt="Aryan and Zainab as cute anime couple embracing" 
              className="w-full h-auto"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {["Forever", "Together", "Love", "Happiness"].map((word, i) => (
              <button
                key={word}
                onClick={(e) => {
                  e.stopPropagation();
                  toast.success(`${word} with you! ❤️`);
                  triggerConfetti();
                }}
                className="px-6 py-3 bg-gradient-romantic text-white rounded-full font-romantic text-xl md:text-2xl shadow-romantic hover:shadow-glow transition-all duration-300 hover:scale-110 animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Quote Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-card rounded-3xl p-8 md:p-12 shadow-romantic hover:shadow-glow transition-all duration-500 hover:scale-105">
            <Sparkles className="w-12 h-12 text-accent mx-auto mb-6 animate-sparkle" />
            
            <blockquote className="space-y-6">
              <p className="font-romantic text-2xl md:text-3xl text-center text-foreground leading-relaxed">
                "In a world full of ordinary days, you make every moment extraordinary. 
                Like the perfect anime ending, being with you is my happily ever after!"
              </p>
              
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star 
                    key={i}
                    className="w-8 h-8 text-accent fill-accent animate-sparkle cursor-pointer hover:scale-125 transition-transform"
                    style={{ animationDelay: `${i * 0.3}s` }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toast.success("⭐ You're my star!");
                    }}
                  />
                ))}
              </div>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Final Message */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="flex justify-center gap-3 mb-6">
            <Heart className="w-10 h-10 text-primary fill-primary animate-heart-beat" />
            <Sparkles className="w-10 h-10 text-accent animate-sparkle" />
            <Heart className="w-10 h-10 text-primary fill-primary animate-heart-beat" style={{ animationDelay: "0.3s" }} />
          </div>
          
          <h2 className="font-romantic text-4xl md:text-6xl text-primary animate-fade-in-up">
            You Are My Everything
          </h2>
          
          <p className="text-xl md:text-2xl text-foreground/80 font-body max-w-2xl mx-auto leading-relaxed">
            Thank you for being you, for loving me, for making my life feel like the most beautiful anime ever created. 
            Here's to many more adventures together, my precious Zainab! 
            Let's write our own legendary love story! 🌸✨
          </p>

          <div className="pt-8 space-y-4">
            <p className="font-display text-3xl md:text-4xl text-accent">
              With All My Love,
            </p>
            <p className="font-display text-4xl md:text-5xl text-primary">
              Aryan ♡
            </p>
          </div>

          <div className="pt-8" onClick={(e) => e.stopPropagation()}>
            <InteractiveButton onClick={() => {
              triggerConfetti();
              toast.success("💕 Sending all my love to you!", {
                description: "You're my everything, Zainab!",
                duration: 5000,
              });
            }}>
              I Love You Forever!
            </InteractiveButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 text-center space-y-2">
        <p className="font-romantic text-xl text-foreground/60 animate-heart-beat">
          Click anywhere to create sakura petals! 🌸
        </p>
        <p className="font-romantic text-lg text-foreground/50">
          Tap the hearts above to read special messages! 💕
        </p>
        <p className="font-romantic text-lg text-foreground/50">
          Click the buttons for surprises! ✨
        </p>
      </footer>
    </div>
  );
};

export default Index;
