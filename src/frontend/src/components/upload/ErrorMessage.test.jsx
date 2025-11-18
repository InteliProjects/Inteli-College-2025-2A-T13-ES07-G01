import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ErrorMessage from './ErrorMessage'

describe('ErrorMessage', () => {
  const defaultProps = {
    message: "Test error message",
    type: "error",
    onDismiss: vi.fn(),
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders error message correctly', () => {
    render(<ErrorMessage {...defaultProps} />)
    
    expect(screen.getByText('Test error message')).toBeInTheDocument()
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('does not render when message is empty', () => {
    render(<ErrorMessage {...defaultProps} message="" />)
    
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('does not render when message is not provided', () => {
    render(<ErrorMessage onDismiss={vi.fn()} />)
    
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('renders with error type by default', () => {
    render(<ErrorMessage message="Error message" />)
    
    const errorContainer = screen.getByRole('alert')
    expect(errorContainer.className).toContain('error')
    expect(screen.getByText('⚠')).toBeInTheDocument()
  })

  it('renders with warning type', () => {
    render(<ErrorMessage {...defaultProps} type="warning" />)
    
    const errorContainer = screen.getByRole('alert')
    expect(errorContainer.className).toContain('warning')
    expect(screen.getByText('⚠')).toBeInTheDocument()
  })

  it('renders with info type', () => {
    render(<ErrorMessage {...defaultProps} type="info" />)
    
    const errorContainer = screen.getByRole('alert')
    expect(errorContainer.className).toContain('info')
    expect(screen.getByText('ℹ')).toBeInTheDocument()
  })

  it('renders dismiss button when onDismiss is provided', () => {
    render(<ErrorMessage {...defaultProps} />)
    
    const dismissButton = screen.getByRole('button', { name: /fechar mensagem/i })
    expect(dismissButton).toBeInTheDocument()
    expect(dismissButton).toHaveTextContent('×')
  })

  it('does not render dismiss button when onDismiss is not provided', () => {
    render(<ErrorMessage message="Test message" type="error" />)
    
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('handles dismiss button click', () => {
    render(<ErrorMessage {...defaultProps} />)
    
    const dismissButton = screen.getByRole('button', { name: /fechar mensagem/i })
    fireEvent.click(dismissButton)
    
    expect(defaultProps.onDismiss).toHaveBeenCalledTimes(1)
  })

  it('applies custom className', () => {
    render(<ErrorMessage {...defaultProps} className="custom-error" />)
    
    const errorContainer = screen.getByRole('alert')
    expect(errorContainer.className).toContain('custom-error')
    expect(errorContainer.className).toContain('errorMessage')
  })

  it('has proper accessibility attributes', () => {
    render(<ErrorMessage {...defaultProps} />)
    
    const errorContainer = screen.getByRole('alert')
    expect(errorContainer).toHaveAttribute('aria-live', 'assertive')
    
    const dismissButton = screen.getByRole('button')
    expect(dismissButton).toHaveAttribute('aria-label', 'Fechar mensagem')
  })

  it('applies correct CSS classes for different types', () => {
    const { rerender } = render(<ErrorMessage message="Test" type="error" />)
    
    let errorContainer = screen.getByRole('alert')
    expect(errorContainer.className).toContain('errorMessage')
    expect(errorContainer.className).toContain('error')
    
    rerender(<ErrorMessage message="Test" type="warning" />)
    errorContainer = screen.getByRole('alert')
    expect(errorContainer.className).toContain('warning')
    
    rerender(<ErrorMessage message="Test" type="info" />)
    errorContainer = screen.getByRole('alert')
    expect(errorContainer.className).toContain('info')
  })

  it('renders correct icon for each type', () => {
    const { rerender } = render(<ErrorMessage message="Test" type="error" />)
    
    expect(screen.getByText('⚠')).toBeInTheDocument()
    
    rerender(<ErrorMessage message="Test" type="warning" />)
    expect(screen.getByText('⚠')).toBeInTheDocument()
    
    rerender(<ErrorMessage message="Test" type="info" />)
    expect(screen.getByText('ℹ')).toBeInTheDocument()
  })

  it('handles long error messages', () => {
    const longMessage = "Esta é uma mensagem de erro muito longa que pode quebrar o layout se não for tratada adequadamente pelo componente"
    
    render(<ErrorMessage message={longMessage} type="error" />)
    
    expect(screen.getByText(longMessage)).toBeInTheDocument()
  })

  it('applies correct CSS classes to internal elements', () => {
    render(<ErrorMessage {...defaultProps} />)
    
    const icon = screen.getByText('⚠')
    expect(icon.className).toContain('errorIcon')
    
    const text = screen.getByText('Test error message')
    expect(text.className).toContain('errorText')
    
    const dismissButton = screen.getByRole('button')
    expect(dismissButton.className).toContain('dismissBtn')
  })

  it('handles unknown type defaults to error', () => {
    render(<ErrorMessage message="Test" type="unknown" />)
    
    const errorContainer = screen.getByRole('alert')
    expect(errorContainer.className).toContain('unknown')
    expect(screen.getByText('⚠')).toBeInTheDocument() // Should default to error icon
  })

  it('renders with multiple CSS classes correctly', () => {
    render(<ErrorMessage {...defaultProps} className="class1 class2" />)
    
    const errorContainer = screen.getByRole('alert')
    expect(errorContainer.className).toContain('class1')
    expect(errorContainer.className).toContain('class2')
    expect(errorContainer.className).toContain('errorMessage')
    expect(errorContainer.className).toContain('error')
  })

  it('maintains structure with and without dismiss button', () => {
    const { rerender } = render(<ErrorMessage message="Test" type="error" />)
    
    // Without dismiss button
    expect(screen.getByText('⚠')).toBeInTheDocument()
    expect(screen.getByText('Test')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    
    // With dismiss button
    rerender(<ErrorMessage message="Test" type="error" onDismiss={vi.fn()} />)
    expect(screen.getByText('⚠')).toBeInTheDocument()
    expect(screen.getByText('Test')).toBeInTheDocument()
    expect(screen.getByRole('button')).toBeInTheDocument()
  })
})