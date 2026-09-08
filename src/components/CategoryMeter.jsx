import styles from './CategoryMeter.module.css'

function CategoryMeter({ name, actual, monthlyBudget, onEdit }) {
  const hasBudget = typeof monthlyBudget === 'number' && monthlyBudget > 0
  const percent = hasBudget ? Math.min(100, (actual / monthlyBudget) * 100) : 0
  const overBudget = hasBudget && actual > monthlyBudget

  return (
    <div className={styles.meter}>
      <div className={styles.header}>
        <span className={styles.name}>{name}</span>
        <span className={overBudget ? styles.amountsCritical : styles.amounts}>
          ${actual.toFixed(2)}{hasBudget ? ` / $${monthlyBudget.toFixed(2)}` : ''}
        </span>
        <button className={styles.editButton} onClick={onEdit}>edit</button>
      </div>
      <div className={styles.track}>
        {hasBudget && (
          <div
            className={overBudget ? styles.fillCritical : styles.fill}
            style={{ width: `${percent}%` }}
          />
        )}
      </div>
      {!hasBudget && <span className={styles.noBudget}>no budget set</span>}
    </div>
  )
}

export default CategoryMeter
