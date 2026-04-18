import { act, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Submission } from '../../types'
import { useSentimentStore } from '../../store/useSentimentStore'
import { SummaryPanel } from './SummaryPanel'

function submission(partial: Partial<Submission> & Pick<Submission, 'id' | 'rating' | 'comment'>): Submission {
  return {
    submittedAt: new Date('2026-01-01T00:00:00.000Z'),
    ...partial,
  }
}

describe('SummaryPanel', () => {
  it('shows empty state when there are no submissions', () => {
    act(() => {
      useSentimentStore.getState().reset()
      useSentimentStore.setState({ submissions: [] })
    })
    render(<SummaryPanel />)
    expect(screen.getByText('No submissions yet.')).toBeInTheDocument()
  })

  it('computes totals, average, and shows the three most recent comments (reversed)', () => {
    const submissions: Submission[] = [
      submission({ id: '1', rating: 2, comment: 'older' }),
      submission({ id: '2', rating: 4, comment: 'mid' }),
      submission({ id: '3', rating: 5, comment: 'newest' }),
      submission({ id: '4', rating: 1, comment: 'latest' }),
    ]

    act(() => {
      useSentimentStore.getState().reset()
      useSentimentStore.setState({ submissions })
    })
    render(<SummaryPanel />)

    expect(screen.getByText('4')).toBeInTheDocument()
    expect(screen.getByText('3.0')).toBeInTheDocument()

    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(3)
    expect(items[0]).toHaveTextContent('latest')
    expect(items[1]).toHaveTextContent('newest')
    expect(items[2]).toHaveTextContent('mid')
  })

  it('renders "(no comment)" for empty comments', () => {
    const submissions: Submission[] = [submission({ id: '1', rating: 3, comment: '' })]
    act(() => {
      useSentimentStore.getState().reset()
      useSentimentStore.setState({ submissions })
    })
    render(<SummaryPanel />)
    expect(screen.getByText('(no comment)')).toBeInTheDocument()
  })
})
