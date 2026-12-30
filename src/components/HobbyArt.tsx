import { useId } from 'react'

function Star({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <path transform={`translate(${x} ${y}) scale(${size})`} fill="#fffdf5"
      d="M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8" />
  )
}

function Sneaker() {
  return (
    <g stroke="#777da2" strokeLinejoin="round" strokeWidth=".85">
      <path fill="#cecde3" d="M1 39Q0 48 10 49H59Q64 48 63 40L55 35Z" />
      <path fill="#faf6ef" d="M2 37Q4 33 17 31L34 16L35 5Q37 1 44 7Q51 10 59 5L62 29V40Q48 44 33 42H8Q0 42 2 37Z" />
      <path fill="#8089b1" d="M36 6Q40 1 45 4Q54 0 59 5Q52 13 36 6Z" />
      <path fill="#a2acd0" d="M36 10Q48 15 60 9L61 18Q51 20 47 27L40 35H24L34 23Z" />
      <path fill="#b9bfde" d="M62 26Q52 25 47 32L42 40H62Z" />
      <path fill="#d2d4ea" d="M16 31L32 10L43 16L26 36Z" />
      <path fill="#939abd" d="M4 36Q16 33 24 40L4 41Z" />
      <path d="M33 15L40 19M30 19L37 23M26 23L33 27M22 27L29 31" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M2 39Q6 42 23 41L62 38V43L23 46Q0 48 2 39Z" fill="#fffaf3" />
      <path d="M34 13Q17 1 24 12Q27 15 34 13Q42 2 43 10Q43 14 34 13L21 20" fill="none" stroke="#fffdf7" strokeWidth="1.6" />
    </g>
  )
}

function Dancing() {
  return (
    <>
      <ellipse cx="78" cy="87" rx="49" ry="6" fill="#7776aa" opacity=".16" />
      <path d="M30 45C-5 67 68 65 124 33M100 80Q151 64 138 51" fill="none" stroke="#fff9fc" strokeWidth="1.5" />
      <Star x={24} y={24} />
      <Star x={130} y={39} size={.55} />
      <g transform="translate(12 35) rotate(-21)"><Sneaker /></g>
      <g transform="translate(58 50) rotate(-18) scale(.96)"><Sneaker /></g>
    </>
  )
}

