const Header = () => {
  return (
    <header className="relative py-12 text-center">
      {/* Decorative elements */}
      <div className="absolute left-4 top-4 text-4xl animate-float md:left-12 md:text-5xl">
        🎅
      </div>
      <div className="absolute right-4 top-4 text-4xl animate-float md:right-12 md:text-5xl" style={{ animationDelay: "1s" }}>
        🦌
      </div>

      {/* Main title */}
      <h1 className="font-display text-4xl font-bold text-gradient-festive drop-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl">
        Santa's Naughty & Nice List
      </h1>

      {/* Subtitle */}
      <p className="mt-4 font-body text-lg text-muted-foreground sm:text-xl md:text-2xl">
        ✨ Click a name to discover their Christmas fate! ✨
      </p>

      {/* Decorative line */}
      <div className="mt-6 flex items-center justify-center gap-2">
        <span className="text-xl">🎄</span>
        <div className="h-0.5 w-20 bg-gradient-to-r from-transparent via-christmas-gold to-transparent sm:w-32" />
        <span className="text-2xl animate-twinkle">⭐</span>
        <div className="h-0.5 w-20 bg-gradient-to-r from-transparent via-christmas-gold to-transparent sm:w-32" />
        <span className="text-xl">🎄</span>
      </div>
    </header>
  );
};

export default Header;
