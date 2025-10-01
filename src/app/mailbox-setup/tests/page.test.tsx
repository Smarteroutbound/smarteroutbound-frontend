import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import MailboxSetupPage from '../page'

describe('Mailbox Setup Page', () => {
  test('renders mailbox input fields', () => {
    render(<MailboxSetupPage />)
    expect(screen.getByPlaceholderText(/email address/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/password \(min 8 chars\)/i)).toBeInTheDocument()
    expect(screen.getByText(/generate password/i)).toBeInTheDocument()
  })

  test('create button validation (disabled until valid inputs)', () => {
    render(<MailboxSetupPage />)
    const createButton = screen.getByText(/create mailbox/i)
    expect(createButton).toBeDisabled()

    // Enter invalid email keeps disabled
    fireEvent.change(screen.getByPlaceholderText(/email address/i), { target: { value: 'invalid' } })
    fireEvent.change(screen.getByPlaceholderText(/password \(min 8 chars\)/i), { target: { value: '12345678' } })
    expect(createButton).toBeDisabled()

    // Enter valid email but short password keeps disabled
    fireEvent.change(screen.getByPlaceholderText(/email address/i), { target: { value: 'user@example.com' } })
    fireEvent.change(screen.getByPlaceholderText(/password \(min 8 chars\)/i), { target: { value: 'short' } })
    expect(createButton).toBeDisabled()

    // Valid email and sufficient password enables button
    fireEvent.change(screen.getByPlaceholderText(/password \(min 8 chars\)/i), { target: { value: 'strongpass' } })
    expect(createButton).toBeEnabled()
  })

  test('form submission shows confirmation', async () => {
    render(<MailboxSetupPage />)
    fireEvent.change(screen.getByPlaceholderText(/email address/i), { target: { value: 'user@example.com' } })
    fireEvent.change(screen.getByPlaceholderText(/password \(min 8 chars\)/i), { target: { value: 'strongpass' } })

    fireEvent.click(screen.getByText(/create mailbox/i))

    await waitFor(() => {
      expect(screen.getByText(/mailbox created for user@example.com/i)).toBeInTheDocument()
    })
  })
})

