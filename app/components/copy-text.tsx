'use client'

import { useState } from 'react'

export function CopyText({ children }: { children: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <code
      onClick={handleCopy}
      title="Нажми, чтобы скопировать"
      style={{
        cursor: 'pointer',
        padding: '2px 7px',
        borderRadius: '6px',
        backgroundColor: copied
          ? 'rgba(34, 197, 94, 0.2)'
          : 'rgba(128, 128, 128, 0.18)',
        border: copied
          ? '1px solid rgba(34, 197, 94, 0.5)'
          : '1px solid rgba(128, 128, 128, 0.3)',
        transition: 'all 0.15s ease',
      }}
    >
      {children} {copied ? '✓' : ''}
    </code>
  )
}