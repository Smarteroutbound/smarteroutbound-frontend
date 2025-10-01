export const mockUser = {
  email: 'user@example.com',
  package: 'starter',
  domains_limit: 10,
  domains_used: 3,
  mailboxes_limit: 40,
  mailboxes_used: 12
}

export const mockDomains = [
  { id: 1, name: 'example1.com', status: 'active', redirectUrl: 'mainsite.com' },
  { id: 2, name: 'example2.com', status: 'active', redirectUrl: 'mainsite.com' },
  { id: 3, name: 'example3.com', status: 'pending', redirectUrl: '' }
]

export const mockEmails = [
  { 
    id: 1, 
    email: 'john@example1.com', 
    domain: 'example1.com', 
    status: 'ready', 
    tags: ['campaign1'], 
    smtp_host: 'mail.example.com', 
    smtp_port: 587, 
    smtp_username: 'john@example1.com', 
    smtp_password: 'pass123', 
    imap_host: 'mail.example.com', 
    imap_port: 993 
  },
  // Generate 19 more similar entries with different data
]

