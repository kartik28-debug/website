import { Instagram, Mail, Phone, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CONTACT_INFO } from '@/lib/format'
import { PageMeta } from '@/components/layout/PageMeta'

export function ContactPage() {
  return (
    <div className="min-h-screen bg-[#140820] pt-28 pb-24">
      <PageMeta
        title="Contact Us | NK Spices"
        description="Reach NK Spices directly by phone, email, or Instagram for product orders and business enquiries."
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl border-b border-[#D4AF37]/20 pb-10">
          <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F0D99A]">
            Get in Touch
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#FFF8EA] sm:text-6xl">
            Contact NK Spices
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#FFF8EA]/75">
            Connect directly with our team for customer orders, product information, or
            retail and distribution enquiries.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Phone */}
          <a
            href={CONTACT_INFO.phoneHref}
            className="luxury-card group flex flex-col justify-between rounded-md p-8"
          >
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-sm border border-[#D4AF37]/35 bg-[#140820] text-[#F0D99A]">
                <Phone className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F0D99A]">
                Call Us Directly
              </p>
              <p className="mt-3 font-serif text-3xl font-semibold text-[#FFF8EA] group-hover:text-[#F0D99A] transition-colors">
                {CONTACT_INFO.phoneDisplay}
              </p>
            </div>
            <span className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
              Tap to Call <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>

          {/* Email */}
          <a
            href={CONTACT_INFO.emailHref}
            className="luxury-card group flex flex-col justify-between rounded-md p-8"
          >
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-sm border border-[#D4AF37]/35 bg-[#140820] text-[#F0D99A]">
                <Mail className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F0D99A]">
                Email Enquiries
              </p>
              <p className="mt-3 break-all font-serif text-2xl font-semibold text-[#FFF8EA] group-hover:text-[#F0D99A] transition-colors">
                {CONTACT_INFO.email}
              </p>
            </div>
            <span className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
              Send Email <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>

          {/* Instagram */}
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-card group flex flex-col justify-between rounded-md p-8"
          >
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-sm border border-[#D4AF37]/35 bg-[#140820] text-[#F0D99A]">
                <Instagram className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F0D99A]">
                Official Instagram
              </p>
              <p className="mt-3 font-serif text-3xl font-semibold text-[#FFF8EA] group-hover:text-[#F0D99A] transition-colors">
                {CONTACT_INFO.instagramHandle}
              </p>
            </div>
            <span className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
              Visit Profile <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>

        {/* Trade CTA */}
        <div className="mt-14 luxury-surface rounded-lg p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#FFF8EA] sm:text-3xl">
              Interested in Retail or Distribution?
            </h2>
            <p className="mt-2 text-sm text-[#FFF8EA]/75">
              Submit your business details through our dedicated Become a Partner enquiry form.
            </p>
          </div>
          <Link
            to="/become-a-partner"
            className="shrink-0 rounded-sm bg-gold-metallic bg-gold-metallic-hover px-6 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-[#140820]"
          >
            Become a Partner
          </Link>
        </div>
      </div>
    </div>
  )
}
