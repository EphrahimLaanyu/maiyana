export function BeadLine({ light = false }: { light?: boolean }) {
  return <div className={`bead-line ${light ? "bead-line-light" : ""}`} aria-hidden="true">
    {Array.from({ length: 17 }).map((_, i) => <i key={i} />)}
  </div>;
}

export function SunMark() {
  return <svg className="sun-mark" viewBox="0 0 200 200" aria-hidden="true">
    <circle cx="100" cy="100" r="43" fill="none" />
    {Array.from({length:20}).map((_,i)=><line key={i} x1="100" y1="19" x2="100" y2="39" transform={`rotate(${i*18} 100 100)`}/>) }
  </svg>;
}

export function AnimalTrack() {
  return <svg className="animal-track" viewBox="0 0 90 130" aria-hidden="true"><path d="M45 116C24 103 20 82 45 73c25 9 21 30 0 43Z"/><ellipse cx="19" cy="61" rx="10" ry="15" transform="rotate(-26 19 61)"/><ellipse cx="71" cy="61" rx="10" ry="15" transform="rotate(26 71 61)"/><ellipse cx="32" cy="28" rx="10" ry="16" transform="rotate(-10 32 28)"/><ellipse cx="58" cy="28" rx="10" ry="16" transform="rotate(10 58 28)"/></svg>
}
