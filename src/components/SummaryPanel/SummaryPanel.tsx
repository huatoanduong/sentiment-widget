import { memo, useMemo } from 'react'
import { useSentimentStore } from '../../store/useSentimentStore'

export const SummaryPanel = memo(() => {
  const submissions = useSentimentStore((s) => s.submissions)

  const { total, averageLabel, recentComments } = useMemo(() => {
    const total = submissions.length
    const sum = submissions.reduce((acc, s) => acc + s.rating, 0)
    const averageLabel = total === 0 ? 'N/A' : (sum / total).toFixed(1)
    const recentComments = submissions.slice(-3).reverse()
    return { total, averageLabel, recentComments }
  }, [submissions])

  if (total === 0) {
    return (
      <section className="flex flex-col gap-2" aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="text-lg font-semibold text-gray-900 dark:text-white">
          Summary
        </h2>
        <p className="text-gray-600 dark:text-gray-300">No submissions yet.</p>
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-4" aria-labelledby="summary-heading">
      <h2 id="summary-heading" className="text-lg font-semibold text-gray-900 dark:text-white">
        Summary
      </h2>
      <dl className="grid grid-cols-2 gap-4 text-sm">
        <div className="rounded-lg border border-gray-200 dark:border-gray-600 p-3 bg-gray-50 dark:bg-gray-900/40">
          <dt className="text-gray-500 dark:text-gray-400">Total submissions</dt>
          <dd className="text-xl font-semibold text-gray-900 dark:text-white">{total}</dd>
        </div>
        <div className="rounded-lg border border-gray-200 dark:border-gray-600 p-3 bg-gray-50 dark:bg-gray-900/40">
          <dt className="text-gray-500 dark:text-gray-400">Average rating</dt>
          <dd className="text-xl font-semibold text-gray-900 dark:text-white">{averageLabel}</dd>
        </div>
      </dl>
      <div>
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Recent comments</h3>
        <ul className="space-y-2 list-none pl-0">
          {recentComments.map((s) => (
            <li
              key={s.id}
              className="text-gray-800 dark:text-gray-100 border-l-4 border-indigo-500 pl-3 py-1 flex items-start gap-3"
            >
              <span className="shrink-0 inline-flex items-center justify-center rounded-md bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-200 px-2 py-0.5 text-xs font-semibold tabular-nums">
                {s.rating}/5
              </span>
              {s.comment.length === 0 ? (
                <span className="text-gray-500 dark:text-gray-400 italic">(no comment)</span>
              ) : (
                <span className="break-words">{s.comment}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
})
