"use client"

export default function LiquidGlassFooter() {
  return (
    <footer className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 w-full max-w-4xl px-4">
      <div className="relative w-full mx-auto overflow-hidden rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 shadow-2xl shadow-black/30">
        {/* Imigongo pattern background */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="imigongo-pattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
                {/* Traditional Imigongo geometric shapes */}
                {/* Central diamond */}
                <path d="M60 10 L80 30 L60 50 L40 30 Z" fill="white" stroke="white" strokeWidth="1.5" />
                {/* Corner triangles */}
                <path d="M0 0 L20 0 L0 20 Z" fill="white" stroke="white" strokeWidth="1" />
                <path d="M100 0 L120 0 L120 20 Z" fill="white" stroke="white" strokeWidth="1" />
                <path d="M0 100 L0 120 L20 120 Z" fill="white" stroke="white" strokeWidth="1" />
                <path d="M100 120 L120 120 L120 100 Z" fill="white" stroke="white" strokeWidth="1" />
                {/* Connecting curves - characteristic of Imigongo */}
                <path d="M30 60 Q40 50, 50 60 T70 60" fill="none" stroke="white" strokeWidth="2" />
                <path d="M60 30 Q50 40, 60 50 T60 70" fill="none" stroke="white" strokeWidth="2" />
                {/* Decorative circles */}
                <circle cx="30" cy="30" r="3" fill="white" />
                <circle cx="90" cy="30" r="3" fill="white" />
                <circle cx="30" cy="90" r="3" fill="white" />
                <circle cx="90" cy="90" r="3" fill="white" />
                {/* Additional geometric elements */}
                <path d="M15 60 L25 60 L20 70 Z" fill="white" stroke="white" strokeWidth="1" />
                <path d="M95 60 L105 60 L100 70 Z" fill="white" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#imigongo-pattern)" />
          </svg>
        </div>

        {/* Content grid */}
        <div className="relative px-10 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Left section - Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-lg font-bold text-white tracking-tight mb-1">
                Visit Rwanda
              </h3>
              <p className="text-xs text-white/70">Land of a Thousand Hills</p>
            </div>

            {/* Center section - Tagline */}
            <div className="text-center">
              <p className="text-sm font-medium text-white/90 tracking-wide mb-1">
                Discover the beauty of Rwanda
              </p>
              <p className="text-xs text-white/60">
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
                <svg className="w-4 h-4 text-white/80" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 text-white/80" fill="currentColor" viewBox="0 0 24 24">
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
                <svg className="w-4 h-4 text-white/80" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
