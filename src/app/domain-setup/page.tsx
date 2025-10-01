"use client"

import React, { useState } from 'react'

export default function DomainSetupPage() {
  const [domain1, setDomain1] = useState('')
  const [isSelected, setIsSelected] = useState(false)
  const [result, setResult] = useState<null | 'available' | 'unavailable'>(null)

  const canCheck = domain1.trim().length > 0

  const handleCheckAvailability = () => {
    if (!canCheck) return
    // Simulate availability check
    setResult('available')
  }

  return (
    <div>
      <input
        placeholder="domain 1"
        aria-label="domain 1"
        value={domain1}
        onChange={(e) => {
          setDomain1(e.target.value)
          setResult(null)
          setIsSelected(false)
        }}
      />
      <button onClick={handleCheckAvailability} disabled={!canCheck}>
        Check Availability
      </button>

      {result && (
        <div>
          <label>
            <input
              type="checkbox"
              aria-label="select domain"
              checked={isSelected}
              onChange={(e) => setIsSelected(e.target.checked)}
            />
            {domain1} - {result}
          </label>
        </div>
      )}

      <button disabled={!isSelected}>Next</button>
    </div>
  )
}

