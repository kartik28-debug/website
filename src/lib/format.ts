export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDateTime(iso: string): string {
  const dt = new Date(iso)
  if (Number.isNaN(dt.getTime())) return iso
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(dt)
}

export const CONTACT_INFO = {
  phoneDisplay: '9997432322',
  phoneHref: 'tel:+919997432322',
  email: 'parmodgulati1@gmail.com',
  emailHref: 'mailto:parmodgulati1@gmail.com',
  instagramUrl: 'https://www.instagram.com/nkspices.in/',
  instagramHandle: '@nkspices.in',
} as const
