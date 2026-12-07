export function AnatomyDiagram({ layer }) {
  if (layer === 3) return <svg viewBox="0 0 700 400" aria-hidden="true"><g stroke="#42594a" strokeWidth="3" fill="#ced6bc"><path d="M327 138Q366 120 410 150L406 208 425 283Q351 307 266 275L290 202z"/><path d="M514 159C553 131 612 150 624 198S620 286 571 304 497 275 494 235 488 183 514 159Z"/></g><path d="M528 233 557 181 584 251 560 267z" fill="#829c7c"/><path d="M307 165q49-21 104-6" fill="none" stroke="#9b6c4d" strokeWidth="8"/><path d="M288 245q68 23 127 9" fill="none" stroke="#a2ae92" strokeWidth="3"/></svg>
  return <svg viewBox="0 0 700 400" aria-hidden="true">
    <path d="M79 372H628" stroke="#aab5a1" strokeDasharray="4 5"/>
    <g stroke="#536858" strokeWidth="2.4" strokeLinejoin="round">
      <path d="M292 203l35 17-12 51-12 51 6 32-8 17h-23l7-19 1-62-2-44zM516 205l39 2 7 52-25 23 2 63 11 18-8 8h-22l3-24-9-64 11-28z" fill="#aebda3"/>
      <path d="M565 135q47 2 62 41 14 36 8 91-4 23 1 56-30-22-28-59 1-65-37-91z" fill="#91a489"/>
      <path d="M178 55l-7-30 15 14 7 16 12-35 8 16-1 28q29 29 49 41l43 16q51 16 103 19 46 0 89-7 42-18 71 9 18 25 8 49-9 28-32 52l32 43-5 27-9 37 8 21h-31l2-22 10-49-35-43q-23-17-34-47-60 23-121 16-18 0-48-12l-5 45-16 39 2 40 11 23h-29l-4-21-5-51 7-47-8-49q-23-20-31-44l-31-33-28-42-18 21-31 12-17 16-24 5-16-11 3-15 41-41 12-23 22-13z" fill="#ced6bc"/>
      <path d="M205 61q33 53 94 61-32 5-51-6-36-17-56-46z" fill="#97a78d" stroke="none"/>
      <path d="M150 84q8-6 15 0M87 121l11-3M107 135q12-1 22-9M180 107q21 38 53 56M260 196q20 22 45 16M510 154q-24 23-19 55M539 230q16-19 23-43" fill="none"/>
      <circle cx="157" cy="85" r="3" fill="#385342"/>
    </g>
    {layer === 1 && <g fill="none" stroke="#f6f5e8" strokeWidth="7" strokeLinecap="round"><path d="M113 111 157 76 184 67 197 82 157 99zM188 72q50 67 125 74 79 12 167 0l49 17 31 15M256 151l13 58 24 38-13 50 7 54M509 155l51 15-25 48 28 75-12 63"/>{[0,1,2,3,4].map(n => <path key={n} d={`M${310+n*22} 149q42 25 14 64`} />)}</g>}
    {layer === 2 && <g fill="#ac745d" stroke="#744a3c" strokeWidth="2" opacity=".9"><path d="M201 74q49 53 73 55l-30 31q-19-12-43-86zM266 139q42 26 35 67-51 20-54-29zM303 194q72 21 178-4l4 24q-89 30-174 6zM485 153q77-39 84 20-3 31-44 55-33-16-40-75z"/></g>}
    {layer === 4 && <g fill="none" strokeLinecap="round"><path d="M119 113q36-16 62-20 26 47 57 60l102 20" stroke="#8b574a" strokeWidth="7"/><path d="M331 167q20-25 37-3 4 23-21 23-18 0-16-20z" fill="#ad735a"/><path d="M367 195q99-35 91-6t-68 19q-25-6 47-12 26 1 15 19" stroke="#a66f49" strokeWidth="8"/><path d="M475 172q30 33 0 49-12 2-12-19M466 225q-126 25-114-24" stroke="#926347" strokeWidth="12"/></g>}
    {layer === 5 && <g strokeLinecap="round"><path d="M95 113q71-15 91-24 21 38 53 61l86 32" fill="none" stroke="#895c58" strokeWidth="7"/><path d="M316 181q37-41 65-19 25 28 15 42-23 17-74 6z" fill="#b48884" stroke="#895c58" strokeWidth="2"/><path d="M318 180l33 3 19-11m-19 11 14 18" fill="none" stroke="#835653" strokeWidth="4"/></g>}
  </svg>
}
