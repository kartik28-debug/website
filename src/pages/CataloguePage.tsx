import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { PageMeta } from '@/components/layout/PageMeta'
import { MagazinePdfViewer } from '@/components/catalogue/MagazinePdfViewer'

export function CataloguePage() {
  return (
    <div className="min-h-screen bg-[#140820] pt-28 pb-20">
      <PageMeta
        title="Digital Catalogue | NK Spices — Where Quality Matters"
        description="Explore the official four-page NK Spices digital masala catalogue featuring all 12 blends and ground powders."
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 border-b border-[#D4AF37]/20 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F0D99A]">
              Official Brand Publication
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-[#FFF8EA] sm:text-5xl">
              NK Spices Digital Catalogue
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FFF8EA]/75 sm:text-base">
              Browse our complete range of 12 authentic spice blends and pure ground powders in an
              interactive digital magazine layout, or download the original catalogue PDF.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/40 bg-[#210D35]/75 px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A] transition-colors hover:border-[#F0D99A] hover:bg-[#381653]"
          >
            <ShoppingBag className="h-4 w-4" />
            Shop Online Collection
          </Link>
        </div>

        <MagazinePdfViewer pdfUrl="/catalog/nk-spices-catalogue.pdf" />
      </div>
    </div>
  )
}