function Piano() {
  const id = useId()
  return (
    <g transform="translate(10 5) scale(.86)">
      <defs>
        <linearGradient id={id + '-lid'} x2="80%" y2="90%">
          <stop stopColor="#485579" />
          <stop offset=".55" stopColor="#717ba1" />
          <stop offset="1" stopColor="#a4a6c9" />
        </linearGradient>
        <linearGradient id={id + '-case'}>
          <stop stopColor="#3e486b" />
          <stop offset=".42" stopColor="#7784ab" />
          <stop offset=".76" stopColor="#505c82" />
          <stop offset="1" stopColor="#8490b2" />
        </linearGradient>
      </defs>

      <ellipse cx="80" cy="89" rx="60" ry="6" fill="#666b9b" opacity=".14" />
      {/* Legs under the keyboard corners and the tail. */}
      {[[45, 65, 24], [99, 73, 27], [124, 58, 26]].map(([x, y, length]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d={`M-5 0H5L3 5 1.5 ${length}H-1.5L-3 5Z`} fill={`url(#${id}-case)`} />
          <rect x="-1.7" y={length - 2} width="3.4" height="2" rx=".6" fill="#eacaac" />
        </g>
      ))}
      <path d="M74 67V92H81V68M72 93H83" fill="none" stroke="#465071" strokeWidth="2.5" />
      <path d="M74 92l-4 1m8 0-4 1m7-1-3 1" stroke="#eac5a5" strokeWidth="1.6" />

      {/* The treble rim curves inward before sweeping around the tail. */}
      <path fill={`url(#${id}-case)`} stroke="#444d71" d="M39 47 94 41Q133 40 134 46V59C133 63 122 60 120 66Q119 70 94 74L39 63Z" />
      <path fill="#414a6c" stroke="#8b93b9" d="M39 47 92 41C113 39 135 42 134 46S119 47 117 50Q115 54 96 55Z" />
      <path fill="#e6c4b5" d="M48 47Q104 40 123 45L113 48 108 52Z" />

      {/* Raised lid, lit hinge, prop and music desk. */}
      <path fill={`url(#${id}-lid)`} stroke="#404766" strokeWidth="1.4"
        d="M54 44 106 5 121 6C126 7 112 12 116 17S133 18 129 27C124 37 104 42 91 42Z" />
      <path d="M54 44 106 5" stroke="#f7d4ad" strokeWidth="2" />
      <path d="M101 13 117 51" stroke="#3e4365" strokeWidth="2.4" />
      <path d="M102 13 118 50" stroke="#a7a9c5" strokeWidth=".8" />
      <path d="M57 48 61 38Q62 36 65 37L90 40 87 51Z" fill="#aa99af" stroke="#555979" />
      <path d="M63 38 89 41" stroke="#eed0be" />
      <path fill={`url(#${id}-case)`} stroke="#40496b" d="M39 47 98 54V65L34 59Q39 57 39 54Z" />
      <path d="M41 48 96 55" stroke="#adb1d0" />

      {/* Project the keybed and all seven octaves onto the same shallow plane. */}
      <g transform="matrix(1 .13 -.68 .32 41 57)">
        <rect x="-3" width="58" height="15" rx="1" fill="#414969" />
        <rect width="52" height="15" fill="#fff8eb" />
        {Array.from({ length: 51 }, (_, i) => (
          <path key={i} d={`M${i + 1} 0v15`} stroke="#9594aa" strokeWidth=".24" />
        ))}
        <path d="M1 0v9" stroke="#323952" strokeWidth=".7" />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} transform={`translate(${2 + i * 7} 0)`} d="M1 0v9M2 0v9M4 0v9M5 0v9M6 0v9" stroke="#323952" strokeWidth=".68" />
        ))}
      </g>
      <path d="M28 62 86 69Q98 68 98 57L102 56V69L92 75 28 67Z" fill={`url(#${id}-case)`} stroke="#434b6d" />
      <path d="M29 62 86 69" stroke="#c4c5d7" />

      {/* Upholstered bench, parallel to the front of the keyboard. */}
      <g stroke="#424866" strokeLinejoin="round">
        <path d="M26 83 27 98M36 81 37 95M51 87 51 101M61 84 61 98" strokeWidth="2.5" />
        <path d="M24 80 61 82V86L51 89 24 85Z" fill="#555e85" />
        <path d="M24 80Q23 78 34 76L59 79Q65 81 52 84L25 81Z" fill="#9094b8" />
        <path d="M26 80 51 83" stroke="#ccc9dc" />
      </g>
    </g>
  )
}

function VideoEditing() {
  return (
    <>
      <rect x="17" y="13" width="122" height="79" rx="7" fill="#596b89" opacity=".23" />
      <rect x="17" y="10" width="122" height="78" rx="7" fill="#424e75" stroke="#787fa5" />
      <rect x="22" y="15" width="30" height="36" rx="3" fill="#323c60" />
      {[22, 32, 42].map(y => (
        <g key={y}><circle cx="28" cy={y} r="2" fill="#a7ace3" />
          <path d={`M34 ${y}h13`} stroke="#7682aa" strokeWidth="2" /></g>
      ))}
      <rect x="56" y="15" width="78" height="36" rx="3" fill="#aebfe7" />
      <path d="M56 45 76 28Q79 26 82 29L101 45 118 32 134 44V50H56Z" fill="#8499c9" />
      <path d="M89 24V43L104 33.5Z" fill="#fffdf5" />
      <path d="M22 55H134" stroke="#8791bb" />
      <rect x="22" y="59" width="112" height="24" rx="3" fill="#313b60" />
      <path d="M28 65H34M28 76H34" stroke="#8591b5" strokeWidth="3" />
      <rect x="40" y="62" width="34" height="7" rx="1.5" fill="#a4a1df" />
      <rect x="76" y="62" width="38" height="7" rx="1.5" fill="#dfb9da" />
      <rect x="49" y="73" width="80" height="7" rx="1.5" fill="#93cbd8" />
      <path d="M87 57H95L91 62V84" stroke="#fff4e7" fill="#fff4e7" />
    </>
  )
}

