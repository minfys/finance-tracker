import { isInMonth } from './dates'

export function summarizeIncomeExpense(transactions, monthPrefix) {
  const monthly = transactions.filter((t) => isInMonth(t.date, monthPrefix))
  const income = monthly
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0)
  const expenses = monthly
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0)
  return { income, expenses, net: income - expenses }
}

// One row per expense category: how much was actually spent this month vs its monthly_budget.
export function summarizeByCategory(transactions, categories, monthPrefix) {
  const monthlyExpenses = transactions.filter(
    (t) => t.type === 'expense' && isInMonth(t.date, monthPrefix)
  )

  return categories
    .filter((c) => c.type === 'expense')
    .map((category) => {
      const actual = monthlyExpenses
        .filter((t) => (t.category || '').toLowerCase() === category.name.toLowerCase())
        .reduce((sum, t) => sum + Number(t.amount), 0)
      return {
        id: category.id,
        name: category.name,
        monthlyBudget: category.monthly_budget,
        actual,
      }
    })
    .sort((a, b) => b.actual - a.actual)
}
