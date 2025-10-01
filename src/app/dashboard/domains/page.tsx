"use client"

import React, { useMemo, useState } from 'react'

type Domain = {
  id: string
  name: string
  redirectUrl?: string
}

export default function DomainsPage() {
  const [domains, setDomains] = useState<Domain[]>([
    { id: '1', name: 'example.com', redirectUrl: '' },
    { id: '2', name: 'acme.org', redirectUrl: 'https://www.acme.org' },
  ])

  const [search, setSearch] = useState('')
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [editingDomainId, setEditingDomainId] = useState<string | null>(null)
  const [redirectUrlInput, setRedirectUrlInput] = useState('')

  const editingDomain = useMemo(
    () => domains.find((d) => d.id === editingDomainId) || null,
    [domains, editingDomainId]
  )

  const filteredDomains = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return domains
    return domains.filter((d) => d.name.toLowerCase().includes(term))
  }, [domains, search])

  const openEdit = (domain: Domain) => {
    setEditingDomainId(domain.id)
    setRedirectUrlInput(domain.redirectUrl || '')
    setIsEditOpen(true)
  }

  const closeEdit = () => {
    setIsEditOpen(false)
    setEditingDomainId(null)
    setRedirectUrlInput('')
  }

  const saveEdit = () => {
    if (!editingDomainId) return
    setDomains((prev) =>
      prev.map((d) =>
        d.id === editingDomainId ? { ...d, redirectUrl: redirectUrlInput.trim() } : d
      )
    )
    closeEdit()
  }

  return (
    <div style={{ padding: 16 }}>
      <h1>Domains</h1>
      <div style={{ margin: '8px 0 16px' }}>
        <input
          placeholder="search domains"
          aria-label="search domains"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: '100%', maxWidth: 360 }}
        />
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredDomains.map((domain) => (
          <li key={domain.id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '8px 0' }}>
            <div style={{ flex: 1 }}>
              <div>{domain.name}</div>
              <div style={{ fontSize: 12, color: '#555' }}>
                Redirect: {domain.redirectUrl ? domain.redirectUrl : '—'}
              </div>
            </div>
            <button onClick={() => openEdit(domain)}>Edit</button>
          </li>
        ))}
      </ul>

      {isEditOpen && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
          onClick={closeEdit}
        >
          <div
            style={{ background: '#fff', padding: 16, borderRadius: 8, minWidth: 320 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Edit Redirect</h2>
            <div style={{ margin: '12px 0' }}>
              <label style={{ display: 'block', marginBottom: 6 }}>Redirect URL</label>
              <input
                placeholder="https://target.example/path"
                aria-label="redirect url"
                value={redirectUrlInput}
                onChange={(e) => setRedirectUrlInput(e.target.value)}
                style={{ width: '100%' }}
              />
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button onClick={closeEdit}>Cancel</button>
              <button onClick={saveEdit}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

