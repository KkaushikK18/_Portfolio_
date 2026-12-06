export type ContributionDay = {
  date: string
  count: number
  level: number
  inRange: boolean
}

export type ContributionMonth = {
  label: string
  weekIndex: number
}

export type GitHubContributionCalendar = {
  total: number
  weeks: ContributionDay[][]
  months: ContributionMonth[]
}

type YearContribution = Pick<ContributionDay, "date" | "count" | "level">

const githubUsername = "KkaushikK18"
const contributionWindowDays = 364

function formatDate(date: Date) {
  return date.toISOString().slice(0, 10)
}

async function fetchContributionYear(year: number): Promise<YearContribution[]> {
  const url = `https://github.com/users/${githubUsername}/contributions?from=${year}-01-01&to=${year}-12-31`
  const response = await fetch(url, {
    headers: {
      Accept: "text/html",
      "User-Agent": "KkaushikK18-portfolio",
    },
    next: { revalidate: 21_600 },
  })

  if (!response.ok) {
    throw new Error(`GitHub contributions returned ${response.status}`)
  }

  const html = await response.text()
  const cellPattern = /<td\b([^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*)><\/td>\s*<tool-tip\b[^>]*>([\s\S]*?)<\/tool-tip>/g
  const days: YearContribution[] = []

  for (const [, attributes, date, rawTooltip] of html.matchAll(cellPattern)) {
    const levelMatch = attributes.match(/\bdata-level="([0-4])"/)
    const tooltip = rawTooltip.replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").trim()
    const countMatch = tooltip.match(/(\d+)\s+contributions?/i)
    const hasNoContributions = /\bno contributions\b/i.test(tooltip)

    if (!levelMatch || (!countMatch && !hasNoContributions)) continue

    days.push({
      date,
      count: countMatch ? Number(countMatch[1]) : 0,
      level: Number(levelMatch[1]),
    })
  }

  if (days.length < 350) {
    throw new Error(`GitHub contribution calendar for ${year} was incomplete`)
  }

  return days
}

export async function getGitHubContributionCalendar(): Promise<GitHubContributionCalendar | null> {
  try {
    const today = new Date()
    const endDate = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()))
    const startDate = new Date(endDate)
    startDate.setUTCDate(startDate.getUTCDate() - contributionWindowDays)

    const firstYear = startDate.getUTCFullYear()
    const lastYear = endDate.getUTCFullYear()
    const yearRanges = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => firstYear + index)
    const yearlyContributions = await Promise.all(yearRanges.map(fetchContributionYear))
    const contributionsByDate = new Map(yearlyContributions.flat().map((day) => [day.date, day]))

    const calendarStart = new Date(startDate)
    calendarStart.setUTCDate(calendarStart.getUTCDate() - calendarStart.getUTCDay())

    const calendarEnd = new Date(endDate)
    calendarEnd.setUTCDate(calendarEnd.getUTCDate() + (6 - calendarEnd.getUTCDay()))

    const weeks: ContributionDay[][] = []
    let week: ContributionDay[] = []
    let total = 0

    for (const date = new Date(calendarStart); date <= calendarEnd; date.setUTCDate(date.getUTCDate() + 1)) {
      const dateString = formatDate(date)
      const inRange = date >= startDate && date <= endDate
      const contribution = inRange ? contributionsByDate.get(dateString) : undefined
      const count = contribution?.count ?? 0

      if (inRange) total += count

      week.push({
        date: dateString,
        count,
        level: contribution?.level ?? 0,
        inRange,
      })

      if (week.length === 7) {
        weeks.push(week)
        week = []
      }
    }

    const monthFormatter = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" })
    let previousMonth = ""
    const months = weeks.flatMap((days, weekIndex) => {
      const firstVisibleDay = days.find((day) => day.inRange)
      if (!firstVisibleDay) return []

      const month = firstVisibleDay.date.slice(0, 7)
      if (month === previousMonth) return []
      previousMonth = month

      return [
        {
          label: monthFormatter.format(new Date(`${month}-01T00:00:00.000Z`)),
          weekIndex,
        },
      ]
    })

    return { total, weeks, months }
  } catch {
    return null
  }
}
