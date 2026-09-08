import {useState, useEffect, useCallback} from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Nav from './components/Nav'
import Dashboard from './components/Dashboard'
import Transactions from './components/Transactions'
import BudgetGoals from './components/BudgetGoals'
import Wishlist from './components/Wishlist'
import { getTransactions, getCategories } from './utils/api'

function App() {
  const [transactions, setTransactions] = useState([])
  const [categories, setCategories] = useState([])

  const refreshCategories = useCallback(() => {
    getCategories().then(setCategories)
  }, [])

  useEffect(() => {
    getTransactions().then(setTransactions)
    refreshCategories()
  }, [refreshCategories])

  return (
    <div className="app">
      <h1>finance tracker</h1>

      <Nav />

      <Routes>
        <Route path="/" element={<Dashboard transactions={transactions} categories={categories} />} />
        <Route path="/transactions" element={<Transactions transactions={transactions} setTransactions={setTransactions} />} />
        <Route path="/budget" element={<BudgetGoals transactions={transactions} categories={categories} refreshCategories={refreshCategories} />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>
    </div>
  )
}

export default App