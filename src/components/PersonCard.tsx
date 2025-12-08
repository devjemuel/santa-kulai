import { cn } from "@/lib/utils";

interface PersonCardProps {
  name: string;
  photo: string;
  type: "nice" | "naughty";
  onClick: () => void;
}

const PersonCard = ({ name, photo, type, onClick }: PersonCardProps) => {
  const isNice = type === "nice";

  return (
    <div
      onClick={onClick}
      className={cn(
        "group relative cursor-pointer rounded-xl p-1 transition-all duration-300 hover:scale-105",
        isNice 
          ? "bg-gradient-to-br from-christmas-gold/30 to-christmas-green/30 hover:shadow-[0_0_30px_hsl(var(--christmas-gold)/0.4)]" 
          : "bg-gradient-to-br from-christmas-red/30 to-primary/30 hover:shadow-[0_0_30px_hsl(var(--christmas-red)/0.4)]"
      )}
    >
      <div className="relative overflow-hidden rounded-lg bg-card p-4">
        {/* Decorative elements */}
        <div className="absolute -top-2 -right-2 text-2xl animate-float" style={{ animationDelay: "0.5s" }}>
          {isNice ? "⭐" : "🔥"}
        </div>
        <div className="absolute -bottom-1 -left-1 text-xl opacity-60">
          {isNice ? "🎄" : "👹"}
        </div>

        {/* Photo container */}
        <div className={cn(
          "relative mx-auto mb-3 h-28 w-28 overflow-hidden rounded-full border-4",
          isNice 
            ? "border-christmas-gold/50 shadow-[0_0_20px_hsl(var(--christmas-gold)/0.3)]" 
            : "border-christmas-red/50 shadow-[0_0_20px_hsl(var(--christmas-red)/0.3)]"
        )}>
          <img
            src={photo}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          {/* Overlay on hover */}
          <div className={cn(
            "absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
            isNice 
              ? "bg-gradient-to-t from-christmas-gold/40 to-transparent" 
              : "bg-gradient-to-t from-christmas-red/40 to-transparent"
          )} />
        </div>

        {/* Name */}
        <h3 className="text-center font-display text-xl font-bold text-foreground">
          {name}
        </h3>

        {/* Status badge */}
        <div className={cn(
          "mt-2 mx-auto w-fit rounded-full px-3 py-1 text-xs font-semibold",
          isNice 
            ? "bg-christmas-green/20 text-christmas-green-light" 
            : "bg-christmas-red/20 text-christmas-red-light"
        )}>
          {isNice ? "✨ Nice" : "💀 Naughty"}
        </div>

        {/* Click hint */}
        <p className="mt-2 text-center text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
          Click to reveal fate!
        </p>
      </div>
    </div>
  );
};

export default PersonCard;
