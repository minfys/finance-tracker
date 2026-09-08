const express = require('express')
const cors = require('cors')
const { db } = require('./db')

const app = express()
app.use(cors())
app.use(express.json())

db.exec(`
  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,
    name TEXT NOT NULL,
    amount REAL NOT NULL,
    merchant TEXT,
    category TEXT,
    date TEXT
  );

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE COLLATE NOCASE,
    type TEXT NOT NULL CHECK (type IN ('income','expense')),
    monthly_budget REAL
  );
`)

const DEFAULT_CATEGORIES = [
  ['Groceries', 'expense', 400],
  ['Utilities', 'expense', 200],
  ['Eating Out', 'expense', 150],
  ['Shopping', 'expense', 150],
  ['Entertainment', 'expense', 75],
  ['Transportation', 'expense', 120],
  ['Other', 'expense', 100],
  ['Income', 'income', null],
]
const insertDefaultCategory = db.prepare(
  'INSERT OR IGNORE INTO categories (name, type, monthly_budget) VALUES (?, ?, ?)'
)
db.transaction(() => {
  for (const row of DEFAULT_CATEGORIES) insertDefaultCategory.run(...row)
})()

app.get('/transactions', (req, res) => {
  const transactions = db.prepare('SELECT * FROM transactions ORDER BY date DESC').all()
  res.json(transactions)
})

app.post('/transactions', (req, res) => {
  const { type, name, amount, merchant, category, date } = req.body
  const result = db.prepare(`
    INSERT INTO transactions (type, name, amount, merchant, category, date)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(type, name, amount, merchant, category, date)
  res.json({ id: result.lastInsertRowid, type, name, amount, merchant, category, date })
})

app.get('/categories', (req, res) => {
  const categories = db.prepare('SELECT * FROM categories ORDER BY name').all()
  res.json(categories)
})

app.post('/categories', (req, res) => {
  const { name, type, monthly_budget } = req.body
  const result = db.prepare(`
    INSERT INTO categories (name, type, monthly_budget) VALUES (?, ?, ?)
  `).run(name, type, monthly_budget ?? null)
  res.json({ id: result.lastInsertRowid, name, type, monthly_budget: monthly_budget ?? null })
})

app.put('/categories/:id', (req, res) => {
  const { name, type, monthly_budget } = req.body
  db.prepare(`
    UPDATE categories SET name = ?, type = ?, monthly_budget = ? WHERE id = ?
  `).run(name, type, monthly_budget ?? null, req.params.id)
  res.json({ id: Number(req.params.id), name, type, monthly_budget: monthly_budget ?? null })
})

app.delete('/categories/:id', (req, res) => {
  db.prepare('DELETE FROM categories WHERE id = ?').run(req.params.id)
  res.json({ id: Number(req.params.id) })
})

app.listen(3001, () => {
  console.log('Server running on port 3001')
})