import { Link } from 'react-router-dom'
import { Instagram, Mail, Phone } from 'lucide-react'
import { CONTACT_INFO } from '@/lib/format'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-[#D4AF37]/20 bg-[#0c0414] text-[#FFF8EA]">
      <div className="hairline-gold-rule" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-4">
              <img
                src="/images/nk-logo.png"
                alt="NK Spices Logo"
                className="h-14 w-auto object-contain"
              />
              <div>
                <p className="font-serif text-2xl font-semibold tracking-wider text-[#FFF8EA]">
                  NK SPICES
                </p>
                <p className="text-xs tracking-[0.22em] uppercase text-[#F0D99A]">
                  Where Quality Matters.
                </p>
              </div>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-[#FFF8EA]/72">
              Bringing the richness of authentic Indian flavours to every kitchen through carefully
              crafted spice blends and pure ground powders.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F0D99A]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFF8EA]/75">
              <li>
                <Link to="/" className="transition-colors hover:text-[#F0D99A]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#F0D99A]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition-colors hover:text-[#F0D99A]">
                  Products &amp; Shop
                </Link>
              </li>
              <li>
                <Link to="/catalogue" className="transition-colors hover:text-[#F0D99A]">
                  Digital Catalogue
                </Link>
              </li>
              <li>
                <Link to="/become-a-partner" className="transition-colors hover:text-[#F0D99A]">
                  Become a Partner
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#F0D99A]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F0D99A]">
              Connect With Us
            </h3>
            <ul className="space-y-3 text-sm text-[#FFF8EA]/80">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-3 transition-colors hover:text-[#F0D99A]"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-3 transition-colors hover:text-[#F0D99A]"
                >
                  <Mail className="h-4 w-4 text-[#D4AF37]" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition-colors hover:text-[#F0D99A]"
                >
                  <Instagram className="h-4 w-4 text-[#D4AF37]" />
                  <span>{CONTACT_INFO.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-[#D4AF37]/15 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF8EA]/55">
          <p>&copy; {year} NK Spices. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/catalogue" className="hover:text-[#F0D99A] transition-colors">
              Official Catalogue
            </Link>
            <Link to="/admin/login" className="hover:text-[#F0D99A] transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
