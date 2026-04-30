import { useState } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'
import Transactions from './components/Transactions'
import BudgetGoals from './components/BudgetGoals'
import Wishlist from './components/Wishlist'

function App() {
  const [transactions, setTransactions] = useState([])
  return (
    <div className="app">
      <h1>finance tracker</h1>

      <Dashboard transactions={transactions} />
      <Transactions transactions={transactions} setTransactions={setTransactions} />
      <BudgetGoals transactions={transactions} />
      <Wishlist />
    </div>
  )
}

export default App