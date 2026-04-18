import { memo } from 'react'
import { useSentimentStore } from '../../store/useSentimentStore'

const ratings = [1, 2, 3, 4, 5] as const

export const RatingChips = memo(() => {
  const selectedRating = useSentimentStore((s) => s.selectedRating)
  const selectRating = useSentimentStore((s) => s.selectRating)

  return (
    <fieldset className="flex flex-wrap gap-2 border-0 p-0 m-0">
      <legend className="sr-only">Rating</legend>
      {ratings.map((n) => (
        <button
          key={n}
          type="button"
          aria-pressed={selectedRating === n}
          aria-label={`Rate ${n} out of 5`}
          onClick={() => selectRating(n)}
          className={`w-14 h-14 rounded-lg border-2 text-lg font-semibold transition-colors
            ${
              selectedRating === n
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-300 hover:border-indigo-400'
            }
            `}
        >
          {n}
        </button>
      ))}
    </fieldset>
  )
})
