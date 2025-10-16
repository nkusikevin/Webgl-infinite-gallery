"use client"

import { useEffect } from "react"
import Image from "next/image"
import { X } from "lucide-react"

interface ImageModalProps {
  imageUrl: string
  title: string
  onClose: () => void
}

export default function ImageModal({ imageUrl, title, onClose }: ImageModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    document.addEventListener("keydown", handleEscape)
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "unset"
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-2xl animate-in fade-in duration-300"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 md:top-8 md:right-8 p-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 group z-50"
        aria-label="Close modal"
      >
        <X className="w-5 h-5 md:w-6 md:h-6 text-white/90 group-hover:text-white transition-colors" />
      </button>

      {/* Image container */}
      <div
        className="relative w-full max-w-7xl mx-4 flex flex-col gap-4 animate-in zoom-in-95 duration-500"
        style={{ maxHeight: 'calc(100vh - 8rem)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glass morphism container */}
        <div className="relative flex-shrink rounded-3xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 shadow-2xl shadow-black/30 p-2">
          <div className="relative rounded-2xl overflow-hidden" style={{ maxHeight: 'calc(100vh - 12rem)' }}>
            <Image
              src={imageUrl || "/placeholder.svg"}
              alt={title}
              width={1920}
              height={1080}
              className="w-full h-auto max-h-full object-contain"
              priority
              style={{ maxHeight: 'calc(100vh - 12rem)' }}
            />
          </div>
        </div>

        {/* Title with modern glass effect */}
        <div className="mx-auto max-w-2xl w-full px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg flex-shrink-0">
          <h2 className="text-lg md:text-xl font-semibold text-white text-center text-balance tracking-tight">
            {title}
          </h2>
        </div>
      </div>
    </div>
  )
}
