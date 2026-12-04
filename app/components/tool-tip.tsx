'use client'

import { useState, useRef, useEffect, type ReactNode } from 'react'

interface TooltipProps {
  children: ReactNode
  text: ReactNode
  title?: string
}

export function ToolTip({ children, text, title }: TooltipProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!open) return
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [open])

  return (
    <span
      ref={ref}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onClick={() => setOpen((prev) => !prev)}
      style={{
        position: 'relative',
        display: 'inline-block',
      }}
    >
      <span
        style={{
          color: open ? '#5eead4' : '#e4e4e7',
          backgroundColor: open ? 'rgba(45, 212, 191, 0.12)' : 'rgba(45, 212, 191, 0.06)',
          borderBottom: '1px dashed rgba(45, 212, 191, 0.65)',
          borderRadius: '4px',
          padding: '0 4px',
          cursor: 'help',
          transition: 'all 0.15s ease',
        }}
      >
        {children}
      </span>
      <span
        role="tooltip"
        style={{
          position: 'absolute',
          bottom: 'calc(100% + 10px)',
          left: '50%',
          transform: open
            ? 'translateX(-50%) translateY(0)'
            : 'translateX(-50%) translateY(6px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.16s ease, transform 0.16s ease',
          backgroundColor: '#1b1b20',
          color: '#e4e4e7',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: '10px',
          padding: '8px 12px',
          fontSize: '0.825rem',
          fontWeight: 400,
          lineHeight: 1.45,
          width: 'max-content',
          maxWidth: '260px',
          whiteSpace: 'normal',
          textAlign: 'left',
          zIndex: 50,
          boxShadow: '0 12px 28px rgba(0, 0, 0, 0.6)',
        }}
      >
        {title && (
          <span
            style={{
              display: 'block',
              color: '#5eead4',
              fontWeight: 600,
              fontSize: '0.8rem',
              marginBottom: '2px',
            }}
          >
            {title}
          </span>
        )}
        <span>{text}</span>
        <span
          style={{
            position: 'absolute',
            bottom: '-5px',
            left: '50%',
            transform: 'translateX(-50%) rotate(45deg)',
            width: '8px',
            height: '8px',
            backgroundColor: '#1b1b20',
            borderRight: '1px solid rgba(255, 255, 255, 0.14)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
          }}
        />
      </span>
    </span>
  )
}