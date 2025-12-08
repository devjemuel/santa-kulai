import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

interface ChristmasModalProps {
  isOpen: boolean;
  onClose: () => void;
  name: string;
  transformedPhoto: string;
  type: "nice" | "naughty";
}

const niceMessages = [
  "Santa approves! 🎅",
  "You've been wonderful this year!",
  "An angel among us! ✨",
  "Pure holiday magic!",
  "On Santa's VIP list!",
];

const naughtyMessages = [
  "Uh oh… coal incoming! 🪨",
  "Someone's been mischievous!",
  "The naughty meter is off the charts!",
  "Better luck next year!",
  "Santa saw everything! 👀",
];

const ChristmasModal = ({ isOpen, onClose, name, transformedPhoto, type }: ChristmasModalProps) => {
  const isNice = type === "nice";
  const messages = isNice ? niceMessages : naughtyMessages;
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-fade-in" />

      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "relative z-10 w-full max-w-md animate-fade-in candy-cane-border rounded-2xl p-6",
          "bg-gradient-to-b",
          isNice 
            ? "from-card to-christmas-green/10" 
            : "from-card to-christmas-red/10"
        )}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-muted/50 p-2 text-foreground transition-colors hover:bg-muted"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Decorative lights */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex gap-3">
          {["🔴", "🟢", "🟡", "🔴", "🟢"].map((light, i) => (
            <span
              key={i}
              className="text-lg animate-twinkle"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              {light}
            </span>
          ))}
        </div>

        {/* Content */}
        <div className="mt-4 text-center">
          {/* Transformed photo */}
          <div className={cn(
            "relative mx-auto mb-4 h-48 w-48 overflow-hidden rounded-2xl border-4",
            isNice 
              ? "border-christmas-gold animate-pulse-glow" 
              : "border-christmas-red shadow-[0_0_30px_hsl(var(--christmas-red)/0.5)]"
          )}>
            <img
              src={transformedPhoto}
              alt={`${name} transformed`}
              className="h-full w-full object-cover"
            />
            {/* Overlay effect */}
            {isNice && (
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-christmas-gold/10 to-christmas-snow/20" />
            )}
            {!isNice && (
              <div className="absolute inset-0 bg-gradient-to-t from-christmas-red/30 to-transparent" />
            )}
          </div>

          {/* Name */}
          <h2 className={cn(
            "font-display text-3xl font-bold",
            isNice ? "text-christmas-gold" : "text-christmas-red"
          )}>
            {name}
          </h2>

          {/* Status */}
          <div className={cn(
            "mt-2 inline-block rounded-full px-4 py-1 text-sm font-semibold",
            isNice 
              ? "bg-christmas-gold/20 text-christmas-gold-light" 
              : "bg-christmas-red/20 text-christmas-red-light"
          )}>
            {isNice ? "🌟 NICE LIST 🌟" : "🔥 NAUGHTY LIST 🔥"}
          </div>

          {/* Message */}
          <p className="mt-4 font-body text-xl text-foreground">
            {randomMessage}
          </p>

          {/* Fun decorations */}
          <div className="mt-4 flex justify-center gap-2 text-2xl">
            {isNice 
              ? ["👼", "✨", "🎁", "✨", "👼"].map((emoji, i) => (
                  <span key={i} className="animate-float" style={{ animationDelay: `${i * 0.2}s` }}>
                    {emoji}
                  </span>
                ))
              : ["😈", "🔥", "🪨", "🔥", "😈"].map((emoji, i) => (
                  <span key={i} className="animate-float" style={{ animationDelay: `${i * 0.2}s` }}>
                    {emoji}
                  </span>
                ))
            }
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className={cn(
              "mt-6 rounded-full px-8 py-3 font-display text-lg font-bold transition-all duration-300 hover:scale-105",
              isNice 
                ? "bg-christmas-green text-christmas-snow hover:bg-christmas-green-light hover:shadow-[0_0_20px_hsl(var(--christmas-green)/0.5)]" 
                : "bg-christmas-red text-christmas-snow hover:bg-christmas-red-light hover:shadow-[0_0_20px_hsl(var(--christmas-red)/0.5)]"
            )}
          >
            {isNice ? "Merry Christmas! 🎄" : "Better Luck Next Year!"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChristmasModal;
