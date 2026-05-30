import { NavLink } from 'react-router-dom'
import './Menu.css'

export default function Menu() {
  return (
    <nav className="menu">
      <div className="menu-brand"><NavLink className="menu-brand" to="/">🧱 Brick Lister</NavLink></div>
      <ul className="menu-links">
        <li>
          <NavLink to="/sets" className={({ isActive }) => isActive ? 'active' : ''}>
            Zestawy (sets)
          </NavLink>
        </li>
        <li>
          <NavLink to="/parts" className={({ isActive }) => isActive ? 'active' : ''}>
            Części (parts)
          </NavLink>
        </li>
        <li>
          <NavLink to="/help" className={({ isActive }) => isActive ? 'active' : ''}>
            Pomoc (help)
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}
