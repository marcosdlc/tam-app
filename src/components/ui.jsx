import { useNavigate, useLocation } from 'react-router-dom'

// ---------------------------------------------------------------------------
// PhoneFrame — envuelve cualquier pantalla móvil en un marco de teléfono.
// ---------------------------------------------------------------------------
export function PhoneFrame({ children }) {
  return (
    <div className="phone-frame">
      <div className="phone-notch" />
      <div className="h-full overflow-y-auto bg-sand-50 pt-7">{children}</div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// StatCard — tarjeta de métrica (label arriba, número grande abajo).
// ---------------------------------------------------------------------------
export function StatCard({ label, value, tone = 'tam' }) {
  const tones = {
    tam: 'bg-tam-50 text-tam-900',
    sand: 'bg-sand-100 text-stone-800',
    blue: 'bg-blue-50 text-blue-900',
    amber: 'bg-amber-50 text-amber-900',
    purple: 'bg-violet-50 text-violet-900',
    pink: 'bg-pink-50 text-pink-900',
    green: 'bg-lime-50 text-lime-900',
  }
  return (
    <div className={`rounded-xl px-3 py-2.5 ${tones[tone]}`}>
      <p className="text-[11px] opacity-70">{label}</p>
      <p className="font-display text-xl font-semibold leading-tight">{value}</p>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Badge — píldora de estado o etiqueta.
// ---------------------------------------------------------------------------
export function Badge({ children, tone = 'tam' }) {
  const tones = {
    tam: 'bg-tam-50 text-tam-700',
    solid: 'bg-tam-600 text-tam-50',
    amber: 'bg-amber-100 text-amber-800',
    blue: 'bg-blue-50 text-blue-700',
    gray: 'bg-sand-200 text-stone-600',
  }
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  )
}

// ---------------------------------------------------------------------------
// ScreenHeader — título + subtítulo de pantalla móvil.
// ---------------------------------------------------------------------------
export function ScreenHeader({ title, subtitle, right }) {
  return (
    <div className="flex items-start justify-between px-5 pb-3 pt-1">
      <div>
        <h2 className="font-display text-lg font-semibold text-stone-900">{title}</h2>
        {subtitle && <p className="text-xs text-stone-500">{subtitle}</p>}
      </div>
      {right}
    </div>
  )
}

// ---------------------------------------------------------------------------
// TabBar — barra de navegación inferior para la app de colaboradores.
// ---------------------------------------------------------------------------
export function TabBar({ items, basePath }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return (
    <nav className="sticky bottom-0 z-20 flex items-center justify-around border-t border-sand-200 bg-white/95 px-2 py-2 backdrop-blur">
      {items.map(({ to, icon: Icon, label }) => {
        const full = `${basePath}${to}`
        const active = pathname === full
        return (
          <button
            key={to}
            onClick={() => navigate(full)}
            className="flex flex-1 flex-col items-center gap-0.5 py-1"
            aria-label={label}
          >
            <Icon
              size={22}
              className={active ? 'text-tam-600' : 'text-stone-400'}
              strokeWidth={active ? 2.4 : 1.8}
            />
            <span className={`text-[10px] ${active ? 'text-tam-600' : 'text-stone-400'}`}>
              {label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}

// ---------------------------------------------------------------------------
// PrimaryButton — botón principal verde TAM.
// ---------------------------------------------------------------------------
export function PrimaryButton({ children, className = '', ...props }) {
  return (
    <button
      className={`w-full rounded-xl bg-tam-600 py-3 text-sm font-medium text-tam-50 transition active:scale-[0.98] ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
