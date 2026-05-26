import { Redis } from '@upstash/redis'
import { hasRedis } from './env.js'

let client: Redis | null = null

const memoryStore = new Map<string, string>()

export function getRedis(): Redis | null {
  if (!hasRedis()) return null
  if (!client) {
    client = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    })
  }
  return client
}

export async function kvGet(key: string): Promise<string | null> {
  const redis = getRedis()
  if (redis) return redis.get<string>(key)
  return memoryStore.get(key) ?? null
}

export async function kvSet(
  key: string,
  value: string,
  options?: { ex?: number },
): Promise<void> {
  const redis = getRedis()
  if (redis) {
    if (options?.ex) await redis.set(key, value, { ex: options.ex })
    else await redis.set(key, value)
    return
  }
  memoryStore.set(key, value)
  if (options?.ex) {
    setTimeout(() => memoryStore.delete(key), options.ex * 1000)
  }
}

export async function kvDel(key: string): Promise<void> {
  const redis = getRedis()
  if (redis) {
    await redis.del(key)
    return
  }
  memoryStore.delete(key)
}

export async function kvKeys(pattern: string): Promise<string[]> {
  const redis = getRedis()
  if (redis) return redis.keys(pattern)
  const prefix = pattern.replace('*', '')
  return [...memoryStore.keys()].filter((k) => k.startsWith(prefix))
}
