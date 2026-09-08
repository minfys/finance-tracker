import { NavLink } from 'react-router-dom'
import styles from './Nav.module.css'

function Nav() {
  return (
    <nav className={styles.nav}>
      <NavLink to="/" end className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>
        Dashboard
      </NavLink>
      <NavLink to="/transactions" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>
        Transactions
      </NavLink>
      <NavLink to="/budget" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>
        Budget Goals
      </NavLink>
      <NavLink to="/wishlist" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>
        Wishlist
      </NavLink>
    </nav>
  )
}

export default Nav
