import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowRight, Leaf, ShoppingCart } from 'lucide-react'
import { OrnamentalEmblem } from '@/components/home/OrnamentalEmblem'

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        '.hero-emblem',
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 0.95, clearProps: 'transform,opacity' }
      )
        .fromTo(
          '.hero-tagline',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.65, clearProps: 'transform,opacity' },
          '-=0.55'
        )
        .fromTo(
          '.hero-title',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.8, clearProps: 'transform,opacity' },
          '-=0.45'
        )
        .fromTo(
          '.hero-subtitle',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.7, clearProps: 'transform,opacity' },
          '-=0.5'
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.6,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden pt-[76px] pb-10 sm:pb-12"
    >
      {/* Royal Purple Silk Drapery Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 48% at 12% 16%, rgba(124, 34, 168, 0.34) 0%, rgba(44, 12, 68, 0.15) 48%, transparent 74%), radial-gradient(ellipse 72% 48% at 88% 88%, rgba(114, 28, 152, 0.32) 0%, rgba(44, 12, 68, 0.14) 50%, transparent 74%), radial-gradient(circle at 50% 42%, rgba(52, 16, 84, 0.52) 0%, transparent 70%)',
        }}
      />

      {/* Subtle Silk Fold Waves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
      >
        <defs>
          <linearGradient id="nkSilkHighlight1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B30B8" stopOpacity="0.34" />
            <stop offset="50%" stopColor="#4A1670" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#140820" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="nkSilkHighlight2" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#7C25A8" stopOpacity="0.3" />
            <stop offset="55%" stopColor="#3B115C" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#140820" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 0 L480 0 C330 135, 190 225, 0 320 Z"
          fill="url(#nkSilkHighlight1)"
        />
        <path
          d="M0 70 C190 155, 310 90, 445 0 L370 0 C250 75, 120 120, 0 185 Z"
          fill="#A144D0"
          fillOpacity="0.14"
        />
        <path
          d="M1440 900 L820 900 C990 790, 1180 715, 1440 605 Z"
          fill="url(#nkSilkHighlight2)"
        />
        <path
          d="M1440 725 C1210 785, 1080 855, 920 900 L1050 900 C1190 845, 1320 790, 1440 770 Z"
          fill="#9B3BC9"
          fillOpacity="0.12"
        />
      </svg>

      {/* Bottom-Left Spice Bowl Cluster (Haldi, Mirch, Dhania Seeds) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-10 hidden lg:block lg:w-[215px] xl:w-[290px] 2xl:w-[340px]"
      >
        <img
          src="/images/editorial/hero-spices-left.png"
          alt=""
          className="h-auto w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)]"
        />
      </div>

      {/* Bottom-Right Spice Bowl Cluster (Roasted Masala, Curry Leaves, Red Chillies, Star Anise) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-10 hidden lg:block lg:w-[210px] xl:w-[285px] 2xl:w-[330px]"
      >
        <img
          src="/images/editorial/hero-spices-right.png"
          alt=""
          className="h-auto w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)]"
        />
      </div>

      {/* Centered Hero Composition */}
      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        {/* Large Centered Ornamental NK Emblem */}
        <div className="hero-emblem mb-4 sm:mb-5">
          <OrnamentalEmblem />
        </div>

        {/* Small Uppercase Tagline */}
        <div className="hero-tagline flex items-center justify-center gap-3.5 sm:gap-5">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#D4AF37]/85 sm:w-14" />
          <p className="text-[11px] font-medium tracking-[0.34em] uppercase text-[#FFF8EA]/90 sm:text-xs">
            Where Quality Matters
          </p>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#D4AF37]/85 sm:w-14" />
        </div>

        {/* Main Serif Heading */}
        <h1 className="hero-title mt-2.5 font-serif text-4xl font-semibold leading-[1.03] tracking-[0.04em] text-[#FFF8EA] sm:text-5xl lg:text-[3.7rem] xl:text-[4.25rem]">
          THE ART OF
          <span className="mt-0.5 block text-gold-metallic">AUTHENTIC TASTE</span>
        </h1>

        {/* Fine Horizon Starburst Divider directly under Title */}
        <div
          aria-hidden="true"
          className="hero-subtitle relative mt-2.5 flex w-56 items-center justify-center sm:w-72"
        >
          <span className="h-px w-full bg-gradient-to-r from-transparent via-[#F0D99A]/85 to-transparent" />
          <span className="absolute h-2 w-2 rounded-full bg-[#FFF2C4] shadow-[0_0_12px_3px_rgba(240,217,154,0.65)]" />
        </div>

        {/* Supporting Line */}
        <p className="hero-subtitle mt-3 max-w-xl font-serif text-base italic leading-relaxed text-[#FFF8EA]/88 sm:text-lg lg:text-xl">
          Bringing the richness of authentic Indian flavours to every kitchen.
        </p>

        {/* Centered Pill CTA Buttons matching Reference */}
        <div className="mt-5 flex w-full flex-col items-center justify-center gap-3 sm:mt-6 sm:w-auto sm:flex-row sm:gap-4">
          <Link
            to="/products"
            className="hero-cta inline-flex w-full max-w-xs items-center justify-center gap-2.5 rounded-full bg-gold-metallic bg-gold-metallic-hover px-7 py-3 text-[11px] font-bold tracking-[0.16em] uppercase text-[#140820] shadow-[0_12px_28px_-12px_rgba(212,175,55,0.6)] transition-all duration-300 hover:-translate-y-0.5 sm:w-auto sm:max-w-none"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Explore Our Products
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <a
            href="#brand-story"
            className="hero-cta inline-flex w-full max-w-xs items-center justify-center gap-2.5 rounded-full border border-[#D4AF37]/80 bg-[#140820]/70 px-7 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F0D99A] backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F0D99A] hover:bg-[#210D35]/85 sm:w-auto sm:max-w-none"
          >
            <Leaf className="h-3.5 w-3.5 text-[#D4AF37]" />
            Discover Our Story
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Bottom Hairline Separator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 hairline-gold-rule"
      />
    </section>
  )
}
