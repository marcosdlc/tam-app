import {
  Heart,
  Bell,
  MessageCircle,
  HelpCircle,
  LogOut,
  User,
  QrCode,
  Upload,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { colaborador, empresa, getCampana } from '../../data/mockData'
import { ScreenHeader, Badge } from '../../components/ui'

const menu = [
  { icon: User, label: 'Mis datos' },
  { icon: Heart, label: 'Mis intereses y causas' },
  { icon: Bell, label: 'Notificaciones' },
  { icon: MessageCircle, label: 'Asistente virtual' },
  { icon: HelpCircle, label: 'Soporte' },
]

export default function Perfil() {
  const navigate = useNavigate()

  return (
    <div className="pb-4">
      <ScreenHeader title="Mi perfil" />

      <div className="mx-5 mb-4 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tam-100 font-display font-semibold text-tam-900">
          {colaborador.iniciales}
        </div>
        <div>
          <p className="text-sm font-medium text-stone-900">{colaborador.nombre}</p>
          <p className="text-xs text-stone-500">{empresa.nombre}</p>
        </div>
      </div>

      {/* Mis actividades */}
      <p className="px-5 pb-2 text-xs font-medium text-stone-400">Mis actividades</p>
      <div className="space-y-2 px-5">
        {colaborador.inscripciones.map((ins) => {
          const c = getCampana(ins.campanaId)
          const completada = ins.estado === 'completada'
          return (
            <div
              key={ins.campanaId}
              className="rounded-xl border border-sand-200 bg-white px-4 py-3"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-stone-900">{c.titulo}</p>
                <Badge tone={completada ? 'tam' : 'amber'}>
                  {completada ? 'Completada' : 'Próxima'}
                </Badge>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-500">
                {completada ? (
                  <>
                    <Upload size={13} /> +{ins.puntosGanados} pts · subí evidencia
                  </>
                ) : (
                  <>
                    <QrCode size={13} /> {c.fecha} · check-in con QR
                  </>
                )}
              </p>
            </div>
          )
        })}
      </div>

      {/* Menú */}
      <div className="mt-5 space-y-1 px-5">
        {menu.map(({ icon: Icon, label }) => (
          <button
            key={label}
            className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left text-sm text-stone-700 transition hover:bg-sand-100"
          >
            <Icon size={18} className="text-stone-400" />
            {label}
          </button>
        ))}
        <button
          onClick={() => navigate('/')}
          className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left text-sm text-stone-500 transition hover:bg-sand-100"
        >
          <LogOut size={18} className="text-stone-400" />
          Cerrar sesión
        </button>
      </div>
    </div>
  )
}
