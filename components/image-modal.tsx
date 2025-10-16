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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-xl animate-in fade-in duration-300"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 rounded-full bg-card/80 backdrop-blur-sm border border-border hover:bg-card hover:border-primary transition-all duration-300 group"
        aria-label="Close modal"
      >
        <X className="w-6 h-6 text-foreground/70 group-hover:text-primary transition-colors" />
      </button>

      {/* Image container */}
      <div
        className="relative max-w-7xl max-h-[90vh] w-full mx-4 animate-in zoom-in-95 duration-500"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-primary/20 shadow-2xl shadow-primary/10">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt={title}
            width={1920}
            height={1080}
            className="w-full h-full object-contain"
            priority
          />
        </div>

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/90 to-transparent backdrop-blur-sm">
          <h2 className="text-2xl md:text-3xl font-semibold text-primary text-balance">{title}</h2>
        </div>
      </div>
    </div>
  )
}
