import styles from './Dashboard.module.css'
import TransactionList from './TransactionList'
import CategoryBarChart from './CategoryBarChart'
import { currentMonthPrefix } from '../utils/dates'
import { summarizeIncomeExpense, summarizeByCategory } from '../utils/budget'

function Dashboard({ transactions, categories }) {
  const monthPrefix = currentMonthPrefix()
  const { income, expenses, net } = summarizeIncomeExpense(transactions, monthPrefix)
  const categorySpend = summarizeByCategory(transactions, categories, monthPrefix)
  const recent = transactions.slice(0, 5)

  return (
    <div className={styles.dashboard}>
      <h2>Dashboard</h2>

      <div className={styles.kpiRow}>
        <div className={styles.kpi}>
          <span className={styles.kpiLabel}>Income</span>
          <span className={styles.kpiValueGood}>${income.toFixed(2)}</span>
        </div>
        <div className={styles.kpi}>
          <span className={styles.kpiLabel}>Expenses</span>
          <span className={styles.kpiValue}>${expenses.toFixed(2)}</span>
        </div>
        <div className={styles.kpi}>
          <span className={styles.kpiLabel}>Net</span>
          <span className={net >= 0 ? styles.kpiValueGood : styles.kpiValueCritical}>
            ${net.toFixed(2)}
          </span>
        </div>
      </div>

      <div className={styles.section}>
        <h3>Top Categories This Month</h3>
        <CategoryBarChart data={categorySpend} limit={5} />
      </div>

      <div className={styles.section}>
        <h3>Recent Transactions</h3>
        <TransactionList transactions={recent} />
      </div>
    </div>
  )
}

export default Dashboard
