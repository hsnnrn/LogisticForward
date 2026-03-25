import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts'

interface Props {
  data: { month: string; revenue: number }[]
  color?: string
}

export function SparklineChart({ data, color = '#4F6BF5' }: Props) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <Tooltip
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null
            return (
              <div className="rounded-lg border border-white/10 bg-[#1A1A24] px-2 py-1 text-[10px] text-[#F1F1F3]">
                ₺{payload[0].value?.toLocaleString('tr-TR')}
              </div>
            )
          }}
        />
        <Line
          type="monotone"
          dataKey="revenue"
          stroke={color}
          strokeWidth={1.5}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
