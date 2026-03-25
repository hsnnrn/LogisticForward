import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-white/10 bg-[#1A1A24] p-3 shadow-xl">
      <p className="text-[11px] text-[#8B8B9E] mb-2">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} className="text-[12px]" style={{ color: p.color }}>
          {p.name}: ₺{p.value.toLocaleString('tr-TR')}
        </p>
      ))}
    </div>
  )
}

interface Props {
  data: { month: string; revenue: number; profit: number }[]
}

export function RevenueChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 4, right: 8, left: 8, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis
          dataKey="month"
          tick={{ fill: '#8B8B9E', fontSize: 11 }}
          axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#8B8B9E', fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `₺${(v / 1000).toFixed(0)}k`}
          width={48}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: 11, color: '#8B8B9E' }}
          iconType="circle"
          iconSize={8}
        />
        <Line
          type="monotone"
          dataKey="revenue"
          name="Ciro"
          stroke="#4F6BF5"
          strokeWidth={2}
          dot={{ fill: '#4F6BF5', r: 3 }}
          activeDot={{ r: 5 }}
        />
        <Line
          type="monotone"
          dataKey="profit"
          name="Kâr"
          stroke="#22C55E"
          strokeWidth={2}
          dot={{ fill: '#22C55E', r: 3 }}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
