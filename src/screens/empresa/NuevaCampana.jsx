import { useState } from 'react'
import { CircleCheck, ArrowRight } from 'lucide-react'
import { ongs } from '../../data/mockData'
import { PrimaryButton, Badge } from '../../components/ui'

const modalidades = ['Presencial', 'Virtual', 'Donación']

export default function NuevaCampana() {
  const [paso, setPaso] = useState(1) // 1 = formulario, 2 = matching
  const [modalidad, setModalidad] = useState('Presencial')

  return (
    <div className="max-w-xl">
      <h1 className="mb-1 font-display text-2xl font-semibold text-stone-900">
        {paso === 1 ? 'Nueva campaña' : 'ONGs sugeridas'}
      </h1>
      <p className="mb-6 text-sm text-stone-500">
        {paso === 1
          ? 'Diseñá una iniciativa de impacto social'
          : 'Validadas por TAM según tu causa'}
      </p>

      {paso === 1 ? (
        <div className="space-y-4">
          <Field label="Nombre de la campaña">
            <input className="tam-input" placeholder="Mes del ambiente" />
          </Field>
          <Field label="Causa / ODS">
            <input className="tam-input" placeholder="ODS 13 · medio ambiente" />
          </Field>
          <Field label="Modalidad">
            <div className="flex gap-2">
              {modalidades.map((m) => (
                <button
                  key={m}
                  onClick={() => setModalidad(m)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    modalidad === m ? 'bg-tam-600 text-tam-50' : 'bg-tam-50 text-tam-700'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </Field>
          <Field label="Cupos / fecha objetivo">
            <input className="tam-input" placeholder="60 voluntarios · junio" />
          </Field>
          <PrimaryButton onClick={() => setPaso(2)}>
            Buscar ONGs sugeridas
          </PrimaryButton>
        </div>
      ) : (
        <div className="space-y-3">
          {ongs.map((o, i) => (
            <div
              key={o.id}
              className="flex items-center justify-between rounded-xl border border-sand-200 px-4 py-3.5"
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-stone-900">{o.nombre}</p>
                  {o.verificada && (
                    <Badge tone="tam">
                      <CircleCheck size={12} /> Verificada
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-stone-500">
                  {o.causa} · {96 - i * 8}% match · {o.zona}
                </p>
              </div>
              <button className="flex items-center gap-1 rounded-lg bg-tam-50 px-3 py-1.5 text-xs font-medium text-tam-700">
                Elegir <ArrowRight size={13} />
              </button>
            </div>
          ))}
          <button
            onClick={() => setPaso(1)}
            className="text-xs text-stone-400 hover:text-stone-600"
          >
            ← Volver al formulario
          </button>
        </div>
      )}

      <style>{`.tam-input{width:100%;height:38px;border:0.5px solid #E4E0D2;border-radius:10px;padding:0 12px;font-size:14px;background:#fff;outline:none}.tam-input:focus{border-color:#1D9E75;box-shadow:0 0 0 3px #E1F5EE}`}</style>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-stone-500">{label}</label>
      {children}
    </div>
  )
}
