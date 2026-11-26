import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { FieldHome } from './FieldHome'

afterEach(cleanup)

describe('Far & Field homepage', () => {
  it('links the main call to action to the journal', () => {
    render(<FieldHome />)

    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(
      /go where.*it’s quiet/i,
    )
    expect(
      screen
        .getByRole('link', { name: 'Into the journal' })
        .getAttribute('href'),
    ).toBe('#journal')
    expect(screen.getByRole('region', { name: 'Notes from outside.' }).id).toBe(
      'journal',
    )
  })

  it('offers a separate reading action for each dispatch', () => {
    render(<FieldHome />)

    expect(
      screen
        .getByRole('button', { name: 'Read Taking the long way' })
        .getAttribute('aria-haspopup'),
    ).toBe('dialog')
    expect(
      screen
        .getByRole('button', { name: 'Read Under the evergreens' })
        .getAttribute('aria-haspopup'),
    ).toBe('dialog')
  })
})
