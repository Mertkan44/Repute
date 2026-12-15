export const serviceIds = ['social', 'influencer', 'performance', 'production', 'other'] as const
export const limits = { name: 100, email: 254, phone: 32, company: 160, message: 3000 }

export function parseEnquiry(data: Record<string, unknown>) {
  if (data.website || (data.lang !== 'en' && data.lang !== 'fr')) return null
  const service = serviceIds.find(id => id === data.service)
  if (!service) return null
  const fields = { name: '', email: '', phone: '', company: '', message: '' }
  for (const key of Object.keys(fields) as (keyof typeof fields)[]) {
    const value = data[key] ?? ''
    if (typeof value !== 'string' || value.length > limits[key]) return null
    fields[key] = value.trim()
  }
  if (!fields.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) return null
  if (!/^[+()0-9 .-]+$/.test(fields.phone) || fields.phone.replace(/\D/g, '').length < 7) return null
  return { ...fields, service, lang: data.lang }
}
