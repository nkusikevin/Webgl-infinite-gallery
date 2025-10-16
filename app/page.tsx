import WebGLGallery from "@/components/webgl-gallery"
import LiquidGlassFooter from "@/components/liquid-glass-footer"

export default function Home() {
  return (
    <main className="relative w-full h-screen overflow-hidden bg-background">
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center py-8">
        <h1
          className="text-6xl md:text-8xl text-white tracking-wider"
          style={{ fontFamily: "'Sankofa Display', sans-serif" }}
        >
          visitrwanda
        </h1>
      </div>

      {/* WebGL Gallery */}
      <WebGLGallery />

      <LiquidGlassFooter />
    </main>
  )
}
