// Bar heights from the hero "Equalizer" layers in Figma
const BARS = [9, 17, 28, 40, 23, 48, 32, 18, 39, 26, 14, 23, 9]

export default function Equalizer({ color = '#ef5a32', className = '' }: { color?: string; className?: string }) {
  return (
    <span aria-hidden className={`flex h-[48px] items-center gap-[4px] ${className}`}>
      {BARS.map((h, i) => (
        <span
          key={i}
          className="almy-eq-bar block w-[4px] rounded-[2px]"
          style={{ height: h, background: color, animationDelay: `${(i % 5) * -0.17 - i * 0.05}s`, animationDuration: `${0.7 + ((i * 37) % 5) * 0.12}s` }}
        />
      ))}
    </span>
  )
}
