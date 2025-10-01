"use client"

import React, { useMemo, useState } from 'react'

function isValidEmail(candidate: string): boolean {
  if (!candidate) return false
  // Very light validation suitable for client hints
  return /.+@.+\..+/.test(candidate)
}

export default function MailboxSetupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [created, setCreated] = useState<null | { email: string }>(null)

  const canCreate = useMemo(() => isValidEmail(email) && password.length >= 8, [email, password])

  const handleGeneratePassword = () => {
    // Simple generator for demo/testing
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%'
    let out = ''
    for (let i = 0; i < 12; i++) out += chars[Math.floor(Math.random() * chars.length)]
    setPassword(out)
  }

  const handleCreate = () => {
    if (!canCreate) return
    setCreated({ email })
  }

  return (
    <div>
      <h1>Mailbox Setup</h1>
      <div>
        <input
          placeholder="email address"
          aria-label="email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setCreated(null)
          }}
        />
      </div>
      <div>
        <input
          placeholder="password (min 8 chars)"
          aria-label="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
        />
        <button onClick={handleGeneratePassword}>Generate Password</button>
      </div>
      <div>
        <button onClick={handleCreate} disabled={!canCreate}>Create Mailbox</button>
      </div>

      {created && (
        <p>Mailbox created for {created.email}</p>
      )}
    </div>
  )
}

