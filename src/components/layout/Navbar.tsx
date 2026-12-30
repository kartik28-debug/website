import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useCart } from '@/context/CartContext'

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/catalogue', label: 'Catalogue' },
  { to: '/become-a-partner', label: 'Become a Partner' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { totalCount, openDrawer } = useCart()
  const location = useLocation()

  const isHeroPage = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const showSolid = !isHeroPage || scrolled || mobileOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        showSolid
          ? 'bg-[#140820]/96 backdrop-blur-md border-b border-[#D4AF37]/38 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.85)]'
          : 'bg-gradient-to-b from-[#140820]/90 via-[#140820]/70 to-[#140820]/45 backdrop-blur-xs border-b border-[#D4AF37]/30'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          aria-label="NK Spices Home"
        >
          <img
            src="/images/nk-logo.png"
            alt="NK Spices Logo"
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-11"
          />
          <div className="hidden sm:flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-wider text-[#FFF8EA]">
              NK SPICES
            </span>
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#F0D99A]/85">
              Where Quality Matters
            </span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-300 ${
                  isActive ? 'text-[#F0D99A]' : 'text-[#FFF8EA]/82 hover:text-[#F0D99A]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    className={`absolute inset-x-0 -bottom-1 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping cart with ${totalCount} items`}
            className="relative inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/45 bg-[#140820]/85 px-3.5 py-2 text-xs font-medium tracking-wider uppercase text-[#FFF8EA] transition-all duration-300 hover:border-[#F0D99A] hover:bg-[#210D35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <ShoppingBag className="h-4 w-4 text-[#F0D99A]" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-metallic px-1.5 text-[11px] font-bold text-[#140820] tabular-nums">
              {totalCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded border border-[#D4AF37]/30 bg-[#210D35]/70 p-2 text-[#F0D99A] transition-colors hover:border-[#F0D99A]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D4AF37]/20 bg-[#140820]/98 px-6 pb-6 pt-4">
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block border-b border-[#D4AF37]/10 py-3.5 text-sm font-medium tracking-[0.16em] uppercase transition-colors ${
                    isActive ? 'text-[#F0D99A]' : 'text-[#FFF8EA]/85 hover:text-[#F0D99A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
