import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import styles from './CategoryBarChart.module.css'

const COLORS = ['#aa3bff', '#c084fc', '#e0aaff', '#7c3aed', '#a78bfa', '#f0abfc', '#d8b4fe']

function CategoryBarChart({ data, limit }) {
  const chartData = limit ? data.slice(0, limit) : data

  if (chartData.length === 0) {
    return <p className={styles.empty}>No spending yet this month.</p>
  }

  return (
    <div className={styles.chart}>
      <ResponsiveContainer width="100%" height={Math.max(160, chartData.length * 36)}>
        <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 24, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
          <XAxis type="number" stroke="var(--text)" fontSize={12} tickFormatter={(v) => `$${v}`} />
          <YAxis type="category" dataKey="name" stroke="var(--text)" fontSize={12} width={100} />
          <Tooltip
            formatter={(value) => [`$${Number(value).toFixed(2)}`, 'Spent']}
            contentStyle={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 6 }}
            labelStyle={{ color: 'var(--text-h)' }}
          />
          <Bar dataKey="actual" radius={[0, 4, 4, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={entry.id} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CategoryBarChart
