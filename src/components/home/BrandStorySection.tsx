import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function BrandStorySection() {
  return (
    <section
      id="brand-story"
      className="reveal-section relative overflow-hidden bg-[#140820] py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 80% 35%, rgba(56, 22, 83, 0.75) 0%, transparent 60%)',
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F0D99A]">
          Our Brand Story
        </p>
        <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#FFF8EA] sm:text-5xl">
          Crafted for Authentic Indian Kitchens
        </h2>
        <div className="mx-auto mt-6 h-px w-28 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

        <div className="mt-8 space-y-5 text-base leading-relaxed text-[#FFF8EA]/78 sm:text-lg">
          <p>
            NK Spices stands for one enduring promise — <span className="italic text-[#F0D99A]">Where Quality Matters</span>.
            Inspired by the vibrant traditions of Indian home cooking, every blend in our range
            is created to capture honest aroma, balanced warmth, and unmistakable culinary depth.
          </p>
          <p>
            We focus on consistency and care across every pack, ensuring that familiar everyday
            dishes as well as festive recipes carry the rich, natural character of authentic
            spices. Whether simmering a comforting pot of sambhar, layering fragrant biryani, or
            adding a lively finish to chaat and snacks, NK Spices brings dependable flavour to
            every table.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/45 bg-[#210D35]/65 px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A] transition-colors hover:border-[#F0D99A] hover:bg-[#381653]"
          >
            Read More About NK Spices
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
