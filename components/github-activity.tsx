import { ArrowUpRight } from "lucide-react"
import { getGitHubContributionCalendar } from "@/lib/github-contributions"

const githubProfileUrl = "https://github.com/KkaushikK18"
const contributionLevels = [0, 1, 2, 3, 4]

export async function GitHubActivity() {
  const calendar = await getGitHubContributionCalendar()
  const formattedTotal = calendar ? new Intl.NumberFormat("en-US").format(calendar.total) : null

  return (
    <aside className="github-activity" aria-labelledby="github-activity-title" data-reveal>
      <div className="github-activity__header">
        <div>
          <p className="eyebrow">GITHUB ACTIVITY</p>
          <h3 className="github-activity__title" id="github-activity-title">
            {formattedTotal
              ? `${formattedTotal} contributions over the last 12 months`
              : "Contribution activity over the last 12 months"}
          </h3>
        </div>
        <a className="github-activity__link" href={githubProfileUrl} target="_blank" rel="noopener noreferrer">
          View GitHub profile <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      {calendar ? (
        <figure className="github-activity__figure">
          <div
            className="github-activity__months"
            aria-hidden="true"
            style={{ gridTemplateColumns: `repeat(${calendar.weeks.length}, minmax(0, 1fr))` }}
          >
            {calendar.months.map((month) => (
              <span
                className="github-activity__month"
                key={`${month.label}-${month.weekIndex}`}
                style={{ gridColumn: month.weekIndex + 1 }}
              >
                {month.label}
              </span>
            ))}
          </div>

          <div
            className="github-activity__calendar"
            role="img"
            aria-label={`${formattedTotal} GitHub contributions in the last 12 months. Each column is a week; days run Sunday through Saturday.`}
            style={{ gridTemplateColumns: `repeat(${calendar.weeks.length}, minmax(0, 1fr))` }}
          >
            {calendar.weeks.map((week) => (
              <div className="github-activity__week" key={week[0].date} aria-hidden="true">
                {week.map((day) => (
                  <span
                    className="github-activity__day"
                    data-level={day.level}
                    data-outside-range={!day.inRange ? "true" : undefined}
                    key={day.date}
                    title={
                      day.inRange
                        ? `${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${day.date}`
                        : undefined
                    }
                  />
                ))}
              </div>
            ))}
          </div>

          <figcaption className="github-activity__caption">
            <span>Daily activity · last 12 months</span>
            <div className="github-activity__legend" role="img" aria-label="Contribution intensity from less to more">
              <span>Less</span>
              {contributionLevels.map((level) => (
                <span
                  className="github-activity__day github-activity__legend-day"
                  data-level={level}
                  key={level}
                  aria-hidden="true"
                />
              ))}
              <span>More</span>
            </div>
          </figcaption>
        </figure>
      ) : (
        <p className="github-activity__unavailable">
          Activity data is temporarily unavailable. You can still explore my work on GitHub.
        </p>
      )}
    </aside>
  )
}
