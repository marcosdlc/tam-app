import { useNavigate } from 'react-router-dom'
import { Bell, MapPin, Laptop, ChevronRight } from 'lucide-react'
import { colaborador, campanas, getOng } from '../../data/mockData'
import { ScreenHeader, Badge } from '../../components/ui'

export default function Home() {
  const navigate = useNavigate()
  const recomendadas = campanas.filter((c) => c.estado === 'activa')

  return (
    <div>
      <ScreenHeader
        title={`Hola, ${colaborador.nombre.split(' ')[0]}`}
        subtitle="Tu impacto de hoy"
        right={<Bell size={20} className="mt-1 text-stone-400" />}
      />

      {/* Banner TAMPOINTS */}
      <div className="mx-5 mb-4 rounded-2xl bg-tam-600 px-4 py-3 text-tam-50">
        <p className="text-xs text-tam-100">Tus TAM COINS</p>
        <p className="font-display text-3xl font-bold">
          {colaborador.tampoints.toLocaleString('es-AR')}
        </p>
      </div>

      <p className="px-5 pb-2 text-xs font-medium text-stone-400">Recomendado para vos</p>
      <div className="space-y-2.5 px-5">
        {recomendadas.map((c) => {
          const ong = getOng(c.ongId)
          return (
            <button
              key={c.id}
              onClick={() => navigate(`/colaborador/campana/${c.id}`)}
              className="flex w-full items-center justify-between rounded-xl border border-sand-200 bg-white px-4 py-3 text-left transition active:scale-[0.99]"
            >
              <div>
                <p className="text-sm font-medium text-stone-900">{c.titulo}</p>
                <p className="flex items-center gap-1 text-xs text-stone-500">
                  {c.modalidad === 'Virtual' ? <Laptop size={13} /> : <MapPin size={13} />}
                  {c.modalidad} · {ong.nombre}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone="tam">+{c.puntos}</Badge>
                <ChevronRight size={18} className="text-stone-300" />
              </div>
            </button>
          )
        })}
      </div>

      <p className="px-5 pb-2 pt-5 text-xs font-medium text-stone-400">Tu actividad</p>
      <button
        onClick={() => navigate('/colaborador/perfil')}
        className="mx-5 mb-4 flex w-[calc(100%-2.5rem)] items-center justify-between rounded-xl bg-tam-50 px-4 py-3"
      >
        <span className="text-xs text-tam-900">12 hs · 3 causas · 2 ODS</span>
        <ChevronRight size={16} className="text-tam-400" />
      </button>
    </div>
  )
}
