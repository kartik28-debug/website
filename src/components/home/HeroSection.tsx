import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowRight, Sparkles } from 'lucide-react'
import type { Product } from '@/types'

const OrnamentalCrestCanvas = lazy(() =>
  import('@/components/three/OrnamentalCrestCanvas').then((m) => ({
    default: m.OrnamentalCrestCanvas,
  }))
)

const Product3DBoxCanvas = lazy(() =>
  import('@/components/three/Product3DBoxCanvas').then((m) => ({
    default: m.Product3DBoxCanvas,
  }))
)

interface HeroSectionProps {
  featuredProducts: Product[]
}

const HERO_FALLBACK_PACKS = [
  {
    name: 'Sambhar Masala',
    weight: '100g',
    accent: '#B8281E',
    image: '/images/products/sambhar-masala.png',
    slug: 'sambhar-masala',
  },
  {
    name: 'Biryani Mixed Masala Powder',
    weight: '100g',
    accent: '#9C1458',
    image: '/images/products/biryani-mixed-masala-powder.png',
    slug: 'biryani-mixed-masala-powder',
  },
  {
    name: 'Garam Masala',
    weight: '100g',
    accent: '#6C1938',
    image: '/images/products/garam-masala.png',
    slug: 'garam-masala',
  },
]

export function HeroSection({ featuredProducts }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const showcaseItems =
    featuredProducts.length >= 3
      ? featuredProducts.slice(0, 3).map((p) => ({
          name: p.name,
          weight: p.variants[0]?.weight_label || '100g',
          accent: p.accent_color || '#B8281E',
          image: p.image_url,
          slug: p.slug,
        }))
      : HERO_FALLBACK_PACKS

  const currentPack = showcaseItems[activeIndex % showcaseItems.length]

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        '.hero-logo-wrap',
        { opacity: 0, scale: 0.9, y: 18 },
        { opacity: 1, scale: 1, y: 0, duration: 0.95 }
      )
        .fromTo(
          '.hero-kicker',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.55'
        )
        .fromTo(
          '.hero-title',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.85 },
          '-=0.45'
        )
        .fromTo(
          '.hero-subtitle',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.75 },
          '-=0.5'
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, stagger: 0.12, duration: 0.65 },
          '-=0.45'
        )
        .fromTo(
          '.hero-stage',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.95 },
          '-=0.75'
        )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-[92vh] overflow-hidden bg-[#140820] pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Royal Purple Atmospheric Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 32% 45%, rgba(56, 22, 83, 0.88) 0%, rgba(33, 13, 53, 0.94) 48%, rgba(20, 8, 32, 1) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[12%] h-[520px] w-[520px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(212,175,55,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Logo Crest + Editorial Headline */}
          <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Rotating Ornamental Crest Framing Authoritative NK Logo */}
            <div className="hero-logo-wrap relative mb-6 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
              <div className="absolute inset-0">
                <Suspense
                  fallback={
                    <div className="h-full w-full rounded-full border border-[#D4AF37]/30" />
                  }
                >
                  <OrnamentalCrestCanvas />
                </Suspense>
              </div>
              <div className="relative z-10 flex flex-col items-center justify-center rounded-full bg-[#140820]/65 px-5 py-4 backdrop-blur-[2px]">
                <img
                  src="/images/nk-logo.png"
                  alt="NK Spices Authoritative Logo"
                  className="h-20 w-auto object-contain sm:h-24 drop-shadow-[0_10px_28px_rgba(0,0,0,0.8)]"
                />
              </div>
            </div>

            <div className="hero-kicker inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/30 bg-[#210D35]/70 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.26em] uppercase text-[#F0D99A]">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              Where Quality Matters
            </div>

            <h1 className="hero-title mt-5 font-serif text-4xl font-semibold leading-[1.04] tracking-[0.02em] text-[#FFF8EA] sm:text-6xl xl:text-[4.25rem]">
              THE ART OF <br className="hidden sm:block" />
              <span className="text-gold-metallic">AUTHENTIC TASTE</span>
            </h1>

            <p className="hero-subtitle mt-6 max-w-xl text-base leading-relaxed text-[#FFF8EA]/80 sm:text-lg">
              Bringing the richness of authentic Indian flavours to every kitchen.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Link
                to="/products"
                className="hero-cta inline-flex items-center gap-2.5 rounded-sm bg-gold-metallic bg-gold-metallic-hover px-7 py-3.5 text-xs font-bold tracking-[0.18em] uppercase text-[#140820] shadow-[0_14px_34px_-12px_rgba(212,175,55,0.65)] transition-all"
              >
                Explore Our Products
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href="#brand-story"
                className="hero-cta inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/45 bg-[#210D35]/55 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#F0D99A] transition-all hover:border-[#F0D99A] hover:bg-[#381653]/70"
              >
                Discover Our Story
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Floating 3D Spice Packaging Presentation */}
          <div className="hero-stage lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-md">
              <div className="luxury-surface relative overflow-hidden rounded-lg p-4 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#D4AF37]/15 pb-3 text-[11px] tracking-[0.2em] uppercase text-[#F0D99A]/85">
                  <span>3D Packaging Showcase</span>
                  <span>Drag to Rotate</span>
                </div>

                <div className="h-[340px] w-full sm:h-[390px]">
                  <Suspense
                    fallback={
                      <div className="flex h-full items-center justify-center">
                        <img
                          src={currentPack.image}
                          alt={currentPack.name}
                          className="h-72 w-auto object-contain"
                        />
                      </div>
                    }
                  >
                    <Product3DBoxCanvas
                      productName={currentPack.name}
                      weightLabel={currentPack.weight}
                      accentColor={currentPack.accent}
                      imageUrl={currentPack.image}
                      className="h-full w-full"
                    />
                  </Suspense>
                </div>

                <div className="mt-2 flex items-center justify-between gap-3 border-t border-[#D4AF37]/15 pt-4">
                  <div>
                    <p className="font-serif text-xl font-semibold text-[#FFF8EA]">
                      {currentPack.name}
                    </p>
                    <p className="text-xs tracking-wider uppercase text-[#F0D99A]/75">
                      Signature {currentPack.weight} Pack
                    </p>
                  </div>

                  <Link
                    to={`/products/${currentPack.slug}`}
                    className="rounded-sm border border-[#D4AF37]/40 px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F0D99A] transition-colors hover:border-[#F0D99A] hover:bg-[#381653]"
                  >
                    View Blend
                  </Link>
                </div>
              </div>

              {/* Subtle 3D Blend Selector */}
              <div className="mt-4 flex items-center justify-center gap-2">
                {showcaseItems.map((item, idx) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-sm px-3 py-1.5 text-[11px] font-medium tracking-wider uppercase transition-all ${
                      idx === activeIndex
                        ? 'border border-[#F0D99A] bg-[#381653] text-[#F0D99A]'
                        : 'border border-[#D4AF37]/20 bg-[#140820]/70 text-[#FFF8EA]/65 hover:border-[#D4AF37]/45'
                    }`}
                  >
                    {item.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
