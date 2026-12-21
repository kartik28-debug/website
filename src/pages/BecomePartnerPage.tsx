import { useState } from 'react'
import { CheckCircle2, Handshake, Layers, PackageCheck, Sparkles } from 'lucide-react'
import { api } from '@/lib/api'
import { CONTACT_INFO } from '@/lib/format'
import { PageMeta } from '@/components/layout/PageMeta'

const PARTNER_HIGHLIGHTS = [
  {
    icon: PackageCheck,
    title: 'Complete 12-Product Masala Range',
    description:
      'Offer customers high-demand kitchen staples alongside popular regional and snack seasonings from one cohesive brand.',
  },
  {
    icon: Sparkles,
    title: 'Distinctive Shelf Presence',
    description:
      'Consistent NK Spices packaging design with clear product identity and appetising culinary visuals built to stand out in retail aisles.',
  },
  {
    icon: Layers,
    title: 'Reliable Quality Focus',
    description:
      'Backed by our commitment — Where Quality Matters — helping retailers and distributors build repeat household trust.',
  },
]

export function BecomePartnerPage() {
  const [businessName, setBusinessName] = useState('')
  const [contactPerson, setContactPerson] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [cityState, setCityState] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submittedRef, setSubmittedRef] = useState<{ id: number; businessName: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      const res = await api.submitPartnerEnquiry({
        businessName,
        contactPerson,
        phone,
        email,
        cityState,
        message,
      })
      setSubmittedRef({ id: res.enquiry.id, businessName: res.enquiry.businessName })
      setBusinessName('')
      setContactPerson('')
      setPhone('')
      setEmail('')
      setCityState('')
      setMessage('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit enquiry.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#140820] pt-28 pb-24">
      <PageMeta
        title="Become a Partner | Grow With NK Spices"
        description="Retailer and distributor partnership enquiries for NK Spices. Submit your business details to connect with our trade team."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="max-w-3xl border-b border-[#D4AF37]/20 pb-10">
          <div className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/30 bg-[#210D35]/70 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#F0D99A]">
            <Handshake className="h-3.5 w-3.5 text-[#D4AF37]" />
            Retail &amp; Distribution Partnerships
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#FFF8EA] sm:text-6xl">
            Grow With <span className="text-gold-metallic">NK Spices</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#FFF8EA]/78 sm:text-lg">
            We welcome enquiries from distributors, supermarkets, kirana stores, and culinary
            trade partners interested in carrying the NK Spices masala collection in their market.
          </p>
        </div>

        {/* Highlights + Enquiry Form */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Benefits Column */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-serif text-3xl font-semibold text-[#FFF8EA]">
              Why Partner With Us
            </h2>

            <div className="space-y-4">
              {PARTNER_HIGHLIGHTS.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="luxury-surface rounded-md p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#D4AF37]/35 bg-[#140820] text-[#F0D99A]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-[#FFF8EA]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#FFF8EA]/72">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="rounded-md border border-[#D4AF37]/20 bg-[#210D35]/55 p-6 text-sm text-[#FFF8EA]/78 space-y-2">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F0D99A]">
                Direct Trade Contact
              </p>
              <p>
                Phone:{' '}
                <a href={CONTACT_INFO.phoneHref} className="text-[#F0D99A] hover:underline">
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={CONTACT_INFO.emailHref} className="text-[#F0D99A] hover:underline">
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="luxury-surface rounded-lg p-6 sm:p-10">
              {submittedRef ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#D4AF37]" />
                  <h2 className="font-serif text-3xl font-semibold text-[#FFF8EA]">
                    Enquiry Received
                  </h2>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-[#FFF8EA]/78">
                    Thank you for reaching out on behalf of{' '}
                    <span className="text-[#F0D99A] font-medium">{submittedRef.businessName}</span>.
                    Your partner enquiry (#{submittedRef.id}) has been saved and our team will
                    contact you directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="mt-4 rounded-sm border border-[#D4AF37]/40 px-6 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A] hover:bg-[#381653]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-[#D4AF37]/20 pb-4">
                    <h2 className="font-serif text-2xl font-semibold text-[#FFF8EA] sm:text-3xl">
                      Retailer &amp; Distributor Enquiry Form
                    </h2>
                    <p className="mt-1 text-xs text-[#FFF8EA]/65">
                      Share your business information and territory details below.
                    </p>
                  </div>

                  {error && (
                    <div className="rounded border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-sm text-rose-200">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="partner-business"
                        className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
                      >
                        Business Name *
                      </label>
                      <input
                        id="partner-business"
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Store or distributorship name"
                        className="mt-2 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-4 py-3 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/40 focus:border-[#F0D99A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="partner-contact"
                        className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
                      >
                        Contact Person *
                      </label>
                      <input
                        id="partner-contact"
                        type="text"
                        required
                        value={contactPerson}
                        onChange={(e) => setContactPerson(e.target.value)}
                        placeholder="Full name"
                        className="mt-2 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-4 py-3 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/40 focus:border-[#F0D99A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="partner-phone"
                        className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="partner-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Contact mobile number"
                        className="mt-2 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-4 py-3 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/40 focus:border-[#F0D99A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="partner-email"
                        className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="partner-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="business@example.com"
                        className="mt-2 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-4 py-3 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/40 focus:border-[#F0D99A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="partner-city"
                      className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
                    >
                      City &amp; State *
                    </label>
                    <input
                      id="partner-city"
                      type="text"
                      required
                      value={cityState}
                      onChange={(e) => setCityState(e.target.value)}
                      placeholder="e.g., Jaipur, Rajasthan"
                      className="mt-2 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-4 py-3 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/40 focus:border-[#F0D99A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-message"
                      className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
                    >
                      Message
                    </label>
                    <textarea
                      id="partner-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your retail store, distribution coverage, or products of interest..."
                      className="mt-2 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-4 py-3 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/40 focus:border-[#F0D99A] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-sm bg-gold-metallic bg-gold-metallic-hover px-6 py-4 text-xs font-bold tracking-[0.18em] uppercase text-[#140820] shadow-lg transition-all disabled:opacity-60"
                  >
                    {submitting ? 'Submitting Enquiry...' : 'Submit Partner Enquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
