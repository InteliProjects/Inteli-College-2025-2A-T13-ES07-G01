import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import UploadSummaryCard from './UploadSummaryCard'

describe('UploadSummaryCard', () => {
  const defaultProps = {
    totalFiles: 10,
    processedFiles: 8,
    pendingFiles: 2,
    lastUpload: "12/06/2025 14:11",
  }

  it('renders with all props correctly', () => {
    render(<UploadSummaryCard {...defaultProps} />)
    
    expect(screen.getByText('Resumo de Uploads')).toBeInTheDocument()
    expect(screen.getByText('Último upload: 12/06/2025 14:11')).toBeInTheDocument()
    expect(screen.getByText('10')).toBeInTheDocument()
    expect(screen.getByText('8')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('Total de Arquivos')).toBeInTheDocument()
    expect(screen.getByText('Processados')).toBeInTheDocument()
    expect(screen.getByText('Pendentes')).toBeInTheDocument()
  })

  it('renders with default values when no props provided', () => {
    render(<UploadSummaryCard />)
    
    expect(screen.getByText('Resumo de Uploads')).toBeInTheDocument()
    expect(screen.getAllByText('0')).toHaveLength(3) // totalFiles, processedFiles, pendingFiles
    expect(screen.queryByText(/último upload/i)).not.toBeInTheDocument()
  })

  it('does not show last upload when not provided', () => {
    render(<UploadSummaryCard {...defaultProps} lastUpload={null} />)
    
    expect(screen.queryByText(/último upload/i)).not.toBeInTheDocument()
  })

  it('calculates progress percentage correctly', () => {
    render(<UploadSummaryCard {...defaultProps} />)
    
    // 8 processados de 10 total = 80%
    expect(screen.getByText('Progresso de Processamento: 80%')).toBeInTheDocument()
  })

  it('shows 0% progress when no total files', () => {
    render(<UploadSummaryCard totalFiles={0} processedFiles={0} pendingFiles={0} />)
    
    expect(screen.getByText('Progresso de Processamento: 0%')).toBeInTheDocument()
  })

  it('handles 100% progress correctly', () => {
    render(<UploadSummaryCard totalFiles={5} processedFiles={5} pendingFiles={0} />)
    
    expect(screen.getByText('Progresso de Processamento: 100%')).toBeInTheDocument()
  })

  it('rounds progress percentage correctly', () => {
    // 1 de 3 = 33.33% -> deve arredondar para 33%
    render(<UploadSummaryCard totalFiles={3} processedFiles={1} pendingFiles={2} />)
    
    expect(screen.getByText('Progresso de Processamento: 33%')).toBeInTheDocument()
  })

  it('applies progress bar width style correctly', () => {
    render(<UploadSummaryCard {...defaultProps} />)
    
    const progressFill = document.querySelector('[class*="progressFill"]')
    expect(progressFill).toHaveStyle({ width: '80%' })
  })

  it('applies custom className', () => {
    render(<UploadSummaryCard {...defaultProps} className="custom-summary" />)
    
    const summaryCard = screen.getByText('Resumo de Uploads').closest('div').parentElement
    expect(summaryCard.className).toContain('custom-summary')
    expect(summaryCard.className).toContain('summaryCard')
  })

  it('applies correct CSS classes to stats', () => {
    render(<UploadSummaryCard {...defaultProps} />)
    
    const processedValue = screen.getByText('8')
    expect(processedValue.className).toContain('statValue')
    expect(processedValue.className).toContain('processed')
    
    const pendingValue = screen.getByText('2')
    expect(pendingValue.className).toContain('statValue')
    expect(pendingValue.className).toContain('pending')
    
    const totalValue = screen.getByText('10')
    expect(totalValue.className).toContain('statValue')
    expect(totalValue.className).not.toContain('processed')
    expect(totalValue.className).not.toContain('pending')
  })

  it('has proper semantic structure', () => {
    render(<UploadSummaryCard {...defaultProps} />)
    
    const title = screen.getByRole('heading', { level: 3 })
    expect(title).toHaveTextContent('Resumo de Uploads')
  })

  it('renders all stat labels correctly', () => {
    render(<UploadSummaryCard {...defaultProps} />)
    
    expect(screen.getByText('Total de Arquivos')).toBeInTheDocument()
    expect(screen.getByText('Processados')).toBeInTheDocument()
    expect(screen.getByText('Pendentes')).toBeInTheDocument()
  })

  it('handles edge case with no processed files', () => {
    render(<UploadSummaryCard totalFiles={5} processedFiles={0} pendingFiles={5} />)
    
    expect(screen.getByText('Progresso de Processamento: 0%')).toBeInTheDocument()
    
    const progressFill = document.querySelector('[class*="progressFill"]')
    expect(progressFill).toHaveStyle({ width: '0%' })
  })

  it('handles edge case with more processed than total (data inconsistency)', () => {
    render(<UploadSummaryCard totalFiles={5} processedFiles={7} pendingFiles={0} />)
    
    // Deve mostrar mais de 100%
    expect(screen.getByText('Progresso de Processamento: 140%')).toBeInTheDocument()
    
    const progressFill = document.querySelector('[class*="progressFill"]')
    expect(progressFill).toHaveStyle({ width: '140%' })
  })

  it('renders all CSS classes correctly', () => {
    render(<UploadSummaryCard {...defaultProps} />)
    
    const card = screen.getByText('Resumo de Uploads').closest('div').parentElement
    expect(card.className).toContain('summaryCard')
    
    const header = screen.getByText('Resumo de Uploads').parentElement
    expect(header.className).toContain('summaryHeader')
    
    const title = screen.getByText('Resumo de Uploads')
    expect(title.className).toContain('summaryTitle')
    
    const date = screen.getByText(/último upload/i)
    expect(date.className).toContain('summaryDate')
    
    const stats = screen.getByText('Total de Arquivos').parentElement.parentElement
    expect(stats.className).toContain('summaryStats')
    
    const progressSection = screen.getByText(/progresso de processamento/i).parentElement
    expect(progressSection.className).toContain('progressSection')
  })

  it('handles empty string lastUpload', () => {
    render(<UploadSummaryCard {...defaultProps} lastUpload="" />)
    
    expect(screen.queryByText(/último upload/i)).not.toBeInTheDocument()
  })

  it('handles different date formats for lastUpload', () => {
    render(<UploadSummaryCard {...defaultProps} lastUpload="2025-06-12T14:11:00Z" />)
    
    expect(screen.getByText('Último upload: 2025-06-12T14:11:00Z')).toBeInTheDocument()
  })

  it('handles large numbers correctly', () => {
    render(<UploadSummaryCard 
      totalFiles={1000} 
      processedFiles={850} 
      pendingFiles={150} 
      lastUpload="01/01/2025 00:00"
    />)
    
    expect(screen.getByText('1000')).toBeInTheDocument()
    expect(screen.getByText('850')).toBeInTheDocument()
    expect(screen.getByText('150')).toBeInTheDocument()
    expect(screen.getByText('Progresso de Processamento: 85%')).toBeInTheDocument()
  })
})