import { useMemo } from 'react'

/* A single maple-ish leaf. Colour comes from the wrapper via currentColor. */
function Leaf({ shape }) {
  if (shape === 1) {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16 1.5c2.6 4 5.6 6 9.2 6.2-1.4 1.6-1.9 3-1.6 4.4 2.3-.5 4.4-.2 6.4.9-2.2 2.2-3.2 4.3-3 6.4-2.5-1-4.7-.9-6.7.3 1 1.4 1.4 3 1.2 4.9-2-1.2-3.7-1.4-5.1-.7l.8 6.6h-2.4l.8-6.6c-1.4-.7-3.1-.5-5.1.7-.2-1.9.2-3.5 1.2-4.9-2-1.2-4.2-1.3-6.7-.3.2-2.1-.8-4.2-3-6.4 2-1.1 4.1-1.4 6.4-.9.3-1.4-.2-2.8-1.6-4.4C10.4 7.5 13.4 5.5 16 1.5z"
        />
      </svg>
    )
  }
  if (shape === 2) {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          fill="currentColor"
          d="M27.5 3.2C16.8 2.3 8.4 6.6 5.6 14.1c-1.9 5-.5 10 2.6 13.2l2-5.4 4.6-5.9-3.2 7.6-1.6 5.2c4.3 1.4 9.4.1 12.7-3.7 5.2-5.9 6.1-14.7 4.8-21.9z"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16 1c5.5 5.3 8.5 10.3 8.5 15.1 0 5.3-3.8 9.2-8.5 9.2S7.5 21.4 7.5 16.1C7.5 11.3 10.5 6.3 16 1zm-.9 24.9h1.8V31h-1.8z"
      />
    </svg>
  )
}

/* Deterministic-ish pseudo random so the layout stays stable per mount. */
function buildLeaves(count) {
  const leaves = []
  for (let i = 0; i < count; i += 1) {
    const r = (n) => Math.random() * n
    leaves.push({
      id: i,
      shape: i % 3,
      // Spawn tight around the upper-left corner, a few stragglers further right.
      left: -6 + r(46),
      top: -18 - r(22),
      size: 14 + r(22),
      duration: 7 + r(7),
      delay: -r(14),
      drift: 18 + r(42), // vw pushed to the right while falling
      spin: 240 + r(520),
      sway: 26 + r(40),
      swayDuration: 2.2 + r(2.6),
      opacity: 0.55 + r(0.45),
    })
  }
  return leaves
}

export default function FallingLeaves({ count = 26 }) {
  const leaves = useMemo(() => buildLeaves(count), [count])

  return (
    <div className="leaves" aria-hidden="true">
      {/* The branch the leaves fall from, tucked into the upper-left corner. */}
      <svg className="branch" viewBox="0 0 420 300" aria-hidden="true">
        <g fill="none" stroke="#3a2420" strokeLinecap="round">
          <path d="M-10 6C60 22 118 54 168 104c28 28 52 46 86 58" strokeWidth="13" />
          <path d="M44 20C64 56 72 92 68 132" strokeWidth="7" />
          <path d="M126 66c30 10 54 30 70 58" strokeWidth="6" />
          <path d="M186 122c6 30 22 52 48 68" strokeWidth="5" />
          <path d="M20 10C14 44 22 74 42 98" strokeWidth="5" />
        </g>
        <g className="branch-leaves">
          {[
            [26, 14, 20, -18],
            [58, 36, 24, 12],
            [86, 26, 18, 38],
            [70, 108, 20, -34],
            [120, 70, 22, 8],
            [150, 96, 18, 26],
            [182, 112, 20, -12],
            [206, 148, 22, 42],
            [236, 176, 18, -22],
            [40, 72, 17, 54],
            [168, 58, 16, -46],
            [254, 150, 16, 18],
          ].map(([x, y, s, rot], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s / 32})`}>
              <path
                fill={i % 2 ? '#c0271f' : '#e04a32'}
                d="M16 1.5c2.6 4 5.6 6 9.2 6.2-1.4 1.6-1.9 3-1.6 4.4 2.3-.5 4.4-.2 6.4.9-2.2 2.2-3.2 4.3-3 6.4-2.5-1-4.7-.9-6.7.3 1 1.4 1.4 3 1.2 4.9-2-1.2-3.7-1.4-5.1-.7l.8 6.6h-2.4l.8-6.6c-1.4-.7-3.1-.5-5.1.7-.2-1.9.2-3.5 1.2-4.9-2-1.2-4.2-1.3-6.7-.3.2-2.1-.8-4.2-3-6.4 2-1.1 4.1-1.4 6.4-.9.3-1.4-.2-2.8-1.6-4.4C10.4 7.5 13.4 5.5 16 1.5z"
              />
            </g>
          ))}
        </g>
      </svg>

      {leaves.map((leaf) => (
        <span
          key={leaf.id}
          className="leaf-fall"
          style={{
            left: `${leaf.left}%`,
            top: `${leaf.top}vh`,
            width: `${leaf.size}px`,
            height: `${leaf.size}px`,
            opacity: leaf.opacity,
            animationDuration: `${leaf.duration}s`,
            animationDelay: `${leaf.delay}s`,
            '--drift': `${leaf.drift}vw`,
          }}
        >
          <span
            className="leaf-sway"
            style={{
              animationDuration: `${leaf.swayDuration}s`,
              animationDelay: `${leaf.delay}s`,
              '--sway': `${leaf.sway}px`,
            }}
          >
            <span
              className={`leaf-spin tone-${leaf.id % 4}`}
              style={{
                animationDuration: `${leaf.duration}s`,
                animationDelay: `${leaf.delay}s`,
                '--spin': `${leaf.spin}deg`,
              }}
            >
              <Leaf shape={leaf.shape} />
            </span>
          </span>
        </span>
      ))}
    </div>
  )
}
