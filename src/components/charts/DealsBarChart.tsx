import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-white/10 bg-[#1A1A24] p-3 shadow-xl">
      <p className="text-[11px] text-[#8B8B9E] mb-1">{label}. Hafta</p>
      <p className="text-[12px] text-blue-400">{payload[0].value} anlaşma</p>
    </div>
  )
}

interface Props {
  data: { week: string; deals: number }[]
}

export function DealsBarChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 4, right: 8, left: -8, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis
          dataKey="week"
          tick={{ fill: '#8B8B9E', fontSize: 11 }}
          axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#8B8B9E', fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          width={24}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
        <Bar dataKey="deals" radius={[5, 5, 0, 0]}>
          {data.map((_, index) => (
            <Cell key={index} fill={index === data.length - 1 ? '#4F6BF5' : 'rgba(79,107,245,0.4)'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
