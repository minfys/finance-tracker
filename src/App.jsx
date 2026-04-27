import './App.css'
import Dashboard from './components/Dashboard'
import Transactions from './components/Transactions'
import BudgetGoals from './components/BudgetGoals'
import Wishlist from './components/Wishlist'

function App() {
  return (
    <div className="app">
      <h1>finance tracker</h1>
      
      <Dashboard />
      <Transactions />
      <BudgetGoals />
      <Wishlist />
    </div>
  )
}

export default App