import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

interface Product3DBoxCanvasProps {
  productName: string
  weightLabel: string
  accentColor: string
  imageUrl: string
  interactive?: boolean
  className?: string
}

function buildPackagingFaceTexture(
  productName: string,
  weightLabel: string,
  accentColor: string,
  logoImg: HTMLImageElement | null,
  productImg: HTMLImageElement | null
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 1024
  const ctx = canvas.getContext('2d')!

  // Upper ivory carton background
  ctx.fillStyle = '#FDF4DD'
  ctx.fillRect(0, 0, 768, 540)

  // Lower jewel-toned brand band
  const grad = ctx.createLinearGradient(0, 480, 768, 1024)
  grad.addColorStop(0, accentColor || '#9E1B24')
  grad.addColorStop(1, '#3D0A1A')
  ctx.fillStyle = grad
  ctx.fillRect(0, 480, 768, 544)

  // Gold wave separator
  ctx.fillStyle = '#D4AF37'
  ctx.beginPath()
  ctx.moveTo(0, 472)
  ctx.bezierCurveTo(256, 512, 512, 444, 768, 482)
  ctx.lineTo(768, 496)
  ctx.bezierCurveTo(512, 458, 256, 526, 0, 486)
  ctx.closePath()
  ctx.fill()

  // Fine gold ornamental inner border
  ctx.strokeStyle = '#C99B2B'
  ctx.lineWidth = 4
  ctx.strokeRect(22, 22, 724, 980)
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)'
  ctx.lineWidth = 1.5
  ctx.strokeRect(32, 32, 704, 960)

  // Green veg dot in top right
  ctx.strokeStyle = '#187C38'
  ctx.lineWidth = 3
  ctx.strokeRect(654, 54, 46, 46)
  ctx.fillStyle = '#187C38'
  ctx.beginPath()
  ctx.arc(677, 77, 13, 0, Math.PI * 2)
  ctx.fill()

  // Authoritative NK Logo centered near top
  if (logoImg) {
    const targetW = 290
    const targetH = (logoImg.height / logoImg.width) * targetW
    ctx.drawImage(logoImg, (768 - targetW) / 2, 58, targetW, targetH)
  }

  // Tagline
  ctx.fillStyle = '#2B160D'
  ctx.font = 'italic 600 22px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText('Where quality matters...', 384, 228)

  // Product Name
  ctx.fillStyle = '#7A111A'
  ctx.textAlign = 'center'
  const words = productName.split(' ')
  if (words.length <= 2) {
    ctx.font = '700 62px Georgia, serif'
    ctx.fillText(words[0] || productName, 384, 328)
    if (words[1]) {
      ctx.fillStyle = '#1B110D'
      ctx.font = '600 44px Georgia, serif'
      ctx.fillText(words[1], 384, 388)
    }
  } else {
    ctx.font = '700 52px Georgia, serif'
    ctx.fillText(words.slice(0, 2).join(' '), 384, 322)
    ctx.fillStyle = '#1B110D'
    ctx.font = '600 34px Georgia, serif'
    ctx.fillText(words.slice(2).join(' '), 384, 378)
  }

  // Embedded circular product medallion from real studio mockup
  if (productImg) {
    ctx.save()
    ctx.beginPath()
    ctx.arc(384, 718, 178, 0, Math.PI * 2)
    ctx.clip()
    ctx.drawImage(productImg, 138, 490, 492, 492)
    ctx.restore()

    ctx.strokeStyle = '#F0D99A'
    ctx.lineWidth = 5
    ctx.beginPath()
    ctx.arc(384, 718, 180, 0, Math.PI * 2)
    ctx.stroke()
  }

  // Bottom metallic gold band
  const goldBand = ctx.createLinearGradient(0, 932, 768, 932)
  goldBand.addColorStop(0, '#A87C19')
  goldBand.addColorStop(0.5, '#F3DF9F')
  goldBand.addColorStop(1, '#A87C19')
  ctx.fillStyle = goldBand
  ctx.fillRect(24, 928, 720, 44)

  ctx.fillStyle = '#2B0912'
  ctx.font = '700 22px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(`PURE  •  AROMATIC  •  AUTHENTIC   |   ${weightLabel.toUpperCase()}`, 384, 958)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

function buildSideTexture(accentColor: string, weightLabel: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 1024
  const ctx = canvas.getContext('2d')!

  const grad = ctx.createLinearGradient(0, 0, 256, 1024)
  grad.addColorStop(0, accentColor || '#8E1620')
  grad.addColorStop(1, '#2D0714')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 256, 1024)

  ctx.strokeStyle = '#D4AF37'
  ctx.lineWidth = 4
  ctx.strokeRect(16, 22, 224, 980)

  ctx.save()
  ctx.translate(128, 500)
  ctx.rotate(-Math.PI / 2)
  ctx.fillStyle = '#F0D99A'
  ctx.font = '600 32px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText('NK SPICES  •  WHERE QUALITY MATTERS', 0, 12)
  ctx.restore()

  ctx.fillStyle = '#FDF4DD'
  ctx.font = '700 28px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(weightLabel, 128, 956)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

