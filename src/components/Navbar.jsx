import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Shield, Sun, Moon, LogOut, LogIn, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

export const Navbar = () => {
  const { isAuth, user, logout } = useAuth()
  const { resolved, toggle } = useTheme()
  const navigate = useNavigate()

  const doLogout = () => { logout(); navigate('/login') }

  return (
    <header
      role="banner"
      className="sticky top-0 z-40 border-b border-[var(--border)]"
      style={{ background: 'color-mix(in srgb, var(--bg-2) 85%, transparent)', backdropFilter: 'blur(16px)' }}
    >
      <div className="cx h-16 flex items-center justify-between gap-3">

        {/* Logo */}
        <Link to="/" aria-label="HashGuard — Accueil" className="flex items-center gap-2 shrink-0 min-h-[44px] min-w-[44px]">
          <div className="w-8 h-8 rounded-[var(--r-sm)] bg-[var(--accent-ghost)] border border-[var(--accent)]/30
            flex items-center justify-center" style={{minHeight:'unset',minWidth:'unset'}}>
            <Shield size={16} className="text-[var(--accent)]" />
          </div>
          <span className="font-bold t-body tracking-tight hidden sm:block">
            Hash<span className="text-[var(--accent)]">Guard</span>
          </span>
        </Link>

        {/* Desktop nav links — hidden on mobile (bottom nav handles it) */}
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-1">
          {[
            { to: '/upload',    label: 'Upload' },
            { to: '/verify',   label: 'Vérifier' },
            { to: '/dashboard', label: 'Fichiers' },
          ].map(({ to, label }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) => `nav-lnk ${isActive ? 'active' : ''}`}>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label={`Basculer vers le thème ${resolved === 'dark' ? 'clair' : 'sombre'}`}
            className="btn btn-ghost px-2.5 py-2"
          >
            {resolved === 'dark'
              ? <Sun  size={16} aria-hidden="true" />
              : <Moon size={16} aria-hidden="true" />
            }
          </button>

          {isAuth ? (
            <>
              <span className="hidden lg:flex items-center gap-1.5 t-xs text-[var(--txt-3)] font-mono max-w-[10rem] truncate">
                <User size={12} aria-hidden="true" />{user?.email}
              </span>
              <button onClick={doLogout} aria-label="Se déconnecter"
                className="btn btn-ghost px-2.5 py-2 text-[var(--err)] border-[var(--err-border)]
                  hover:bg-[var(--err-ghost)]">
                <LogOut size={16} aria-hidden="true" />
                <span className="hidden sm:inline t-sm">Déconnexion</span>
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary px-4 py-2">
              <LogIn size={15} aria-hidden="true" />
              <span className="t-sm">Connexion</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
