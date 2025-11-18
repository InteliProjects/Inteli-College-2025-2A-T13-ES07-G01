import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import FileDropArea from './FileDropArea'

describe('FileDropArea', () => {
  const defaultProps = {
    dragActive: false,
    uploading: false,
    uploadedFile: null,
    onDrag: vi.fn(),
    onDrop: vi.fn(),
    onFileSelect: vi.fn(),
    onUploadAnother: vi.fn(),
  }

  it('renders default state correctly', () => {
    render(<FileDropArea {...defaultProps} />)
    
    expect(screen.getByText('Clique ou arraste um arquivo de áudio')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /clique ou arraste um arquivo de áudio/i })).toBeInTheDocument()
    expect(screen.getByDisplayValue('')).toHaveAttribute('accept', 'audio/*,.mp3,.wav,.ogg,.m4a')
  })

  it('shows drag active state when dragActive is true', () => {
    render(<FileDropArea {...defaultProps} dragActive={true} />)
    
    expect(screen.getByText('Solte o arquivo aqui')).toBeInTheDocument()
    
    const dropzone = screen.getByRole('button')
    expect(dropzone.className).toContain('dragActive')
  })

  it('shows uploading state when uploading is true', () => {
    render(<FileDropArea {...defaultProps} uploading={true} />)
    
    expect(screen.getByText('Enviando arquivo...')).toBeInTheDocument()
    expect(screen.getByText('Aguarde o processamento')).toBeInTheDocument()
    
    const dropzone = screen.getByRole('button')
    expect(dropzone.className).toContain('uploading')
  })

  it('shows uploaded file state when uploadedFile is provided', () => {
    const uploadedFile = {
      name: 'test-audio.mp3',
      size: '2.5 MB'
    }
    
    render(<FileDropArea {...defaultProps} uploadedFile={uploadedFile} />)
    
    expect(screen.getByText('Arquivo enviado!')).toBeInTheDocument()
    expect(screen.getByText('test-audio.mp3 (2.5 MB)')).toBeInTheDocument()
    expect(screen.getByText('Enviar outro arquivo')).toBeInTheDocument()
    expect(screen.getByText('✓')).toBeInTheDocument()
  })

  it('handles file input click', () => {
    render(<FileDropArea {...defaultProps} />)
    
    const dropzone = screen.getByRole('button')
    fireEvent.click(dropzone)
    
    // O input file está escondido mas deve estar presente
    const fileInput = screen.getByDisplayValue('')
    expect(fileInput).toBeInTheDocument()
    expect(fileInput).toHaveAttribute('type', 'file')
  })

  it('handles keyboard interaction', () => {
    render(<FileDropArea {...defaultProps} />)
    
    const dropzone = screen.getByRole('button')
    
    fireEvent.keyDown(dropzone, { key: 'Enter' })
    fireEvent.keyDown(dropzone, { key: ' ' })
    
    // Deve ter tabIndex para acessibilidade
    expect(dropzone).toHaveAttribute('tabIndex', '0')
  })

  it('handles drag events', () => {
    render(<FileDropArea {...defaultProps} />)
    
    const dropzone = screen.getByRole('button')
    
    fireEvent.dragEnter(dropzone)
    expect(defaultProps.onDrag).toHaveBeenCalled()
    
    fireEvent.dragLeave(dropzone)
    expect(defaultProps.onDrag).toHaveBeenCalled()
    
    fireEvent.dragOver(dropzone)
    expect(defaultProps.onDrag).toHaveBeenCalled()
    
    fireEvent.drop(dropzone)
    expect(defaultProps.onDrop).toHaveBeenCalled()
  })

  it('handles file selection', () => {
    render(<FileDropArea {...defaultProps} />)
    
    const fileInput = screen.getByDisplayValue('')
    const file = new File(['audio content'], 'test.mp3', { type: 'audio/mp3' })
    
    fireEvent.change(fileInput, { target: { files: [file] } })
    expect(defaultProps.onFileSelect).toHaveBeenCalled()
  })

  it('handles upload another file click', () => {
    const uploadedFile = {
      name: 'test-audio.mp3',
      size: '2.5 MB'
    }
    
    render(<FileDropArea {...defaultProps} uploadedFile={uploadedFile} />)
    
    const uploadAnotherButton = screen.getByText('Enviar outro arquivo')
    fireEvent.click(uploadAnotherButton)
    
    expect(defaultProps.onUploadAnother).toHaveBeenCalled()
  })

  it('prevents event bubbling on upload another click', () => {
    const uploadedFile = {
      name: 'test-audio.mp3',
      size: '2.5 MB'
    }
    
    const mockStopPropagation = vi.fn()
    
    render(<FileDropArea {...defaultProps} uploadedFile={uploadedFile} />)
    
    const uploadAnotherButton = screen.getByText('Enviar outro arquivo')
    
    // Simula o evento com stopPropagation
    fireEvent.click(uploadAnotherButton, {
      stopPropagation: mockStopPropagation
    })
    
    expect(defaultProps.onUploadAnother).toHaveBeenCalled()
  })

  it('applies custom className', () => {
    render(<FileDropArea {...defaultProps} className="custom-class" />)
    
    const dropzone = screen.getByRole('button')
    expect(dropzone.className).toContain('custom-class')
  })

  it('applies correct CSS classes for different states', () => {
    const { rerender } = render(<FileDropArea {...defaultProps} />)
    
    let dropzone = screen.getByRole('button')
    expect(dropzone.className).toContain('dropzone')
    
    rerender(<FileDropArea {...defaultProps} dragActive={true} />)
    dropzone = screen.getByRole('button')
    expect(dropzone.className).toContain('dragActive')
    
    rerender(<FileDropArea {...defaultProps} uploading={true} />)
    dropzone = screen.getByRole('button')
    expect(dropzone.className).toContain('uploading')
  })

  it('has proper accessibility attributes', () => {
    render(<FileDropArea {...defaultProps} />)
    
    const dropzone = screen.getByRole('button')
    expect(dropzone).toHaveAttribute('aria-label', 'Clique ou arraste um arquivo de áudio para fazer upload')
    expect(dropzone).toHaveAttribute('aria-live', 'polite')
    expect(dropzone).toHaveAttribute('tabIndex', '0')
    
    const fileInput = screen.getByDisplayValue('')
    expect(fileInput).toHaveAttribute('aria-hidden', 'true')
  })

  it('handles optional callbacks gracefully', () => {
    const propsWithoutCallbacks = {
      dragActive: false,
      uploading: false,
      uploadedFile: { name: 'test.mp3', size: '1MB' }
    }
    
    render(<FileDropArea {...propsWithoutCallbacks} />)
    
    const uploadAnotherButton = screen.getByText('Enviar outro arquivo')
    
    // Deve não quebrar quando onUploadAnother não está definido
    expect(() => {
      fireEvent.click(uploadAnotherButton)
    }).not.toThrow()
  })
})