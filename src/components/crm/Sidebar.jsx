import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ROLES_PERMISOS, MODULOS_INFO } from '../../data/mockData'

export default function Sidebar() {
  const { sesion, logout } = useAuth()
  const location = useLocation()
  const permisos = ROLES_PERMISOS[sesion?.rol] || []

  const getIcon = (name) => {
    const icons = {
      dashboard: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10',
      proyectos: 'M2 20h20M4 20V8l8-6 8 6v12M9 20v-6h6v6',
      tareas: 'M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11',
      personal: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
      proveedores: 'M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M8.5 7a4 4 0 100-8 4 4 0 000 8zM20 8v6M23 11h-6',
      inventario: 'M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z',
      maquinaria: 'M1 6h18v12H1zM23 10h-4v4h4z',
      asistente: 'M12 2a4 4 0 014 4v2a4 4 0 01-8 0V6a4 4 0 014-4zM6 14h12M8 18h8M10 22h4',
      usuarios: 'M12 12a3 3 0 100-6 3 3 0 000 6z',
      reportes: 'M18 20V10M12 20V4M6 20v-6',
    }
    return icons[name] || ''
  }

  return (
    <aside className="w-[255px] bg-text text-white fixed top-0 left-0 bottom-0 z-50 flex flex-col transition-all">
      <div className="px-5 py-4 border-b border-white/10 flex items-center gap-2.5">
        <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center font-heading font-extrabold text-xs flex-shrink-0">CS</div>
        <span className="font-heading text-sm font-bold tracking-tight">Construa S.A.</span>
      </div>

      <nav className="flex-1 py-3 overflow-y-auto">
        <div className="px-5 pt-4 pb-1.5 text-[10px] uppercase tracking-widest text-white/35 font-bold">Menú</div>
        {permisos.map(modulo => {
          const info = MODULOS_INFO[modulo]
          if (!info) return null
          const activa = location.pathname === info.pagina
          return (
            <Link
              key={modulo}
              to={info.pagina}
              className={`flex items-center gap-2.5 px-5 py-2 text-sm transition-all border-l-2 mx-0.5 ${activa ? 'bg-primary/15 text-white border-primary' : 'text-white/60 border-transparent hover:bg-white/5 hover:text-white/90'}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0"><path d={getIcon(info.icono)} /></svg>
              <span>{info.titulo}</span>
            </Link>
          )
        })}

        <div className="flex-1" />
        <div className="px-5 pt-4 pb-1.5 text-[10px] uppercase tracking-widest text-white/35 font-bold">Cuenta</div>
        <button
          onClick={logout}
          className="flex items-center gap-2.5 px-5 py-2 text-sm text-white/60 hover:bg-white/5 hover:text-white/90 w-full text-left border-l-2 border-transparent transition-all"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          <span>Cerrar Sesión</span>
        </button>
      </nav>

      <div className="px-5 py-3 border-t border-white/10 text-[11px] text-white/30">© 2026 CONSTRUA S.A.</div>
    </aside>
  )
}
