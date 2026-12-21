import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { api } from '@/lib/api'
import { PageMeta } from '@/components/layout/PageMeta'

export function AdminLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.admin
      .me()
      .then(() => navigate('/admin', { replace: true }))
      .catch(() => {})
  }, [navigate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      await api.admin.login(email, password)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#140820] px-4 pt-24 pb-16">
      <PageMeta
        title="Admin Sign In | NK Spices"
        description="Protected administrative login for NK Spices product, order, and enquiry management."
      />

      <div className="luxury-surface w-full max-w-md rounded-lg p-8 sm:p-10">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#210D35] text-[#F0D99A]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-[#FFF8EA]">
            NK Spices Admin
          </h1>
          <p className="mt-2 text-xs tracking-[0.18em] uppercase text-[#F0D99A]/80">
            Protected Management Portal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {error && (
            <div className="rounded border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-xs text-rose-200">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-4 py-3 text-sm text-[#FFF8EA] focus:border-[#F0D99A] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-4 py-3 text-sm text-[#FFF8EA] focus:border-[#F0D99A] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-sm bg-gold-metallic bg-gold-metallic-hover px-6 py-3.5 text-xs font-bold tracking-[0.18em] uppercase text-[#140820] transition-all disabled:opacity-60"
          >
            {submitting ? 'Signing In...' : 'Sign In to Dashboard'}
          </button>
        </form>
      </div>
    </div>
  )
}
