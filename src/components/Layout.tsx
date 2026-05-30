import { Outlet } from 'react-router-dom'
import Menu from './Menu'
import './Layout.css'

export default function Layout() {
  return (
    <div className="layout">
      <Menu />
      <main className="layout-content">
        <Outlet />
      </main>
    </div>
  )
}
