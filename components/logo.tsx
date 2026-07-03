interface LogoProps {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <span
      className={`inline-flex select-none items-baseline font-bold leading-none tracking-[0.18em] text-foreground ${className ?? ''}`}
    >
      FI<span className="text-primary">X</span>IO
    </span>
  )
}
