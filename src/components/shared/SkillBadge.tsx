import { cn } from '@/lib/utils'

export function SkillBadge({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'bg-background text-muted-foreground inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs',
        className,
      )}
    >
      {children}
    </span>
  )
}
