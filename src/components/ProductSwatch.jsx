// Renders a stylized product shape purely in CSS, colored from the product's
// swatch config. This replaces photography: a keycap gets a beveled cap
// shape, a switch gets a stem-and-housing shape, a deskmat gets a flat
// rectangle. Same component works at full size (product card) and mini size
// (cart drawer).

export default function ProductSwatch({ category, swatch, size = 'full' }) {
  const isMini = size === 'mini'

  if (category === 'Switches') {
    return (
      <div
        className={isMini ? 'mini-keycap' : 'switch-shape'}
        style={{ background: swatch.base }}
      >
        {!isMini && (
          <div className="switch-stem" style={{ background: swatch.top }} />
        )}
      </div>
    )
  }

  if (category === 'Deskmats') {
    return (
      <div
        className={isMini ? 'mini-keycap' : 'mat-shape'}
        style={{ background: `linear-gradient(135deg, ${swatch.base}, ${swatch.top})` }}
      />
    )
  }

  // Keyboards and Keycaps both render as a keycap shape
  return (
    <div className={isMini ? 'mini-keycap' : 'keycap'} style={{ background: swatch.base }}>
      {!isMini && (
        <div className="keycap-top" style={{ background: swatch.top, color: swatch.legend }}>
          {category === 'Keyboards' ? '⌨' : 'A'}
        </div>
      )}
    </div>
  )
}
