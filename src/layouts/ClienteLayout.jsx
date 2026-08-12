import { Outlet } from 'react-router-dom'
import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import ChatbotWidget from '../components/public/Chatbot'

const menuLinks = [
  { to: '/cliente/dashboard', label: 'Mi Panel', icon: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z' },
  { to: '/cliente/citas', label: 'Mis Citas', icon: 'M3 4h18v4H3zm0 6h18v10H3z' },
  { to: '/cliente/contacto', label: 'Contacto', icon: 'M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z' },
]

export default function ClienteLayout() {
  const { sesion, logout } = useAuth()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-surface">
      <nav className="bg-surface border-b border-border h-16 px-4 lg:px-8 flex items-center justify-between fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center gap-2.5 font-heading font-extrabold text-lg text-primary tracking-tight">
          <div className="w-8 h-8 bg-primary text-white rounded-sm flex items-center justify-center text-xs font-bold">CS</div>
          <span>Construa S.A.</span>
        </div>

        <div className={`flex flex-col fixed top-0 left-0 w-[260px] h-screen bg-surface border-r border-border pt-16 gap-0 shadow-xl z-50 transition-transform duration-300 ${menuOpen ? 'translate-x-0' : '-translate-x-full'} lg:static lg:translate-x-0 lg:flex-row lg:w-auto lg:h-auto lg:border-none lg:shadow-none lg:pt-0`}>
          {menuLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`px-5 py-3 text-sm flex items-center gap-3 border-b border-border-light lg:border-b-0 lg:rounded-sm transition-all ${location.pathname === link.to ? 'bg-primary/5 text-primary font-semibold border-l-3 border-primary' : 'text-text-secondary hover:bg-surface-hover hover:text-text'}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={link.icon} /></svg>
              {link.label}
            </Link>
          ))}
          <div className="mt-auto border-t border-border pt-2 lg:hidden">
            <button onClick={logout} className="px-5 py-3 text-sm text-text-muted flex items-center gap-3 w-full hover:bg-surface-hover">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              Cerrar Sesión
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-text-secondary hidden sm:block">{sesion?.nombre}</span>
          <button onClick={logout} className="btn btn-ghost btn-sm hidden lg:inline-flex">Cerrar Sesión</button>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden bg-surface border border-border rounded-sm w-9 h-9 flex items-center justify-center text-text">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </nav>

      <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" style={{ display: menuOpen ? 'block' : 'none' }} onClick={() => setMenuOpen(false)} />

      <main className="pt-16 min-h-screen">
        <Outlet />
      </main>
      <ChatbotWidget portal="cliente" />
    </div>
  )
}
