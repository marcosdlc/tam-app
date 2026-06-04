import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Map, ChevronRight } from 'lucide-react'
import { campanas, getOng } from '../../data/mockData'
import { ScreenHeader } from '../../components/ui'

const filtros = ['Todo', 'Presencial', 'Virtual', 'Donación']

export default function Explorar() {
  const navigate = useNavigate()
  const [filtro, setFiltro] = useState('Todo')

  const lista = campanas.filter(
    (c) => c.estado !== 'finalizada' && (filtro === 'Todo' || c.modalidad === filtro)
  )

  return (
    <div>
      <ScreenHeader title="Explorar impacto" subtitle="Encontrá tu causa" />

      <div className="flex gap-2 overflow-x-auto px-5 pb-3">
        {filtros.map((f) => (
          <button
            key={f}
            onClick={() => setFiltro(f)}
            className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition ${
              filtro === f ? 'bg-tam-600 text-tam-50' : 'bg-tam-50 text-tam-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* placeholder de mapa */}
      <div className="mx-5 mb-4 flex h-24 items-center justify-center gap-2 rounded-xl bg-sand-100 text-xs text-stone-400">
        <Map size={20} /> oportunidades cercanas
      </div>

      <div className="space-y-2 px-5">
        {lista.map((c) => {
          const ong = getOng(c.ongId)
          const color =
            c.modalidad === 'Virtual'
              ? 'border-blue-400'
              : c.modalidad === 'Donación'
                ? 'border-amber-400'
                : 'border-tam-400'
          return (
            <button
              key={c.id}
              onClick={() => navigate(`/colaborador/campana/${c.id}`)}
              className={`flex w-full items-center justify-between border-l-[3px] ${color} bg-white px-3 py-2.5 text-left`}
            >
              <div>
                <p className="text-sm font-medium text-stone-900">{c.titulo}</p>
                <p className="text-xs text-stone-500">
                  {ong.nombre} · {c.lugar} · {ong.causa}
                </p>
              </div>
              <ChevronRight size={16} className="text-stone-300" />
            </button>
          )
        })}
        {lista.length === 0 && (
          <p className="py-6 text-center text-sm text-stone-400">
            No hay oportunidades para este filtro.
          </p>
        )}
      </div>
    </div>
  )
}
