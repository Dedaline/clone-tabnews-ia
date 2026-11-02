export default function Home() {
  return (
    <>
      <svg className="rosa" viewBox="0 0 200 300" aria-hidden="true">
        {/* caule */}
        <path d="M100 150 C 95 200, 105 240, 98 300" stroke="#2e7d32" strokeWidth="6" fill="none" />
        {/* folhas */}
        <path d="M99 210 C 70 190, 45 200, 35 215 C 60 225, 85 222, 99 210 Z" fill="#388e3c" />
        <path d="M101 245 C 130 225, 155 235, 165 250 C 140 260, 115 257, 101 245 Z" fill="#388e3c" />
        {/* pétalas externas */}
        <path d="M100 160 C 40 160, 30 90, 60 70 C 70 110, 90 130, 100 160 Z" fill="#a50f1f" />
        <path d="M100 160 C 160 160, 170 90, 140 70 C 130 110, 110 130, 100 160 Z" fill="#a50f1f" />
        {/* corpo da rosa */}
        <path d="M55 85 C 55 40, 145 40, 145 85 C 145 135, 55 135, 55 85 Z" fill="#d0142c" />
        {/* pétalas internas */}
        <path d="M70 80 C 75 50, 125 50, 130 80 C 120 65, 80 65, 70 80 Z" fill="#8b0a1a" />
        <path d="M75 95 C 80 70, 120 70, 125 95 C 115 120, 85 120, 75 95 Z" fill="#b3112a" />
        <path d="M88 88 C 90 75, 110 75, 112 88 C 108 100, 92 100, 88 88 Z" fill="#7a0816" />
      </svg>

      <h1>Neguinha, como eu consigo o QR-CODE?</h1>
    </>
  );
}
