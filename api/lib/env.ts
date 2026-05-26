export function getSiteUrl(): string {
  return process.env.SITE_URL ?? process.env.VITE_SITE_URL ?? 'http://localhost:5173'
}

export function isPaymentEnabled(): boolean {
  return process.env.ENABLE_PAYMENT === 'true'
}

export function hasRedis(): boolean {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
  )
}
