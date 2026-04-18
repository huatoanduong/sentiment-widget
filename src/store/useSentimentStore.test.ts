import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { initialSentimentState, useSentimentStore } from './useSentimentStore'

describe('useSentimentStore', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    useSentimentStore.getState().reset()
  })

  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
    useSentimentStore.getState().reset()
  })

  it('sets validation error when submitting without a rating', () => {
    useSentimentStore.getState().submit()

    expect(useSentimentStore.getState().validationError).toBeTruthy()
    expect(useSentimentStore.getState().submissions).toHaveLength(0)
  })

  it('clears validation error when selecting a rating', () => {
    useSentimentStore.getState().submit()
    expect(useSentimentStore.getState().validationError).toBeTruthy()

    useSentimentStore.getState().selectRating(4)
    expect(useSentimentStore.getState().validationError).toBeNull()
  })

  it('appends a submission, trims comment', () => {
    useSentimentStore.getState().selectRating(5)
    useSentimentStore.getState().changeComment('  hello  ')

    useSentimentStore.getState().submit()

    const stateAfter = useSentimentStore.getState()
    expect(stateAfter.submissions).toHaveLength(1)
    expect(stateAfter.submissions[0]?.rating).toBe(5)
    expect(stateAfter.submissions[0]?.comment).toBe('hello')
    expect(stateAfter.showConfirmation).toBe(true)
    expect(stateAfter.selectedRating).toBeNull()
    expect(stateAfter.comment).toBe('')
    expect(stateAfter.validationError).toBeNull()

    vi.advanceTimersByTime(3000)

    expect(useSentimentStore.getState().showConfirmation).toBe(false)
  })

  it('reset restores initialSentimentState', () => {
    useSentimentStore.getState().selectRating(3)
    useSentimentStore.getState().changeComment('x')
    useSentimentStore.getState().submit()

    useSentimentStore.getState().reset()
    const state = useSentimentStore.getState()

    expect(state.selectedRating).toBe(initialSentimentState.selectedRating)
    expect(state.comment).toBe(initialSentimentState.comment)
    expect(state.submissions).toEqual(initialSentimentState.submissions)
    expect(state.showConfirmation).toBe(initialSentimentState.showConfirmation)
    expect(state.validationError).toBe(initialSentimentState.validationError)
  })
})

