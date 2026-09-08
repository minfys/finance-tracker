import { useState } from 'react'
import styles from './BudgetGoals.module.css'
import CategoryMeter from './CategoryMeter'
import { currentMonthPrefix } from '../utils/dates'
import { summarizeByCategory } from '../utils/budget'
import { createCategory, updateCategory, deleteCategory } from '../utils/api'

const emptyForm = { name: '', monthly_budget: '' }

function BudgetGoals({ transactions, categories, refreshCategories }) {
  const [editing, setEditing] = useState(null) // category object, or {} for "new"
  const [form, setForm] = useState(emptyForm)

  const monthPrefix = currentMonthPrefix()
  const categorySpend = summarizeByCategory(transactions, categories, monthPrefix)

  function openNew() {
    setForm(emptyForm)
    setEditing({})
  }

  function openEdit(row) {
    setForm({ name: row.name, monthly_budget: row.monthlyBudget ?? '' })
    setEditing(row)
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const payload = {
      name: form.name,
      type: 'expense',
      monthly_budget: form.monthly_budget === '' ? null : Number(form.monthly_budget),
    }
    if (editing.id) {
      await updateCategory(editing.id, payload)
    } else {
      await createCategory(payload)
    }
    await refreshCategories()
    setEditing(null)
  }

  async function handleDelete() {
    await deleteCategory(editing.id)
    await refreshCategories()
    setEditing(null)
  }

  return (
    <div className={styles.budgetGoals}>
      <h2>Budget Goals</h2>

      <button onClick={openNew}>new category +</button>

      <div className={styles.list}>
        {categorySpend.map((row) => (
          <CategoryMeter
            key={row.id}
            name={row.name}
            actual={row.actual}
            monthlyBudget={row.monthlyBudget}
            onEdit={() => openEdit(row)}
          />
        ))}
      </div>

      {editing && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <label>{editing.id ? 'edit category' : 'new category'}</label>
              <button className={styles.closeButton} onClick={() => setEditing(null)}>x</button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} required />

              <label>monthly budget</label>
              <input
                type="number"
                step="0.01"
                name="monthly_budget"
                placeholder="optional"
                value={form.monthly_budget}
                onChange={handleChange}
              />

              <button className={styles.submitButton} type="submit">save</button>
              {editing.id && (
                <button type="button" className={styles.deleteButton} onClick={handleDelete}>
                  delete category
                </button>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default BudgetGoals
