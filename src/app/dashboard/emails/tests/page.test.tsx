import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import EmailsPage, { generateCsv } from '../../emails/page'

describe('Dashboard Emails Page', () => {
  let capturedBlob: Blob | null = null
  let capturedContent = ''

  beforeEach(() => {
    capturedBlob = null
    capturedContent = ''
    // @ts-expect-error override in test
    global.URL.createObjectURL = jest.fn((blob: Blob) => {
      capturedBlob = blob
      if (blob instanceof Blob) {
        const reader = new FileReader()
        reader.onload = () => {
          capturedContent = reader.result as string
        }
        reader.readAsText(blob)
      }
      return 'mock-url'
    })
  })

  test('table renders email accounts', () => {
    render(<EmailsPage />)
    expect(screen.getByText(/alice@example.com/i)).toBeInTheDocument()
    expect(screen.getByText(/bob@acme.org/i)).toBeInTheDocument()
  })

  test('checkbox selection works', () => {
    render(<EmailsPage />)
    const selectAll = screen.getByLabelText(/select all/i)
    fireEvent.click(selectAll)
    expect(screen.getByLabelText(/select alice@example.com/i)).toBeChecked()
    expect(screen.getByLabelText(/select bob@acme.org/i)).toBeChecked()
  })

  test('tag filter filters correctly', () => {
    render(<EmailsPage />)
    const filter = screen.getByLabelText(/filter by tag/i)
    fireEvent.change(filter, { target: { value: 'acme' } })
    expect(screen.queryByText(/alice@example.com/i)).not.toBeInTheDocument()
    expect(screen.getByText(/bob@acme.org/i)).toBeInTheDocument()
  })

  test('CSV export generates file with correct format', async () => {
    render(<EmailsPage />)
    // Select single row
    fireEvent.click(screen.getByLabelText(/select alice@example.com/i))

    fireEvent.click(screen.getByText(/export csv/i))

    await waitFor(() => {
      expect(capturedContent).toBeTruthy()
      const lines = capturedContent.trim().split(/\r?\n/)
      expect(lines[0]).toBe('email,smtp_host,smtp_port,smtp_username,smtp_password,imap_host,imap_port')
      expect(lines[1]).toBe('alice@example.com,smtp.example.com,587,alice,app-pass-1,imap.example.com,993')
    })
  })
})


