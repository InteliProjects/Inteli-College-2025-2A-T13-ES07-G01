import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import UploadActions from './UploadActions'

describe('UploadActions', () => {
  const defaultProps = {
    uploading: false,
    hasFile: false,
    onUpload: vi.fn(),
    onClear: vi.fn(),
    onCancel: vi.fn(),
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders clear button by default', () => {
    render(<UploadActions {...defaultProps} />)
    
    expect(screen.getByText('Limpar')).toBeInTheDocument()
    expect(screen.queryByText('Enviar Arquivo')).not.toBeInTheDocument()
    expect(screen.queryByText('Cancelar Upload')).not.toBeInTheDocument()
  })

  it('shows upload button when hasFile is true', () => {
    render(<UploadActions {...defaultProps} hasFile={true} />)
    
    expect(screen.getByText('Enviar Arquivo')).toBeInTheDocument()
    expect(screen.getByText('Limpar')).toBeInTheDocument()
    expect(screen.queryByText('Cancelar Upload')).not.toBeInTheDocument()
  })

  it('shows cancel button when uploading is true', () => {
    render(<UploadActions {...defaultProps} uploading={true} />)
    
    expect(screen.getByText('Cancelar Upload')).toBeInTheDocument()
    expect(screen.queryByText('Enviar Arquivo')).not.toBeInTheDocument()
    expect(screen.queryByText('Limpar')).not.toBeInTheDocument()
  })

  it('handles upload button click', () => {
    render(<UploadActions {...defaultProps} hasFile={true} />)
    
    const uploadButton = screen.getByText('Enviar Arquivo')
    fireEvent.click(uploadButton)
    
    expect(defaultProps.onUpload).toHaveBeenCalledTimes(1)
  })

  it('handles clear button click', () => {
    render(<UploadActions {...defaultProps} />)
    
    const clearButton = screen.getByText('Limpar')
    fireEvent.click(clearButton)
    
    expect(defaultProps.onClear).toHaveBeenCalledTimes(1)
  })

  it('handles cancel button click', () => {
    render(<UploadActions {...defaultProps} uploading={true} />)
    
    const cancelButton = screen.getByText('Cancelar Upload')
    fireEvent.click(cancelButton)
    
    expect(defaultProps.onCancel).toHaveBeenCalledTimes(1)
  })

  it('disables upload button when onUpload is not provided', () => {
    const propsWithoutUpload = { ...defaultProps, onUpload: undefined }
    render(<UploadActions {...propsWithoutUpload} hasFile={true} />)
    
    const uploadButton = screen.getByText('Enviar Arquivo')
    expect(uploadButton).toBeDisabled()
  })

  it('disables clear button when onClear is not provided', () => {
    const propsWithoutClear = { ...defaultProps, onClear: undefined }
    render(<UploadActions {...propsWithoutClear} />)
    
    const clearButton = screen.getByText('Limpar')
    expect(clearButton).toBeDisabled()
  })

  it('disables cancel button when onCancel is not provided', () => {
    const propsWithoutCancel = { ...defaultProps, onCancel: undefined }
    render(<UploadActions {...propsWithoutCancel} uploading={true} />)
    
    const cancelButton = screen.getByText('Cancelar Upload')
    expect(cancelButton).toBeDisabled()
  })

  it('applies custom className', () => {
    render(<UploadActions {...defaultProps} className="custom-actions" />)
    
    const actionsContainer = screen.getByText('Limpar').parentElement
    expect(actionsContainer.className).toContain('custom-actions')
    expect(actionsContainer.className).toContain('actions')
  })

  it('applies correct CSS classes to buttons', () => {
    const { rerender } = render(<UploadActions {...defaultProps} hasFile={true} />)
    
    // Upload button
    const uploadButton = screen.getByText('Enviar Arquivo')
    expect(uploadButton.className).toContain('uploadBtn')
    
    // Clear button
    const clearButton = screen.getByText('Limpar')
    expect(clearButton.className).toContain('clearBtn')
    
    // Cancel button
    rerender(<UploadActions {...defaultProps} uploading={true} />)
    const cancelButton = screen.getByText('Cancelar Upload')
    expect(cancelButton.className).toContain('cancelBtn')
  })

  it('shows both upload and clear buttons when hasFile is true and not uploading', () => {
    render(<UploadActions {...defaultProps} hasFile={true} uploading={false} />)
    
    expect(screen.getByText('Enviar Arquivo')).toBeInTheDocument()
    expect(screen.getByText('Limpar')).toBeInTheDocument()
    expect(screen.queryByText('Cancelar Upload')).not.toBeInTheDocument()
  })

  it('handles state transitions correctly', () => {
    const { rerender } = render(<UploadActions {...defaultProps} />)
    
    // Initially: only clear button
    expect(screen.getByText('Limpar')).toBeInTheDocument()
    expect(screen.queryByText('Enviar Arquivo')).not.toBeInTheDocument()
    
    // With file: upload and clear buttons
    rerender(<UploadActions {...defaultProps} hasFile={true} />)
    expect(screen.getByText('Enviar Arquivo')).toBeInTheDocument()
    expect(screen.getByText('Limpar')).toBeInTheDocument()
    
    // While uploading: only cancel button
    rerender(<UploadActions {...defaultProps} hasFile={true} uploading={true} />)
    expect(screen.getByText('Cancelar Upload')).toBeInTheDocument()
    expect(screen.queryByText('Enviar Arquivo')).not.toBeInTheDocument()
    expect(screen.queryByText('Limpar')).not.toBeInTheDocument()
  })

  it('handles click events with missing callbacks gracefully', () => {
    const propsWithoutCallbacks = {
      uploading: false,
      hasFile: true,
    }
    
    render(<UploadActions {...propsWithoutCallbacks} />)
    
    const uploadButton = screen.getByText('Enviar Arquivo')
    const clearButton = screen.getByText('Limpar')
    
    // Should not throw errors when callbacks are missing
    expect(() => {
      fireEvent.click(uploadButton)
      fireEvent.click(clearButton)
    }).not.toThrow()
    
    // Buttons should be disabled
    expect(uploadButton).toBeDisabled()
    expect(clearButton).toBeDisabled()
  })

  it('renders correct button count based on state', () => {
    const { rerender } = render(<UploadActions {...defaultProps} />)
    
    // Default state: 1 button (clear)
    expect(screen.getAllByRole('button')).toHaveLength(1)
    
    // With file: 2 buttons (upload + clear)
    rerender(<UploadActions {...defaultProps} hasFile={true} />)
    expect(screen.getAllByRole('button')).toHaveLength(2)
    
    // While uploading: 1 button (cancel)
    rerender(<UploadActions {...defaultProps} uploading={true} />)
    expect(screen.getAllByRole('button')).toHaveLength(1)
  })
})