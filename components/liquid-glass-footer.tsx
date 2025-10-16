"use client"

export default function LiquidGlassFooter() {
  return (
    <footer className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 w-full max-w-4xl px-4">
      <div className="relative w-full mx-auto overflow-hidden rounded-3xl shadow-2xl">
        {/* Multi-layered glassmorphism foundation */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-white/15 to-white/10 backdrop-blur-2xl" />

        {/* Colored glass overlay with Rwanda-inspired gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-yellow-500/5 to-green-500/10 backdrop-blur-md" />

        {/* Border with gradient shimmer */}
        <div className="absolute inset-0 rounded-3xl border border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]" />

        {/* Top edge highlight */}
        <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

        {/* Animated liquid wave effect */}
        <div className="absolute inset-0 opacity-30 rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-liquid-shimmer" />
        </div>

        {/* Floating bubble accents */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl">
          <div className="absolute top-3 left-12 w-24 h-24 bg-white/10 rounded-full blur-2xl animate-float-slow" />
          <div className="absolute bottom-2 right-16 w-32 h-32 bg-blue-300/10 rounded-full blur-3xl animate-float-slower" />
        </div>

        {/* Content grid */}
        <div className="relative px-10 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Left section - Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-lg font-bold text-foreground/90 tracking-tight mb-1">
                Visit Rwanda
              </h3>
              <p className="text-xs text-foreground/60">Land of a Thousand Hills</p>
            </div>

            {/* Center section - Tagline */}
            <div className="text-center">
              <p className="text-sm font-medium text-foreground/80 tracking-wide mb-1">
                Discover the beauty of Rwanda
              </p>
              <p className="text-xs text-foreground/50">
                © 2025 Visit Rwanda. All rights reserved.
              </p>
            </div>

            {/* Right section - Social links */}
            <div className="flex items-center justify-center md:justify-end gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 text-foreground/70" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 text-foreground/70" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4 text-foreground/70" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Outer glow atmosphere */}
        <div className="absolute -inset-2 bg-gradient-to-t from-blue-500/20 via-transparent to-green-500/10 rounded-3xl blur-2xl -z-10 opacity-60" />
      </div>
    </footer>
  )
}
