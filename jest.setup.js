import '@testing-library/jest-dom'
// Mock Next.js Link to just render children
jest.mock('next/link', () => {
  return ({ children }) => children
})