export function Product3DBoxCanvas({
  productName,
  weightLabel,
  accentColor,
  imageUrl,
  interactive = true,
  className = '',
}: Product3DBoxCanvasProps) {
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
    const w = container.clientWidth || 420
    const h = container.clientHeight || 420

    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 100)
    camera.position.set(0, 0.15, 5.2)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(w, h)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    container.appendChild(renderer.domElement)

    // Studio Lighting
    const ambient = new THREE.AmbientLight(0xfff4dd, 1.3)
    scene.add(ambient)

    const key = new THREE.DirectionalLight(0xfff1c9, 2.2)
    key.position.set(3.5, 4.5, 5.0)
    scene.add(key)

    const fill = new THREE.DirectionalLight(0x9b5de5, 1.1)
    fill.position.set(-4.5, 1.0, 3.0)
    scene.add(fill)

    const rim = new THREE.PointLight(0xd4af37, 2.0, 14)
    rim.position.set(0, -2.5, 3.2)
    scene.add(rim)

    // Load images cleanly to compose crisp box texture
    let frontTex = buildPackagingFaceTexture(productName, weightLabel, accentColor, null, null)
    const sideTex = buildSideTexture(accentColor, weightLabel)
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x2f0d45,
      metalness: 0.45,
      roughness: 0.35,
    })

    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTex,
      roughness: 0.32,
      metalness: 0.14,
    })
    const sideMat = new THREE.MeshStandardMaterial({
      map: sideTex,
      roughness: 0.36,
      metalness: 0.25,
    })

    const boxGeo = new THREE.BoxGeometry(1.62, 2.16, 0.56)
    const boxMesh = new THREE.Mesh(boxGeo, [sideMat, sideMat, capMat, capMat, frontMat, frontMat])
    boxMesh.rotation.set(0.06, -0.38, 0)
    scene.add(boxMesh)

    // Subtle reflective gold pedestal disc underneath
    const discGeo = new THREE.CylinderGeometry(1.32, 1.42, 0.06, 64)
    const discMat = new THREE.MeshStandardMaterial({
      color: 0x240c38,
      metalness: 0.72,
      roughness: 0.28,
    })
    const disc = new THREE.Mesh(discGeo, discMat)
    disc.position.set(0, -1.35, 0)
    scene.add(disc)

    const discRimGeo = new THREE.TorusGeometry(1.36, 0.014, 16, 96)
    const discRimMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.9,
      roughness: 0.2,
    })
    const discRim = new THREE.Mesh(discRimGeo, discRimMat)
    discRim.rotation.x = Math.PI / 2
    discRim.position.set(0, -1.32, 0)
    scene.add(discRim)

    let disposed = false
    const loadImg = (src: string) =>
      new Promise<HTMLImageElement | null>((resolve) => {
        const img = new Image()
        img.crossOrigin = 'anonymous'
        img.onload = () => resolve(img)
        img.onerror = () => resolve(null)
        img.src = src
      })

    Promise.all([loadImg('/images/nk-logo.png'), loadImg(imageUrl)]).then(([logoImg, prodImg]) => {
      if (disposed) return
      const nextTex = buildPackagingFaceTexture(productName, weightLabel, accentColor, logoImg, prodImg)
      frontTex.dispose()
      frontTex = nextTex
      frontMat.map = frontTex
      frontMat.needsUpdate = true
      if (prefersReduced) {
        renderer?.render(scene, camera)
      }
    })

    // Drag / hover interaction
    let isDragging = false
    let prevX = 0
    let targetRotY = -0.38
    let targetRotX = 0.06

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return
      isDragging = true
      prevX = e.clientX
    }
    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return
      if (isDragging) {
        const dx = e.clientX - prevX
        prevX = e.clientX
        targetRotY += dx * 0.01
      } else {
        const rect = container.getBoundingClientRect()
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
        targetRotY = -0.36 + nx * 0.28
        targetRotX = 0.06 - ny * 0.14
      }
    }
    const onPointerUp = () => {
      isDragging = false
    }

    if (interactive) {
      container.addEventListener('pointerdown', onPointerDown)
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      window.addEventListener('pointerup', onPointerUp)
    }

    const resizeObserver = new ResizeObserver(() => {
      if (!container || !renderer) return
      const cw = container.clientWidth || 420
      const ch = container.clientHeight || 420
      camera.aspect = cw / ch
      camera.updateProjectionMatrix()
      renderer.setSize(cw, ch)
    })
    resizeObserver.observe(container)

    let animId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      const t = clock.getElapsedTime()
      if (!prefersReduced) {
        boxMesh.position.y = Math.sin(t * 1.45) * 0.08
        if (!isDragging) {
          boxMesh.rotation.y += (targetRotY + Math.sin(t * 0.5) * 0.14 - boxMesh.rotation.y) * 0.05
          boxMesh.rotation.x += (targetRotX - boxMesh.rotation.x) * 0.05
        } else {
          boxMesh.rotation.y += (targetRotY - boxMesh.rotation.y) * 0.14
        }
      }
      renderer?.render(scene, camera)
      if (!prefersReduced) {
        animId = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      disposed = true
      cancelAnimationFrame(animId)
      container.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      resizeObserver.disconnect()
      boxGeo.dispose()
      discGeo.dispose()
      discRimGeo.dispose()
      frontTex.dispose()
      sideTex.dispose()
      frontMat.dispose()
      sideMat.dispose()
      capMat.dispose()
      discMat.dispose()
      discRimMat.dispose()
      if (renderer) {
        renderer.dispose()
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement)
        }
      }
    }
  }, [productName, weightLabel, accentColor, imageUrl, interactive])

  if (fallbackMode) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <img
          src={imageUrl}
          alt={productName}
          className="h-full w-full object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)]"
        />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`relative cursor-grab active:cursor-grabbing ${className}`}
      aria-label={`Interactive 3D view of ${productName}`}
    />
  )
}
