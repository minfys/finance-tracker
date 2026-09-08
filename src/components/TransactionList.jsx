import styles from './TransactionList.module.css'

function TransactionList({ transactions }) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Date</th>
          <th>Name</th>
          <th className={styles.amountCol}>Amount</th>
          <th>Merchant</th>
          <th>Category</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((transaction, index) => (
          <tr key={transaction.id ?? index}>
            <td>{transaction.date}</td>
            <td>{transaction.name}</td>
            <td className={`${styles.amountCol} ${transaction.type === 'income' ? styles.income : ''}`}>
              {transaction.type === 'income' ? '+' : '-'}${Number(transaction.amount).toFixed(2)}
            </td>
            <td>{transaction.merchant}</td>
            <td>{transaction.category}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default TransactionList
