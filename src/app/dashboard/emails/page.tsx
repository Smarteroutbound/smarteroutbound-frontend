"use client"

import React, { useMemo, useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

type EmailAccount = {
  id: string
  email: string
  smtp_host: string
  smtp_port: number
  smtp_username: string
  smtp_password: string
  imap_host: string
  imap_port: number
  tags?: string[]
}

function escapeCsv(value: unknown): string {
  const raw = value == null ? '' : String(value)
  const needsQuote = /[",\n\r]/.test(raw) || raw.includes(',')
  const escaped = raw.replace(/"/g, '""')
  return needsQuote ? `"${escaped}"` : escaped
}

export function generateCsv(rows: EmailAccount[]): string {
  const headers = [
    'email',
    'smtp_host',
    'smtp_port',
    'smtp_username',
    'smtp_password',
    'imap_host',
    'imap_port',
  ]
  const lines = [headers.join(',')]
  for (const r of rows) {
    lines.push([
      escapeCsv(r.email),
      escapeCsv(r.smtp_host),
      escapeCsv(r.smtp_port),
      escapeCsv(r.smtp_username),
      escapeCsv(r.smtp_password),
      escapeCsv(r.imap_host),
      escapeCsv(r.imap_port),
    ].join(','))
  }
  return lines.join('\r\n') + '\r\n'
}

export default function EmailsPage() {
  const [accounts] = useState<EmailAccount[]>([
    {
      id: '1',
      email: 'alice@example.com',
      smtp_host: 'smtp.example.com',
      smtp_port: 587,
      smtp_username: 'alice',
      smtp_password: 'app-pass-1',
      imap_host: 'imap.example.com',
      imap_port: 993,
      tags: ['example', 'prod'],
    },
    {
      id: '2',
      email: 'bob@acme.org',
      smtp_host: 'smtp.acme.org',
      smtp_port: 587,
      smtp_username: 'bob',
      smtp_password: 'app-pass-2',
      imap_host: 'imap.acme.org',
      imap_port: 993,
      tags: ['acme', 'dev'],
    },
  ])

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [tagFilter, setTagFilter] = useState<string>('')
  const allSelected = useMemo(() => selectedIds.size > 0 && selectedIds.size === accounts.length, [selectedIds, accounts.length])

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(accounts.map((a) => a.id)))
    }
  }

  const toggleOne = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const availableTags = useMemo(() => {
    const set = new Set<string>()
    for (const a of accounts) {
      for (const t of a.tags || []) set.add(t)
    }
    return Array.from(set).sort()
  }, [accounts])

  const filteredAccounts = useMemo(() => {
    if (!tagFilter) return accounts
    return accounts.filter((a) => (a.tags || []).includes(tagFilter))
  }, [accounts, tagFilter])

  const selectedAccounts = useMemo(() => accounts.filter((a) => selectedIds.has(a.id)), [accounts, selectedIds])

  const handleExportCsv = () => {
    if (selectedAccounts.length === 0) return
    const csv = generateCsv(selectedAccounts)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'emails.csv'
    document.body.appendChild(a)
    a.click()
    a.remove()
    if (typeof URL.revokeObjectURL === 'function') {
      URL.revokeObjectURL(url)
    }
  }

  return (
    <div style={{ padding: 16 }}>
      <h1>Emails</h1>
      <div style={{ margin: '8px 0 16px', display: 'flex', gap: 8, alignItems: 'center' }}>
        <label>
          <span style={{ marginRight: 6 }}>Filter by tag</span>
          <select aria-label="filter by tag" value={tagFilter} onChange={(e) => setTagFilter(e.target.value)}>
            <option value="">All</option>
            {availableTags.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>
        <button onClick={handleExportCsv} disabled={selectedAccounts.length === 0}>
          Export CSV
        </button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead style={{ width: 36 }}>
              <input
                type="checkbox"
                aria-label="select all"
                checked={allSelected}
                onChange={toggleAll}
              />
            </TableHead>
            <TableHead>Email</TableHead>
            <TableHead>SMTP Host</TableHead>
            <TableHead>SMTP Port</TableHead>
            <TableHead>SMTP Username</TableHead>
            <TableHead>SMTP Password</TableHead>
            <TableHead>IMAP Host</TableHead>
            <TableHead>IMAP Port</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredAccounts.map((a) => (
            <TableRow key={a.id}>
              <TableCell>
                <input
                  type="checkbox"
                  aria-label={`select ${a.email}`}
                  checked={selectedIds.has(a.id)}
                  onChange={() => toggleOne(a.id)}
                />
              </TableCell>
              <TableCell>{a.email}</TableCell>
              <TableCell>{a.smtp_host}</TableCell>
              <TableCell>{a.smtp_port}</TableCell>
              <TableCell>{a.smtp_username}</TableCell>
              <TableCell>{a.smtp_password}</TableCell>
              <TableCell>{a.imap_host}</TableCell>
              <TableCell>{a.imap_port}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}


