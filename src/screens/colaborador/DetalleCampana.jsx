import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock, Target, Users, Trees, Check } from 'lucide-react'
import { getCampana, getOng, ODS } from '../../data/mockData'
import { Badge, PrimaryButton } from '../../components/ui'

export default function DetalleCampana() {
  const { id } = useParams()
  const navigate = useNavigate()
  const c = getCampana(id)
  const [anotado, setAnotado] = useState(false)

  if (!c) return <p className="p-5 text-sm">Campaña no encontrada.</p>
  const ong = getOng(c.ongId)

  return (
    <div className="pb-6">
      <div className="flex items-center gap-3 px-5 pb-2 pt-1">
        <button onClick={() => navigate(-1)} aria-label="Volver">
          <ArrowLeft size={20} className="text-stone-500" />
        </button>
        <span className="text-sm font-medium text-stone-600">Detalle</span>
      </div>

      <div className="mx-5 mb-4 flex h-28 items-center justify-center rounded-2xl bg-tam-100 text-tam-900">
        <Trees size={40} />
      </div>

      <div className="px-5">
        <h2 className="font-display text-xl font-semibold text-stone-900">{c.titulo}</h2>
        <p className="mb-3 text-sm text-stone-500">
          {ong.nombre} · {c.lugar}
        </p>

        <div className="space-y-2 rounded-xl border border-sand-200 bg-white p-4 text-sm text-stone-600">
          <Row icon={Calendar} text={`Fecha: ${c.fecha}`} />
          <Row icon={Clock} text={`+${c.puntos} TAM COINS al completar`} />
          <Row
            icon={Target}
            text={`ODS ${c.ods.join(' · ')} — ${c.ods.map((o) => ODS[o]).join(', ')}`}
          />
          <Row icon={Users} text={`${c.inscriptos} de ${c.cuposTotales} cupos`} />
        </div>

        <div className="mb-4 mt-3 flex gap-2">
          {ong.necesita.map((n) => (
            <Badge key={n} tone="gray">
              {n}
            </Badge>
          ))}
        </div>

        {anotado ? (
          <div className="flex items-center justify-center gap-2 rounded-xl bg-tam-50 py-3 text-sm font-medium text-tam-700">
            <Check size={18} /> ¡Anotado! Recibirás el detalle por mail.
          </div>
        ) : (
          <PrimaryButton onClick={() => setAnotado(true)}>Anotarme</PrimaryButton>
        )}
      </div>
    </div>
  )
}

function Row({ icon: Icon, text }) {
  return (
    <p className="flex items-center gap-2">
      <Icon size={15} className="text-tam-400" />
      {text}
    </p>
  )
}
