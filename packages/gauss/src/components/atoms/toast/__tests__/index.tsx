import { render, screen, fireEvent } from '@testing-library/react'
import Toast from '..'
import { ToastVariant } from '@rkr/gauss/interfaces/toast'

describe('Toast', () => {
  const mockOnClick = vi.fn()
  const defaultProps = {
    index: 0,
    message: 'Test message',
    onClick: mockOnClick,
    variant: 'error' as ToastVariant,
  }

  it('renders the toast message correctly', () => {
    render(<Toast {...defaultProps} />)
    expect(screen.getByText('Test message')).toBeInTheDocument()
  })

  it('calls onClick when the toast is clicked', () => {
    render(<Toast {...defaultProps} />)
    fireEvent.click(screen.getByText('Test message'))
    expect(mockOnClick).toHaveBeenCalledTimes(1)
  })
})
