'use client'

export function CustomEmoji({ src, name, size = 20, alt }) {
  const imageSrc = src ?? (name ? `/assets/emoji/${name}.png` : '')

  return (
    <img 
      src={imageSrc}
      alt={alt || name || ''}
      style={{ 
        width: `${size}px`, 
        height: `${size}px`, 
        objectFit: 'contain',
        imageRendering: 'pixelated',
        display: 'inline-block',
        verticalAlign: 'middle',
        margin: '0 2px'
      }}
    />
  )
}
