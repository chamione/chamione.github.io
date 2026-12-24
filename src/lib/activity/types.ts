export type Activity = { date: string; type: string; count?: number }

export type ActivityGroup = 'issues' | 'prs'

export interface ContributionStat {
  label: string
  count: number | null
  href: string
  title?: string
  group?: ActivityGroup
}

export type ContributionRepo = 'pytorch/pytorch' | 'vllm-project/vllm'

export interface ExternalContribution {
  kind: 'issue' | 'pr'
  state: 'open' | 'closed' | 'merged' | 'draft'
  number: number
  title: string
  url: string
  repository: string
  createdAt: string
}
