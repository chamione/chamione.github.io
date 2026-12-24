import { username } from './profile'
import type { Activity } from './types'

export async function loadGitLabActivity(): Promise<Activity[] | null> {
  try {
    const response = await fetch(`https://gitlab.com/users/${username}/calendar.json`, {
      signal: AbortSignal.timeout(10000)
    })
    if (!response.ok) return null
    const calendar: unknown = await response.json()
    if (!calendar || typeof calendar !== 'object' || Array.isArray(calendar)) return null

    // GitLab omits inactive days, so an empty object is a valid calendar.
    const activity = []
    for (const [date, count] of Object.entries(calendar)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(date).toISOString().slice(0, 10) !== date
        || !Number.isSafeInteger(count) || count < 0) return null
      activity.push({ date, count, type: 'contributions' })
    }
    return activity
  } catch {
    return null
  }
}
