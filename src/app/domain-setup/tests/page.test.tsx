import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import DomainSetupPage from '../page'

describe('Domain Setup Page', () => {
  test('renders domain input fields', () => {
    render(<DomainSetupPage />)
    expect(screen.getByPlaceholderText(/domain 1/i)).toBeInTheDocument()
  })

  test('check availability button is disabled when inputs are empty', () => {
    render(<DomainSetupPage />)
    const button = screen.getByText(/check availability/i)
    expect(button).toBeDisabled()
  })

  test('displays results after checking availability', async () => {
    render(<DomainSetupPage />)
    const input = screen.getByPlaceholderText(/domain 1/i)
    fireEvent.change(input, { target: { value: 'example.com' } })
    
    const button = screen.getByText(/check availability/i)
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(screen.getByText(/available/i)).toBeInTheDocument()
    })
  })

  test('next button enables when domain is selected', async () => {
    render(<DomainSetupPage />)
    // Add test logic for checkbox selection
  })
})

