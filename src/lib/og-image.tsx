import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }

/** Share image in the dark Control Panel colours. Hex, because the renderer can't read CSS variables. */
export function ogImage(title: string, footer: string) {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#131416', color: '#eaedef' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {['#33353a', '#33353a', '#fb7c2d'].map((color, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center' }}>
            {index > 0 && <div style={{ width: 72, height: 4, background: '#fb7c2d' }} />}
            <div style={{ width: 84, height: 84, borderRadius: 16, background: color, boxShadow: `0 12px 0 ${index === 2 ? '#933010' : '#08090a'}` }} />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', fontSize: title.length > 60 ? 60 : 72, lineHeight: 1.1, letterSpacing: '-0.03em' }}>{title}</div>
      <div style={{ display: 'flex', fontSize: 32, color: '#a3a8ae' }}>{footer}</div>
    </div>,
    ogSize,
  )
}
