interface Props {
  axles?: number
  load?: number // 0..1 how full the bed looks
}

/** Side-view lorry facing right. Origin is the ground line, left edge of the bed. */
export default function LorryShape({ axles = 2, load = 0.8 }: Props) {
  const bed = 70 + axles * 22
  const cabX = bed + 5
  const rear = Array.from({ length: axles - 1 }, (_, i) => 22 + i * 30)
  const wheels = [...rear, cabX + 22]
  const h = 34 * load
  return (
    <g>
      {/* chassis */}
      <rect x="0" y="-26" width={cabX + 48} height="8" fill="#1D1A15" />
      {/* bed */}
      <path d={`M0 -26 L0 -62 L${bed} -62 L${bed} -26 Z`} fill="#B34A27" stroke="#1D1A15" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={`M0 -62 L${bed * 0.08} ${-62 - h * 0.55} L${bed * 0.35} ${-62 - h} L${bed * 0.62} ${-62 - h * 0.8} L${bed * 0.93} ${-62 - h * 0.45} L${bed} -62 Z`} fill="#D29A36" stroke="#1D1A15" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={`M6 -50 H${bed - 6} M6 -40 H${bed - 6}`} stroke="#1D1A15" strokeOpacity=".35" strokeWidth="2" />
      {/* cab */}
      <path d={`M${cabX} -26 V-66 H${cabX + 26} L${cabX + 46} -44 V-26 Z`} fill="#F7F1E3" stroke="#1D1A15" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={`M${cabX + 8} -58 H${cabX + 24} L${cabX + 38} -44 H${cabX + 8} Z`} fill="#1D1A15" fillOpacity=".78" />
      {/* wheels */}
      {wheels.map((x, i) => (
        <g key={i} transform={`translate(${x} -13)`}>
          <circle r="13" fill="#1D1A15" />
          <circle r="5.5" fill="#F7F1E3" />
          <g className="wheel-hub">
            <path d="M-5 0 H5 M0 -5 V5" stroke="#1D1A15" strokeWidth="2" />
          </g>
        </g>
      ))}
    </g>
  )
}
