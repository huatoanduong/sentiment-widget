import { CommentBox } from './components/CommentBox/CommentBox'
import { RatingChips } from './components/RatingChips/RatingChips'
import { SubmitButton } from './components/SubmitButton/SubmitButton'
import { SummaryPanel } from './components/SummaryPanel/SummaryPanel'
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle'
import { useTheme } from './hooks/useTheme'
import { useSentimentStore } from './store/useSentimentStore'

const App = () => {
  const showConfirmation = useSentimentStore((s) => s.showConfirmation)

  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-start justify-center p-10">
      <main className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 flex flex-col gap-6">
        <header className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mini Sentiment Widget</h1>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </header>
        <div className="flex flex-col gap-4 min-w-0">
          <RatingChips />
          <CommentBox />
          <SubmitButton />
        </div>
        {showConfirmation ? (
          <output className="text-green-600 dark:text-green-400 font-semibold">
            Thank you for your feedback.
          </output>
        ) : null}
        <hr className="border-gray-200 dark:border-gray-700" />
        <SummaryPanel />
      </main>
    </div>
  )
}

export default App
