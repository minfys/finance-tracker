const express = require('express')
const cors = require('cors')
const Database = require('better-sqlite3')

const app = express()
app.use(cors())
app.use(express.json())

const db = new Database('starcoin.db')
db.exec(`
  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,
    name TEXT NOT NULL,
    amount REAL NOT NULL,
    merchant TEXT,
    category TEXT,
    date TEXT
  )
`)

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

app.listen(3001, () => {
  console.log('Server running on port 3001')
})