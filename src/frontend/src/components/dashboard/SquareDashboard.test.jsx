import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import SquareDashboard from './SquareDashboard'

describe('SquareDashboard', () => {
  it('renders square dashboard with all props', () => {
    render(
      <SquareDashboard 
        titulo="Vendas Hoje"
        valor="R$ 1.250,00"
        icone="💰"
      />
    )
    
    expect(screen.getByText('Vendas Hoje')).toBeInTheDocument()
    expect(screen.getByText('R$ 1.250,00')).toBeInTheDocument()
    expect(screen.getByText('💰')).toBeInTheDocument()
  })

  it('renders with numeric value', () => {
    render(
      <SquareDashboard 
        titulo="Total de Usuários"
        valor={1250}
        icone="👥"
      />
    )
    
    expect(screen.getByText('Total de Usuários')).toBeInTheDocument()
    expect(screen.getByText('1250')).toBeInTheDocument()
    expect(screen.getByText('👥')).toBeInTheDocument()
  })

  it('renders with empty values', () => {
    render(
      <SquareDashboard 
        titulo=""
        valor=""
        icone=""
      />
    )
    
    // Elements should still render but be empty
    const titleElement = screen.getByRole('heading')
    const valueElement = titleElement.parentElement.querySelector('p')
    
    expect(titleElement).toBeInTheDocument()
    expect(valueElement).toBeInTheDocument()
    expect(titleElement).toHaveTextContent('')
    expect(valueElement).toHaveTextContent('')
  })

  it('renders with React element as icon', () => {
    const CustomIcon = () => <svg data-testid="custom-icon">Icon</svg>
    
    render(
      <SquareDashboard 
        titulo="Custom Icon Test"
        valor="Test Value"
        icone={<CustomIcon />}
      />
    )
    
    expect(screen.getByText('Custom Icon Test')).toBeInTheDocument()
    expect(screen.getByText('Test Value')).toBeInTheDocument()
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument()
  })

  it('applies correct CSS classes', () => {
    render(
      <SquareDashboard 
        titulo="CSS Test"
        valor="100"
        icone="🎯"
      />
    )
    
    // Verificar elementos individuais com CSS classes
    const title = screen.getByText('CSS Test')
    expect(title.className).toContain('cardTitle')
    
    const value = screen.getByText('100')
    expect(value.className).toContain('cardValue')
    
    const icon = screen.getByText('🎯')
    expect(icon.className).toContain('cardIcon')
    
    // Verificar estrutura hierárquica
    const cardContent = title.closest('div')
    expect(cardContent).toBeDefined()
    expect(cardContent.className).toBeDefined()
    
    const card = cardContent?.parentElement
    if (card && card.className) {
      expect(card.className).toContain('card')
    }
  })

  it('handles long text content', () => {
    render(
      <SquareDashboard 
        titulo="Este é um título muito longo que pode quebrar o layout"
        valor="R$ 999.999.999,99 - Valor muito alto"
        icone="📊"
      />
    )
    
    expect(screen.getByText('Este é um título muito longo que pode quebrar o layout')).toBeInTheDocument()
    expect(screen.getByText('R$ 999.999.999,99 - Valor muito alto')).toBeInTheDocument()
    expect(screen.getByText('📊')).toBeInTheDocument()
  })

  it('has proper semantic structure', () => {
    render(
      <SquareDashboard 
        titulo="Semantic Test"
        valor="42"
        icone="🔍"
      />
    )
    
    const title = screen.getByRole('heading', { level: 3 })
    expect(title).toHaveTextContent('Semantic Test')
    
    // Value should be in a paragraph
    const value = screen.getByText('42')
    expect(value.tagName).toBe('P')
  })
})