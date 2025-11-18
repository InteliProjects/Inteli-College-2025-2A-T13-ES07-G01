// Exemplo de como executar um teste simples para verificar a configuração
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'

describe('Test Setup Validation', () => {
  it('should render a simple div', () => {
    render(<div>Test Setup Working!</div>)
    expect(screen.getByText('Test Setup Working!')).toBeInTheDocument()
  })

  it('should handle basic assertions', () => {
    const testValue = 42
    expect(testValue).toBe(42)
    expect(testValue).toBeGreaterThan(40)
    expect(testValue).toBeLessThan(50)
  })

  it('should work with arrays', () => {
    const testArray = ['apple', 'banana', 'cherry']
    expect(testArray).toHaveLength(3)
    expect(testArray).toContain('banana')
    expect(testArray[0]).toBe('apple')
  })

  it('should work with objects', () => {
    const testObject = {
      name: 'Test User',
      age: 25,
      active: true
    }
    
    expect(testObject).toHaveProperty('name')
    expect(testObject.name).toBe('Test User')
    expect(testObject.age).toBeGreaterThan(18)
    expect(testObject.active).toBe(true)
  })
})