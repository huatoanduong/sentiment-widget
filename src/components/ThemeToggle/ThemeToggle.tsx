import { memo } from 'react'

export interface ThemeToggleProps {
  theme: 'light' | 'dark'
  onToggle: () => void
}

export const ThemeToggle = memo(({ theme, onToggle }: ThemeToggleProps) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="text-sm font-medium rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-1.5 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      title="Optional: light / dark theme (persisted in localStorage)"
    >
      {theme === 'dark' ? 'Light mode' : 'Dark mode'}
    </button>
  )
})
