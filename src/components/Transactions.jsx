import { useState } from 'react'
import styles from './Transactions.module.css'

const initTransaction = {
  type: 'expense',
  name: '',
  amount: '',
  merchant: '',
  category: 'groceries',
  date: new Date().toISOString().slice(0, 10),
}

function Transactions({ transactions, setTransactions }) {

  const [isOpen, setIsOpen] = useState(false)
  const [newTransaction, setNewTransaction] = useState(initTransaction)

  function handleChange(e) {
    setNewTransaction({ ...newTransaction, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const response = await fetch('http://localhost:3001/transactions', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(newTransaction)
    })

    const saved = await response.json()
    setTransactions([newTransaction, ...transactions])
    setIsOpen(false)
    setNewTransaction(initTransaction)
  }

  return (
    <div className={styles.transactions}>
      <h2>Transactions</h2>

      <button onClick={() => setIsOpen(true)}>new +</button>

      {isOpen && (
        <div className={styles.overlay}>
          <div className={styles.modal}>

            <div className={styles.modalHeader}>
              <label>new transaction</label>
              <button className={styles.closeButton} onClick={() => setIsOpen(false)}>x</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className={styles.formRow}>
                <input type="text" name="name" placeholder=" item name" value={newTransaction.name} onChange={handleChange} autoComplete="new-password" />
                <select name="type" value={newTransaction.type} onChange={handleChange}>
                  <option value="" disabled>select transaction type</option>
                  <option value="expense">expense</option>
                  <option value="income">income</option>
                </select>
              </div>
              <label>amount</label>
              <input type="number" step="0.01" name="amount" value={newTransaction.amount} onChange={handleChange} />
              <label>merchant</label>
              <input type="text" name="merchant" placeholder=" merchant name" value={newTransaction.merchant} onChange={handleChange} />

              <div className={styles.formRow}>
                <div className={styles.formField}>
                  <label>category</label>
                  <select name="category" value={newTransaction.category} onChange={handleChange}>
                    <option value="groceries">groceries</option>
                    <option value="utilities">utilities</option>
                    <option value="eating out">eating out</option>
                    <option value="shopping">shopping</option>
                    <option value="entertainment">entertainment</option>
                    <option value="transporation">transportation</option>
                    <option value="other">other</option>
                  </select>
                </div>
                <div className={styles.formField}>
                  <label>date</label>
                  <input type="date" name="date" value={newTransaction.date} onChange={handleChange} />
                </div>
              </div>

              <button className={styles.submitButton} type="submit">save</button>
            </form>
          </div>
        </div >
      )
      }

      {
        transactions.map((transaction) => (
          <div>
            <span>{transaction.date}</span>
            <span>{transaction.name}</span>
            <span>${transaction.amount}</span>
            <span>{transaction.merchant}</span>
            <span>{transaction.category}</span>
          </div>
        ))
      }

    </div >
  )
}

export default Transactions