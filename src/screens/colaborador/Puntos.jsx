import { CalendarHeart, HandHeart, ShoppingBag } from 'lucide-react'
import { colaborador, recompensas, progresoColaborador } from '../../data/mockData'
import { ScreenHeader } from '../../components/ui'

const iconos = { CalendarHeart, HandHeart, ShoppingBag }

export default function Puntos() {
  const { metaTrimestral, puntosAcumulados, logros } = progresoColaborador
  const pct = Math.min(100, Math.round((puntosAcumulados / metaTrimestral) * 100))

  return (
    <div>
      <ScreenHeader title="TAM COINS" subtitle="Tu recompensa por participar" />

      {/* Balance */}
      <div className="mx-5 mb-4 rounded-2xl bg-tam-600 px-4 py-5 text-center text-tam-50">
        <p className="text-xs text-tam-100">disponibles</p>
        <p className="font-display text-4xl font-bold">
          {colaborador.tampoints.toLocaleString('es-AR')}
        </p>
        <p className="mt-0.5 text-xs text-tam-200">TAM COINS</p>
      </div>

      {/* Progreso hacia meta */}
      <div className="mx-5 mb-4 rounded-2xl border border-sand-200 bg-white p-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-medium text-stone-700">Meta trimestral</p>
          <p className="text-xs text-stone-500">
            {puntosAcumulados.toLocaleString('es-AR')} / {metaTrimestral.toLocaleString('es-AR')} coins
          </p>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-sand-100">
          <div
            className="h-full rounded-full bg-tam-500 transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-1.5 text-[11px] text-stone-400">
          {pct >= 100
            ? '🎯 ¡Meta alcanzada! Desbloqueaste tu día libre solidario'
            : `Te faltan ${(metaTrimestral - puntosAcumulados).toLocaleString('es-AR')} coins para el premio`}
        </p>
      </div>

      {/* Logros */}
      <p className="px-5 pb-2 text-xs font-medium text-stone-400">Tus logros</p>
      <div className="mb-4 grid grid-cols-2 gap-2 px-5">
        {logros.map((l) => (
          <div
            key={l.id}
            className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 ${
              l.desbloqueado
                ? 'border-tam-200 bg-tam-50'
                : 'border-sand-200 bg-white opacity-50'
            }`}
          >
            <span className="text-lg">{l.icono}</span>
            <p className="text-xs font-medium leading-tight text-stone-700">{l.titulo}</p>
          </div>
        ))}
      </div>

      {/* Canjear */}
      <p className="px-5 pb-2 text-xs font-medium text-stone-400">Canjeá por</p>
      <div className="space-y-2 px-5">
        {recompensas.map((r) => {
          const Icon = iconos[r.icono]
          const alcanza = colaborador.tampoints >= r.costo
          return (
            <div
              key={r.id}
              className="flex items-center justify-between rounded-xl border border-sand-200 bg-white px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-tam-50 text-tam-600">
                  <Icon size={18} />
                </div>
                <span className="text-sm text-stone-800">{r.nombre}</span>
              </div>
              <button
                disabled={!alcanza}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                  alcanza ? 'bg-tam-50 text-tam-700' : 'bg-sand-100 text-stone-400'
                }`}
              >
                {r.costo} coins
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
