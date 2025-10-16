"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { galleryItems } from "@/lib/gallery-data"
import ImageModal from "@/components/image-modal"

export default function WebGLGallery() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [fps, setFps] = useState(60)
  const [selectedImage, setSelectedImage] = useState<{ url: string; title: string } | null>(null)

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0b1a0d)

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x9fe870, 0.3)
    scene.add(ambientLight)

    const pointLight = new THREE.PointLight(0xa3e6d0, 1, 100)
    pointLight.position.set(0, 5, 5)
    scene.add(pointLight)

    // Gallery items
    const meshes: THREE.Mesh[] = []
    const textureLoader = new THREE.TextureLoader()
    const spacing = 3.5
    const imageHeight = 2.5

    // Create more copies for seamless scrolling and ensure proper overlap
    const copies = 5
    const totalWidth = galleryItems.length * spacing
    const halfWidth = totalWidth / 2

    // Custom shader material with green glow
    const shaderMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: null },
        uTime: { value: 0 },
        uHover: { value: 0 },
        uGlowColor: { value: new THREE.Color(0x9fe870) },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPosition;
        uniform float uTime;
        uniform float uHover;
        
        void main() {
          vUv = uv;
          vPosition = position;
          
          vec3 pos = position;
          // Subtle wave effect
          pos.z += sin(position.x * 2.0 + uTime) * 0.1 * uHover;
          pos.z += cos(position.y * 2.0 + uTime) * 0.1 * uHover;
          
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        uniform float uTime;
        uniform float uHover;
        uniform vec3 uGlowColor;
        varying vec2 vUv;
        varying vec3 vPosition;
        
        void main() {
          vec4 texColor = texture2D(uTexture, vUv);
          
          // Green glow effect on hover
          vec3 glow = uGlowColor * uHover * 0.3;
          
          // Subtle chromatic aberration with green emphasis
          float offset = 0.002 * uHover;
          float r = texture2D(uTexture, vUv + vec2(offset, 0.0)).r;
          float g = texture2D(uTexture, vUv).g;
          float b = texture2D(uTexture, vUv - vec2(offset, 0.0)).b;
          
          vec3 color = vec3(r, g * 1.1, b) + glow;
          
          gl_FragColor = vec4(color, texColor.a);
        }
      `,
      transparent: true,
      opacity: 1.0,
    })

    let loadedTextures = 0
    const totalTextures = galleryItems.length * copies

    for (let copy = 0; copy < copies; copy++) {
      galleryItems.forEach((item, index) => {
        const imageWidth = imageHeight * item.aspectRatio
        const geometry = new THREE.PlaneGeometry(imageWidth, imageHeight)
        const material = shaderMaterial.clone()

        textureLoader.load(item.imageUrl, (texture) => {
          material.uniforms.uTexture.value = texture
          loadedTextures++
          if (loadedTextures === totalTextures) {
            setIsLoading(false)
          }
        })

        const mesh = new THREE.Mesh(geometry, material)
        // Position copies to create seamless overlap
        // Center the copies around 0, with the middle copy at index 2
        const copyOffset = (copy - 2) * totalWidth
        mesh.position.x = copyOffset + index * spacing
        mesh.position.y = 0
        mesh.userData = {
          index,
          copyIndex: copy,
          basePosition: copyOffset + index * spacing,
          hoverTarget: 0,
          imageUrl: item.imageUrl,
          title: item.title,
        }

        scene.add(mesh)
        meshes.push(mesh)
      })
    }

    // Scroll handling with momentum
    let scrollX = 0
    let targetScrollX = 0
    let scrollVelocity = 0
    const scrollSpeed = 0.003
    const momentum = 0.95
    const dampening = 0.12

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      const delta = event.deltaY * scrollSpeed
      targetScrollX += delta
      scrollVelocity += delta * 0.1 // Add some momentum
    }

    window.addEventListener("wheel", handleWheel, { passive: false })

    // Mouse interaction
    const mouse = new THREE.Vector2()
    const raycaster = new THREE.Raycaster()

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1
    }

    const handleClick = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1

      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(meshes)

      if (intersects.length > 0) {
        const clickedMesh = intersects[0].object as THREE.Mesh
        setSelectedImage({
          url: clickedMesh.userData.imageUrl,
          title: clickedMesh.userData.title,
        })
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("click", handleClick)

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener("resize", handleResize)

    // Animation loop
    let lastTime = performance.now()
    let frames = 0
    let fpsTime = 0

    const animate = () => {
      const currentTime = performance.now()
      const deltaTime = (currentTime - lastTime) / 1000
      lastTime = currentTime

      // FPS counter
      frames++
      fpsTime += deltaTime
      if (fpsTime >= 1) {
        setFps(Math.round(frames / fpsTime))
        frames = 0
        fpsTime = 0
      }

      // Smooth scrolling with momentum
      scrollVelocity *= momentum
      targetScrollX += scrollVelocity
      scrollX += (targetScrollX - scrollX) * dampening

      // Seamless infinite scrolling with dynamic repositioning
      // Update mesh positions dynamically for truly seamless scrolling
      meshes.forEach((mesh) => {
        let newX = mesh.userData.basePosition - scrollX

        // If mesh is too far to the right, move it to the left
        while (newX > halfWidth + spacing * 2) {
          newX -= totalWidth
        }

        // If mesh is too far to the left, move it to the right
        while (newX < -halfWidth - spacing * 2) {
          newX += totalWidth
        }

        mesh.position.x = newX
      })

      camera.position.x = 0 // Keep camera at origin

      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(meshes)

      meshes.forEach((mesh) => {
        const material = mesh.material as THREE.ShaderMaterial
        const isHovered = intersects.some((intersect) => intersect.object === mesh)

        mesh.userData.hoverTarget = isHovered ? 1 : 0
        const currentHover = material.uniforms.uHover.value
        material.uniforms.uHover.value += (mesh.userData.hoverTarget - currentHover) * 0.1

        material.uniforms.uTime.value = currentTime * 0.001

        // Calculate distance from camera (now at origin)
        const distanceFromCamera = Math.abs(mesh.position.x)
        const maxDistance = spacing * 3 // Visible range
        const parallaxFactor = Math.max(0.7, 1 - distanceFromCamera * 0.015)
        mesh.scale.setScalar(parallaxFactor)

        // Smoother opacity transition with minimum visibility
        const normalizedDistance = Math.min(distanceFromCamera / maxDistance, 1)
        const opacity = Math.max(0.2, 1 - normalizedDistance * 0.8)
        material.opacity = opacity
      })

      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }

    animate()

    // Cleanup
    return () => {
      window.removeEventListener("wheel", handleWheel)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("click", handleClick)
      window.removeEventListener("resize", handleResize)

      meshes.forEach((mesh) => {
        mesh.geometry.dispose()
        if (mesh.material instanceof THREE.Material) {
          mesh.material.dispose()
        }
      })

      renderer.dispose()
    }
  }, [])

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {/* WebGL Canvas */}
      <canvas ref={canvasRef} className="w-full h-full" />

      {/* Loading overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
            <p className="text-foreground/70">Loading gallery...</p>
          </div>
        </div>
      )}

      {selectedImage && (
        <ImageModal imageUrl={selectedImage.url} title={selectedImage.title} onClose={() => setSelectedImage(null)} />
      )}

      {/* FPS Counter (dev mode) */}
      {process.env.NODE_ENV === "development" && (
        <div className="fixed bottom-4 right-4 z-50 px-3 py-2 rounded-lg bg-card/80 backdrop-blur-sm border border-border">
          <p className="text-xs text-foreground/70">
            FPS: <span className="text-primary font-mono">{fps}</span>
          </p>
        </div>
      )}
    </div>
  )
}
