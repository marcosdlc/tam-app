import { useState } from 'react'
import { QrCode, Camera, ClipboardList, Upload, Check, Calendar, ChevronDown } from 'lucide-react'
import { ScreenHeader, PrimaryButton } from '../../components/ui'

const tipos = ['Voluntarios', 'Donación']
const DIAS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do']

export default function PublicarProyecto() {
  const [tipo, setTipo] = useState('Voluntarios')
  const [frecuencia, setFrecuencia] = useState('dia') // 'dia' | 'semanal'
  const [fechaUnica, setFechaUnica] = useState('')
  const [diasSemana, setDiasSemana] = useState([])
  const [fechaInicio, setFechaInicio] = useState('')
  const [fechaFin, setFechaFin] = useState('')
  const [publicado, setPublicado] = useState(false)

  const toggleDia = (d) =>
    setDiasSemana((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]))

  return (
    <div className="pb-4">
      <ScreenHeader title="Publicar proyecto" subtitle="Lo que las empresas verán" />

      <div className="space-y-3 px-5">
        <Campo label="Título">
          <input className="ong-input" placeholder="Jornada de reforestación" />
        </Campo>

        <Campo label="Qué necesitan">
          <div className="flex gap-2">
            {tipos.map((t) => (
              <button
                key={t}
                onClick={() => setTipo(t)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  tipo === t ? 'bg-tam-600 text-tam-50' : 'bg-tam-50 text-tam-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </Campo>

        <Campo label="Cupos y duración">
          <input className="ong-input" placeholder="20 cupos · 4 horas" />
        </Campo>

        {/* Calendario */}
        <Campo label="Fecha del proyecto">
          {/* Toggle frecuencia */}
          <div className="mb-2.5 flex rounded-xl border border-sand-200 bg-sand-50 p-0.5">
            {[
              { val: 'dia', label: 'Un solo día' },
              { val: 'semanal', label: 'Semanal / recurrente' },
            ].map(({ val, label }) => (
              <button
                key={val}
                onClick={() => setFrecuencia(val)}
                className={`flex-1 rounded-[10px] py-1.5 text-xs font-medium transition ${
                  frecuencia === val
                    ? 'bg-white text-tam-700 shadow-sm'
                    : 'text-stone-500'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {frecuencia === 'dia' ? (
            /* Picker fecha única */
            <div className="relative">
              <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-tam-400" />
              <input
                type="date"
                value={fechaUnica}
                onChange={(e) => setFechaUnica(e.target.value)}
                className="ong-input pl-8"
              />
            </div>
          ) : (
            /* Selector semanal */
            <div className="space-y-2">
              <div className="flex gap-1.5">
                {DIAS.map((d) => (
                  <button
                    key={d}
                    onClick={() => toggleDia(d)}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition ${
                      diasSemana.includes(d)
                        ? 'bg-tam-600 text-tam-50'
                        : 'bg-sand-50 text-stone-600 border border-sand-200'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-stone-400">
                    Desde
                  </span>
                  <input
                    type="date"
                    value={fechaInicio}
                    onChange={(e) => setFechaInicio(e.target.value)}
                    className="ong-input pl-12 text-xs"
                  />
                </div>
                <div className="relative flex-1">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-stone-400">
                    Hasta
                  </span>
                  <input
                    type="date"
                    value={fechaFin}
                    onChange={(e) => setFechaFin(e.target.value)}
                    className="ong-input pl-12 text-xs"
                  />
                </div>
              </div>
            </div>
          )}
        </Campo>

        {publicado ? (
          <div className="flex items-center justify-center gap-2 rounded-xl bg-tam-50 py-3 text-sm font-medium text-tam-700">
            <Check size={18} /> Proyecto publicado
          </div>
        ) : (
          <PrimaryButton onClick={() => setPublicado(true)}>Publicar</PrimaryButton>
        )}
      </div>

      {/* Bloque ejecución / evidencias */}
      <p className="px-5 pb-2 pt-6 text-xs font-medium text-stone-400">Durante la actividad</p>
      <div className="mx-5 rounded-2xl border border-sand-200 bg-white p-4">
        <ul className="space-y-2 text-sm text-stone-700">
          <li className="flex items-center gap-2">
            <QrCode size={16} className="text-tam-400" /> Check-in de asistentes
          </li>
          <li className="flex items-center gap-2">
            <Camera size={16} className="text-tam-400" /> Subir fotos / evidencia
          </li>
          <li className="flex items-center gap-2">
            <ClipboardList size={16} className="text-tam-400" /> Cargar resultados
          </li>
        </ul>
        <div className="mt-3 flex h-16 items-center justify-center gap-2 rounded-xl bg-sand-100 text-xs text-stone-400">
          <Upload size={18} /> arrastrá evidencias
        </div>
      </div>

      <style>{`.ong-input{width:100%;height:36px;border:0.5px solid #E4E0D2;border-radius:10px;padding:0 12px;font-size:14px;background:#fff;outline:none}.ong-input:focus{border-color:#1D9E75}`}</style>
    </div>
  )
}

function Campo({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-stone-500">{label}</label>
      {children}
    </div>
  )
}
