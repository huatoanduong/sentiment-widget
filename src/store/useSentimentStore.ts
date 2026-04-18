import { create } from 'zustand'
import type { Submission } from '../types'

const COOLDOWN_MS = 3000

export interface SentimentState {
  selectedRating: number | null
  comment: string
  submissions: Submission[]
  showConfirmation: boolean
  validationError: string | null
  selectRating: (rating: number) => void
  changeComment: (value: string) => void
  submit: () => void
  reset: () => void
}

export const initialSentimentState: Pick<
  SentimentState,
  'selectedRating' | 'comment' | 'submissions' | 'showConfirmation' | 'validationError'
> = {
  selectedRating: null,
  comment: '',
  submissions: [],
  showConfirmation: false,
  validationError: null,
}

export const useSentimentStore = create<SentimentState>((set, get) => ({
  ...initialSentimentState,
  selectRating: (rating) => {
    set({ selectedRating: rating, validationError: null })
  },
  changeComment: (value) => {
    set({ comment: value })
  },
  submit: () => {
    const { selectedRating, comment, submissions } = get()

    if (selectedRating === null) {
      set({ validationError: 'Please select a rating before submitting.' })
      return
    }

    const trimmedComment = comment.trim()
    const submission: Submission = {
      id: crypto.randomUUID(),
      rating: selectedRating,
      comment: trimmedComment,
      submittedAt: new Date(),
    }

    set({
      submissions: [...submissions, submission],
      selectedRating: null,
      comment: '',
      validationError: null,
      showConfirmation: true,
    })

    setTimeout(() => {
      set({ showConfirmation: false })
    }, COOLDOWN_MS)
  },
  reset: () => {
    // Testing/cleanup helper.
    set({ ...initialSentimentState })
  },
}))

