const Roda = ({ cx }) => (
  <g className="roda">
    <circle cx={cx} cy="136" r="26" fill="#0E1012" stroke="#0E1012" strokeWidth="6" />
    <circle cx={cx} cy="136" r="17" fill="none" stroke="#A9AFB5" strokeWidth="3" />
    {[0, 60, 120].map((sudut) => (
      <path key={sudut} d={`M${cx - 17} 136h34`} stroke="#A9AFB5" strokeWidth="3" transform={`rotate(${sudut} ${cx} 136)`} />
    ))}
  </g>
)

export default function Pengendara() {
  return (
    <svg className="pengendara" viewBox="0 0 230 168" aria-hidden="true">
      <path d="M192 84l38-8v44z" fill="#FFE2AA" opacity=".55" />
      <Roda cx={46} />
      <Roda cx={178} />
      {/* bodi */}
      <path d="M46 136l34-14h40" fill="none" stroke="#6B7178" strokeWidth="9" strokeLinecap="round" />
      <path d="M178 136L160 70" stroke="#6B7178" strokeWidth="8" strokeLinecap="round" />
      <path d="M14 84q30-8 90 0l12 30h28l10-44 14-10 10 26-14 42q-3 8-12 8H84q-6-26-32-26-14 0-22 8z" fill="#FF6600" />
      <path d="M30 82q8-10 26-8l50 4q6 1 4 8l-80-1z" fill="#0E1012" />
      <path d="M160 114q18-14 36 2l-6 6q-12-10-26-1z" fill="#FF6600" />
      <path d="M170 66l16 6 4 16-16 2z" fill="#FFF4DC" />
      <path d="M12 84l8-2v10l-8 2z" fill="#E11D1D" />
      <path d="M158 62l-10-10" stroke="#0E1012" strokeWidth="6" strokeLinecap="round" />
      {/* pengendara */}
      <path d="M78 72l44 6 4 32h12" fill="none" stroke="#4A515A" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M76 70q0-26 20-34" fill="none" stroke="#1E4D3B" strokeWidth="26" strokeLinecap="round" />
      <path d="M98 38l20 22 30-8" fill="none" stroke="#28654E" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="106" cy="15" r="15" fill="#F4F5F3" />
      <path d="M108 9h13q1 7-2 12h-9q-4-6-2-12z" fill="#0E1012" />
    </svg>
  )
}
