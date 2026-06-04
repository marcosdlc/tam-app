import { CalendarCheck, Clock, Image, MessageSquare } from 'lucide-react'
import { campanas, getOng } from '../../data/mockData'

export default function Seguimiento() {
  const activas = campanas.filter((c) => c.estado === 'activa')

  return (
    <div>
      <h1 className="mb-1 font-display text-2xl font-semibold text-stone-900">Seguimiento</h1>
      <p className="mb-6 text-sm text-stone-500">Campañas en curso</p>

      <div className="grid grid-cols-2 gap-4">
        {activas.map((c) => {
          const ong = getOng(c.ongId)
          const pct = Math.round((c.inscriptos / c.cuposTotales) * 100)
          return (
            <div key={c.id} className="rounded-2xl border border-sand-200 p-5">
              <p className="font-display text-lg font-semibold text-stone-900">{c.titulo}</p>
              <p className="mb-4 text-sm text-stone-500">
                En curso · {ong.nombre}
              </p>

              <div className="mb-4">
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-stone-500">Inscriptos</span>
                  <span className="font-medium text-stone-700">
                    {c.inscriptos} / {c.cuposTotales}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-sand-100">
                  <div
                    className="h-2 rounded-full bg-tam-400"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <ul className="space-y-1.5 text-sm text-stone-600">
                <Li icon={CalendarCheck} text={`${Math.ceil(c.evidencias / 18)} jornadas realizadas`} />
                <Li icon={Clock} text={`${c.horasAcumuladas} hs acumuladas`} />
                <Li icon={Image} text={`${c.evidencias} evidencias cargadas`} />
                <Li icon={MessageSquare} text="Coordinación con la ONG" />
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Li({ icon: Icon, text }) {
  return (
    <li className="flex items-center gap-2">
      <Icon size={15} className="text-tam-400" />
      {text}
    </li>
  )
}
