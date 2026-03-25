import clsx from 'clsx'

interface Props {
  score: number
}

export function MatchScoreBadge({ score }: Props) {
  const color =
    score >= 90
      ? 'bg-green-500/15 text-green-400 border-green-500/25'
      : score >= 70
      ? 'bg-blue-500/15 text-blue-400 border-blue-500/25'
      : 'bg-amber-500/15 text-amber-400 border-amber-500/25'

  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold',
        color
      )}
    >
      {score}% uyum
    </span>
  )
}
