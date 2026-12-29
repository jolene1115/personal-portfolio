import { useId } from 'react'

// Local coordinates put the optical center of every symbol at (0, 0).
const symbols = {
  About: (
    <>
      <circle cy="-10" r="7.5" />
      <path d="M-15 17.5v-6C-15 4 -10 1 0 1S15 4 15 11.5v6" />
    </>
  ),
  Projects: <path d="M-7-12 -17.5 0 -7 12M7-12 17.5 0 7 12M4-16-4 16" />,
  Experience: (
    <>
      <rect x="-17" y="-9" width="34" height="26" rx="5" />
      <path d="M-7-9v-8H7v8M-17 2h34M-4 2v4h8V2" />
    </>
  ),
  Extracurriculars: (
    <>
      <circle r="17.25" />
      <path d="M7.5-7.5 4 4 -7.5 7.5 -4-4Z" />
    </>
  ),
}

export type FolderName = keyof typeof symbols

export function FolderSymbol({ name }: { name: FolderName }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {symbols[name]}
    </g>
  )
}

export default function FolderIcon({ name }: { name: FolderName }) {
  const id = useId()

  return (
    <svg className="folder-icon" viewBox="0 0 120 100" aria-hidden="true">
      <defs>
        <linearGradient id={id + '-back'} x2="100%" y2="35%">
          <stop stopColor="#E0E8F6" />
          <stop offset=".65" stopColor="#D1D9EF" />
          <stop offset="1" stopColor="#DFE1F1" />
        </linearGradient>
        <linearGradient id={id + '-front'} x2="18%" y2="100%">
          <stop stopColor="#F7F7FA" />
          <stop offset="1" stopColor="#E9EFF8" />
        </linearGradient>
      </defs>
      <g stroke="white" strokeOpacity=".82" strokeWidth="1.35" strokeLinejoin="round">
        <path
          fill={`url(#${id}-back)`} fillOpacity=".95"
          vectorEffect="non-scaling-stroke"
          d="M1 35V14Q1 1 14 1H35C40 1 43 4 46 8L53 16H106Q119 16 119 29V35"
        />
        <path
          fill={`url(#${id}-front)`} fillOpacity=".92"
          vectorEffect="non-scaling-stroke"
          d="M1 37Q1 25 13 25H107Q119 25 119 37V87Q119 99 107 99H13Q1 99 1 87Z"
        />
      </g>
      <g transform="translate(60 62)">
        <FolderSymbol name={name} />
      </g>
    </svg>
  )
}
