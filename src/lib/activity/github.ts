import { username } from './profile'
import type { Activity, ContributionRepo, ContributionStat, ExternalContribution } from './types'

export async function loadGitHubActivity(): Promise<Activity[] | null> {
  try {
    const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}`, {
      signal: AbortSignal.timeout(10000)
    })
    if (!response.ok) return null
    const { contributions } = await response.json()
    if (!Array.isArray(contributions) || !contributions.length) return null
    return contributions.map(({ date, count }) => ({ date, count, type: 'contributions' }))
  } catch {
    return null
  }
}

export async function loadContributionStats(repo: ContributionRepo): Promise<ContributionStat[]> {
  const isPyTorch = repo === 'pytorch/pytorch'
  const filters: { label: string; query: string; path: string; title?: string; group: 'issues' | 'prs' }[] = [
    { label: 'Issues', query: 'is:issue', path: 'issues', group: 'issues' },
    {
      label: 'Accepted Issues',
      // PyTorch marks maintainer-accepted issues with `actionable`; vLLM uses `help wanted`.
      query: isPyTorch ? 'is:issue label:actionable' : 'is:issue label:"help wanted"',
      path: 'issues',
      group: 'issues',
      title: isPyTorch
        ? 'Issues accepted by maintainers (labeled actionable)'
        : 'Issues accepted by maintainers (labeled help wanted)'
    },
    { label: 'Submitted PRs', query: 'is:pr', path: 'pulls', group: 'prs' },
    // PyTorch's merge bot lands the commit on main, closes the PR and labels it Merged.
    { label: 'Merged PRs', query: isPyTorch ? 'is:pr is:closed label:Merged' : 'is:pr is:merged', path: 'pulls', group: 'prs' }
  ]
  return Promise.all(filters.map(async ({ label, query, path, title, group }) => {
    const search = new URLSearchParams({ q: `repo:${repo} author:${username} ${query}` })
    const href = `https://github.com/${repo}/${path}?${search}`
    try {
      const response = await fetch(`https://api.github.com/search/issues?${search}&per_page=1`, {
        signal: AbortSignal.timeout(8000)
      })
      if (response.ok) {
        const result = await response.json()
        if (!result.incomplete_results && Number.isSafeInteger(result.total_count)) {
          return { label, href, title, group, count: result.total_count as number }
        }
      }
    } catch {
      // Keep the link available when GitHub search is unreachable.
    }
    return { label, href, title, group, count: null }
  }))
}

type ExternalSearchItem = {
  number: number
  title: string
  html_url: string
  repository_url: string
  state: string
  draft?: boolean
  created_at: string
  pull_request?: { merged_at?: string | null }
}

const externalContributionsQuery = `author:${username} -user:${username}`

export const externalContributionsSearch = `https://github.com/search?${new URLSearchParams({
  q: externalContributionsQuery,
  type: 'issues'
})}`

export async function loadExternalContributions(): Promise<ExternalContribution[] | null> {
  const items: ExternalSearchItem[] = []
  const signal = AbortSignal.timeout(10000)
  try {
    for (let page = 1; page <= 10; page++) {
      const search = new URLSearchParams({
        q: externalContributionsQuery,
        per_page: '100',
        page: String(page),
        sort: 'created',
        order: 'desc'
      })
      const response = await fetch(`https://api.github.com/search/issues?${search}`, { signal })
      if (!response.ok) return null
      const result: { incomplete_results?: boolean; items?: ExternalSearchItem[] } = await response.json()
      if (result.incomplete_results || !Array.isArray(result.items)) return null
      items.push(...result.items)
      if (result.items.length < 100) break
    }
  } catch {
    return null
  }
  return items.map((item) => {
    const merged = Boolean(item.pull_request?.merged_at)
    return {
      kind: item.pull_request ? 'pr' : 'issue',
      state: merged ? 'merged' : item.draft ? 'draft' : item.state === 'open' ? 'open' : 'closed',
      number: item.number,
      title: item.title,
      url: item.html_url,
      repository: item.repository_url.replace('https://api.github.com/repos/', ''),
      createdAt: item.created_at
    }
  })
}
