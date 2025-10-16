"use client"

export default function LiquidGlassFooter() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40">
      <div className="relative h-20 overflow-hidden">
        {/* Ultra-smooth glass morphism layer with heavy blur */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/80 to-background/40 backdrop-blur-3xl" />

        {/* Subtle gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />

        {/* Top border with subtle glow */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

        {/* Animated liquid shimmer effect */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent animate-shimmer" />
        </div>

        {/* Content with Apple-style typography */}
        <div className="relative h-full flex items-center justify-center px-6">
          <div className="text-center space-y-1">
            <p className="text-sm text-foreground/70 font-medium tracking-wide">Discover the beauty of Rwanda</p>
            <p className="text-xs text-foreground/40 font-normal">© 2025 Visit Rwanda. All rights reserved.</p>
          </div>
        </div>

        {/* Subtle bottom shadow for depth */}
        <div className="absolute -bottom-1 left-0 right-0 h-8 bg-gradient-to-t from-background/50 to-transparent blur-xl" />
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .animate-shimmer {
          animation: shimmer 8s ease-in-out infinite;
        }
      `}</style>
    </footer>
  )
}
