import { memo } from 'react'
import { useSentimentStore } from '../../store/useSentimentStore'

export const SubmitButton = memo(() => {
  const submit = useSentimentStore((s) => s.submit)
  const validationError = useSentimentStore((s) => s.validationError)

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={submit}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
      >
        Submit
      </button>
      {validationError ? <p className="text-red-600 dark:text-red-400 text-sm mt-1">{validationError}</p> : null}
    </div>
  )
})
