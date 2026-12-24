import huggingFaceSnapshot from '../../data/huggingface-activity.json'
import { username } from './profile'
import type { Activity } from './types'

export async function loadHuggingFaceActivity(): Promise<Activity[] | null> {
  try {
    const signal = AbortSignal.timeout(3000)
    const repositories = await Promise.all(['models', 'datasets', 'spaces'].map(async (kind) => {
      let url: URL | null = new URL(`https://huggingface.co/api/${kind}`)
      url.searchParams.set('author', username)
      url.searchParams.append('expand[]', 'createdAt')
      const entries: { createdAt?: string }[] = []
      while (url) {
        const response: Response = await fetch(url, { signal })
        if (!response.ok) throw new Error('Hugging Face activity unavailable')
        const page = await response.json()
        if (!Array.isArray(page)) throw new Error('Invalid Hugging Face repository list')
        entries.push(...page)
        const next = response.headers.get('link')?.match(/<([^>]+)>;\s*rel="next"/)?.[1]
        const nextUrl: URL | null = next ? new URL(next, url) : null
        url = nextUrl?.origin === 'https://huggingface.co' ? nextUrl : null
      }
      return entries
    }))
    return repositories.flat().flatMap(({ createdAt }) =>
      createdAt && Number.isFinite(Date.parse(createdAt))
        ? [{ date: createdAt, type: 'Hugging Face' }]
        : []
    )
  } catch {
    return null
  }
}

export const huggingFaceSnapshotDate = huggingFaceSnapshot.checkedAt.slice(0, 10)

export const huggingFaceFallback: Activity[] = (huggingFaceSnapshot.dates as string[]).map((date) => ({
  date,
  type: 'Hugging Face'
}))
