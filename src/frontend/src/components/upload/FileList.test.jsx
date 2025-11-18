import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import FileList from './FileList'

// Mock dos componentes filhos
vi.mock('../common/DataTable', () => ({
  default: ({ data, columns, onRowClick, onCellClick, showPagination, className }) => (
    <div 
      data-testid="mock-data-table" 
      className={className}
      data-show-pagination={showPagination}
      onClick={() => {
        onRowClick?.(data[0])
        onCellClick?.('test-value', columns[0], data[0])
      }}
    >
      <div data-testid="table-data">{JSON.stringify(data)}</div>
      <div data-testid="table-columns">{JSON.stringify(columns)}</div>
    </div>
  )
}))

vi.mock('../common/Pagination', () => ({
  default: ({ currentPage, totalPages, onPageChange, size, variant }) => (
    <div 
      data-testid="mock-pagination"
      data-current-page={currentPage}
      data-total-pages={totalPages}
      data-size={size}
      data-variant={variant}
      onClick={() => onPageChange?.(2)}
    >
      Pagination {currentPage} of {totalPages}
    </div>
  )
}))

describe('FileList', () => {
  const defaultProps = {
    files: [],
    onRowClick: vi.fn(),
    onCellClick: vi.fn(),
    pagination: { currentPage: 1, totalPages: 1 },
    onPageChange: vi.fn(),
  }

  it('renders with default files when no files provided', () => {
    render(<FileList {...defaultProps} />)
    
    expect(screen.getByTestId('mock-data-table')).toBeInTheDocument()
    
    const tableData = screen.getByTestId('table-data')
    const parsedData = JSON.parse(tableData.textContent)
    
    // Deve usar dados padrão
    expect(parsedData).toHaveLength(5)
    expect(parsedData[0].membro).toBe('Arthur Ursus')
    expect(parsedData[1].membro).toBe('João Guilherme')
  })

  it('renders with provided files', () => {
    const customFiles = [
      {
        data: '10:30 - 15/06/2025',
        membro: 'Test User',
        arquivo: 'test-audio.mp3',
        transcricao: 'Ver transcrição',
        analisado: 'Sim',
        modificacao: '11:00 - 15/06/2025',
      }
    ]
    
    render(<FileList {...defaultProps} files={customFiles} />)
    
    const tableData = screen.getByTestId('table-data')
    const parsedData = JSON.parse(tableData.textContent)
    
    expect(parsedData).toHaveLength(1)
    expect(parsedData[0].membro).toBe('Test User')
    expect(parsedData[0].arquivo).toBe('test-audio.mp3')
  })

  it('passes correct columns configuration to DataTable', () => {
    render(<FileList {...defaultProps} />)
    
    const tableColumns = screen.getByTestId('table-columns')
    const parsedColumns = JSON.parse(tableColumns.textContent)
    
    expect(parsedColumns).toHaveLength(6)
    expect(parsedColumns[0]).toEqual({ key: "data", label: "Data do Upload", type: "text" })
    expect(parsedColumns[1]).toEqual({ key: "membro", label: "Membro", type: "text" })
    expect(parsedColumns[2]).toEqual({ key: "arquivo", label: "Nome do Arquivo", type: "link" })
    expect(parsedColumns[3]).toEqual({ key: "transcricao", label: "Transcrição", type: "link" })
    expect(parsedColumns[4]).toEqual({ key: "analisado", label: "Áudio Analisado", type: "status" })
    expect(parsedColumns[5]).toEqual({ key: "modificacao", label: "Última modificação", type: "text" })
  })

  it('does not show pagination when totalPages is 1', () => {
    render(<FileList {...defaultProps} pagination={{ currentPage: 1, totalPages: 1 }} />)
    
    expect(screen.queryByTestId('mock-pagination')).not.toBeInTheDocument()
  })

  it('shows pagination when totalPages is greater than 1', () => {
    render(<FileList {...defaultProps} pagination={{ currentPage: 1, totalPages: 5 }} />)
    
    const pagination = screen.getByTestId('mock-pagination')
    expect(pagination).toBeInTheDocument()
    expect(pagination).toHaveAttribute('data-current-page', '1')
    expect(pagination).toHaveAttribute('data-total-pages', '5')
    expect(pagination).toHaveAttribute('data-size', 'medium')
    expect(pagination).toHaveAttribute('data-variant', 'default')
  })

  it('passes callbacks to DataTable correctly', () => {
    render(<FileList {...defaultProps} />)
    
    const dataTable = screen.getByTestId('mock-data-table')
    dataTable.click() // Simula cliques que acionam callbacks
    
    expect(defaultProps.onRowClick).toHaveBeenCalled()
    expect(defaultProps.onCellClick).toHaveBeenCalled()
  })

  it('passes callback to Pagination correctly', () => {
    render(<FileList {...defaultProps} pagination={{ currentPage: 1, totalPages: 3 }} />)
    
    const pagination = screen.getByTestId('mock-pagination')
    pagination.click()
    
    expect(defaultProps.onPageChange).toHaveBeenCalledWith(2)
  })

  it('applies custom className', () => {
    render(<FileList {...defaultProps} className="custom-file-list" />)
    
    const fileList = document.querySelector('section')
    expect(fileList.className).toContain('custom-file-list')
    expect(fileList.className).toContain('fileList')
  })

  it('configures DataTable with correct props', () => {
    render(<FileList {...defaultProps} />)
    
    const dataTable = screen.getByTestId('mock-data-table')
    expect(dataTable).toHaveAttribute('data-show-pagination', 'false')
    expect(dataTable.className).toContain('dataTable')
  })

  it('handles default pagination values correctly', () => {
    render(<FileList files={[]} />)
    
    // Sem paginação visível quando não especificada
    expect(screen.queryByTestId('mock-pagination')).not.toBeInTheDocument()
  })

  it('has proper semantic structure', () => {
    render(<FileList {...defaultProps} />)
    
    const fileList = document.querySelector('section')
    expect(fileList).toBeInTheDocument()
    expect(fileList.tagName).toBe('SECTION')
  })

  it('handles empty files array correctly', () => {
    render(<FileList {...defaultProps} files={[]} />)
    
    const tableData = screen.getByTestId('table-data')
    const parsedData = JSON.parse(tableData.textContent)
    
    // Deve usar dados padrão quando array está vazio
    expect(parsedData).toHaveLength(5)
    expect(parsedData[0]).toHaveProperty('membro')
    expect(parsedData[0]).toHaveProperty('arquivo')
  })

  it('preserves default file data structure', () => {
    render(<FileList {...defaultProps} />)
    
    const tableData = screen.getByTestId('table-data')
    const parsedData = JSON.parse(tableData.textContent)
    
    parsedData.forEach(file => {
      expect(file).toHaveProperty('data')
      expect(file).toHaveProperty('membro')
      expect(file).toHaveProperty('arquivo')
      expect(file).toHaveProperty('transcricao')
      expect(file).toHaveProperty('analisado')
      expect(file).toHaveProperty('modificacao')
    })
  })
})