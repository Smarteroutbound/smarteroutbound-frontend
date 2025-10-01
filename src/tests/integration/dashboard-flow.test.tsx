import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import DashboardLayout from '@/app/dashboard/layout'
import DomainsPage from '@/app/dashboard/domains/page'
import EmailsPage from '@/app/dashboard/emails/page'

function renderDashboard(child: React.ReactNode) {
  return render(<DashboardLayout>{child}</DashboardLayout>)
}

describe('Dashboard Flow', () => {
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
  test('loading dashboard with data', () => {
    renderDashboard(<DomainsPage />)
    expect(screen.getByText(/signed in as/i)).toBeInTheDocument()
    expect(screen.getByText('user@example.com')).toBeInTheDocument()
    expect(screen.getByText(/3\/10 domains used/i)).toBeInTheDocument()
    expect(screen.getByText(/12\/40 mailboxes used/i)).toBeInTheDocument()
    // Domains list shows mock items (scoped to rows to avoid ambiguous matches)
    const rows = screen.getAllByRole('listitem')
    expect(rows.length).toBeGreaterThan(0)
    expect(rows.some((r) => r.textContent?.includes('example.com'))).toBe(true)
    expect(rows.some((r) => r.textContent?.includes('acme.org'))).toBe(true)
  })

  test('filtering and searching', () => {
    renderDashboard(<DomainsPage />)
    const search = screen.getByPlaceholderText(/search domains/i)
    fireEvent.change(search, { target: { value: 'acme' } })
    const rows = screen.getAllByRole('listitem')
    expect(rows.every((r) => !r.textContent?.includes('example.com'))).toBe(true)
    expect(rows.some((r) => r.textContent?.includes('acme.org'))).toBe(true)

    // Tag filter on emails page
    renderDashboard(<EmailsPage />)
    const filter = screen.getByLabelText(/filter by tag/i)
    fireEvent.change(filter, { target: { value: 'acme' } })
    expect(screen.queryByText(/alice@example.com/i)).not.toBeInTheDocument()
    expect(screen.getByText(/bob@acme.org/i)).toBeInTheDocument()
  })

  test('editing domain redirect', async () => {
    renderDashboard(<DomainsPage />)
    fireEvent.click(screen.getAllByText(/edit/i)[0])
    const dialog = await screen.findByRole('dialog')
    expect(dialog).toBeInTheDocument()
    const input = screen.getByLabelText(/redirect url/i)
    fireEvent.change(input, { target: { value: 'https://new.example' } })
    fireEvent.click(screen.getByText(/save/i))
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(screen.getByText(/redirect: https:\/\/new.example/i)).toBeInTheDocument()
    })
  })

  test('exporting emails CSV', async () => {
    renderDashboard(<EmailsPage />)
    // Select one email row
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


