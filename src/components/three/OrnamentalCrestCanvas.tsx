import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export function OrnamentalCrestCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [fallbackMode, setFallbackMode] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer | null = null
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setFallbackMode(true)
      return
    }

    const scene = new THREE.Scene()
    const width = container.clientWidth || 500
    const height = container.clientHeight || 500

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.set(0, 0, 7.6)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    // Lighting for authentic metallic gold sheen
    const ambientLight = new THREE.AmbientLight(0x381653, 1.4)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xf6df9b, 2.8)
    keyLight.position.set(4.5, 5.0, 5.5)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0xd4af37, 1.9)
    rimLight.position.set(-5.0, -3.5, 4.0)
    scene.add(rimLight)

    const purpleGlow = new THREE.PointLight(0x8838c9, 2.2, 16)
    purpleGlow.position.set(0, 0, 2.5)
    scene.add(purpleGlow)

    // Shared materials
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xd9b54a,
      metalness: 0.88,
      roughness: 0.22,
      emissive: 0x3b2606,
      emissiveIntensity: 0.22,
    })

    const champagneMaterial = new THREE.MeshStandardMaterial({
      color: 0xf4dfa2,
      metalness: 0.92,
      roughness: 0.16,
      emissive: 0x45310c,
      emissiveIntensity: 0.18,
    })

    const royalPurpleMaterial = new THREE.MeshStandardMaterial({
      color: 0x2a0f44,
      metalness: 0.35,
      roughness: 0.45,
      emissive: 0x180728,
      emissiveIntensity: 0.4,
    })

    const outerGroup = new THREE.Group()
    const innerGroup = new THREE.Group()
    scene.add(outerGroup)
    scene.add(innerGroup)

    // Outer primary gold ring + royal purple inlay ring
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.045, 24, 120), goldMaterial)
    outerGroup.add(outerRing)

    const purpleInlay = new THREE.Mesh(
      new THREE.TorusGeometry(2.14, 0.11, 20, 120),
      royalPurpleMaterial
    )
    outerGroup.add(purpleInlay)

    const midGoldRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.96, 0.025, 20, 120),
      champagneMaterial
    )
    outerGroup.add(midGoldRing)

    // Ornamental lotus / diamond spokes around outer ring (16 points)
    const spokeGeo = new THREE.OctahedronGeometry(0.11, 0)
    const beadGeo = new THREE.SphereGeometry(0.045, 16, 16)
    const count = 16
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const rx = Math.cos(angle) * 2.15
      const ry = Math.sin(angle) * 2.15

      const diamond = new THREE.Mesh(spokeGeo, i % 2 === 0 ? champagneMaterial : goldMaterial)
      diamond.position.set(rx, ry, 0.06)
      diamond.rotation.z = angle
      diamond.scale.set(1.5, 0.68, 0.42)
      outerGroup.add(diamond)

      const outerBead = new THREE.Mesh(beadGeo, champagneMaterial)
      outerBead.position.set(Math.cos(angle) * 2.48, Math.sin(angle) * 2.48, 0)
      outerGroup.add(outerBead)
    }

    // Inner counter-rotating fine geometric star ring
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.02, 16, 96), goldMaterial)
    innerGroup.add(innerRing)

    const innerRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.38, 0.014, 16, 96),
      champagneMaterial
    )
    innerGroup.add(innerRing2)

    const petalCount = 12
    const petalGeo = new THREE.ConeGeometry(0.06, 0.19, 4)
    for (let i = 0; i < petalCount; i++) {
      const angle = (i / petalCount) * Math.PI * 2
      const petal = new THREE.Mesh(petalGeo, champagneMaterial)
      petal.position.set(Math.cos(angle) * 1.48, Math.sin(angle) * 1.48, 0.02)
      petal.rotation.z = angle - Math.PI / 2
      innerGroup.add(petal)
    }

    // Subtle floating golden spice-dust motes
    const particleCount = 72
    const positions = new Float32Array(particleCount * 3)
    const speeds = new Float32Array(particleCount)
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.1 + Math.random() * 2.4
      const theta = Math.random() * Math.PI * 2
      positions[i * 3] = Math.cos(theta) * radius
      positions[i * 3 + 1] = Math.sin(theta) * radius
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.6
      speeds[i] = 0.25 + Math.random() * 0.55
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0xf4dfa2,
      size: 0.042,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Pointer interactive light tracking
    let targetTiltX = 0
    let targetTiltY = 0
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      targetTiltY = nx * 0.18
      targetTiltX = -ny * 0.14
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const resizeObserver = new ResizeObserver(() => {
      if (!container || !renderer) return
      const w = container.clientWidth || 500
      const h = container.clientHeight || 500
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    resizeObserver.observe(container)

    let animId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      const elapsed = clock.getElapsedTime()

      if (!prefersReduced) {
        outerGroup.rotation.z = elapsed * 0.075
        innerGroup.rotation.z = -elapsed * 0.11

        outerGroup.rotation.x += (targetTiltX - outerGroup.rotation.x) * 0.04
        outerGroup.rotation.y += (targetTiltY - outerGroup.rotation.y) * 0.04
        innerGroup.rotation.x = outerGroup.rotation.x * 0.85
        innerGroup.rotation.y = outerGroup.rotation.y * 0.85

        keyLight.position.x = 4.5 + Math.sin(elapsed * 0.6) * 1.2
        particles.rotation.z = elapsed * 0.025
      }

      renderer?.render(scene, camera)
      if (!prefersReduced) {
        animId = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('pointermove', onPointerMove)
      resizeObserver.disconnect()
      outerRing.geometry.dispose()
      purpleInlay.geometry.dispose()
      midGoldRing.geometry.dispose()
      spokeGeo.dispose()
      beadGeo.dispose()
      innerRing.geometry.dispose()
      innerRing2.geometry.dispose()
      petalGeo.dispose()
      particleGeo.dispose()
      goldMaterial.dispose()
      champagneMaterial.dispose()
      royalPurpleMaterial.dispose()
      particleMat.dispose()
      if (renderer) {
        renderer.dispose()
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement)
        }
      }
    }
  }, [])

  if (fallbackMode) {
    return (
      <div className="pointer-events-none relative flex h-full w-full items-center justify-center">
        <div className="h-[340px] w-[340px] rounded-full border border-[#D4AF37]/40 bg-[radial-gradient(circle,rgba(56,22,83,0.45)_0%,transparent_72%)] shadow-[0_0_80px_rgba(212,175,55,0.18)] sm:h-[440px] sm:w-[440px]" />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none h-full w-full"
    />
  )
}
