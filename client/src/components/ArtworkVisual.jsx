export function KitchenLayoutDiagram({ layout }) {
  const stroke = '#9333ea';
  const fill = '#f3e8ff';

  return (
    <svg viewBox="0 0 160 110" width="100%" height="96" role="img" aria-label={`${layout} kitchen layout`}>
      <rect x="6" y="6" width="148" height="98" rx="10" fill="#faf7f2" stroke="#e4ddd0" strokeWidth="2" />
      {layout === 'L-shaped' && (
        <path d="M24 22 H128 V44 H48 V88 H24 Z" fill={fill} stroke={stroke} strokeWidth="2.5" />
      )}
      {layout === 'Straight' && (
        <rect x="22" y="24" width="116" height="24" rx="4" fill={fill} stroke={stroke} strokeWidth="2.5" />
      )}
      {layout === 'U-shaped' && (
        <path
          d="M24 22 H136 V86 H112 V44 H48 V86 H24 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="2.5"
        />
      )}
      {layout === 'Parallel' && (
        <>
          <rect x="24" y="22" width="112" height="20" rx="4" fill={fill} stroke={stroke} strokeWidth="2.5" />
          <rect x="24" y="68" width="112" height="20" rx="4" fill={fill} stroke={stroke} strokeWidth="2.5" />
        </>
      )}
    </svg>
  );
}

const PALETTES = {
  'living-room': ['#f5ebe0', '#b85d3b', 'Sofa & Accent Lounge'],
  kitchen: ['#fff1e6', '#9333ea', 'Modular Cabinetry'],
  'master-bedroom': ['#e8eef2', '#264653', 'Warm Rest Suite'],
  'dining-room': ['#f8edeb', '#9b2226', 'Dining Showcase'],
  'kids-bedroom': ['#e0f2fe', '#0284c7', 'Playful Storage'],
  bathroom: ['#ecfeff', '#0e7490', 'Spa Vanity'],
  wardrobe: ['#f3f4f6', '#4b5563', 'Modular Storage'],
  'pooja-room': ['#fef3c7', '#b45309', 'Serene Sanctum'],
  floral: ['#fdf2f8', '#be185d', 'Botanical Bloom'],
  lawn: ['#ecfdf5', '#15803d', 'Lush Turf'],
  nursery: ['#f0fdf4', '#166534', 'Nursery Specimen'],
};

export function ArchitecturalThumbnail({ category = 'living-room', label, index = 1 }) {
  const [bg, accent, caption] = PALETTES[category] || PALETTES['living-room'];

  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${bg} 0%, #ffffff 100%)`,
        borderRadius: '10px',
        padding: '1rem',
        border: '1px solid #e4ddd0',
        height: '155px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: accent,
          }}
        >
          {caption}
        </span>
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: 600,
            color: '#5a635e',
          }}
        >
          #{String(index).padStart(2, '0')}
        </span>
      </div>

      <svg viewBox="0 0 220 70" width="100%" height="66" aria-hidden="true">
        {category === 'floral' || category === 'nursery' || category === 'lawn' ? (
          <>
            <path d="M10 62 Q65 40 115 58 T210 54" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.7" />
            <circle cx="55" cy="34" r="14" fill={accent} opacity="0.16" />
            <circle cx="55" cy="34" r="7" fill={accent} opacity="0.65" />
            <circle cx="155" cy="28" r="18" fill={accent} opacity="0.12" />
            <path d="M155 46 V20 M144 33 Q155 24 166 33" stroke={accent} strokeWidth="2.5" fill="none" />
          </>
        ) : (
          <>
            <rect x="16" y="16" width="84" height="44" rx="6" fill={accent} opacity="0.14" stroke={accent} strokeWidth="1.5" />
            <rect x="112" y="24" width="90" height="36" rx="6" fill={accent} opacity="0.22" />
            <line x1="12" y1="62" x2="208" y2="62" stroke={accent} strokeWidth="2" opacity="0.5" />
          </>
        )}
      </svg>

      {label && (
        <div
          style={{
            fontSize: '0.78rem',
            color: '#5a635e',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
}
