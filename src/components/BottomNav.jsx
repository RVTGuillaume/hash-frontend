import { NavLink } from 'react-router-dom'
import { Home, Upload, Search, LayoutGrid } from 'lucide-react'

const TABS = [
  { to: '/',          label: 'Accueil', icon: Home },
  { to: '/upload',    label: 'Upload',  icon: Upload },
  { to: '/verify',   label: 'Vérifier',icon: Search },
  { to: '/dashboard', label: 'Fichiers',icon: LayoutGrid },
]

export const BottomNav = () => (
  <nav
    aria-label="Navigation mobile"
    className="bot-nav md:hidden"
    role="navigation"
  >
    {TABS.map(({ to, label, icon: Icon }) => (
      <NavLink
        key={to}
        to={to}
        end={to === '/'}
        className={({ isActive }) => `bot-nav-item ${isActive ? 'active' : ''}`}
        aria-label={label}
      >
        <Icon size={22} aria-hidden="true" />
        <span>{label}</span>
      </NavLink>
    ))}
  </nav>
)
