"use client"

import React, { PropsWithChildren } from 'react'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'

export default function DashboardLayout({ children }: PropsWithChildren) {
  const userEmail = 'user@example.com'
  const domainsUsed = 3
  const domainsLimit = 10
  const mailboxesUsed = 12
  const mailboxesLimit = 40

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: '100vh' }}>
      <aside style={{ borderRight: '1px solid #e5e7eb', padding: 16 }}>
        <div style={{ fontWeight: 600, marginBottom: 12 }}>Dashboard</div>
        <nav>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
            <li>
              <Link href="/dashboard/domains">Domains</Link>
            </li>
            <li>
              <Link href="/dashboard/emails">Email Accounts</Link>
            </li>
          </ul>
        </nav>
      </aside>
      <main>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottom: '1px solid #e5e7eb' }}>
          <div>
            <div style={{ fontSize: 14, color: '#6b7280' }}>Signed in as</div>
            <div style={{ fontWeight: 600 }}>{userEmail}</div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Badge variant="secondary" aria-label="domains usage">
              {domainsUsed}/{domainsLimit} domains used
            </Badge>
            <Badge variant="secondary" aria-label="mailboxes usage">
              {mailboxesUsed}/{mailboxesLimit} mailboxes used
            </Badge>
          </div>
        </header>
        <div style={{ padding: 16 }}>{children}</div>
      </main>
    </div>
  )
}


