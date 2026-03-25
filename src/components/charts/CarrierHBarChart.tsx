import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-white/10 bg-[#1A1A24] p-3 shadow-xl">
      <p className="text-[11px] text-[#8B8B9E] mb-1">{payload[0].payload.name}</p>
      <p className="text-[12px] text-green-400">{payload[0].value} anlaşma</p>
    </div>
  )
}

interface Props {
  data: { name: string; volume: number }[]
}

export function CarrierHBarChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        layout="vertical"
        data={data}
        margin={{ top: 4, right: 8, left: 8, bottom: 4 }}
      >
        <XAxis type="number" tick={{ fill: '#8B8B9E', fontSize: 10 }} axisLine={false} tickLine={false} />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fill: '#8B8B9E', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={110}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
        <Bar dataKey="volume" radius={[0, 5, 5, 0]}>
          {data.map((_, i) => (
            <Cell key={i} fill={`rgba(34,197,94,${0.8 - i * 0.12})`} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
