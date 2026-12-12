import { useState } from 'react'

// Image slot. Looks for /images/<name>.jpg; if the file isn't there yet,
// shows a soft gradient placeholder so the layout still holds.
export default function Photo({ name, alt, className = '', width, height, eager = false, style }) {
  const [missing, setMissing] = useState(false)
  if (missing) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`photo-placeholder ${className}`}
        style={{
          background: 'linear-gradient(135deg, #f3d9e4 0%, #e6bfd3 50%, #d9a9c4 100%)',
          aspectRatio: width && height ? `${width} / ${height}` : undefined,
          ...style,
        }}
      />
    )
  }
  return (
    <img
      src={`/images/${name}.jpg`}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
      style={style}
      onError={() => setMissing(true)}
    />
  )
}
