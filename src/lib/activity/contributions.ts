import type { ExternalContribution } from './types'

export interface ContributionGroup {
  repository: string
  items: ExternalContribution[]
  issues: number
  prs: number
}

export function groupContributions(contributions: ExternalContribution[]): ContributionGroup[] {
  const groups = new Map<string, ExternalContribution[]>()
  for (const item of contributions) {
    const list = groups.get(item.repository) ?? []
    list.push(item)
    groups.set(item.repository, list)
  }
  return Array.from(groups, ([repository, items]) => ({
    repository,
    items,
    issues: items.filter(({ kind }) => kind === 'issue').length,
    prs: items.filter(({ kind }) => kind === 'pr').length
  })).sort((a, b) => a.repository.localeCompare(b.repository, 'en', { sensitivity: 'base' }))
}

export function countContributions(contributions: ExternalContribution[]) {
  return {
    issues: contributions.filter(({ kind }) => kind === 'issue').length,
    prs: contributions.filter(({ kind }) => kind === 'pr').length
  }
}
