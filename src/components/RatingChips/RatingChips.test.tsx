import '@testing-library/jest-dom/vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import * as React from 'react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { useSentimentStore } from '../../store/useSentimentStore'
import { RatingChips } from './RatingChips'

describe('RatingChips', () => {
  void React

  beforeEach(() => {
    act(() => {
      useSentimentStore.getState().reset()
    })
  })

  afterEach(() => {
    act(() => {
      useSentimentStore.getState().reset()
    })
  })

  it('reflects selection with aria-pressed and updates store state', () => {
    act(() => {
      useSentimentStore.setState({ selectedRating: 2 })
    })

    render(<RatingChips />)

    const btn3 = screen.getByRole('button', { name: 'Rate 3 out of 5' })
    expect(screen.getByRole('button', { name: 'Rate 2 out of 5' })).toHaveAttribute('aria-pressed', 'true')
    expect(btn3).toHaveAttribute('aria-pressed', 'false')

    act(() => {
      fireEvent.click(btn3)
    })
    expect(useSentimentStore.getState().selectedRating).toBe(3)
  })

  it('updates rating when clicked', () => {
    render(<RatingChips />)

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Rate 1 out of 5' }))
    })
    expect(useSentimentStore.getState().selectedRating).toBe(1)
  })
})
