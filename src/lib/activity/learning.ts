import savedKaggleSnapshot from '../../data/kaggle-activity.json'
import deepMlDays from '../../data/deep-ml-activity.json'
import { deepMlUserId, username } from './profile'
import type { Activity } from './types'

export interface LeetCodeActivity {
  submissions: Activity[]
  completed: Map<string, Set<string>>
  firstCompleteDate: string | undefined
}

export async function loadLeetCodeCalendar(): Promise<LeetCodeActivity | null> {
  try {
    const response = await fetch('https://leetcode.cn/graphql/noj-go/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `query Activity($userSlug: String!) {
          userCalendar(userSlug: $userSlug) { submissionCalendar }
          recentACSubmissions(userSlug: $userSlug) { submitTime question { titleSlug } }
        }`,
        variables: { userSlug: username }
      }),
      signal: AbortSignal.timeout(2500)
    })
    if (!response.ok) return null
    const result = await response.json()
    const calendar = result.data?.userCalendar?.submissionCalendar
    if (typeof calendar !== 'string') return null
    const submissions = Object.entries(JSON.parse(calendar) as Record<string, number>).flatMap(([timestamp, count]) => {
      const date = new Date(Number(timestamp) * 1000)
      return Number.isFinite(date.valueOf()) && Number.isSafeInteger(count) && count > 0
        ? [{ date: date.toISOString(), type: 'LeetCode', count }]
        : []
    })
    const completed = new Map<string, Set<string>>()
    const recent: { submitTime: number; question: { titleSlug: string } | null }[] =
      result.data?.recentACSubmissions ?? []
    for (const { submitTime, question } of recent) {
      const localDate = new Date(submitTime * 1000 + 8 * 3_600_000)
      if (!question?.titleSlug || !Number.isFinite(localDate.valueOf())) continue
      const date = localDate.toISOString().slice(0, 10)
      const problems = completed.get(date) ?? new Set<string>()
      problems.add(question.titleSlug)
      completed.set(date, problems)
    }
    return { submissions, completed, firstCompleteDate: [...completed.keys()].sort()[0] }
  } catch {
    return null
  }
}

export async function loadDeepMlActivity(): Promise<{ days: Record<string, number>; total: number | null } | null> {
  try {
    const response = await fetch(`https://api.deep-ml.com/user/${deepMlUserId}/analytics`, {
      signal: AbortSignal.timeout(3000)
    })
    if (!response.ok) return null
    const result = await response.json()
    const data = result?.data ?? result
    const days = data?.dailySolves
    if (!days || typeof days !== 'object' || Array.isArray(days)) return null
    const total = data.totalProblemsSolved
    return {
      days: days as Record<string, number>,
      total: typeof total === 'number' && Number.isSafeInteger(total) && total >= 0 ? total : null
    }
  } catch {
    return null
  }
}

export async function loadKaggleSnapshot(): Promise<{ synced: boolean; days: Record<string, number> }> {
  if (import.meta.env.DEV) {
    try {
      const response = await fetch('https://chamione.github.io/kaggle-activity.json', {
        signal: AbortSignal.timeout(3000)
      })
      if (response.ok) {
        const snapshot = await response.json()
        if (snapshot?.synced === true && snapshot.days && typeof snapshot.days === 'object' &&
          !Array.isArray(snapshot.days) && Object.values(snapshot.days).every(
            (count) => typeof count === 'number' && Number.isSafeInteger(count) && count >= 0
          )) return { synced: true, days: snapshot.days as Record<string, number> }
      }
    } catch {
      // Use the bundled snapshot when previewing offline.
    }
  }
  return savedKaggleSnapshot
}

export function recordedActivity(days: Record<string, number>, type: string): Activity[] {
  return Object.entries(days).flatMap(([date, count]) =>
    /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) &&
      new Date(date).toISOString().slice(0, 10) === date && Number.isSafeInteger(count) && count >= 0
      ? [{ date, type, count }]
      : []
  )
}

export const savedDeepMlDays: Record<string, number> = deepMlDays
