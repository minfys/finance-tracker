import {useState, useEffect} from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Dashboard from './components/Dashboard'
import Transactions from './components/Transactions'
import BudgetGoals from './components/BudgetGoals'
import Wishlist from './components/Wishlist'

function App() {
  const [transactions, setTransactions] = useState([])

  useEffect(() => {
  fetch('http://localhost:3001/transactions')
    .then(res => res.json())
    .then(data => setTransactions(data))
  }, [])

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