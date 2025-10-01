import { mockUser, mockDomains, mockEmails } from './mockData'

// Mock API functions that return promises
export const checkDomainAvailability = async (domains: string[]) => {
  return new Promise<{ domain: string; available: boolean }[]>((resolve) => {
    setTimeout(() => {
      resolve(domains.map((d) => ({ domain: d, available: Math.random() > 0.5 })))
    }, 2000)
  })
}

export const getUserInfo = async () => {
  return new Promise<typeof mockUser>((resolve) => {
    setTimeout(() => resolve(mockUser), 500)
  })
}

export const getDomains = async () => {
  return new Promise<typeof mockDomains>((resolve) => {
    setTimeout(() => resolve(mockDomains), 500)
  })
}

export const getEmails = async () => {
  return new Promise<typeof mockEmails>((resolve) => {
    setTimeout(() => resolve(mockEmails), 500)
  })
}


