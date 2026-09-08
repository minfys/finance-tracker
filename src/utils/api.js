const BASE_URL = 'http://localhost:3001'

async function request(path, options) {
  const response = await fetch(`${BASE_URL}${path}`, options)
  return response.json()
}

export function getTransactions() {
  return request('/transactions')
}

export function createTransaction(transaction) {
  return request('/transactions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(transaction),
  })
}

export function getCategories() {
  return request('/categories')
}

export function createCategory(category) {
  return request('/categories', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(category),
  })
}

export function updateCategory(id, category) {
  return request(`/categories/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(category),
  })
}

export function deleteCategory(id) {
  return request(`/categories/${id}`, { method: 'DELETE' })
}
