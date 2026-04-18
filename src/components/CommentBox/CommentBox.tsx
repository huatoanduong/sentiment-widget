import { memo } from 'react'
import { useSentimentStore } from '../../store/useSentimentStore'

export const CommentBox = memo(() => {
  const comment = useSentimentStore((s) => s.comment)
  const changeComment = useSentimentStore((s) => s.changeComment)

  return (
    <label className="flex flex-col gap-1 text-sm font-medium text-gray-700 dark:text-gray-200">
      Comment
      <textarea
        value={comment}
        onChange={(e) => changeComment(e.target.value)}
        rows={4}
        placeholder="Enter your comment..."
        className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </label>
  )
})
