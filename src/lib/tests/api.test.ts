import { checkDomainAvailability, getUserInfo, getDomains, getEmails } from '../api'
import { mockUser, mockDomains, mockEmails } from '../mockData'

describe('mock API', () => {
  test('getUserInfo returns mockUser', async () => {
    const user = await getUserInfo()
    expect(user).toEqual(mockUser)
  })

  test('getDomains returns mockDomains', async () => {
    const domains = await getDomains()
    expect(domains).toEqual(mockDomains)
  })

  test('getEmails returns mockEmails', async () => {
    const emails = await getEmails()
    expect(emails).toEqual(mockEmails)
  })

  test('checkDomainAvailability returns an array with domain and available fields', async () => {
    const input = ['a.com', 'b.org']
    const result = await checkDomainAvailability(input)
    expect(result).toHaveLength(2)
    for (let i = 0; i < input.length; i++) {
      expect(result[i]).toHaveProperty('domain', input[i])
      expect(typeof result[i].available === 'boolean').toBe(true)
    }
  })
})


