import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Product } from '@/types'
import { api } from '@/lib/api'
import { PageMeta } from '@/components/layout/PageMeta'
import { SideOrnamentalFrame } from '@/components/home/SideOrnamentalFrame'
import { HeroSection } from '@/components/home/HeroSection'
import { BrandIntroSection } from '@/components/home/BrandIntroSection'
import { FeaturedProductsSection } from '@/components/home/FeaturedProductsSection'
import { BrandStorySection } from '@/components/home/BrandStorySection'
import { WhyChooseSection } from '@/components/home/WhyChooseSection'
import { CatalogueShowcaseSection } from '@/components/home/CatalogueShowcaseSection'

gsap.registerPlugin(ScrollTrigger)

export function HomePage() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    api
      .getProducts({ featured: true })
      .then((res) => {
        if (active) setFeaturedProducts(res.products)
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          }
        )
      })

      gsap.utils.toArray<HTMLElement>('.reveal-image').forEach((imgBox) => {
        gsap.fromTo(
          imgBox,
          { opacity: 0, scale: 0.97 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: imgBox,
              start: 'top 86%',
              once: true,
            },
          }
        )
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="royal-silk-backdrop relative min-h-screen">
      <PageMeta
        title="NK Spices — Where Quality Matters | Authentic Indian Masalas"
        description="NK Spices — Bringing the richness of authentic Indian flavours to every kitchen. Explore traditional spice blends, pure ground powders, and our interactive digital catalogue."
      />

      {/* Persistent Fixed Left & Right Botanical Ornamental SVG Layers */}
      <SideOrnamentalFrame />

      <HeroSection />
      <BrandIntroSection />
      <FeaturedProductsSection products={featuredProducts} loading={loading} />
      <BrandStorySection />
      <WhyChooseSection />
      <CatalogueShowcaseSection />
    </div>
  )
}
