import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import DomainsPage from '../../domains/page'

describe('Dashboard Domains Page', () => {
  test('table renders with mock data', () => {
    render(<DomainsPage />)
    const rows = screen.getAllByRole('listitem')
    expect(within(rows[0]).getByText(/example.com/i)).toBeInTheDocument()
    expect(within(rows[1]).getAllByText(/acme.org/i)[0]).toBeInTheDocument()
  })

  test('search functionality filters domains', () => {
    render(<DomainsPage />)
    const search = screen.getByPlaceholderText(/search domains/i)
    fireEvent.change(search, { target: { value: 'acme' } })
    const rows = screen.getAllByRole('listitem')
    expect(within(rows[0]).getAllByText(/acme.org/i)[0]).toBeInTheDocument()
    expect(screen.queryByText(/^example\.com$/i)).not.toBeInTheDocument()
  })

  test('edit button opens modal', async () => {
    render(<DomainsPage />)
    fireEvent.click(screen.getAllByText(/edit/i)[0])
    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument()
      expect(screen.getByLabelText(/redirect url/i)).toBeInTheDocument()
    })
  })

  test('modal save updates domain', async () => {
    render(<DomainsPage />)
    // Open modal for first domain
    fireEvent.click(screen.getAllByText(/edit/i)[0])
    await screen.findByRole('dialog')

    const input = screen.getByLabelText(/redirect url/i)
    fireEvent.change(input, { target: { value: 'https://redirect.example' } })
    fireEvent.click(screen.getByText(/save/i))

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(screen.getByText(/redirect: https:\/\/redirect.example/i)).toBeInTheDocument()
    })
  })
})

