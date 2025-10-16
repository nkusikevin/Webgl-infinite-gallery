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
      antialias: window.devicePixelRatio <= 1,
      alpha: false,
      powerPreference: "high-performance",
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x9fe870, 0.3)
    scene.add(ambientLight)

    const pointLight = new THREE.PointLight(0xa3e6d0, 1, 100)
    pointLight.position.set(0, 5, 5)
    scene.add(pointLight)

    // Gallery items
    const meshes: THREE.Mesh[] = []
    const textureLoader = new THREE.TextureLoader()
    const baseSpacing = 0.6 // Gap between images

    // Calculate cumulative positions based on actual image widths
    const imagePositions: number[] = []
    let currentPosition = 0
    galleryItems.forEach((item, index) => {
      imagePositions.push(currentPosition)
      currentPosition += item.width + baseSpacing
    })

    // Create more copies for seamless scrolling and ensure proper overlap
    const copies = 3 // Reduced from 5 to 3 for better performance
    const totalWidth = currentPosition
    const halfWidth = totalWidth / 2

    // Custom shader material with green glow - optimized
    const shaderMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: null },
        uTime: { value: 0 },
        uHover: { value: 0 },
        uGlowColor: { value: new THREE.Color(0x9fe870) },
      },
      vertexShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uHover;
        
        void main() {
          vUv = uv;
          
          vec3 pos = position;
          // Simplified wave effect for better performance
          pos.z += sin(position.x * 2.0 + uTime) * 0.08 * uHover;
          
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        varying vec2 vUv;
        
        void main() {
          gl_FragColor = texture2D(uTexture, vUv);
        }
      `,
      transparent: true,
      opacity: 1.0,
      depthWrite: true,
      depthTest: true,
    })

    let loadedTextures = 0
    const totalTextures = galleryItems.length * copies

    for (let copy = 0; copy < copies; copy++) {
      galleryItems.forEach((item, index) => {
        const imageWidth = item.width
        const imageHeight = item.height
        const geometry = new THREE.PlaneGeometry(imageWidth, imageHeight)
        const material = shaderMaterial.clone()

        textureLoader.load(
          item.imageUrl,
          (texture) => {
            // Optimize texture settings
            texture.generateMipmaps = true
            texture.minFilter = THREE.LinearMipmapLinearFilter
            texture.magFilter = THREE.LinearFilter
            texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
            material.uniforms.uTexture.value = texture
            loadedTextures++
            if (loadedTextures === totalTextures) {
              setIsLoading(false)
            }
          },
          undefined,
          (error) => {
            console.error("Error loading texture:", item.imageUrl, error)
            loadedTextures++
            if (loadedTextures === totalTextures) {
              setIsLoading(false)
            }
          }
        )

        const mesh = new THREE.Mesh(geometry, material)
        // Position copies to create seamless overlap
        // Center the copies around 0, with the middle copy at index 1
        const copyOffset = (copy - 1) * totalWidth
        mesh.position.x = copyOffset + imagePositions[index]
        mesh.position.y = 0
        mesh.userData = {
          index,
          copyIndex: copy,
          basePosition: copyOffset + imagePositions[index],
          hoverTarget: 0,
          imageUrl: item.imageUrl,
          title: item.title,
          itemWidth: item.width,
        }

        // Enable frustum culling for better performance
        mesh.frustumCulled = true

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
    let frameCount = 0

    const animate = () => {
      const currentTime = performance.now()
      const deltaTime = (currentTime - lastTime) / 1000
      lastTime = currentTime
      frameCount++

      // FPS counter - update less frequently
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
        while (newX > halfWidth + 5) {
          newX -= totalWidth
        }

        // If mesh is too far to the left, move it to the right
        while (newX < -halfWidth - 5) {
          newX += totalWidth
        }

        mesh.position.x = newX
      })

      camera.position.x = 0 // Keep camera at origin

      // Only perform raycasting every other frame for better performance
      let intersects: THREE.Intersection[] = []
      if (frameCount % 2 === 0) {
        raycaster.setFromCamera(mouse, camera)
        intersects = raycaster.intersectObjects(meshes)
      }

      meshes.forEach((mesh) => {
        const material = mesh.material as THREE.ShaderMaterial

        // Only update hover state every other frame
        if (frameCount % 2 === 0) {
          const isHovered = intersects.some((intersect) => intersect.object === mesh)
          mesh.userData.hoverTarget = 1 // Always keep hover effect active
        }

        const currentHover = material.uniforms.uHover.value
        material.uniforms.uHover.value += (mesh.userData.hoverTarget - currentHover) * 0.1

        // Update time uniform less frequently
        if (frameCount % 2 === 0) {
          material.uniforms.uTime.value = currentTime * 0.001
        }

        // Calculate distance from camera (now at origin)
        const distanceFromCamera = Math.abs(mesh.position.x)
        const maxDistance = 12 // Visible range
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
