import { useState } from 'react'
import styles from './Transactions.module.css'

const initTransaction = {
  type: 'expense',
  name: '',
  amount: '',
  merchant: '',
  category: '',
  date: new Date().toISOString().slice(0, 10),
}

function Transactions({ transactions, setTransactions }) {

  const[isOpen, setIsOpen] = useState(false)
  const [newTransaction, setNewTransaction] = useState(initTransaction)

  function handleChange(e) {
    setNewTransaction({...newTransaction, [e.target.name]: e.target.value})
  }

  function handleSubmit(e){
    e.preventDefault()
    setTransactions([newTransaction, ...transactions])
    setIsOpen(false)
    setNewTransaction(initTransaction)
  }

  return (
    <div className={styles.transactions}>
      <h2>Transactions</h2>

      <button onClick={() => setIsOpen(!isOpen)} >
        {isOpen ? 'x' : 'new +'}
      </button>

      {isOpen && (
        <form onSubmit={handleSubmit} autoComplete="new-password">
          <select name="type" value={newTransaction.type} onChange={handleChange}>
            <option value="" disabled>select transaction type</option>
            <option value="expense">expense</option>
            <option value="income">income</option>
          </select>

          <input type="text" name="name" placeholder="item name" value={newTransaction.name} onChange={handleChange} autoComplete="new-password"/>
          <input type="number" step="0.01" name="amount" value={newTransaction.amount} onChange={handleChange}/>
          <input type="text" name="merchant" placeholder="merchant name" value={newTransaction.merchant} onChange={handleChange} />
          
          <select name="category" value={newTransaction.category} onChange={handleChange}>
            <option value="groceries">groceries</option>
            <option value="eating out">eating out</option>
            <option value="shopping">shopping</option>
            <option value="entertainment">entertainment</option>
          </select>

          <input type="date" name="date" value={newTransaction.date} onChange={handleChange}/>

          <button type="submit">save</button>
        </form>
      )}

    </div>
  )
}

export default Transactions