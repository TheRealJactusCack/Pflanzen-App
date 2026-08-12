import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('App', () => {
  it('zeigt den Projektnamen an', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Pflanzen-App' }),
    ).toBeInTheDocument()
  })
})