function Shield() {
  const id = useId()
  return (
    <>
      <defs>
        <radialGradient id={id} cx=".3" cy=".2" r=".85">
          <stop stopColor="#fff" stopOpacity=".4" /><stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#413958" stopOpacity=".24" />
        </radialGradient>
      </defs>
      <ellipse cx="80" cy="91" rx="33" ry="4" fill="#94677e" opacity=".18" />
      <g transform="translate(78 50)">
        <circle cy="2" r="41" fill="#965971" />
        <circle r="41" fill="#c36e86" stroke="#fff0eb" />
        <circle r="33" fill="#fff5e9" />
        <circle r="25" fill="#c36e86" />
        <circle r="19" fill="#586f98" />
        <path d="M0-17 5-5 17-5 7 3 10 14 0 8-10 14-7 3-17-5-5-5Z" fill="#fffdf5" />
        <path d="M0 0 0-17 5-5 17-5 0 0 10 14 0 8-10 14Z" fill="#dcddea" />
        <circle r="41" fill={`url(#${id})`} />
      </g>
    </>
  )
}

function Saber() {
  const id = useId()
  return (
    <>
      <defs>
        <filter id={id + '-halo'} filterUnits="userSpaceOnUse" x="-45" y="-25" width="130" height="50">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <linearGradient id={id} x2="0" y2="100%">
          <stop stopColor="#363e61" /><stop offset=".42" stopColor="#c6d7ee" /><stop offset="1" stopColor="#354062" />
        </linearGradient>
      </defs>
      <Star x={37} y={23} /><Star x={124} y={70} size={.7} /><Star x={66} y={13} size={.4} />
      <circle cx="98" cy="81" r="1" fill="white" /><circle cx="21" cy="48" r="1.5" fill="white" />
      <g transform="translate(78 51) rotate(-39)">
        <g strokeLinecap="round">
          <path d="M-23 0H57" stroke="#55b9ff" strokeWidth="20" opacity=".8" filter={`url(#${id}-halo)`} />
          <path d="M-23 0H57" stroke="#74daff" strokeWidth="11" opacity=".7" />
          <path d="M-23 0H57" stroke="#f3ffff" strokeWidth="7" />
        </g>
        <rect x="-61" y="-5" width="39" height="10" rx="2" fill={`url(#${id})`} stroke="#445072" />
        <path d="M-55-5V5M-50-5V5M-45-5V5M-40-5V5M-28-5V5" stroke="#354160" strokeWidth="3" />
        <rect x="-25" y="-7" width="6" height="14" rx="1" fill={`url(#${id})`} stroke="#485781" />
        <circle cx="-34" r="2" fill="#f4b1a9" stroke="#535b7b" />
      </g>
    </>
  )
}

const hobbies = [
  { label: 'Piano', Art: Piano, background: '#dcddeb' },
  { label: 'Dancing', Art: Dancing, background: '#e3ddef' },
  { label: 'Video editing', Art: VideoEditing, background: '#dce5eb' },
  { label: 'Marvel', Art: Shield, background: '#ead4dc' },
  { label: 'Star Wars', Art: Saber, background: '#9fbbe0' },
]

export default function HobbyArt() {
  const id = useId()
  return (
    <ul className="about-hobbies">
      {hobbies.map(({ label, Art, background }, index) => (
        <li key={label}>
          <svg aria-hidden="true" viewBox="0 0 156 102" style={{ backgroundColor: background }}>
            <defs>
              <linearGradient id={`${id}-${index}`} x2="80%" y2="100%">
                <stop stopColor="#939ad2" stopOpacity=".35" />
                <stop offset="1" stopColor="white" stopOpacity=".18" />
              </linearGradient>
            </defs>
            <rect width="156" height="102" fill={`url(#${id}-${index})`} />
            <Art />
          </svg>
          {label}
        </li>
      ))}
    </ul>
  )
}
