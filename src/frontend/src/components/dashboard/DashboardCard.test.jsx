import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import DashboardCard from './DashboardCard'

describe('DashboardCard', () => {
  it('renders dashboard card with title and children', () => {
    render(
      <DashboardCard title="Test Dashboard">
        <p>Test content</p>
      </DashboardCard>
    )
    
    expect(screen.getByRole('heading', { name: 'Test Dashboard' })).toBeInTheDocument()
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('renders dashboard card without title', () => {
    render(
      <DashboardCard>
        <div>Content without title</div>
      </DashboardCard>
    )
    
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(screen.getByText('Content without title')).toBeInTheDocument()
  })

  it('renders dashboard card with empty title', () => {
    render(
      <DashboardCard title="">
        <span>Empty title test</span>
      </DashboardCard>
    )
    
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(screen.getByText('Empty title test')).toBeInTheDocument()
  })

  it('renders complex children content', () => {
    render(
      <DashboardCard title="Complex Content">
        <div>
          <h3>Subtitle</h3>
          <ul>
            <li>Item 1</li>
            <li>Item 2</li>
          </ul>
          <button>Action Button</button>
        </div>
      </DashboardCard>
    )
    
    expect(screen.getByRole('heading', { name: 'Complex Content' })).toBeInTheDocument()
    expect(screen.getByText('Subtitle')).toBeInTheDocument()
    expect(screen.getByText('Item 1')).toBeInTheDocument()
    expect(screen.getByText('Item 2')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Action Button' })).toBeInTheDocument()
  })

  it('applies correct CSS classes', () => {
    render(
      <DashboardCard title="Style Test">
        <p>Content</p>
      </DashboardCard>
    )
    
    const card = screen.getByText('Style Test').closest('div')
    expect(card).toHaveAttribute('class')
    expect(card.className).toContain('dashboardCard')
    
    const title = screen.getByRole('heading', { name: 'Style Test' })
    expect(title).toHaveAttribute('class')
    expect(title.className).toContain('dashboardTitle')
    
    const content = screen.getByText('Content').parentElement
    expect(content).toHaveAttribute('class')
    expect(content.className).toContain('dashboardContent')
  })

  it('handles null or undefined children gracefully', () => {
    render(
      <DashboardCard title="Empty Content">
        {null}
      </DashboardCard>
    )
    
    expect(screen.getByRole('heading', { name: 'Empty Content' })).toBeInTheDocument()
    
    const contentDiv = screen.getByRole('heading').parentElement.querySelector('[class*="dashboardContent"]')
    expect(contentDiv).toBeInTheDocument()
  })
})