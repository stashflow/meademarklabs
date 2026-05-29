import { cn } from '../lib/utils'

type FeatureIconProps = {
  src: string
  label: string
  className?: string
}

export function FeatureIcon({ src, label, className }: FeatureIconProps) {
  return (
    <span
      className={cn(
        'relative inline-flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-md border border-white/10 bg-[#0D1015]',
        className,
      )}
    >
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="size-14 object-contain"
      />
      <span className="sr-only">{label}</span>
    </span>
  )
}
