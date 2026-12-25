import { Link, NavLink, Outlet } from 'react-router-dom'
import s from './Layout.module.css'

const links = [['/', 'Лента'], ['/create', 'Подать объявление'], ['/favorites', 'Избранное и мои']]

export default function Layout() {
  return (
    <div className={s.layout}>
      <header className={s.header}>
        <Link to="/" className={s.logo}>Доска объявлений</Link>
        <nav className={s.nav}>
          {links.map(([to, text]) => (
            <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? s.active : '')}>{text}</NavLink>
          ))}
        </nav>
      </header>
      <aside className={s.sidebar}>
        <h2>Безопасная сделка</h2>
        <p>Осмотрите вещь до оплаты и не переводите предоплату незнакомцам.</p>
      </aside>
      <main className={s.main}><Outlet /></main>
      <footer className={s.footer}>Учебный проект, React + Vite</footer>
    </div>
  )
}
